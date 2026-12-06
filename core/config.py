from __future__ import annotations

"""Configuration loading with safe defaults and optional YAML support."""

from pathlib import Path
from typing import Any, Dict, List, Tuple
import json
import re

DEFAULT_CONFIG: Dict[str, Any] = {
    "app": {"name": "ServerGuard", "version": "1.0.0", "environment": "auto", "safe_mode": True},
    "reporting": {
        "output_dir": "reports",
        "default_format": "json",
        "include_command_evidence": True,
        "redact_patterns": ["PASSWORD", "SECRET", "TOKEN", "PRIVATE KEY"],
    },
    "logging": {"level": "INFO", "directory": "logs", "file_name": "serverguard.log"},
    "scan": {
        "allowed_ports": [22],
        "sensitive_paths": ["/etc/ssh/sshd_config", "/etc/passwd", "/etc/group", "/etc/sudoers", "/etc/fstab"],
        "world_writable_scan_paths": ["/etc", "/usr/local/bin", "/usr/local/sbin"],
        "max_world_writable_results": 50,
        "command_timeout_seconds": 10,
    },
    "ssh": {"config_path": "/etc/ssh/sshd_config", "backup_dir": "reports/ssh_backups", "enforce_safe_checks": True},
    "firewall": {"tool": "ufw", "allow_ports": [22], "require_confirmation": True, "require_ssh_check_before_enable": True},
    "intrusion": {
        "auth_log_paths": ["/var/log/auth.log"],
        "fail2ban_log_paths": ["/var/log/fail2ban.log"],
        "suspicious_event_limit": 50,
        "failed_login_threshold": 5,
    },
    "monitoring": {"cpu_warn_percent": 85, "memory_warn_percent": 85, "disk_warn_percent": 90},
}


def _deep_merge(base: Dict[str, Any], override: Dict[str, Any]) -> Dict[str, Any]:
    out = dict(base)
    for k, v in override.items():
        if isinstance(v, dict) and isinstance(out.get(k), dict):
            out[k] = _deep_merge(out[k], v)
        else:
            out[k] = v
    return out


def _parse_scalar(value: str) -> Any:
    v = value.strip()
    if v.startswith('"') and v.endswith('"'):
        return v[1:-1]
    if v.startswith("'") and v.endswith("'"):
        return v[1:-1]
    low = v.lower()
    if low == "true":
        return True
    if low == "false":
        return False
    if low in {"null", "none", "~"}:
        return None
    if re.fullmatch(r"-?\d+", v):
        return int(v)
    if v.startswith("[") and v.endswith("]"):
        inner = v[1:-1].strip()
        if not inner:
            return []
        return [_parse_scalar(p) for p in inner.split(",")]
    return v


def _minimal_yaml_load(text: str) -> Dict[str, Any]:
    """Parse the limited YAML subset used by config/settings.yaml (no PyYAML dependency required)."""
    try:
        import yaml  # type: ignore

        data = yaml.safe_load(text) or {}
        if not isinstance(data, dict):
            raise ValueError("Config root must be a mapping")
        return data
    except Exception:
        pass

    root: Dict[str, Any] = {}
    stack: List[Tuple[int, Any]] = [(-1, root)]
    lines = text.splitlines()
    i = 0
    while i < len(lines):
        raw = lines[i].rstrip("\n")
        i += 1
        if not raw.strip() or raw.lstrip().startswith("#"):
            continue
        indent = len(raw) - len(raw.lstrip(" "))
        content = raw.strip()

        while len(stack) > 1 and indent <= stack[-1][0]:
            stack.pop()
        parent = stack[-1][1]

        if content.startswith("- "):
            if not isinstance(parent, list):
                raise ValueError(f"List item without list parent: {content}")
            parent.append(_parse_scalar(content[2:].strip()))
            continue

        if ":" not in content:
            raise ValueError(f"Unsupported line: {content}")
        key, rest = content.split(":", 1)
        key = key.strip()
        rest = rest.strip()
        if not isinstance(parent, dict):
            raise ValueError(f"Mapping entry in non-dict context: {content}")

        if rest == "":
            j = i
            next_is_list = False
            next_indent = None
            while j < len(lines):
                nxt = lines[j].rstrip("\n")
                j += 1
                if not nxt.strip() or nxt.lstrip().startswith("#"):
                    continue
                next_indent = len(nxt) - len(nxt.lstrip(" "))
                next_is_list = nxt.strip().startswith("- ")
                break
            container: Any = [] if (next_is_list and (next_indent or 0) > indent) else {}
            parent[key] = container
            stack.append((indent, container))
        else:
            parent[key] = _parse_scalar(rest)
    return root


def load_config(path: str | Path = "config/settings.yaml") -> Dict[str, Any]:
    cfg_path = Path(path)
    if not cfg_path.exists():
        return dict(DEFAULT_CONFIG)
    text = cfg_path.read_text(encoding="utf-8")
    loaded: Dict[str, Any] = {}
    try:
        loaded = _minimal_yaml_load(text)
    except Exception:
        try:
            loaded = json.loads(text)
        except Exception:
            loaded = {}
    if not isinstance(loaded, dict):
        loaded = {}
    merged = _deep_merge(DEFAULT_CONFIG, loaded)
    for section, key in [("scan", "allowed_ports"), ("scan", "sensitive_paths"), ("scan", "world_writable_scan_paths"),
                         ("reporting", "redact_patterns"), ("firewall", "allow_ports"), ("intrusion", "auth_log_paths"), ("intrusion", "fail2ban_log_paths")]:
        if not isinstance(merged.get(section, {}).get(key), list):
            merged[section][key] = DEFAULT_CONFIG[section][key]
    return merged
