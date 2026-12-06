from __future__ import annotations

import unittest

from core.models import make_finding, Severity, Status
from core.security_score import calculate_security_score


class TestSecurityScore(unittest.TestCase):
    def test_score_penalties(self):
        findings = [
            make_finding(id="A", title="a", category="c", severity=Severity.CRITICAL, status=Status.FAIL, summary=""),
            make_finding(id="B", title="b", category="c", severity=Severity.HIGH, status=Status.FAIL, summary=""),
            make_finding(id="C", title="c", category="c", severity=Severity.MEDIUM, status=Status.REVIEW, summary=""),
            make_finding(id="D", title="d", category="c", severity=Severity.INFO, status=Status.PASS, summary=""),
        ]
        res = calculate_security_score(findings)
        # 100 -20 -10 -2 = 68
        self.assertEqual(res["score"], 68)
        self.assertEqual(res["counts"]["fail"], 2)
        self.assertEqual(res["counts"]["review"], 1)

    def test_score_floor(self):
        findings = [make_finding(id=str(i), title="t", category="c", severity=Severity.CRITICAL, status=Status.FAIL, summary="") for i in range(10)]
        res = calculate_security_score(findings)
        self.assertEqual(res["score"], 0)
        self.assertEqual(res["grade"], "F")

    def test_unknown_cap(self):
        findings = [make_finding(id=str(i), title="t", category="c", severity=Severity.LOW, status=Status.UNKNOWN, summary="") for i in range(15)]
        res = calculate_security_score(findings)
        # capped at 10 unknown penalties
        self.assertEqual(res["score"], 90)


if __name__ == "__main__":
    unittest.main()
