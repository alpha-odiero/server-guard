from __future__ import annotations

"""Safe command execution helpers."""

import shutil
import subprocess
from dataclasses import dataclass
from typing import List, Optional, Sequence


@dataclass
class CommandResult:
    command: List[str]
    returncode: int
    stdout: str
    stderr: str
    timed_out: bool = False
    not_found: bool = False

    @property
    def ok(self) -> bool:
        return self.returncode == 0 and not self.timed_out and not self.not_found

    def combined(self) -> str:
        out = (self.stdout or "").strip()
        err = (self.stderr or "").strip()
        if out and err:
            return f"{out}\n{err}"
        return out or err


def command_exists(name: str) -> bool:
    return shutil.which(name) is not None


def run_command(
    command: Sequence[str],
    *,
    timeout: int = 10,
    cwd: Optional[str] = None,
    input_text: Optional[str] = None,
) -> CommandResult:
    """Run a command safely without a shell."""
    cmd = [str(c) for c in command]
    if not cmd:
        raise ValueError("command must not be empty")
    if not command_exists(cmd[0]):
        # Still allow absolute paths that exist but not on PATH
        from pathlib import Path

        if not (Path(cmd[0]).is_file()):
            return CommandResult(cmd, 127, "", f"Command not found: {cmd[0]}", not_found=True)
    try:
        proc = subprocess.run(
            cmd,
            cwd=cwd,
            input=input_text,
            capture_output=True,
            text=True,
            timeout=timeout,
            shell=False,
            check=False,
        )
        return CommandResult(cmd, proc.returncode, proc.stdout or "", proc.stderr or "")
    except subprocess.TimeoutExpired as e:
        stdout = e.stdout if isinstance(e.stdout, str) else (e.stdout.decode(errors="replace") if e.stdout else "")
        stderr = e.stderr if isinstance(e.stderr, str) else (e.stderr.decode(errors="replace") if e.stderr else "")
        msg = stderr.strip()
        timeout_msg = f"Command timed out after {timeout}s"
        return CommandResult(cmd, 124, stdout, f"{msg}\n{timeout_msg}".strip(), timed_out=True)
    except FileNotFoundError:
        return CommandResult(cmd, 127, "", f"Command not found: {cmd[0]}", not_found=True)
    except OSError as e:
        return CommandResult(cmd, 1, "", f"OS error running command: {e}")
