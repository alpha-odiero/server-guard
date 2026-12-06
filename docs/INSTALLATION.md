# Installation Guide

## Requirements
- Ubuntu 24.04 LTS (recommended) or compatible Linux
- Python 3.10+
- Optional system tools: `iproute2` (`ss`, `ip`), `ufw`, `openssh-server`, `fail2ban`, `systemd`

## Ubuntu / WSL Ubuntu Install

```bash
# 1) Update package index (review before installing)
sudo apt update

# 2) Install Python and venv support
sudo apt install -y python3 python3-venv python3-pip

# 3) Optional tools for full audits
sudo apt install -y iproute2 ufw openssh-server fail2ban

# 4) Create and activate virtual environment
python3 -m venv .venv
source .venv/bin/activate

# 5) Install Python dependencies
python -m pip install --upgrade pip
python -m pip install -r requirements.txt
```

## Verify Installation

```bash
python3 --version
python3 serverguard.py --help
python3 -m unittest discover -s tests -p "test_*.py" -v
```

## Windows 11 + WSL2 Notes
- Run ServerGuard inside the Ubuntu WSL shell for Linux checks.
- Install WSL: `wsl --install -d Ubuntu-24.04` (PowerShell as Admin).
- Some checks (systemd, ufw, auth logs) may be limited in WSL. See `docs/WSL_GUIDE.md`.

## Permissions
- Read-only scans work best with normal user + `sudo` for specific checks.
- Do not run as root unless necessary. If you do, understand the commands being run.
- Remediation actions (`harden --apply`) may require root and will prompt for confirmation.

## Configuration
Edit `config/settings.yaml` to set:
- allowed ports
- sensitive paths
- log paths
- monitoring thresholds
- report/log directories
