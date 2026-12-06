from __future__ import annotations

import unittest
from unittest import mock
from pathlib import Path

from modules.ssh import audit_ssh


class TestSSH(unittest.TestCase):
    @mock.patch("modules.ssh.run_command")
    @mock.patch("modules.ssh.command_exists")
    def test_detects_weak_settings(self, m_exists, m_run):
        m_exists.return_value = True
        m_run.return_value = mock.Mock(
            ok=True,
            stdout="permitrootlogin yes\npasswordauthentication yes\npubkeyauthentication yes\npermitemptypasswords no\n",
            stderr="",
        )
        data, findings = audit_ssh({"ssh": {"config_path": "/etc/ssh/sshd_config"}}, timeout=5)
        self.assertEqual(data["source"], "sshd -T")
        root = next(f for f in findings if f.id == "SSH-001")
        pw = next(f for f in findings if f.id == "SSH-002")
        self.assertEqual(root.status.value, "FAIL")
        self.assertEqual(pw.status.value, "REVIEW")

    @mock.patch("modules.ssh.run_command")
    @mock.patch("modules.ssh.command_exists")
    def test_pass_when_hardened(self, m_exists, m_run):
        m_exists.return_value = True
        m_run.return_value = mock.Mock(
            ok=True,
            stdout="permitrootlogin no\npasswordauthentication no\npubkeyauthentication yes\npermitemptypasswords no\n",
            stderr="",
        )
        data, findings = audit_ssh({"ssh": {"config_path": "/etc/ssh/sshd_config"}}, timeout=5)
        root = next(f for f in findings if f.id == "SSH-001")
        pw = next(f for f in findings if f.id == "SSH-002")
        pka = next(f for f in findings if f.id == "SSH-003")
        self.assertEqual(root.status.value, "PASS")
        self.assertEqual(pw.status.value, "PASS")
        self.assertEqual(pka.status.value, "PASS")

    @mock.patch("modules.ssh.run_command")
    @mock.patch("modules.ssh.command_exists")
    def test_unknown_when_missing(self, m_exists, m_run):
        m_exists.return_value = False
        m_run.return_value = mock.Mock(ok=False, stdout="", stderr="")
        data, findings = audit_ssh({"ssh": {"config_path": "/nope/sshd_config"}}, timeout=5)
        self.assertIn(findings[0].status.value, {"UNKNOWN", "REVIEW"})


if __name__ == "__main__":
    unittest.main()
