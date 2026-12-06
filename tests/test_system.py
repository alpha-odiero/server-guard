from __future__ import annotations

import io
import os
import unittest
from unittest import mock

from core.utils import run_command, command_exists, CommandResult


class TestUtils(unittest.TestCase):
    def test_run_command_not_found(self):
        res = run_command(["definitely-not-a-real-cmd-xyz"])
        self.assertFalse(res.ok)
        self.assertTrue(res.not_found)
        self.assertEqual(res.returncode, 127)

    @mock.patch("core.utils.shutil.which", return_value="/usr/bin/echo")
    @mock.patch("core.utils.subprocess.run")
    def test_run_command_success(self, m_run, m_which):
        m_run.return_value = mock.Mock(returncode=0, stdout="hello\n", stderr="")
        res = run_command(["echo", "hello"], timeout=5)
        self.assertTrue(res.ok)
        self.assertEqual(res.stdout.strip(), "hello")
        m_run.assert_called_once()
        _, kwargs = m_run.call_args
        self.assertFalse(kwargs.get("shell"))
        self.assertEqual(kwargs.get("timeout"), 5)

    @mock.patch("core.utils.shutil.which", return_value="/usr/bin/sleep")
    @mock.patch("core.utils.subprocess.run")
    def test_run_command_timeout(self, m_run, m_which):
        import subprocess
        m_run.side_effect = subprocess.TimeoutExpired(cmd=["sleep", "2"], timeout=1, output="", stderr="")
        res = run_command(["sleep", "2"], timeout=1)
        self.assertFalse(res.ok)
        self.assertTrue(res.timed_out)
        self.assertEqual(res.returncode, 124)

    def test_run_command_empty(self):
        with self.assertRaises(ValueError):
            run_command([])

    def test_command_exists_false(self):
        self.assertFalse(command_exists("definitely-not-a-real-cmd-xyz"))


if __name__ == "__main__":
    unittest.main()
