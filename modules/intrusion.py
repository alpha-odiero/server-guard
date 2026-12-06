from __future__ import annotations

"""Authentication log / intrusion signal inspection (defensive, read-only)."""

from pathlib import Path
from typing import Any, Dict, List, Tuple
import re

from core.models import Finding, Severity, Status, make_finding


FAILED_PATTERNS = [
    re.compile(r"Failed password", re.IGNORECASE),
    re.compile(r"Invalid user", re.IGNORECASE),
    re.compile(r"authentication failure", re.IGNORECASE),
    re.compile(r"Connection closed by authenticating user", re.IGNORECASE),
]
SUCCESS_PATTERNS = [
    re.compile(r"Accepted password", re.IGNORECASE),
    re.compile(r"Accepted publickey", re.IGNORECASE),
    re.compile(r"session opened for user", re.IGNORECASE),
]
SUDO_PATTERN = re.compile(r"sudo.*COMMAND=", re.IGNORECASE)


def _read_log_lines(paths: List[str], limit: int = 5000) -> Tuple[List[str], List[str]]:
    lines: List[str] = []
    used: List[str] = []
    for p in paths:
        path = Path(p)
        if not path.exists() or not path.is_file():
            continue
        try:
            content = path.read_text(encoding="utf-8", errors="ignore").splitlines()
            used.append(str(path))
            # keep tail to limit memory
            lines.extend(content[-limit:])
        except Exception:
            continue
    return lines[-limit:], used


def audit_intrusion(config: Dict[str, Any], timeout: int = 10) -> Tuple[Dict[str, Any], List[Finding]]:
    # timeout unused (file reads) but kept for consistent interface
    paths = config.get("intrusion", {}).get("auth_log_paths", ["/var/log/auth.log"])
    limit = int(config.get("intrusion", {}).get("suspicious_event_limit", 50))
    threshold = int(config.get("intrusion", {}).get("failed_login_threshold", 5))

    lines, used = _read_log_lines(list(paths), limit=5000)
    data: Dict[str, Any] = {"log_paths_checked": list(paths), "log_paths_used": used}
    findings: List[Finding] = []

    if not used:
        findings.append(make_finding(
            id="INT-001",
            title="Authentication logs not available",
            category="intrusion",
            severity=Severity.LOW,
            status=Status.UNKNOWN,
            summary="No configured authentication logs were readable.",
            details=data,
            recommendation="On Ubuntu, check /var/log/auth.log or journalctl (`sudo journalctl -u ssh`). In WSL, logs may be limited.",
        ))
        return data, findings

    failed = []
    successes = []
    sudo_events = []
    ip_counter: Dict[str, int] = {}
    user_counter: Dict[str, int] = {}

    for line in lines:
        if any(p.search(line) for p in FAILED_PATTERNS):
            failed.append(line)
            # extract IP
            m = re.search(r"from\s+([0-9a-fA-F:.]+)", line)
            if m:
                ip = m.group(1)
                ip_counter[ip] = ip_counter.get(ip, 0) + 1
            mu = re.search(r"for (?:invalid user )?(\S+)", line)
            if mu:
                user = mu.group(1)
                user_counter[user] = user_counter.get(user, 0) + 1
        elif any(p.search(line) for p in SUCCESS_PATTERNS):
            successes.append(line)
        if SUDO_PATTERN.search(line):
            sudo_events.append(line)

    top_ips = sorted(ip_counter.items(), key=lambda x: x[1], reverse=True)[:10]
    top_users = sorted(user_counter.items(), key=lambda x: x[1], reverse=True)[:10]
    data.update({
        "failed_login_count": len(failed),
        "successful_auth_count": len(successes),
        "sudo_event_count": len(sudo_events),
        "top_failed_source_ips": [{"ip": ip, "count": c} for ip, c in top_ips],
        "top_failed_usernames": [{"user": u, "count": c} for u, c in top_users],
        "recent_failed_samples": failed[-limit:],
        "recent_success_samples": successes[-min(limit, 10):],
    })

    if len(failed) >= threshold:
        findings.append(make_finding(
            id="INT-001",
            title="Repeated failed authentication events detected",
            category="intrusion",
            severity=Severity.MEDIUM,
            status=Status.REVIEW,
            summary=f"Observed {len(failed)} failed authentication-like events in available logs (threshold {threshold}).",
            details={"failed_login_count": len(failed), "top_failed_source_ips": data["top_failed_source_ips"], "top_failed_usernames": data["top_failed_usernames"]},
            recommendation="Review source IPs/users, confirm legitimacy, ensure Fail2ban/SSH hardening is enabled. Do not block IPs automatically without context.",
        ))
    else:
        findings.append(make_finding(
            id="INT-001",
            title="No significant failed-auth burst detected",
            category="intrusion",
            severity=Severity.INFO,
            status=Status.PASS,
            summary=f"Observed {len(failed)} failed authentication-like events (threshold {threshold}).",
            details={"failed_login_count": len(failed)},
            recommendation="Continue monitoring auth logs and use Fail2ban for exposed SSH services.",
        ))

    if successes:
        findings.append(make_finding(
            id="INT-002",
            title="Successful authentication events observed",
            category="intrusion",
            severity=Severity.INFO,
            status=Status.REVIEW,
            summary=f"Observed {len(successes)} successful authentication-like events. Review for expected users/times.",
            details={"successful_auth_count": len(successes), "recent_success_samples": data["recent_success_samples"]},
            recommendation="Confirm successful logins are expected. Investigate unknown users, times, or source IPs.",
        ))

    data["note"] = "Log parsing is heuristic. Absence of evidence is not evidence of absence."
    return data, findings
