from __future__ import annotations

"""Security score calculation."""

from typing import Any, Dict, List
from .models import Finding, Severity, Status, SEVERITY_WEIGHTS


def calculate_security_score(findings: List[Finding]) -> Dict[str, Any]:
    """Calculate a transparent, documented score.

    Method:
    - Start at 100.
    - Subtract weighted penalties for FAIL findings by severity.
    - REVIEW findings subtract half weight (needs human attention).
    - UNKNOWN subtracts 1 point (visibility gap) up to a cap.
    - PASS/INFO do not subtract.
    - Floor at 0, cap at 100.
    This is an indicator of detected issues, NOT a guarantee of security.
    """
    score = 100
    penalties: List[Dict[str, Any]] = []
    unknown_count = 0
    for f in findings:
        weight = SEVERITY_WEIGHTS.get(f.severity, 0)
        penalty = 0
        if f.status == Status.FAIL:
            penalty = weight
        elif f.status == Status.REVIEW:
            penalty = max(1, weight // 2) if weight else 0
        elif f.status == Status.UNKNOWN:
            unknown_count += 1
            penalty = 1
        if penalty:
            score -= penalty
            penalties.append({
                "id": f.id,
                "title": f.title,
                "severity": f.severity.value,
                "status": f.status.value,
                "penalty": penalty,
            })
    # cap unknown penalty impact
    if unknown_count > 10:
        # already subtracted 1 each; add back excess beyond 10
        excess = unknown_count - 10
        score += excess
        penalties.append({"id": "SCORE-CAP", "title": "Unknown penalty cap applied", "severity": "INFO", "status": "INFO", "penalty": -excess})

    score = max(0, min(100, score))
    if score >= 90:
        grade = "A"
        label = "Good hygiene (based on checks performed)"
    elif score >= 75:
        grade = "B"
        label = "Moderate risk"
    elif score >= 60:
        grade = "C"
        label = "Elevated risk"
    elif score >= 40:
        grade = "D"
        label = "High risk"
    else:
        grade = "F"
        label = "Critical risk"

    return {
        "score": score,
        "max_score": 100,
        "grade": grade,
        "label": label,
        "method": "Start at 100; subtract severity weights for FAIL (CRITICAL=20,HIGH=10,MEDIUM=5,LOW=2,INFO=0), half-weight for REVIEW, 1 per UNKNOWN (capped at 10). Not a security guarantee.",
        "penalties": penalties,
        "counts": {
            "total": len(findings),
            "pass": sum(1 for f in findings if f.status == Status.PASS),
            "fail": sum(1 for f in findings if f.status == Status.FAIL),
            "review": sum(1 for f in findings if f.status == Status.REVIEW),
            "unknown": sum(1 for f in findings if f.status == Status.UNKNOWN),
        },
    }
