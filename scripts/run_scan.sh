#!/usr/bin/env bash
set -euo pipefail

# Read-only ServerGuard scan
# Usage: ./scripts/run_scan.sh [output.json]

OUTPUT="${1:-reports/scan-$(date -u +%Y%m%dT%H%M%SZ).json}"
python3 serverguard.py scan --output "$OUTPUT"
echo "Report written to $OUTPUT"
