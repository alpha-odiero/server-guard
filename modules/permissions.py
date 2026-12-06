from __future__ import annotations

"""Sensitive file permission checks."""

from pathlib import Path
from typing import Any, Dict, List, Tuple
import os
import stat

from core.models import Finding, Severity, Status, make_finding
from core.utils import run_command


def _mode_str(path: Path) -> str:
    try:
        return oct(path.stat().st_mode & 0o777)
    except Exception:
        return "unknown"


def audit_permissions(config: Dict[str, Any], timeout: int = 10) -> Tuple[Dict[str, Any], List[Finding]]:
    sensitive = config.get("scan", {}).get("sensitive_paths", [])
    scan_paths = config.get("scan", {}).get("world_writable_scan_paths", [])
    max_results = int(config.get("scan", {}).get("max_world_writable_results", 50))
    data: Dict[str, Any] = {"sensitive_paths": [], "world_writable": []}
    findings: List[Finding] = []

    # Sensitive path checks
    bad_perms: List[Dict[str, Any]] = []
    for pstr in sensitive:
        p = Path(pstr)
        item: Dict[str, Any] = {"path": pstr, "exists": p.exists()}
        if p.exists():
            try:
                st = p.stat()
                mode = st.st_mode
                item["mode"] = oct(mode & 0o777)
                item["uid"] = st.st_uid
                item["gid"] = st.st_gid
                item["world_writable"] = bool(mode & stat.S_IWOTH)
                item["world_readable"] = bool(mode & stat.S_IROTH)
                item["group_writable"] = bool(mode & stat.S_IWGRP)
                # flag obviously bad cases
                if item["world_writable"]:
                    bad_perms.append(item)
                # sshd_config should generally not be world writable/readable-writable
                if p.name == "sshd_config" and (mode & stat.S_IWOTH):
                    bad_perms.append(item)
            except Exception as e:
                item["error"] = str(e)
        data["sensitive_paths"].append(item)

    if bad_perms:
        findings.append(make_finding(
            id="PERM-001",
            title="Sensitive files have unsafe permissions",
            category="permissions",
            severity=Severity.HIGH,
            status=Status.FAIL,
            summary=f"{len(bad_perms)} sensitive file(s) are world-writable or have unsafe permissions.",
            details={"items": bad_perms},
            recommendation="Restrict permissions (e.g., `chmod 600 /etc/ssh/sshd_config`, `chmod 644 /etc/passwd`) and verify ownership.",
        ))
    else:
        # if no sensitive files existed at all, unknown
        existing = [i for i in data["sensitive_paths"] if i.get("exists")]
        findings.append(make_finding(
            id="PERM-001",
            title="Sensitive file permissions look acceptable",
            category="permissions",
            severity=Severity.INFO,
            status=Status.PASS if existing else Status.UNKNOWN,
            summary="No world-writable sensitive files detected among existing checked paths." if existing else "No checked sensitive paths existed on this system.",
            details={"checked": data["sensitive_paths"]},
            recommendation="Keep sensitive config files owned by root and minimally writable.",
        ))

    # World-writable scan in scoped dirs (safe, limited)
    world_writable: List[str] = []
    for base in scan_paths:
        bp = Path(base)
        if not bp.exists():
            continue
        # use find if available for speed; fallback to python walk limited
        found = run_command(["find", str(bp), "-xdev", "-type", "f", "-perm", "-0002"], timeout=timeout)
        if found.ok:
            for line in found.stdout.splitlines():
                line = line.strip()
                if line:
                    world_writable.append(line)
                if len(world_writable) >= max_results:
                    break
        else:
            # fallback manual scan (shallow-ish)
            try:
                for root, dirs, files in os.walk(bp):
                    # do not cross deep trees too much
                    depth = len(Path(root).relative_to(bp).parts)
                    if depth > 3:
                        dirs[:] = []
                        continue
                    for name in files:
                        p = Path(root) / name
                        try:
                            m = p.stat().st_mode
                        except Exception:
                            continue
                        if m & stat.S_IWOTH:
                            world_writable.append(str(p))
                            if len(world_writable) >= max_results:
                                break
                    if len(world_writable) >= max_results:
                        break
            except Exception:
                pass
        if len(world_writable) >= max_results:
            break

    data["world_writable"] = world_writable[:max_results]
    data["world_writable_scan_paths"] = scan_paths
    if world_writable:
        findings.append(make_finding(
            id="PERM-002",
            title="World-writable files found in scoped paths",
            category="permissions",
            severity=Severity.MEDIUM,
            status=Status.REVIEW,
            summary=f"Found {len(world_writable)} world-writable file(s) in scoped directories.",
            details={"files": world_writable[:20], "scanned": scan_paths},
            recommendation="Review why these files are world-writable. Remove write permission for others where not required (`chmod o-w <file>`).",
        ))
    else:
        findings.append(make_finding(
            id="PERM-002",
            title="No world-writable files found in scoped paths",
            category="permissions",
            severity=Severity.INFO,
            status=Status.PASS,
            summary="No world-writable files detected in configured scan paths.",
            details={"scanned": scan_paths},
            recommendation="Periodically audit permissions, especially in web roots and shared directories.",
        ))

    return data, findings
