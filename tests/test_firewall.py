from __future__ import annotations

import unittest
from unittest import mock

from modules.firewall import audit_firewall


class TestFirewall(unittest.TestCase):
    @mock.patch("modules.firewall.run_command")
    @mock.patch("modules.firewall.command_exists")
    def test_inactive_firewall(self, m_exists, m_run):
        m_exists.return_value = True
        m_run.return_value = mock.Mock(ok=True, stdout="Status: inactive\n", stderr="")
        data, findings = audit_firewall({"firewall": {"allow_ports": [22]}}, timeout=5)
        f = next(x for x in findings if x.id == "FW-001")
        self.assertEqual(f.status.value, "FAIL")

    @mock.patch("modules.firewall.run_command")
    @mock.patch("modules.firewall.command_exists")
    def test_active_deny_default(self, m_exists, m_run):
        m_exists.return_value = True
        m_run.return_value = mock.Mock(
            ok=True,
            stdout="Status: active\nDefault: deny (incoming), allow (outgoing), disabled (routed)\n\nTo\n--\n22/tcp ALLOW IN Anywhere\n",
            stderr="",
        )
        data, findings = audit_firewall({"firewall": {"allow_ports": [22]}}, timeout=5)
        fw = next(x for x in findings if x.id == "FW-001")
        default = next(x for x in findings if x.id == "FW-002")
        self.assertEqual(fw.status.value, "PASS")
        self.assertEqual(default.status.value, "PASS")

    @mock.patch("modules.firewall.run_command")
    @mock.patch("modules.firewall.command_exists")
    def test_ufw_missing(self, m_exists, m_run):
        m_exists.return_value = False
        data, findings = audit_firewall({"firewall": {"allow_ports": [22]}}, timeout=5)
        self.assertEqual(findings[-1].status.value, "UNKNOWN")


if __name__ == "__main__":
    unittest.main()
