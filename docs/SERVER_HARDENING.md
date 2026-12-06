# Server Hardening Guide

Server hardening is the process of reducing risk by making secure configuration choices.

## Core Principles
- **Least privilege:** give users/services only the access they need.
- **Minimize attack surface:** disable/close unused services and ports.
- **Defense in depth:** combine SSH hardening, firewall, updates, logging.
- **Verify changes:** re-scan after each fix.

## Safe Hardening Workflow
1. Run read-only audit: `python3 serverguard.py scan`
2. Review CRITICAL/HIGH findings.
3. Backup configs before changes (`scripts/backup_config.sh` or `harden ssh --backup`).
4. Apply one change at a time.
5. Validate service/config (`sshd -t`, `ufw status`).
6. Re-run ServerGuard scan.

## What ServerGuard Can Do Now
- Audit SSH, firewall, accounts, permissions, updates, fail2ban, ports.
- Generate remediation plans (`--dry-run`).
- Execute selected safe actions only with confirmation.

## What Requires Manual Admin Care
- Disabling SSH password auth (must confirm key login in another session first).
- Enabling firewall on remote hosts (must allow SSH first).
- User account removal / privilege changes.
- Applying updates in production maintenance windows.

## Common Linux Commands
```bash
# Check sudo users
getent group sudo

# Check listening ports
sudo ss -tulpen

# Check config permissions
ls -l /etc/ssh/sshd_config /etc/passwd /etc/group

# Simulate upgrades (no changes)
apt-get -s upgrade
```

## Safety Checklist Before Any Remote Change
- [ ] Have console/out-of-band access (VPS console)
- [ ] Confirm current SSH port
- [ ] Confirm sudo/admin alternative user exists
- [ ] Backup config
- [ ] Test in second SSH session
- [ ] Keep rollback command ready
