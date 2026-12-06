from __future__ import annotations

"""Package/update status checks."""

from typing import Any, Dict, List, Tuple

from core.models import Finding, Severity, Status, make_finding
from core.utils import run_command, command_exists


def audit_updates(timeout: int = 15) -> Tuple[Dict[str, Any], List[Finding]]:
    data: Dict[str, Any] = {"manager": None}
    findings: List[Finding] = []

    if command_exists("apt-get"):
        data["manager"] = "apt"
        # Do not run apt update (needs network/root and changes state). Use safe check.
        sim = run_command(["apt-get", "-s", "upgrade"], timeout=timeout)
        data["check_command"] = "apt-get -s upgrade"
        data["available"] = sim.ok
        data["output_excerpt"] = (sim.stdout or sim.stderr).strip()[:4000]
        if not sim.ok:
            findings.append(make_finding(
                id="UPD-001",
                title="Update status could not be determined",
                category="updates",
                severity=Severity.LOW,
                status=Status.UNKNOWN,
                summary="Could not simulate apt upgrade (permission or environment limitation).",
                details={"error": (sim.stderr or sim.stdout).strip()[:500]},
                recommendation="Run `sudo apt update && apt list --upgradable` on the target host to review pending security updates.",
            ))
            return data, findings
        upgradable = []
        for line in sim.stdout.splitlines():
            if line.startswith("Inst "):
                upgradable.append(line.split()[1])
        data["upgradable_count"] = len(upgradable)
        data["upgradable_sample"] = upgradable[:20]
        if upgradable:
            findings.append(make_finding(
                id="UPD-001",
                title="Pending package updates detected",
                category="updates",
                severity=Severity.MEDIUM,
                status=Status.REVIEW,
                summary=f"{len(upgradable)} package(s) appear upgradable (simulation).",
                details={"upgradable_count": len(upgradable), "sample": upgradable[:10]},
                recommendation="Review and apply security updates (`sudo apt update && sudo apt upgrade`) during a maintenance window.",
            ))
        else:
            findings.append(make_finding(
                id="UPD-001",
                title="No upgradable packages detected by simulation",
                category="updates",
                severity=Severity.INFO,
                status=Status.PASS,
                summary="apt-get simulation did not report pending upgrades.",
                details={"upgradable_count": 0},
                recommendation="Still run regular `apt update` to refresh package indexes before concluding no updates exist.",
            ))
        return data, findings

    findings.append(make_finding(
        id="UPD-001",
        title="No supported package manager detected",
        category="updates",
        severity=Severity.INFO,
        status=Status.UNKNOWN,
        summary="apt-get not found; update check skipped.",
        details=data,
        recommendation="Use the system's package manager to check for security updates.",
    ))
    return data, findings
