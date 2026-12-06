# Troubleshooting

## `python3: command not found`
Install Python:
```bash
sudo apt update && sudo apt install -y python3 python3-venv python3-pip
```

## `ModuleNotFoundError` for project imports
Run from project root:
```bash
cd /path/to/serverguard
python3 serverguard.py --help
```

## UFW status unknown / permission issue
Try:
```bash
sudo ufw status verbose
sudo python3 serverguard.py firewall
```
(Only use sudo for scans when you trust the code and need privileged read access.)

## `sshd -T` fails
Possible causes:
- OpenSSH server not installed
- insufficient permissions
- config syntax error

Check:
```bash
which sshd
sudo sshd -t
```

## No `/var/log/auth.log`
Common on WSL/minimal images. Use journalctl:
```bash
sudo journalctl -u ssh --no-pager | tail -n 50
```
Update `config/settings.yaml` log paths if needed.

## systemctl not available
Common in WSL without systemd. ServerGuard will return UNKNOWN/REVIEW for systemd-dependent checks.

## Scan shows many UNKNOWN findings
This usually means tools/files are missing or permissions are limited. It's a visibility issue, not proof of safety.

## JSON report not created
- Check output path exists/permissions
- Ensure `--output` ends with `.json` or a writable path
- Try default output:
```bash
python3 serverguard.py scan
```

## Firewall/SSH lockout fear
Good instinct. Do not apply remote firewall/SSH changes without:
- backup
- second SSH session
- console access
- dry-run plan
