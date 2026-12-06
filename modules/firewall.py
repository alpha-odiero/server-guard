from __future__ import annotations

"""Firewall (UFW) auditing."""

from typing import Any, Dict, List, Tuple

from core.models import Finding, Severity, Status, make_finding
from core.utils import run_command, command_exists


def audit_firewall(config: Dict[str, Any], timeout: int = 10, environment: str = "linux") -> Tuple[Dict[str, Any], List[Finding]]:
    data: Dict[str, Any] = {"tool": "ufw", "installed": command_exists("ufw"), "environment": environment}
    findings: List[Finding] = []

    if environment == "wsl":
        findings.append(make_finding(
            id="FW-000",
            title="WSL firewall behavior note",
            category="firewall",
            severity=Severity.INFO,
            status=Status.REVIEW,
            summary="WSL networking/firewall behavior differs from a public VPS; Windows Firewall and WSL networking modes also affect exposure.",
            details={"environment": "wsl"},
            recommendation="Use UFW checks as learning signals in WSL, but validate firewall policy on the real target Linux host/VPS.",
        ))

    if not data["installed"]:
        findings.append(make_finding(
            id="FW-001",
            title="UFW not installed",
            category="firewall",
            severity=Severity.MEDIUM,
            status=Status.UNKNOWN,
            summary="UFW is not installed or not in PATH.",
            details=data,
            recommendation="Install ufw (`sudo apt install ufw`) on Ubuntu/Debian servers and configure allowed ports before enabling.",
        ))
        return data, findings

    status = run_command(["ufw", "status", "verbose"], timeout=timeout)
    data["status_output"] = status.stdout.strip() or status.stderr.strip()
    data["status_ok"] = status.ok
    if not status.ok:
        findings.append(make_finding(
            id="FW-001",
            title="Unable to read UFW status",
            category="firewall",
            severity=Severity.LOW,
            status=Status.UNKNOWN,
            summary="UFW is installed but status could not be read (may require sudo).",
            details={"error": status.stderr.strip() or status.stdout.strip()},
            recommendation="Run `sudo ufw status verbose` to inspect firewall state.",
            evidence=[(status.stderr or status.stdout).strip()[:300]],
        ))
        return data, findings

    out = status.stdout.lower()
    is_active = "status: active" in out
    data["active"] = is_active
    # parse defaults
    default_incoming = None
    default_outgoing = None
    for line in status.stdout.splitlines():
        l = line.lower()
        if "default:" in l:
            if "deny (incoming)" in l:
                default_incoming = "deny"
            elif "allow (incoming)" in l:
                default_incoming = "allow"
            elif "reject (incoming)" in l:
                default_incoming = "reject"
            if "allow (outgoing)" in l:
                default_outgoing = "allow"
            elif "deny (outgoing)" in l:
                default_outgoing = "deny"
    data["default_incoming"] = default_incoming
    data["default_outgoing"] = default_outgoing

    if is_active:
        findings.append(make_finding(
            id="FW-001",
            title="UFW firewall is active",
            category="firewall",
            severity=Severity.INFO,
            status=Status.PASS,
            summary="UFW reports active status.",
            details={"active": True, "default_incoming": default_incoming, "default_outgoing": default_outgoing},
            recommendation="Review rules regularly and keep inbound default deny with explicit allow rules.",
        ))
    else:
        findings.append(make_finding(
            id="FW-001",
            title="UFW firewall is inactive",
            category="firewall",
            severity=Severity.HIGH,
            status=Status.FAIL,
            summary="UFW is installed but not active.",
            details={"active": False},
            recommendation="Before enabling UFW, allow SSH (`sudo ufw allow 22/tcp` or your SSH port), verify rules, then enable (`sudo ufw enable`).",
            remediation="Plan: allow SSH -> verify (`ufw status`) -> enable UFW. ServerGuard dry-run can show this plan.",
        ))

    if default_incoming and default_incoming != "deny":
        findings.append(make_finding(
            id="FW-002",
            title="UFW default incoming policy is permissive",
            category="firewall",
            severity=Severity.HIGH,
            status=Status.FAIL,
            summary=f"Default incoming policy is '{default_incoming}'.",
            details={"default_incoming": default_incoming},
            recommendation="Set default incoming policy to deny and allow only required ports.",
        ))
    elif default_incoming == "deny":
        findings.append(make_finding(
            id="FW-002",
            title="UFW default incoming policy is deny",
            category="firewall",
            severity=Severity.INFO,
            status=Status.PASS,
            summary="Default incoming policy is deny.",
            details={"default_incoming": default_incoming},
            recommendation="Keep default deny incoming and explicitly allow needed services.",
        ))

    # Check SSH allow rule presence (simple heuristic)
    ssh_port = 22
    allow_ports = config.get("firewall", {}).get("allow_ports", [22])
    if allow_ports:
        try:
            ssh_port = int(allow_ports[0])
        except Exception:
            ssh_port = 22
    ssh_rule_present = (f"{ssh_port}/tcp" in out) or ("openssh" in out) or (f" {ssh_port} " in f" {out} ")
    data["ssh_rule_detected"] = ssh_rule_present
    if is_active and not ssh_rule_present:
        findings.append(make_finding(
            id="FW-003",
            title="SSH allow rule not detected while firewall active",
            category="firewall",
            severity=Severity.HIGH,
            status=Status.REVIEW,
            summary=f"UFW is active but no obvious allow rule for SSH port {ssh_port} was detected.",
            details={"ssh_port_checked": ssh_port},
            recommendation="Confirm SSH access rule exists for the correct port before disconnecting. Use `sudo ufw status` and `sudo ufw allow <port>/tcp` if needed.",
        ))
    elif ssh_rule_present:
        findings.append(make_finding(
            id="FW-003",
            title="SSH allow rule detected",
            category="firewall",
            severity=Severity.INFO,
            status=Status.PASS,
            summary=f"An allow rule for SSH ({ssh_port}/OpenSSH) appears present.",
            details={"ssh_port_checked": ssh_port},
            recommendation="Verify this matches the actual SSH listening port.",
        ))

    return data, findings
