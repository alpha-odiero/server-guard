# WSL Guide (Windows 11 + WSL2 + Ubuntu 24.04)

## Open Ubuntu from PowerShell

```powershell
# Install Ubuntu 24.04 (if needed)
wsl --install -d Ubuntu-24.04

# Start Ubuntu
wsl -d Ubuntu-24.04

# List installed distros
wsl -l -v
```

## Verify Ubuntu Version

Inside Ubuntu:
```bash
lsb_release -a
cat /etc/os-release
uname -a
```
You should see Ubuntu 24.04.

## Check Python

```bash
python3 --version
which python3
```
If missing:
```bash
sudo apt update
sudo apt install -y python3 python3-venv python3-pip
```

## Access Your Windows Project in WSL

Your Windows `C:` drive is mounted under `/mnt/c`.
```bash
cd /mnt/c/Users/<your-user>/Documents/securing\ a\ server
ls
```

## WSL Networking Basics

Check interfaces and addresses:
```bash
ip -br addr
ip route
```
In WSL2, networking is virtualized/NATed. The IP may change across restarts.

## systemd in WSL

Some WSL setups do not enable systemd by default. Check:
```bash
ps -p 1 -o comm=
systemctl --version
```
If `systemctl` is unavailable or degraded, ServerGuard will mark systemd-dependent checks as UNKNOWN/REVIEW.

To enable systemd (optional) in WSL:
```bash
sudo nano /etc/wsl.conf
```
Add:
```ini
[boot]
systemd=true
```
Then in PowerShell:
```powershell
wsl --shutdown
```
Reopen Ubuntu.

## Windows Firewall vs WSL Firewall

- **Windows Firewall** controls Windows host traffic.
- **UFW inside WSL** controls Linux firewall rules inside WSL (and behavior may not represent a public VPS).
- A port "open" in WSL is not necessarily exposed to the internet.

## Why WSL Is Not a Public VPS

- Different networking (NAT/virtual adapters)
- Different service management defaults
- Possibly no systemd/log files
- Not exposed the same way as a cloud VM
- Host firewall (Windows) and cloud firewall layers differ

Use WSL for learning and development. Validate hardening on a real Ubuntu VPS/VM before production use.
