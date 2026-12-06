from __future__ import annotations

"""User and privilege account auditing."""

from pathlib import Path
from typing import Any, Dict, List, Tuple

from core.models import Finding, Severity, Status, make_finding
from core.utils import run_command


def _parse_passwd() -> List[Dict[str, Any]]:
    path = Path("/etc/passwd")
    users: List[Dict[str, Any]] = []
    if not path.exists():
        return users
    for line in path.read_text(encoding="utf-8", errors="ignore").splitlines():
        if not line or line.startswith("#"):
            continue
        parts = line.split(":")
        if len(parts) < 7:
            continue
        try:
            uid = int(parts[2])
            gid = int(parts[3])
        except ValueError:
            continue
        users.append({
            "name": parts[0],
            "uid": uid,
            "gid": gid,
            "gecos": parts[4],
            "home": parts[5],
            "shell": parts[6],
        })
    return users


def _parse_group() -> List[Dict[str, Any]]:
    path = Path("/etc/group")
    groups: List[Dict[str, Any]] = []
    if not path.exists():
        return groups
    for line in path.read_text(encoding="utf-8", errors="ignore").splitlines():
        if not line or line.startswith("#"):
            continue
        parts = line.split(":")
        if len(parts) < 4:
            continue
        try:
            gid = int(parts[2])
        except ValueError:
            continue
        members = [m for m in parts[3].split(",") if m]
        groups.append({"name": parts[0], "gid": gid, "members": members})
    return groups


def audit_accounts(timeout: int = 10) -> Tuple[Dict[str, Any], List[Finding]]:
    users = _parse_passwd()
    groups = _parse_group()
    uid0 = [u["name"] for u in users if u["uid"] == 0]
    sudo_members: List[str] = []
    for g in groups:
        if g["name"] in {"sudo", "wheel", "admin"}:
            sudo_members.extend(g["members"])
    # include root in visibility but don't flag as member list
    sudo_members = sorted(set(sudo_members))

    # also try `getent group sudo` if /etc/group not giving full picture
    getent = run_command(["getent", "group", "sudo"], timeout=timeout)
    if getent.ok and ":" in getent.stdout:
        parts = getent.stdout.strip().split(":")
        if len(parts) >= 4:
            sudo_members = sorted(set(sudo_members + [m for m in parts[3].split(",") if m]))

    non_system_users = [u for u in users if u["uid"] >= 1000 and u["name"] not in {"nobody"}]
    root_login_shell = next((u["shell"] for u in users if u["name"] == "root"), None)

    data = {
        "users_total": len(users),
        "groups_total": len(groups),
        "uid0_accounts": uid0,
        "sudo_or_wheel_members": sudo_members,
        "non_system_users": [{"name": u["name"], "uid": u["uid"], "shell": u["shell"]} for u in non_system_users],
        "root_shell": root_login_shell,
        "source": "/etc/passwd and /etc/group" if users else "unavailable",
    }

    findings: List[Finding] = []
    # UID 0 check
    if not users:
        findings.append(make_finding(
            id="ACCT-001",
            title="Account inventory unavailable",
            category="accounts",
            severity=Severity.LOW,
            status=Status.UNKNOWN,
            summary="Could not read /etc/passwd; account audit is incomplete.",
            details=data,
            recommendation="Run on a Linux system with readable /etc/passwd or provide equivalent account data.",
        ))
    else:
        extra_uid0 = [n for n in uid0 if n != "root"]
        if extra_uid0:
            findings.append(make_finding(
                id="ACCT-001",
                title="Multiple UID 0 accounts detected",
                category="accounts",
                severity=Severity.CRITICAL,
                status=Status.FAIL,
                summary=f"Non-root accounts with UID 0 found: {', '.join(extra_uid0)}",
                details={"uid0_accounts": uid0},
                recommendation="Ensure only 'root' has UID 0. Investigate and remove unauthorized UID 0 accounts.",
                evidence=[f"uid0={uid0}"],
            ))
        else:
            findings.append(make_finding(
                id="ACCT-001",
                title="Only root has UID 0",
                category="accounts",
                severity=Severity.INFO,
                status=Status.PASS,
                summary="No unexpected UID 0 accounts were found.",
                details={"uid0_accounts": uid0},
                recommendation="Keep UID 0 limited to root.",
            ))

        if len(sudo_members) > 3:
            findings.append(make_finding(
                id="ACCT-002",
                title="Many privileged sudo/wheel members",
                category="accounts",
                severity=Severity.MEDIUM,
                status=Status.REVIEW,
                summary=f"{len(sudo_members)} accounts are in sudo/wheel/admin groups.",
                details={"sudo_or_wheel_members": sudo_members},
                recommendation="Review privileged memberships and apply least privilege. Remove accounts that do not need admin access.",
            ))
        else:
            findings.append(make_finding(
                id="ACCT-002",
                title="Privileged group membership reviewed",
                category="accounts",
                severity=Severity.INFO,
                status=Status.PASS if sudo_members else Status.REVIEW,
                summary=f"Privileged group members: {', '.join(sudo_members) if sudo_members else 'none found'}.",
                details={"sudo_or_wheel_members": sudo_members},
                recommendation="Periodically review sudo/wheel membership and use least privilege.",
            ))

        if root_login_shell and root_login_shell not in {"/usr/sbin/nologin", "/bin/false"}:
            findings.append(make_finding(
                id="ACCT-003",
                title="Root account has interactive shell",
                category="accounts",
                severity=Severity.LOW,
                status=Status.REVIEW,
                summary=f"Root shell is {root_login_shell}. This is common but should be controlled with SSH/login policy.",
                details={"root_shell": root_login_shell},
                recommendation="Restrict direct root login (especially over SSH) and prefer sudo from named admin accounts.",
            ))
        else:
            findings.append(make_finding(
                id="ACCT-003",
                title="Root interactive shell restricted",
                category="accounts",
                severity=Severity.INFO,
                status=Status.PASS,
                summary=f"Root shell is {root_login_shell or 'unknown'}.",
                details={"root_shell": root_login_shell},
                recommendation="Keep direct root access restricted where appropriate.",
            ))

    return data, findings
