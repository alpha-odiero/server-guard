#!/usr/bin/env bash
set -euo pipefail

# ServerGuard install helper (Ubuntu/Debian)
# This script explains actions and uses safe package installs.

echo "ServerGuard installer (safe mode)"
echo "This will: create a Python venv and install Python deps from requirements.txt."
echo "It will NOT modify firewall/SSH settings."

if ! command -v python3 >/dev/null 2>&1; then
  echo "python3 not found. Install with: sudo apt update && sudo apt install -y python3 python3-venv python3-pip"
  exit 1
fi

python3 -m venv .venv
. .venv/bin/activate
python -m pip install --upgrade pip
python -m pip install -r requirements.txt

echo "Optional system tools (install manually as needed):"
echo "  sudo apt install -y openssh-server ufw fail2ban auditd"
echo "Done. Activate with: source .venv/bin/activate"
