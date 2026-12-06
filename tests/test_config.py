from __future__ import annotations

import tempfile
import unittest
from pathlib import Path

from core.config import load_config, DEFAULT_CONFIG


class TestConfig(unittest.TestCase):
    def test_load_defaults_when_missing(self):
        cfg = load_config("nope.yaml")
        self.assertEqual(cfg["app"]["name"], "ServerGuard")
        self.assertIn(22, cfg["scan"]["allowed_ports"])

    def test_load_yaml_subset(self):
        text = """
app:
  name: "ServerGuard"
  environment: "wsl"
scan:
  allowed_ports:
    - 22
    - 80
"""
        with tempfile.TemporaryDirectory() as td:
            p = Path(td) / "settings.yaml"
            p.write_text(text, encoding="utf-8")
            cfg = load_config(p)
        self.assertEqual(cfg["app"]["environment"], "wsl")
        self.assertEqual(cfg["scan"]["allowed_ports"], [22, 80])
        # merged default remains
        self.assertEqual(cfg["firewall"]["tool"], "ufw")


if __name__ == "__main__":
    unittest.main()
