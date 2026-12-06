from __future__ import annotations

import unittest
from unittest import mock

from modules.accounts import audit_accounts


class TestAccounts(unittest.TestCase):
    @mock.patch("modules.accounts.run_command")
    @mock.patch("modules.accounts._parse_group")
    @mock.patch("modules.accounts._parse_passwd")
    def test_detects_extra_uid0(self, m_passwd, m_group, m_run):
        m_passwd.return_value = [
            {"name": "root", "uid": 0, "gid": 0, "gecos": "", "home": "/root", "shell": "/bin/bash"},
            {"name": "toor", "uid": 0, "gid": 0, "gecos": "", "home": "/root", "shell": "/bin/bash"},
            {"name": "alice", "uid": 1000, "gid": 1000, "gecos": "", "home": "/home/alice", "shell": "/bin/bash"},
        ]
        m_group.return_value = [{"name": "sudo", "gid": 27, "members": ["alice"]}]
        m_run.return_value = mock.Mock(ok=False, stdout="", stderr="")
        data, findings = audit_accounts()
        self.assertIn("toor", data["uid0_accounts"])
        f = next(x for x in findings if x.id == "ACCT-001")
        self.assertEqual(f.status.value, "FAIL")
        self.assertEqual(f.severity.value, "CRITICAL")

    @mock.patch("modules.accounts.run_command")
    @mock.patch("modules.accounts._parse_group")
    @mock.patch("modules.accounts._parse_passwd")
    def test_pass_when_only_root_uid0(self, m_passwd, m_group, m_run):
        m_passwd.return_value = [
            {"name": "root", "uid": 0, "gid": 0, "gecos": "", "home": "/root", "shell": "/usr/sbin/nologin"},
        ]
        m_group.return_value = [{"name": "sudo", "gid": 27, "members": []}]
        m_run.return_value = mock.Mock(ok=True, stdout="sudo:x:27:alice\n", stderr="")
        data, findings = audit_accounts()
        self.assertEqual(data["uid0_accounts"], ["root"])
        f = next(x for x in findings if x.id == "ACCT-001")
        self.assertEqual(f.status.value, "PASS")

    @mock.patch("modules.accounts.run_command")
    @mock.patch("modules.accounts._parse_group")
    @mock.patch("modules.accounts._parse_passwd")
    def test_unknown_when_no_passwd(self, m_passwd, m_group, m_run):
        m_passwd.return_value = []
        m_group.return_value = []
        m_run.return_value = mock.Mock(ok=False, stdout="", stderr="")
        data, findings = audit_accounts()
        self.assertEqual(findings[0].status.value, "UNKNOWN")


if __name__ == "__main__":
    unittest.main()
