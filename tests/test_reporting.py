from __future__ import annotations

import json
import tempfile
import unittest
from pathlib import Path

from core.models import make_finding, Severity, Status
from core.reporting import build_report, write_json_report, render_text_report


class TestReporting(unittest.TestCase):
    def test_build_and_write_report(self):
        findings = [
            make_finding(
                id="TST-001",
                title="Test",
                category="test",
                severity=Severity.HIGH,
                status=Status.FAIL,
                summary="bad",
                recommendation="fix",
                evidence=["token=SECRET_VALUE"],
            )
        ]
        report = build_report(
            findings=findings,
            target={"hostname": "host", "os": "Ubuntu", "environment": "linux"},
            metadata={"selected_categories": ["system"]},
            redact_patterns=["SECRET"],
        )
        self.assertIn("summary", report)
        self.assertEqual(report["summary"]["counts"]["fail"], 1)
        # redaction applied
        ev = report["findings"][0]["evidence"][0]
        self.assertNotIn("SECRET_VALUE", ev)
        self.assertIn("[REDACTED]", ev)

        with tempfile.TemporaryDirectory() as td:
            out = Path(td) / "r.json"
            p = write_json_report(report, out)
            self.assertTrue(p.exists())
            loaded = json.loads(p.read_text(encoding="utf-8"))
            self.assertEqual(loaded["schema_version"], "1.0")
            self.assertIn("findings", loaded)

    def test_render_text_report(self):
        findings = [make_finding(id="X", title="X", category="c", severity=Severity.INFO, status=Status.PASS, summary="ok")]
        report = build_report(findings=findings, target={"hostname": "h", "os": "Linux"})
        text = render_text_report(report)
        self.assertIn("ServerGuard Security Report", text)
        self.assertIn("PASS", text)


if __name__ == "__main__":
    unittest.main()
