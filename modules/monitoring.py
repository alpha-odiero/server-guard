from __future__ import annotations

"""System monitoring / health snapshot."""

from pathlib import Path
from typing import Any, Dict, List, Tuple
import os
import shutil

from core.models import Finding, Severity, Status, make_finding
from core.utils import run_command


def _cpu_percent() -> float | None:
    # /proc/stat sampling is more accurate but requires sleep; use loadavg/cores heuristic fallback.
    try:
        load1 = os.getloadavg()[0]
        cores = os.cpu_count() or 1
        pct = (load1 / cores) * 100.0
        return round(min(pct, 999.0), 2)
    except Exception:
        return None


def _memory() -> Dict[str, Any]:
    info: Dict[str, Any] = {}
    meminfo = Path("/proc/meminfo")
    if meminfo.exists():
        raw: Dict[str, int] = {}
        for line in meminfo.read_text(encoding="utf-8", errors="ignore").splitlines():
            if ":" not in line:
                continue
            k, v = line.split(":", 1)
            parts = v.strip().split()
            if parts and parts[0].isdigit():
                raw[k] = int(parts[0])  # kB
        total = raw.get("MemTotal")
        avail = raw.get("MemAvailable")
        if total and avail is not None:
            used = total - avail
            info["total_kb"] = total
            info["available_kb"] = avail
            info["used_kb"] = used
            info["used_percent"] = round((used / total) * 100, 2)
        return info
    # fallback
    free = run_command(["free", "-m"], timeout=5)
    if free.ok:
        info["raw"] = free.stdout.strip()[:1000]
    return info


def collect_monitoring(config: Dict[str, Any], timeout: int = 10) -> Tuple[Dict[str, Any], List[Finding]]:
    data: Dict[str, Any] = {}
    findings: List[Finding] = []

    # CPU/load
    load = None
    try:
        load = os.getloadavg()
    except Exception:
        pass
    cpu_pct = _cpu_percent()
    data["loadavg"] = {"1m": load[0], "5m": load[1], "15m": load[2]} if load else None
    data["cpu_percent_estimate"] = cpu_pct
    cpu_warn = float(config.get("monitoring", {}).get("cpu_warn_percent", 85))

    if cpu_pct is None:
        findings.append(make_finding(
            id="MON-001",
            title="CPU/load metrics unavailable",
            category="monitoring",
            severity=Severity.LOW,
            status=Status.UNKNOWN,
            summary="Could not read CPU/load metrics from this environment.",
            details=data,
            recommendation="Use `uptime`, `top`, or `mpstat` on the target Linux host.",
        ))
    elif cpu_pct >= cpu_warn:
        findings.append(make_finding(
            id="MON-001",
            title="High CPU/load estimate",
            category="monitoring",
            severity=Severity.MEDIUM,
            status=Status.REVIEW,
            summary=f"Estimated CPU/load is {cpu_pct}% (threshold {cpu_warn}%).",
            details={"cpu_percent_estimate": cpu_pct, "loadavg": data["loadavg"]},
            recommendation="Inspect running processes (`top`, `ps aux --sort=-%cpu`) and identify abnormal workloads.",
        ))
    else:
        findings.append(make_finding(
            id="MON-001",
            title="CPU/load within threshold",
            category="monitoring",
            severity=Severity.INFO,
            status=Status.PASS,
            summary=f"Estimated CPU/load is {cpu_pct}% (threshold {cpu_warn}%).",
            details={"cpu_percent_estimate": cpu_pct, "loadavg": data["loadavg"]},
            recommendation="Continue monitoring for sustained spikes.",
        ))

    # Memory
    mem = _memory()
    data["memory"] = mem
    mem_warn = float(config.get("monitoring", {}).get("memory_warn_percent", 85))
    mem_pct = mem.get("used_percent")
    if mem_pct is None:
        findings.append(make_finding(
            id="MON-002",
            title="Memory metrics unavailable",
            category="monitoring",
            severity=Severity.LOW,
            status=Status.UNKNOWN,
            summary="Could not determine memory usage.",
            details=mem,
            recommendation="Use `free -h` or `cat /proc/meminfo` on Linux.",
        ))
    elif mem_pct >= mem_warn:
        findings.append(make_finding(
            id="MON-002",
            title="High memory usage",
            category="monitoring",
            severity=Severity.MEDIUM,
            status=Status.REVIEW,
            summary=f"Memory usage is {mem_pct}% (threshold {mem_warn}%).",
            details=mem,
            recommendation="Inspect memory-heavy processes (`ps aux --sort=-%mem`) and check for leaks.",
        ))
    else:
        findings.append(make_finding(
            id="MON-002",
            title="Memory usage within threshold",
            category="monitoring",
            severity=Severity.INFO,
            status=Status.PASS,
            summary=f"Memory usage is {mem_pct}% (threshold {mem_warn}%).",
            details=mem,
            recommendation="Continue monitoring memory pressure and swap usage.",
        ))

    # Disk
    disk_pct = None
    disk_info: Dict[str, Any] = {}
    try:
        target = "/" if os.name != "nt" else Path.cwd().anchor
        usage = shutil.disk_usage(target)
        disk_pct = round((usage.used / usage.total) * 100, 2) if usage.total else None
        disk_info = {
            "path": target,
            "total_bytes": usage.total,
            "used_bytes": usage.used,
            "free_bytes": usage.free,
            "used_percent": disk_pct,
        }
    except Exception as e:
        disk_info = {"error": str(e)}
    data["disk"] = disk_info
    disk_warn = float(config.get("monitoring", {}).get("disk_warn_percent", 90))
    if disk_pct is not None and disk_pct >= disk_warn:
        findings.append(make_finding(
            id="MON-003",
            title="High disk usage",
            category="monitoring",
            severity=Severity.HIGH if disk_pct >= 95 else Severity.MEDIUM,
            status=Status.FAIL if disk_pct >= 95 else Status.REVIEW,
            summary=f"Disk usage is {disk_pct}% (threshold {disk_warn}%).",
            details=disk_info,
            recommendation="Free disk space, rotate logs, and identify large files (`du -sh /* | sort -h`).",
        ))
    elif disk_pct is None:
        findings.append(make_finding(
            id="MON-003",
            title="Disk usage unavailable",
            category="monitoring",
            severity=Severity.LOW,
            status=Status.UNKNOWN,
            summary="Could not determine disk usage.",
            details=disk_info,
            recommendation="Use `df -h` on the target system.",
        ))
    else:
        findings.append(make_finding(
            id="MON-003",
            title="Disk usage within threshold",
            category="monitoring",
            severity=Severity.INFO,
            status=Status.PASS,
            summary=f"Disk usage is {disk_pct}% (threshold {disk_warn}%).",
            details=disk_info,
            recommendation="Monitor disk growth and log rotation.",
        ))

    return data, findings
