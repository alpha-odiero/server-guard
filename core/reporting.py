from __future__ import annotations

"""Report rendering and persistence."""

import json
from pathlib import Path
from typing import Any, Dict, List, Optional

from .models import Finding, Severity, Status, utc_now
from .security_score import calculate_security_score


def _redact_text(text: str, patterns: List[str]) -> str:
    redacted = text
    for p in patterns:
        if p and p.lower() in redacted.lower():
            # coarse redaction: replace the pattern token occurrences case-insensitively
            # but keep it simple/safe
            import re

            redacted = re.sub(re.escape(p), "[REDACTED]", redacted, flags=re.IGNORECASE)
    return redacted


def _sanitize_obj(obj: Any, patterns: List[str]) -> Any:
    if isinstance(obj, str):
        return _redact_text(obj, patterns)
    if isinstance(obj, list):
        return [_sanitize_obj(x, patterns) for x in obj]
    if isinstance(obj, dict):
        return {k: _sanitize_obj(v, patterns) for k, v in obj.items()}
    return obj


def build_report(
    *,
    findings: List[Finding],
    target: Dict[str, Any],
    metadata: Optional[Dict[str, Any]] = None,
    redact_patterns: Optional[List[str]] = None,
) -> Dict[str, Any]:
    patterns = redact_patterns or ["PASSWORD", "SECRET", "TOKEN", "PRIVATE KEY"]
    findings_data = [_sanitize_obj(f.to_dict(), patterns) for f in findings]
    score = calculate_security_score(findings)
    report = {
        "schema_version": "1.0",
        "generated_at": utc_now(),
        "tool": {"name": "ServerGuard", "version": "1.0.0"},
        "target": _sanitize_obj(target, patterns),
        "summary": score,
        "findings": findings_data,
        "metadata": _sanitize_obj(metadata or {}, patterns),
        "disclaimer": "ServerGuard provides defensive security checks based on observed configuration. It does not guarantee protection or absence of vulnerabilities.",
    }
    return report


def write_json_report(report: Dict[str, Any], output_path: str | Path) -> Path:
    path = Path(output_path)
    if path.suffix.lower() != ".json":
        # allow explicit paths but prefer json
        pass
    path.parent.mkdir(parents=True, exist_ok=True)
    # avoid writing secrets: report should already be sanitized
    path.write_text(json.dumps(report, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    return path


def render_text_report(report: Dict[str, Any]) -> str:
    lines: List[str] = []
    t = report.get("tool", {})
    lines.append(f"{t.get('name','ServerGuard')} Security Report")
    lines.append("=" * 40)
    lines.append(f"Generated: {report.get('generated_at','')}")
    target = report.get("target", {})
    if target:
        lines.append(f"Target: {target.get('hostname','unknown')} ({target.get('os','unknown OS')})")
        if target.get("environment"):
            lines.append(f"Environment: {target.get('environment')}")
    summary = report.get("summary", {})
    lines.append("")
    lines.append(f"Security Score: {summary.get('score','?')}/100 (Grade {summary.get('grade','?')}) - {summary.get('label','')}")
    counts = summary.get("counts", {})
    lines.append(
        f"Findings: {counts.get('total',0)} total | PASS {counts.get('pass',0)} | FAIL {counts.get('fail',0)} | REVIEW {counts.get('review',0)} | UNKNOWN {counts.get('unknown',0)}"
    )
    lines.append("")
    lines.append("Findings:")
    lines.append("-" * 40)
    for f in report.get("findings", []):
        lines.append(f"[{f.get('status')}] {f.get('severity')} {f.get('id')} - {f.get('title')}")
        lines.append(f"  Summary: {f.get('summary')}")
        rec = f.get("recommendation")
        if rec:
            lines.append(f"  Recommendation: {rec}")
    lines.append("")
    lines.append("Disclaimer: " + report.get("disclaimer", ""))
    return "\n".join(lines)


def default_report_path(output_dir: str | Path = "reports", prefix: str = "serverguard-report") -> Path:
    ts = utc_now().replace(":", "-").replace("+00:00", "Z")
    return Path(output_dir) / f"{prefix}-{ts}.json"
