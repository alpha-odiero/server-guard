from __future__ import annotations

import unittest
from unittest import mock

from core.remediation import RemediationAction, execute_actions, plan_firewall


class TestRemediation(unittest.TestCase):
    def test_dry_run_does_not_execute(self):
        actions = [RemediationAction(id="x", title="x", description="d", risk="low", command=["ufw", "status"])]
        with mock.patch("core.remediation.run_command") as m_run:
            res = execute_actions(actions, dry_run=True, assume_yes=True)
        m_run.assert_not_called()
        self.assertEqual(res[0]["status"], "planned")
        self.assertFalse(res[0]["executed"])

    def test_requires_confirmation(self):
        actions = [RemediationAction(id="x", title="x", description="d", risk="low", command=["ufw", "status"], requires_confirmation=True)]
        with mock.patch("core.remediation.run_command") as m_run:
            res = execute_actions(actions, dry_run=False, assume_yes=False, confirm=lambda p: False)
        m_run.assert_not_called()
        self.assertEqual(res[0]["status"], "skipped")

    @mock.patch("core.remediation.command_exists", return_value=True)
    @mock.patch("core.remediation.run_command")
    def test_executes_when_confirmed(self, m_run, m_exists):
        m_run.return_value = mock.Mock(ok=True, returncode=0, stdout="ok", stderr="")
        actions = [RemediationAction(id="x", title="x", description="d", risk="low", command=["ufw", "status"], requires_confirmation=True)]
        res = execute_actions(actions, dry_run=False, assume_yes=False, confirm=lambda p: True)
        m_run.assert_called_once()
        self.assertTrue(res[0]["executed"])
        self.assertEqual(res[0]["status"], "ok")

    def test_plan_firewall_includes_ssh_first(self):
        actions = plan_firewall({"firewall": {"allow_ports": [22]}})
        self.assertEqual(actions[0].id, "ufw-allow-ssh")
        self.assertEqual(actions[1].id, "ufw-enable")


if __name__ == "__main__":
    unittest.main()
