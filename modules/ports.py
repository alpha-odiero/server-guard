from __future__ import annotations

"""Listening port audit."""

from typing import Any, Dict, List, Tuple

from core.models import Finding, Severity, Status, make_finding
from .network import collect_network_info


def audit_ports(config: Dict[str, Any], timeout: int = 10) -> Tuple[Dict[str, Any], List[Finding]]:
    net = collect_network_info(timeout=timeout)
    listening = net.get("listening", [])
    allowed = set(int(p) for p in config.get("scan", {}).get("allowed_ports", [22]))

    # unique listen ports (exclude ephemeral none)
    ports = sorted({e["port"] for e in listening if isinstance(e.get("port"), int)})
    unexpected = [p for p in ports if p not in allowed]

    data = {
        "listening_ports": ports,
        "allowed_ports": sorted(allowed),
        "unexpected_ports": unexpected,
        "listening_entries": listening[:100],
        "source": net.get("listening_source"),
    }

    findings: List[Finding] = []
    if net.get("listening_source") == "unavailable":
        findings.append(make_finding(
            id="NET-001",
            title="Listening port enumeration unavailable",
            category="network",
            severity=Severity.LOW,
            status=Status.UNKNOWN,
            summary="Could not enumerate listening ports (ss/netstat unavailable or insufficient access).",
            details=data,
            recommendation="Install iproute2 (ss) or net-tools and run with sufficient privileges.",
        ))
        return data, findings

    if unexpected:
        findings.append(make_finding(
            id="NET-001",
            title="Unexpected listening ports detected",
            category="network",
            severity=Severity.MEDIUM,
            status=Status.REVIEW,
            summary=f"Listening ports outside allowlist: {', '.join(map(str, unexpected))}.",
            details=data,
            recommendation="Review each exposed service. Close or firewall services that are not required. Update config.scan.allowed_ports for expected services.",
            evidence=[f"unexpected={unexpected}"][:10],
        ))
    else:
        findings.append(make_finding(
            id="NET-001",
            title="No unexpected listening ports detected",
            category="network",
            severity=Severity.INFO,
            status=Status.PASS,
            summary="All detected listening ports are in the configured allowlist.",
            details=data,
            recommendation="Keep the port allowlist minimal and review new listeners after deployments.",
        ))

    # public bind heuristic
    public_binds = [e for e in listening if str(e.get("local_address", "")).startswith(("0.0.0.0:", "[::]:", "*:"))]
    if public_binds:
        findings.append(make_finding(
            id="NET-002",
            title="Services bound to all interfaces",
            category="network",
            severity=Severity.LOW,
            status=Status.REVIEW,
            summary=f"{len(public_binds)} listening entries bind to 0.0.0.0/:: (all interfaces).",
            details={"public_bind_count": len(public_binds), "examples": public_binds[:10]},
            recommendation="Bind services to localhost or specific interfaces when public exposure is not required, and enforce firewall rules.",
        ))
    else:
        findings.append(make_finding(
            id="NET-002",
            title="No all-interface binds detected",
            category="network",
            severity=Severity.INFO,
            status=Status.PASS,
            summary="No services were detected binding to all interfaces.",
            details={},
            recommendation="Continue restricting bind addresses where possible.",
        ))

    return data, findings
