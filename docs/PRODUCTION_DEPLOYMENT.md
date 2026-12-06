# Production Deployment Considerations

## Before Using on a Real Server
- Use a non-production/staging host first.
- Ensure you have out-of-band console access (cloud provider console).
- Confirm backups/snapshots exist.
- Review `config/settings.yaml` (especially allowed ports and SSH port).

## Secure Operations
- Run scans as a least-privileged user; use `sudo` only when needed for read-only visibility.
- Protect `reports/` and `logs/` (may contain host metadata).
- Do not expose reports publicly.
- Rotate and retain reports for audit history.

## Change Management for Hardening
- Never batch risky changes.
- For SSH: test key login in a second session before disabling passwords.
- For firewall: allow management port before enabling UFW.
- Validate after every change:
  ```bash
  sudo sshd -t
  sudo ufw status verbose
  python3 serverguard.py scan --output reports/post-change.json
  ```

## Scheduling Audits
Use cron/systemd timer to run read-only scans periodically (example cron):
```bash
# Every day at 02:00 (adjust paths)
0 2 * * * cd /opt/serverguard && /usr/bin/python3 serverguard.py scan --output /opt/serverguard/reports/daily-$(date +\%F).json --quiet
```

## WSL vs Production
Do not treat WSL scan results as production validation. WSL can differ in networking, systemd, logs, and exposed services.

## Incident/Response Notes
- ServerGuard is an audit tool, not an EDR/SIEM.
- Integrate with centralized logging, alerting, and patch management.
- Investigate REVIEW/FAIL findings with human context.
