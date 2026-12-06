from __future__ import annotations

"""SSH configuration auditing."""

from pathlib import Path
from typing import Any, Dict, List, Tuple
import re

from core.models import Finding, Severity, Status, make_finding
from core.utils import run_command, command_exists


def _parse_sshd_config(text: str) -> Dict[str, str]:
    # simple key/value parse; last value wins for repeated simple directives
    out: Dict[str, str] = {}
    for raw in text.splitlines():
        line = raw.strip()
        if not line or line.startswith("#"):
            continue
        # remove inline comments (simple)
        line = line.split("#", 1)[0].strip()
        if not line:
            continue
        parts = re.split(r"\s+", line, maxsplit=1)
        if len(parts) == 2:
            out[parts[0].lower()] = parts[1].strip()
    return out


def _parse_sshd_t_output(text: str) -> Dict[str, str]:
    out: Dict[str, str] = {}
    for raw in text.splitlines():
        line = raw.strip()
        if not line:
            continue
        parts = re.split(r"\s+", line, maxsplit=1)
        if len(parts) == 2:
            out[parts[0].lower()] = parts[1].strip()
    return out


def audit_ssh(config: Dict[str, Any], timeout: int = 10) -> Tuple[Dict[str, Any], List[Finding]]:
    ssh_cfg_path = Path(config.get("ssh", {}).get("config_path", "/etc/ssh/sshd_config"))
    data: Dict[str, Any] = {
        "config_path": str(ssh_cfg_path),
        "config_exists": ssh_cfg_path.exists(),
        "sshd_installed": command_exists("sshd") or Path("/usr/sbin/sshd").exists(),
        "effective": {},
        "config_file_values": {},
        "source": None,
    }
    findings: List[Finding] = []

    if not data["sshd_installed"] and not data["config_exists"]:
        findings.append(make_finding(
            id="SSH-000",
            title="OpenSSH server not detected",
            category="ssh",
            severity=Severity.INFO,
            status=Status.UNKNOWN,
            summary="sshd binary/config not found. SSH hardening checks may not apply to this host.",
            details=data,
            recommendation="If this is a server that should accept SSH, install and configure OpenSSH server. If not, no action needed.",
        ))
        return data, findings

    # Prefer sshd -T for effective config
    sshd_cmd = "sshd" if command_exists("sshd") else ("/usr/sbin/sshd" if Path("/usr/sbin/sshd").exists() else None)
    effective: Dict[str, str] = {}
    if sshd_cmd:
        res = run_command([sshd_cmd, "-T"], timeout=timeout)
        if res.ok:
            effective = _parse_sshd_t_output(res.stdout)
            data["source"] = "sshd -T"
        else:
            data["sshd_t_error"] = res.stderr.strip() or res.stdout.strip()
    if not effective and ssh_cfg_path.exists():
        effective = _parse_sshd_config(ssh_cfg_path.read_text(encoding="utf-8", errors="ignore"))
        data["source"] = "sshd_config (fallback parse)"
    data["effective"] = {k: effective.get(k) for k in [
        "permitrootlogin", "passwordauthentication", "pubkeyauthentication", "permitemptypasswords",
        "x11forwarding", "maxauthtries", "port", "challengeresponseauthentication", "kbdinteractiveauthentication"
    ] if k in effective}
    if ssh_cfg_path.exists():
        data["config_file_values"] = _parse_sshd_config(ssh_cfg_path.read_text(encoding="utf-8", errors="ignore"))

    if not effective:
        findings.append(make_finding(
            id="SSH-000",
            title="SSH configuration could not be read",
            category="ssh",
            severity=Severity.LOW,
            status=Status.UNKNOWN,
            summary="Could not obtain effective SSH configuration (sshd -T failed and config not readable).",
            details=data,
            recommendation="Run with appropriate permissions and ensure OpenSSH server is installed.",
        ))
        return data, findings

    def get(key: str) -> str:
        return str(effective.get(key, "")).lower()

    # PermitRootLogin
    prl = get("permitrootlogin")
    if prl in {"no"}:
        findings.append(make_finding(
            id="SSH-001",
            title="Root SSH login disabled",
            category="ssh",
            severity=Severity.INFO,
            status=Status.PASS,
            summary="PermitRootLogin is set to no.",
            details={"permitrootlogin": prl},
            recommendation="Keep direct root SSH login disabled; use named users with sudo.",
        ))
    elif prl in {"prohibit-password", "without-password"}:
        findings.append(make_finding(
            id="SSH-001",
            title="Root SSH login restricted to keys",
            category="ssh",
            severity=Severity.LOW,
            status=Status.REVIEW,
            summary=f"PermitRootLogin is '{prl}' (password disabled for root, key login may still be allowed).",
            details={"permitrootlogin": prl},
            recommendation="Prefer 'no' for PermitRootLogin unless a controlled break-glass key workflow is required.",
        ))
    elif prl in {"yes"}:
        findings.append(make_finding(
            id="SSH-001",
            title="Root SSH login enabled",
            category="ssh",
            severity=Severity.HIGH,
            status=Status.FAIL,
            summary="PermitRootLogin is yes; direct root login increases brute-force and accountability risk.",
            details={"permitrootlogin": prl},
            recommendation="Set PermitRootLogin no after confirming sudo-capable admin access.",
            remediation="Edit /etc/ssh/sshd_config (or drop-in), set 'PermitRootLogin no', validate with 'sshd -t', then reload sshd.",
        ))
    else:
        findings.append(make_finding(
            id="SSH-001",
            title="Root SSH login setting unclear",
            category="ssh",
            severity=Severity.LOW,
            status=Status.UNKNOWN,
            summary=f"PermitRootLogin value was not recognized: '{prl or 'missing'}'.",
            details={"permitrootlogin": prl},
            recommendation="Inspect sshd effective config with 'sshd -T | grep permitrootlogin'.",
        ))

    # PasswordAuthentication
    pa = get("passwordauthentication")
    if pa == "no":
        findings.append(make_finding(
            id="SSH-002",
            title="SSH password authentication disabled",
            category="ssh",
            severity=Severity.INFO,
            status=Status.PASS,
            summary="PasswordAuthentication is disabled (key-based auth expected).",
            details={"passwordauthentication": pa},
            recommendation="Ensure SSH key access works before keeping this disabled.",
        ))
    elif pa == "yes":
        findings.append(make_finding(
            id="SSH-002",
            title="SSH password authentication enabled",
            category="ssh",
            severity=Severity.MEDIUM,
            status=Status.REVIEW,
            summary="PasswordAuthentication is enabled; passwords are more susceptible to brute-force/stuffing than keys.",
            details={"passwordauthentication": pa},
            recommendation="Prefer SSH keys. Before disabling passwords: create key, test login in a second session, then disable PasswordAuthentication.",
            remediation="Only after key login is confirmed: set 'PasswordAuthentication no', validate with 'sshd -t', reload sshd.",
        ))
    else:
        findings.append(make_finding(
            id="SSH-002",
            title="SSH password authentication setting unclear",
            category="ssh",
            severity=Severity.LOW,
            status=Status.UNKNOWN,
            summary=f"PasswordAuthentication value was not recognized: '{pa or 'missing'}'.",
            details={"passwordauthentication": pa},
            recommendation="Inspect with 'sshd -T | grep passwordauthentication'.",
        ))

    # PubkeyAuthentication
    pka = get("pubkeyauthentication")
    if pka == "yes":
        findings.append(make_finding(
            id="SSH-003",
            title="SSH public key authentication enabled",
            category="ssh",
            severity=Severity.INFO,
            status=Status.PASS,
            summary="PubkeyAuthentication is enabled.",
            details={"pubkeyauthentication": pka},
            recommendation="Use strong key types (ed25519) and protect private keys.",
        ))
    elif pka == "no":
        findings.append(make_finding(
            id="SSH-003",
            title="SSH public key authentication disabled",
            category="ssh",
            severity=Severity.MEDIUM,
            status=Status.REVIEW,
            summary="PubkeyAuthentication is disabled; this may force password use.",
            details={"pubkeyauthentication": pka},
            recommendation="Enable PubkeyAuthentication and use SSH keys for admin access.",
        ))
    else:
        findings.append(make_finding(
            id="SSH-003",
            title="SSH public key authentication setting unclear",
            category="ssh",
            severity=Severity.LOW,
            status=Status.UNKNOWN,
            summary=f"PubkeyAuthentication value was not recognized: '{pka or 'missing'}'.",
            details={"pubkeyauthentication": pka},
            recommendation="Inspect with 'sshd -T | grep pubkeyauthentication'.",
        ))

    # Empty passwords
    pep = get("permitemptypasswords")
    if pep == "no":
        findings.append(make_finding(
            id="SSH-004",
            title="Empty SSH passwords disallowed",
            category="ssh",
            severity=Severity.INFO,
            status=Status.PASS,
            summary="PermitEmptyPasswords is no.",
            details={"permitemptypasswords": pep},
            recommendation="Keep empty passwords disabled.",
        ))
    elif pep == "yes":
        findings.append(make_finding(
            id="SSH-004",
            title="Empty SSH passwords allowed",
            category="ssh",
            severity=Severity.CRITICAL,
            status=Status.FAIL,
            summary="PermitEmptyPasswords is yes.",
            details={"permitemptypasswords": pep},
            recommendation="Set PermitEmptyPasswords no immediately.",
        ))

    return data, findings
