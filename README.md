# ServerGuard

ServerGuard is a beginner-friendly, defensive Linux server security auditing and hardening toolkit built with Python. It inspects a Linux host (Ubuntu-focused), reports security weaknesses in plain language, assigns transparent risk scores, and provides safe remediation guidance.

> **Safe by default:** ServerGuard starts with read-only audits. Remediation actions are planned, require explicit confirmation, support dry-run mode, and avoid dangerous automatic changes.

## What Problem ServerGuard Solves

New administrators often inherit Linux servers without knowing:
- which services are exposed,
- whether SSH is safely configured,
- whether a firewall is active,
- whether updates or intrusion signals are being missed.

ServerGuard gives a structured, repeatable security check with actionable recommendations and a JSON report you can keep for audits.

## Why Server Security Matters

A Linux server may host applications, data, APIs, and credentials. Common risks include:
- brute-force SSH attacks on weak/password-based logins,
- unintended exposed ports/services,
- missing firewall rules,
- over-privileged accounts,
- unpatched packages,
- weak file permissions.

ServerGuard helps you *see* these issues early. It does **not** guarantee security.

## Features

- **Read-only security scan** (default)
- **System reconnaissance:** OS/kernel/hostname/Python/user/uptime
- **Account audit:** UID 0 accounts, sudo/wheel members, root shell review
- **Network/ports audit:** listening ports, unexpected exposure, bind review
- **SSH audit:** uses `sshd -T` (effective config) when available; checks root/password/pubkey settings
- **Firewall audit:** UFW installed/active/default policy/SSH rule detection
- **Fail2ban audit:** installation/service/jail visibility
- **Update audit:** safe `apt-get -s upgrade` simulation (no system changes)
- **Permissions audit:** sensitive file modes and scoped world-writable scan
- **Monitoring snapshot:** CPU/load, memory, disk usage thresholds
- **Intrusion signals:** auth log heuristics for failed/successful logins (no auto-blocking)
- **Reporting:** JSON + human-readable terminal summary
- **Scoring:** transparent score (0-100), grade, severity/status counts
- **Safe remediation planning:** dry-run, confirmation prompts, backup helper, SSH lockout warnings
- **WSL-aware:** notes where WSL differs from a production VPS

## Technology Stack

- Python 3.10+ (standard library first)
- Optional: `PyYAML` (config parsing; built-in fallback parser included)
- Linux/Ubuntu 24.04 target
- UFW, OpenSSH, Fail2ban, auditd/systemd (inspected when present)
- `unittest` for automated tests
- JSON reports

## Architecture

```mermaid
flowchart TD
    A[CLI: serverguard.py] --> B[Core Scanner]
    B --> C[Config Loader]
    B --> D[Audit Modules]
    D --> D1[system]
    D --> D2[accounts]
    D --> D3[network/ports]
    D --> D4[ssh]
    D --> D5[firewall]
    D --> D6[fail2ban]
    D --> D7[updates]
    D --> D8[permissions]
    D --> D9[monitoring]
    D --> D10[intrusion]
    D --> E[Findings]
    E --> F[Security Score]
    E --> G[Report Builder]
    F --> G
    G --> H[Terminal Summary]
    G --> I[JSON Report]
    A --> J[Remediation Planner]
    J --> K[Dry-run / Confirmed Execution]
    K --> L[Safe Command Runner]
```

## Project Structure

