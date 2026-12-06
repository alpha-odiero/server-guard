# Intrusion Detection Guide (Beginner)

## What "Intrusion Detection" Means Here
ServerGuard performs lightweight, defensive checks for signs of suspicious authentication activity. It is **not** a full IDS/SIEM.

## What ServerGuard Checks
- Fail2ban installation/service/jail status
- Authentication log patterns (failed/successful logins, sudo events)
- Repeated failed login bursts (heuristic)

## Useful Commands
```bash
# Failed SSH attempts (Ubuntu)
sudo grep "Failed password" /var/log/auth.log | tail -n 50

# Successful SSH logins
sudo grep "Accepted " /var/log/auth.log | tail -n 50

# Fail2ban sshd jail status
sudo fail2ban-client status sshd

# SSH service logs via journalctl
sudo journalctl -u ssh --since "today" --no-pager
```

## How to Interpret Results
- A few failed logins can be normal internet noise on public servers.
- Large bursts or unknown usernames/IPs deserve review.
- Successful logins should match expected users/times/sources.
- `UNKNOWN` often means logs are not accessible (permissions/WSL differences).

## Safe Response Tips
- Do not auto-block based only on one ambiguous log line.
- Confirm Fail2ban is active and SSH is hardened.
- Use key-based SSH auth and disable root SSH login.
- Investigate unknown successful logins immediately.

## Limitations
- Heuristic parsing (not perfect).
- Log locations vary by distro/environment.
- No real-time alerting or correlation engine.
