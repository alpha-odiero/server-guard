# Monitoring Guide

## Why Monitoring Matters
Monitoring tells you when a server is unhealthy or under abnormal load. Security issues (crypto-mining, brute-force, runaway processes) often show up as resource spikes.

## What ServerGuard Monitors (Snapshot)
- CPU/load estimate (from load average)
- Memory usage (`/proc/meminfo`)
- Disk usage (root filesystem)
- Basic context from ports/services/modules in full scan

## Commands to Learn
```bash
# Load / uptime
uptime

# CPU/process view
top

# Memory
free -h
cat /proc/meminfo | head

# Disk
df -h
du -sh /* 2>/dev/null | sort -h | tail

# Listening services
sudo ss -tulpen
```

## Understanding Output
- **Load average**: roughly how busy the system is; compare to CPU core count.
- **Memory used percent**: high sustained usage may cause swapping/slowness.
- **Disk used percent**: above 90% is risky; full disks break services/logging.

## ServerGuard Thresholds (configurable)
See `config/settings.yaml`:
```yaml
monitoring:
  cpu_warn_percent: 85
  memory_warn_percent: 85
  disk_warn_percent: 90
```

## Exercise
Run:
```bash
python3 serverguard.py monitor
```
Then compare with `uptime`, `free -h`, and `df -h`.