```text
serverguard/
├── serverguard.py
├── README.md
├── LICENSE
├── CHANGELOG.md
├── requirements.txt
├── pyproject.toml
├── .gitignore
├── .env.example
├── config/
│   └── settings.yaml
├── core/
│   ├── __init__.py
│   ├── auditor.py
│   ├── config.py
│   ├── logger.py
│   ├── models.py
│   ├── remediation.py
│   ├── reporting.py
│   ├── scanner.py
│   ├── security_score.py
│   └── utils.py
├── modules/
│   ├── __init__.py
│   ├── accounts.py
│   ├── fail2ban.py
│   ├── firewall.py
│   ├── intrusion.py
│   ├── monitoring.py
│   ├── network.py
│   ├── permissions.py
│   ├── ports.py
│   ├── ssh.py
│   ├── system.py
│   └── updates.py
├── tests/
│   ├── __init__.py
│   ├── test_accounts.py
│   ├── test_config.py
│   ├── test_firewall.py
│   ├── test_network.py
│   ├── test_remediation.py
│   ├── test_reporting.py
│   ├── test_security_score.py
│   ├── test_ssh.py
│   └── test_system.py
├── docs/
│   ├── ARCHITECTURE.md
│   ├── FIREWALL_SECURITY.md
│   ├── GETTING_STARTED.md
│   ├── INSTALLATION.md
│   ├── INTRUSION_DETECTION.md
│   ├── MONITORING.md
│   ├── PRODUCTION_DEPLOYMENT.md
│   ├── SECURITY_AUDITING.md
│   ├── SERVER_HARDENING.md
│   ├── SSH_SECURITY.md
│   ├── TESTING.md
│   ├── TROUBLESHOOTING.md
│   └── WSL_GUIDE.md
├── reports/
│   ├── .gitkeep
│   └── sample-report.json
├── logs/
│   └── .gitkeep
└── scripts/
    ├── backup_config.sh
    ├── install.sh
    └── run_scan.sh
```

## System Requirements

- Ubuntu 24.04 (recommended) or similar Linux distro
- Python 3.10+
- Optional tools for richer audits: `ss`, `ip`, `ufw`, `sshd`, `systemctl`, `fail2ban-client`, `apt-get`
- Works in WSL2 for learning (with limitations; see [docs/WSL_GUIDE.md](docs/WSL_GUIDE.md))

## Installation

### 1. Clone/copy project

```bash
cd /path/to/serverguard
```

### 2. Create a virtual environment

```bash
python3 -m venv .venv
source .venv/bin/activate
```

### 3. Install dependencies

```bash
python -m pip install --upgrade pip
python -m pip install -r requirements.txt
```

Or use the helper script:

```bash
bash scripts/install.sh
```

## WSL 2 Setup (Windows 11)

1. Open PowerShell:
   ```powershell
   wsl --install -d Ubuntu-24.04
   ```
2. Open Ubuntu from Start Menu or PowerShell:
   ```powershell
   wsl -d Ubuntu-24.04
   ```
3. Verify Ubuntu:
   ```bash
   lsb_release -a
   cat /etc/os-release
   ```
4. Check Python:
   ```bash
   python3 --version
   ```
5. Access your project in WSL (example):
   ```bash
   cd /mnt/c/Users/<you>/Documents/securing\ a\ server
   ```

See the full guide: [docs/WSL_GUIDE.md](docs/WSL_GUIDE.md).

## How to Run ServerGuard

Run from the project directory:

```bash
python3 serverguard.py --help
```

### CLI Commands (with examples)

```bash
# Full read-only scan (saves timestamped JSON report in reports/)
python3 serverguard.py scan

# Scan and save to a specific file
python3 serverguard.py scan --output reports/my-audit.json

# Scan and print JSON to stdout
python3 serverguard.py scan --json

# System information only
python3 serverguard.py system

# Listening ports and exposure review
python3 serverguard.py ports

# Local users / privileged groups / UID 0 check
python3 serverguard.py users

# SSH configuration audit
python3 serverguard.py ssh

# Firewall (UFW) audit
python3 serverguard.py firewall

# Intrusion/auth-log signals + fail2ban checks
python3 serverguard.py intrusion

# Monitoring snapshot (CPU/load, memory, disk)
python3 serverguard.py monitor

# Generate report (json or text)
python3 serverguard.py report --format json --output reports/audit.json
python3 serverguard.py report --format text --output reports/audit.txt

# Safe remediation planning (dry-run by default)
python3 serverguard.py harden ssh --dry-run
python3 serverguard.py harden firewall --dry-run

# Apply remediation actions (asks for confirmation per action)
python3 serverguard.py harden firewall --apply

# Create a backup before SSH hardening plan
python3 serverguard.py harden ssh --backup --dry-run
```

## How to Interpret Scan Results

