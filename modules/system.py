from __future__ import annotations

"""System information collection."""

import os
import platform
from pathlib import Path
from typing import Any, Dict

from core.utils import run_command


def _read_os_release() -> Dict[str, str]:
    data: Dict[str, str] = {}
    path = Path("/etc/os-release")
    if not path.exists():
        return data
    for line in path.read_text(encoding="utf-8", errors="ignore").splitlines():
        if "=" not in line:
            continue
        k, v = line.split("=", 1)
        data[k.strip()] = v.strip().strip('"')
    return data


def collect_system_info(timeout: int = 10) -> Dict[str, Any]:
    osr = _read_os_release()
    uname = platform.uname()
    hostname = uname.node or platform.node()
    kernel = uname.release
    os_name = osr.get("NAME") or platform.system()
    os_pretty = osr.get("PRETTY_NAME") or f"{platform.system()} {platform.release()}"
    # Uptime (Linux)
    uptime = None
    up_path = Path("/proc/uptime")
    if up_path.exists():
        try:
            seconds = float(up_path.read_text(encoding="utf-8").split()[0])
            uptime = int(seconds)
        except Exception:
            uptime = None
    if uptime is None:
        up = run_command(["uptime", "-p"], timeout=timeout)
        if up.ok:
            uptime = up.stdout.strip()

    return {
        "hostname": hostname,
        "os_name": os_name,
        "os_pretty": os_pretty,
        "os_version": osr.get("VERSION_ID", ""),
        "kernel": kernel,
        "architecture": uname.machine,
        "python_version": platform.python_version(),
        "current_user": _safe_getuser(),
        "uid": getattr(os, "getuid", lambda: None)(),
        "euid": getattr(os, "geteuid", lambda: None)(),
        "is_root": (getattr(os, "geteuid", lambda: -1)() == 0),
        "uptime_seconds": uptime,
        "platform": platform.platform(),
    }


def _safe_getuser() -> str:
    try:
        import getpass

        return getpass.getuser()
    except Exception:
        return os.environ.get("USER") or os.environ.get("USERNAME") or "unknown"
