from __future__ import annotations

import unittest
from unittest import mock

from modules.ports import audit_ports


class TestNetworkPorts(unittest.TestCase):
    @mock.patch("modules.ports.collect_network_info")
    def test_unexpected_ports(self, m_net):
        m_net.return_value = {
            "listening_source": "ss -tulpen",
            "listening": [
                {"protocol": "tcp", "state": "LISTEN", "local_address": "0.0.0.0:22", "port": 22, "process": "sshd"},
                {"protocol": "tcp", "state": "LISTEN", "local_address": "0.0.0.0:8080", "port": 8080, "process": "python"},
            ],
        }
        data, findings = audit_ports({"scan": {"allowed_ports": [22]}}, timeout=5)
        self.assertEqual(data["unexpected_ports"], [8080])
        f = next(x for x in findings if x.id == "NET-001")
        self.assertEqual(f.status.value, "REVIEW")

    @mock.patch("modules.ports.collect_network_info")
    def test_unknown_when_unavailable(self, m_net):
        m_net.return_value = {"listening_source": "unavailable", "listening": []}
        data, findings = audit_ports({"scan": {"allowed_ports": [22]}}, timeout=5)
        self.assertEqual(findings[0].status.value, "UNKNOWN")

    @mock.patch("modules.ports.collect_network_info")
    def test_pass_when_only_allowed(self, m_net):
        m_net.return_value = {
            "listening_source": "ss -tulpen",
            "listening": [
                {"protocol": "tcp", "state": "LISTEN", "local_address": "127.0.0.1:22", "port": 22, "process": "sshd"},
            ],
        }
        data, findings = audit_ports({"scan": {"allowed_ports": [22]}}, timeout=5)
        f = next(x for x in findings if x.id == "NET-001")
        self.assertEqual(f.status.value, "PASS")


if __name__ == "__main__":
    unittest.main()
