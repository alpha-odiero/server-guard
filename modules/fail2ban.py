from __future__ import annotations

"""Fail2ban auditing."""

from pathlib import Path
from typing import Any, Dict, List, Tuple

from core.models import Finding, Severity, Status, make_finding
from core.utils import run_command, command_exists


def audit_fail2ban(config: Dict[str, Any], timeout: int = 10) -> Tuple[Dict[str, Any], List[Finding]]:
    data: Dict[str, Any] = {"installed": command_exists("fail2ban-client") or Path("/etc/fail2ban").exists()}
    findings: List[Finding] = []

    if not data["installed"]:
        findings.append(make_finding(
            id="F2B-001",
            title="Fail2ban not installed",
            category="fail2ban",
            severity=Severity.MEDIUM,
            status=Status.FAIL,
            summary="Fail2ban was not detected.",
            details=data,
            recommendation="Install fail2ban (`sudo apt install fail2ban`) and configure an SSH jail for brute-force protection.",
        ))
        return data, findings

    service = run_command(["systemctl", "is-active", "fail2ban"], timeout=timeout)
    data["service_active"] = service.stdout.strip() if service.stdout else service.stderr.strip()
    if service.ok and service.stdout.strip() == "active":
        findings.append(make_finding(
            id="F2B-001",
            title="Fail2ban service is active",
            category="fail2ban",
            severity=Severity.INFO,
            status=Status.PASS,
            summary="Fail2ban service is active.",
            details={"service": data["service_active"]},
            recommendation="Ensure jails are configured for exposed services like SSH.",
        ))
    else:
        # On WSL/systemd-less this may be unknown
        status = Status.REVIEW if service.not_found else Status.FAIL
        findings.append(make_finding(
            id="F2B-001",
            title="Fail2ban service not active",
            category="fail2ban",
            severity=Severity.MEDIUM,
            status=status,
            summary=f"Fail2ban installed but service state is '{data['service_active'] or 'unknown'}'.",
            details={"service": data["service_active"], "error": service.stderr.strip()},
            recommendation="Start and enable fail2ban (`sudo systemctl enable --now fail2ban`) where systemd is available.",
        ))

    # Jail status (requires permissions)
    jail = run_command(["fail2ban-client", "status", "sshd"], timeout=timeout)
    data["sshd_jail_available"] = jail.ok
    data["sshd_jail_output"] = (jail.stdout or jail.stderr).strip()[:2000]
    if jail.ok:
        findings.append(make_finding(
            id="F2B-002",
            title="Fail2ban SSH jail is configured",
            category="fail2ban",
            severity=Severity.INFO,
            status=Status.PASS,
            summary="fail2ban-client reports an sshd jail.",
            details={"sshd_jail": "present"},
            recommendation="Monitor fail2ban logs and tune maxretry/bantime for your environment.",
        ))
    else:
        findings.append(make_finding(
            id="F2B-002",
            title="Fail2ban SSH jail not confirmed",
            category="fail2ban",
            severity=Severity.LOW,
            status=Status.REVIEW,
            summary="Could not confirm sshd jail status (may need sudo or jail not configured).",
            details={"error": (jail.stderr or jail.stdout).strip()[:500]},
            recommendation="Run `sudo fail2ban-client status sshd` and configure an sshd jail if missing.",
        ))

    return data, findings
