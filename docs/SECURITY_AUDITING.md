# Security Auditing Guide

## What ServerGuard Audits

### System
- OS, kernel, hostname, Python version, current user.
- Commands: `uname -a`, `cat /etc/os-release`.
- Risk: unknown platform details make hardening decisions error-prone.

### Accounts & Privileges
- `/etc/passwd`, `/etc/group`, UID 0 accounts, sudo/wheel members.
- Commands: `getent group sudo`, `awk -F: '$3==0 {print $1}' /etc/passwd`.
- Risk: extra UID 0 or excessive sudo users increases compromise impact.

### Network / Ports
- Listening sockets and exposed services.
- Commands: `ss -tulpen`, `ip -br addr`.
- Risk: unnecessary exposed services increase attack surface.

### SSH
- Effective config via `sshd -T` (fallback: config parse).
- Checks: `PermitRootLogin`, `PasswordAuthentication`, `PubkeyAuthentication`, `PermitEmptyPasswords`.
- Risk: weak SSH settings enable brute force or unauthorized root access.

### Firewall
- UFW presence/status/default policy/rules.
- Command: `sudo ufw status verbose`.
- Risk: inactive/permissive firewall exposes services.

### Fail2ban / Intrusion
- Fail2ban install/service/jail, auth log failure patterns.
- Commands: `fail2ban-client status sshd`, `sudo grep "Failed password" /var/log/auth.log`.
- Risk: brute-force attempts may go unmitigated/unnoticed.

### Updates
- Safe simulation: `apt-get -s upgrade` (no changes).
- Risk: unpatched packages may contain known vulnerabilities.

### Permissions
- Sensitive file modes and scoped world-writable file search.
- Commands: `ls -l /etc/ssh/sshd_config`, `find /etc -xdev -type f -perm -0002`.
- Risk: writable sensitive files enable tampering/escalation.

### Monitoring
- CPU/load, memory, disk usage.
- Commands: `uptime`, `free -h`, `df -h`.
- Risk: resource exhaustion can cause outages and hide attacks.

## Interpreting Results
- Fix `FAIL` first (especially CRITICAL/HIGH).
- Review `REVIEW` items in context.
- Treat `UNKNOWN` as visibility gaps (permissions/tools/environment).

## Safe Audit Workflow
1. Run `scan`.
2. Save JSON report.
3. Prioritize by severity.
4. Apply one fix at a time.
5. Re-scan and compare.
