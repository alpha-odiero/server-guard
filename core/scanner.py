from __future__ import annotations

"""Main scan orchestration."""

from pathlib import Path
from typing import Any, Dict, List, Optional
import os

from .config import load_config
from .logger import setup_logging, get_logger
from .models import Finding, utc_now
from .reporting import build_report, write_json_report, render_text_report, default_report_path
from .utils import run_command

from modules.system import collect_system_info
from modules.accounts import audit_accounts
from modules.network import collect_network_info
from modules.ports import audit_ports
from modules.ssh import audit_ssh
from modules.firewall import audit_firewall
from modules.fail2ban import audit_fail2ban
from modules.updates import audit_updates
from modules.permissions import audit_permissions
from modules.monitoring import collect_monitoring
from modules.intrusion import audit_intrusion


def _detect_environment() -> str:
    # Simple WSL/Linux/Windows detection
    try:
        if os.name == "nt":
            return "windows"
    except Exception:
        pass
    try:
        version = Path("/proc/version").read_text(encoding="utf-8", errors="ignore").lower()
        if "microsoft" in version or "wsl" in version:
            return "wsl"
    except Exception:
        pass
    return "linux"


class Scanner:
    def __init__(self, config_path: str = "config/settings.yaml"):
        self.config = load_config(config_path)
        log_cfg = self.config.get("logging", {})
        setup_logging(log_cfg.get("directory", "logs"), log_cfg.get("level", "INFO"), log_cfg.get("file_name", "serverguard.log"))
        self.log = get_logger("scanner")
        env = self.config.get("app", {}).get("environment", "auto")
        self.environment = _detect_environment() if env == "auto" else str(env)

    def collect_target(self) -> Dict[str, Any]:
        sysinfo = collect_system_info(timeout=self.config["scan"]["command_timeout_seconds"])
        return {
            "hostname": sysinfo.get("hostname"),
            "os": sysinfo.get("os_pretty") or sysinfo.get("os_name"),
            "kernel": sysinfo.get("kernel"),
            "environment": self.environment,
            "is_wsl": self.environment == "wsl",
            "python_version": sysinfo.get("python_version"),
        }

    def scan(self, categories: Optional[List[str]] = None) -> Dict[str, Any]:
        selected = set(categories or [
            "system", "accounts", "network", "ports", "ssh", "firewall", "fail2ban", "updates", "permissions", "monitoring", "intrusion"
        ])
        timeout = int(self.config["scan"]["command_timeout_seconds"])
        findings: List[Finding] = []
        modules_data: Dict[str, Any] = {}

        if "system" in selected:
            modules_data["system"] = collect_system_info(timeout=timeout)
        if "accounts" in selected:
            acct_data, acct_findings = audit_accounts(timeout=timeout)
            modules_data["accounts"] = acct_data
            findings.extend(acct_findings)
        if "network" in selected:
            modules_data["network"] = collect_network_info(timeout=timeout)
        if "ports" in selected:
            ports_data, ports_findings = audit_ports(config=self.config, timeout=timeout)
            modules_data["ports"] = ports_data
            findings.extend(ports_findings)
        if "ssh" in selected:
            ssh_data, ssh_findings = audit_ssh(config=self.config, timeout=timeout)
            modules_data["ssh"] = ssh_data
            findings.extend(ssh_findings)
        if "firewall" in selected:
            fw_data, fw_findings = audit_firewall(config=self.config, timeout=timeout, environment=self.environment)
            modules_data["firewall"] = fw_data
            findings.extend(fw_findings)
        if "fail2ban" in selected:
            f2b_data, f2b_findings = audit_fail2ban(config=self.config, timeout=timeout)
            modules_data["fail2ban"] = f2b_data
            findings.extend(f2b_findings)
        if "updates" in selected:
            upd_data, upd_findings = audit_updates(timeout=timeout)
            modules_data["updates"] = upd_data
            findings.extend(upd_findings)
        if "permissions" in selected:
            perm_data, perm_findings = audit_permissions(config=self.config, timeout=timeout)
            modules_data["permissions"] = perm_data
            findings.extend(perm_findings)
        if "monitoring" in selected:
            mon_data, mon_findings = collect_monitoring(config=self.config, timeout=timeout)
            modules_data["monitoring"] = mon_data
            findings.extend(mon_findings)
        if "intrusion" in selected:
            intr_data, intr_findings = audit_intrusion(config=self.config, timeout=timeout)
            modules_data["intrusion"] = intr_data
            findings.extend(intr_findings)

        target = self.collect_target()
        report = build_report(
            findings=findings,
            target=target,
            metadata={
                "selected_categories": sorted(selected),
                "environment_notes": "WSL detected: some network/firewall/systemd behaviors differ from a production VPS." if self.environment == "wsl" else "Linux environment detected.",
                "module_data": modules_data,
            },
            redact_patterns=self.config.get("reporting", {}).get("redact_patterns", []),
        )
        return report

    def scan_and_report(self, *, categories: Optional[List[str]] = None, output: Optional[str] = None, as_json: bool = True) -> Dict[str, Any]:
        report = self.scan(categories=categories)
        out_path = Path(output) if output else default_report_path(self.config["reporting"]["output_dir"])
        write_json_report(report, out_path)
        report["_output_path"] = str(out_path)
        report["_text"] = render_text_report(report)
        return report
