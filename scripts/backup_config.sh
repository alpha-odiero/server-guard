#!/usr/bin/env bash
set -euo pipefail

# Backup a config file safely with timestamp.
# Usage: ./scripts/backup_config.sh /etc/ssh/sshd_config [backup_dir]

SRC="${1:-}"
DEST_DIR="${2:-reports/backups}"

if [[ -z "$SRC" ]]; then
  echo "Usage: $0 <file-to-backup> [backup_dir]" >&2
  exit 2
fi

if [[ ! -f "$SRC" ]]; then
  echo "Source file not found: $SRC" >&2
  exit 1
fi

mkdir -p "$DEST_DIR"
TS="$(date -u +%Y%m%dT%H%M%SZ)"
BASE="$(basename "$SRC")"
DEST="$DEST_DIR/${BASE}.${TS}.bak"
cp -a "$SRC" "$DEST"
echo "Backup created: $DEST"
