from __future__ import annotations

"""Network and service information collection."""

from typing import Any, Dict, List

from core.utils import run_command, command_exists


def collect_network_info(timeout: int = 10) -> Dict[str, Any]:
    data: Dict[str, Any] = {"interfaces": [], "listening": [], "services": []}

    # interfaces
    ip_cmd = run_command(["ip", "-br", "addr"], timeout=timeout)
    if ip_cmd.ok:
        interfaces = []
        for line in ip_cmd.stdout.splitlines():
            parts = line.split()
            if not parts:
                continue
            interfaces.append({"name": parts[0], "state": parts[1] if len(parts) > 1 else "", "addresses": parts[2:]})
        data["interfaces"] = interfaces
        data["interfaces_source"] = "ip -br addr"
    else:
        ifconfig = run_command(["ifconfig"], timeout=timeout)
        data["interfaces_source"] = "ifconfig" if ifconfig.ok else "unavailable"
        data["interfaces_raw"] = (ifconfig.stdout or ip_cmd.stderr or "").strip()[:2000]

    # listening ports
    ss = run_command(["ss", "-tulpen"], timeout=timeout)
    if ss.ok:
        data["listening_raw"] = ss.stdout.strip()
        data["listening_source"] = "ss -tulpen"
        data["listening"] = _parse_ss(ss.stdout)
    else:
        netstat = run_command(["netstat", "-tulpen"], timeout=timeout)
        data["listening_source"] = "netstat -tulpen" if netstat.ok else "unavailable"
        data["listening_raw"] = (netstat.stdout or ss.stderr or "").strip()
        data["listening"] = []

    # running services
    systemctl = run_command(["systemctl", "list-units", "--type=service", "--state=running", "--no-pager", "--no-legend"], timeout=timeout)
    if systemctl.ok:
        services = []
        for line in systemctl.stdout.splitlines():
            parts = line.split()
            if parts:
                services.append(parts[0])
        data["services"] = services[:100]
        data["services_source"] = "systemctl"
    else:
        data["services_source"] = "unavailable"
        data["services_error"] = systemctl.stderr.strip()

    return data


def _parse_ss(output: str) -> List[Dict[str, Any]]:
    rows: List[Dict[str, Any]] = []
    lines = output.splitlines()
    for line in lines[1:]:
        parts = line.split()
        if len(parts) < 5:
            continue
        proto = parts[0]
        state = parts[1]
        local = parts[4]
        process = parts[-1] if "users:" in parts[-1] else ""
        port = _extract_port(local)
        rows.append({
            "protocol": proto,
            "state": state,
            "local_address": local,
            "port": port,
            "process": process,
        })
    return rows


def _extract_port(addr: str) -> int | None:
    # handles 0.0.0.0:22, [::]:22, *:22
    if ":" not in addr:
        return None
    port_str = addr.rsplit(":", 1)[-1]
    if port_str.isdigit():
        return int(port_str)
    return None
