from __future__ import annotations

"""Safe remediation planning/execution with confirmations and dry-run."""

from dataclasses import dataclass
from pathlib import Path
from typing import Any, Callable, Dict, List, Optional
import shutil
import datetime

from .utils import run_command, command_exists


@dataclass
class RemediationAction:
    id: str
    title: str
    description: str
    risk: str
    command: List[str]
    requires_root: bool = True
    requires_confirmation: bool = True
    safe_preview_only: bool = False


def _timestamp() -> str:
    return datetime.datetime.utcnow().strftime("%Y%m%dT%H%M%SZ")


def backup_file(path: str, backup_dir: str) -> Dict[str, Any]:
    src = Path(path)
    dest_dir = Path(backup_dir)
    dest_dir.mkdir(parents=True, exist_ok=True)
    if not src.exists():
        return {"ok": False, "error": f"Source file not found: {path}"}
    dest = dest_dir / f"{src.name}.{_timestamp()}.bak"
    shutil.copy2(src, dest)
    return {"ok": True, "backup_path": str(dest), "source": str(src)}


def plan_ssh_hardening(config: Dict[str, Any]) -> List[RemediationAction]:
    # We do NOT auto-apply; provide safe recommendations/actions.
    ssh_cfg = config.get("ssh", {}).get("config_path", "/etc/ssh/sshd_config")
    return [
        RemediationAction(
            id="ssh-backup",
            title="Backup SSH config",
            description=f"Create a timestamped backup of {ssh_cfg} before any change.",
            risk="low",
            command=["cp", "-a", ssh_cfg, f"{ssh_cfg}.bak.serverguard"],
            requires_root=True,
        ),
        RemediationAction(
            id="ssh-sshd-t",
            title="Validate SSH config syntax",
            description="Validate sshd configuration before restart.",
            risk="low",
            command=["sshd", "-t"],
            requires_root=True,
        ),
    ]


def plan_firewall(config: Dict[str, Any]) -> List[RemediationAction]:
    allow_ports = config.get("firewall", {}).get("allow_ports", [22])
    actions = [
        RemediationAction(
            id="ufw-allow-ssh",
            title="Allow SSH before enabling firewall",
            description="Ensures remote SSH access is allowed before firewall enablement.",
            risk="medium",
            command=["ufw", "allow", f"{allow_ports[0]}/tcp"] if allow_ports else ["ufw", "allow", "22/tcp"],
            requires_root=True,
        ),
        RemediationAction(
            id="ufw-enable",
            title="Enable UFW",
            description="Enable firewall only after SSH/rules are verified. This can lock you out if misconfigured.",
            risk="high",
            command=["ufw", "--force", "enable"],
            requires_root=True,
        ),
    ]
    return actions


def execute_actions(
    actions: List[RemediationAction],
    *,
    dry_run: bool = True,
    assume_yes: bool = False,
    confirm: Optional[Callable[[str], bool]] = None,
    timeout: int = 15,
) -> List[Dict[str, Any]]:
    """Execute or preview remediation actions. Never runs without confirmation unless assume_yes and action allows."""
    results: List[Dict[str, Any]] = []
    confirmer = confirm or (lambda prompt: False)
    for action in actions:
        record: Dict[str, Any] = {
            "id": action.id,
            "title": action.title,
            "command": action.command,
            "dry_run": dry_run,
            "executed": False,
        }
        if dry_run:
            record["status"] = "planned"
            record["message"] = "Dry-run: command not executed."
            results.append(record)
            continue
        if action.requires_confirmation and not assume_yes:
            ok = confirmer(f"Execute '{action.title}'? Command: {' '.join(action.command)} [y/N]: ")
            if not ok:
                record["status"] = "skipped"
                record["message"] = "User did not confirm action."
                results.append(record)
                continue
        # execute
        if not command_exists(action.command[0]) and not Path(action.command[0]).exists():
            record["status"] = "unavailable"
            record["message"] = f"Command not found: {action.command[0]}"
            results.append(record)
            continue
        res = run_command(action.command, timeout=timeout)
        record["executed"] = True
        record["returncode"] = res.returncode
        record["stdout"] = res.stdout.strip()
        record["stderr"] = res.stderr.strip()
        record["status"] = "ok" if res.ok else "error"
        results.append(record)
    return results
