from __future__ import annotations

"""Shared data models and constants for ServerGuard."""

from dataclasses import dataclass, field, asdict
from datetime import datetime, timezone
from enum import Enum
from typing import Any, Dict, List, Optional


class Severity(str, Enum):
    CRITICAL = "CRITICAL"
    HIGH = "HIGH"
    MEDIUM = "MEDIUM"
    LOW = "LOW"
    INFO = "INFO"


class Status(str, Enum):
    PASS = "PASS"
    FAIL = "FAIL"
    REVIEW = "REVIEW"
    UNKNOWN = "UNKNOWN"


SEVERITY_WEIGHTS = {
    Severity.CRITICAL: 20,
    Severity.HIGH: 10,
    Severity.MEDIUM: 5,
    Severity.LOW: 2,
    Severity.INFO: 0,
}


@dataclass
class Finding:
    """A single audit finding."""

    id: str
    title: str
    category: str
    severity: Severity
    status: Status
    summary: str
    details: Dict[str, Any] = field(default_factory=dict)
    recommendation: str = ""
    evidence: List[str] = field(default_factory=list)
    remediation: Optional[str] = None

    def to_dict(self) -> Dict[str, Any]:
        data = asdict(self)
        data["severity"] = self.severity.value
        data["status"] = self.status.value
        return data


def utc_now() -> str:
    return datetime.now(timezone.utc).isoformat()


def make_finding(
    *,
    id: str,
    title: str,
    category: str,
    severity: Severity,
    status: Status,
    summary: str,
    details: Optional[Dict[str, Any]] = None,
    recommendation: str = "",
    evidence: Optional[List[str]] = None,
    remediation: Optional[str] = None,
) -> Finding:
    return Finding(
        id=id,
        title=title,
        category=category,
        severity=severity,
        status=status,
        summary=summary,
        details=details or {},
        recommendation=recommendation,
        evidence=evidence or [],
        remediation=remediation,
    )