Each finding includes:
- **ID**: stable identifier (e.g., `SSH-001`)
- **Severity**: `CRITICAL`, `HIGH`, `MEDIUM`, `LOW`, `INFO`
- **Status**: `PASS`, `FAIL`, `REVIEW`, `UNKNOWN`
- **Summary**: what was observed
- **Recommendation**: safe next step
- **Evidence/Details**: supporting data (redacted when sensitive)

### Status meanings
- `PASS`: check met the expected secure condition.
- `FAIL`: risky/missing configuration detected.
- `REVIEW`: needs human judgment (may be legitimate).
- `UNKNOWN`: could not determine (missing tool/file/permission/environment).

## Severity Classification

| Severity | Meaning | Example |
|---|---|---|
| CRITICAL | Immediate high-impact risk | Extra UID 0 account, empty SSH passwords allowed |
| HIGH | Serious exposure/risk | Firewall inactive, root SSH login enabled |
| MEDIUM | Important hardening gap | Password auth enabled, Fail2ban missing |
| LOW | Minor hygiene/visibility issue | Unable to read a non-critical metric |
| INFO | Informational/pass context | SSH public key auth enabled |

## Security Score Methodology

ServerGuard calculates a transparent score:

- Start at **100**
- Subtract for `FAIL` by severity:
  - CRITICAL = 20
  - HIGH = 10
  - MEDIUM = 5
  - LOW = 2
  - INFO = 0
- Subtract half-weight for `REVIEW` (rounded, minimum 1 when applicable)
- Subtract 1 per `UNKNOWN` (capped at 10)
- Clamp final score to 0-100

Grades: `A` (90+), `B` (75-89), `C` (60-74), `D` (40-59), `F` (<40).

**Important:** The score is an indicator of detected issues only. It is **not** a guarantee of security and does not replace penetration testing, monitoring, patch management, or incident response.

## Reports

Reports are saved as JSON in `reports/` by default.

```bash
python3 serverguard.py scan --output reports/audit.json
cat reports/audit.json
```

A sample report is included: `reports/sample-report.json` (clearly marked as sample in metadata).

## Running Tests

```bash
python3 -m unittest discover -s tests -p "test_*.py" -v
```

The tests mock system commands and file reads where needed. They do **not** modify your host configuration.

## Common Errors and Fixes

- **`ufw: command not found` / UNKNOWN firewall**: Install UFW (`sudo apt install ufw`) or run on Ubuntu server.
- **SSH checks UNKNOWN**: `sshd` not installed or permission denied. Install OpenSSH server or run with appropriate privileges.
- **`Permission denied` reading logs**: run with `sudo` for read-only checks that need protected logs (e.g., `/var/log/auth.log`).
- **No auth log in WSL**: expected in some WSL setups; check `journalctl` or use a real Ubuntu VM/VPS.
- **`systemctl` unavailable**: common in WSL without systemd; ServerGuard reports UNKNOWN/REVIEW instead of crashing.
- **YAML config error**: ensure `config/settings.yaml` is valid; ServerGuard falls back to defaults when possible.

## Security Limitations

- Not a vulnerability scanner or malware scanner.
- No exploit detection or network intrusion prevention.
- Log analysis is heuristic and may miss or mislabel events.
- Package/update checks are best-effort and depend on local package index freshness.
- WSL results may differ from production Linux servers.
- A PASS does not mean "secure"; it means the specific check passed.

## Production Deployment Considerations

- Run on the target host (not only in WSL).
- Use least-privilege read-only access for audits where possible.
- Store reports securely; they may contain sensitive system metadata.
- Review and tune `config/settings.yaml` allowlists.
- Test SSH key login in a separate session before any SSH auth changes.
- Apply firewall changes only after confirming management ports.
- Integrate scans into scheduled audits (cron/systemd timer) and central log/report storage.

## Future Development Roadmap

- HTML/PDF report export
- CIS benchmark profile mapping
- Auditd rule checks
- Docker/container host checks
- Systemd timer/cron integration
- Signed report artifacts
- More distro/package-manager support

## Ethical and Legal Usage Policy

ServerGuard is for **defensive** use on systems you own or are explicitly authorized to administer. Do not use it to scan, probe, or harden systems without permission. Follow local laws, organizational policies, and responsible disclosure practices.

## License

MIT - see [LICENSE](LICENSE).
