# Getting Started with ServerGuard

This guide is for beginners who have never secured a Linux server. It explains the core concepts and shows how to use ServerGuard safely.

## 1. What Is a Linux Server?

**Simple explanation:** A Linux server is a computer running Linux that provides services to other computers (websites, APIs, databases, SSH access, etc.).  
**Why it matters:** Servers are often reachable over networks, so weak settings can be attacked remotely.  
**Command:**
```bash
uname -a
```
**What output means:** Shows kernel name, hostname, kernel version, architecture. This tells you what system you are on.  
**How ServerGuard uses it:** `modules/system.py` collects OS/kernel/hostname to identify the target in reports.  
**Exercise:** Run `python3 serverguard.py system` and find your kernel version in the output/report.

## 2. What Server Hardening Means

**Simple explanation:** Hardening means reducing unnecessary risk by configuring a system securely (least privilege, minimal exposure, strong auth, updates).  
**Why it matters:** Default settings are often convenient, not maximally secure.  
**Command:**
```bash
ss -tulpen
```
**What output means:** Lists listening network ports and processes. Every listening port is a possible entry point.  
**How ServerGuard uses it:** `modules/network.py`/`modules/ports.py` collect listening ports and flag unexpected ones.  
**Exercise:** Run `python3 serverguard.py ports` and identify which ports are listening.

## 3. What SSH Is

**Simple explanation:** SSH (Secure Shell) is a secure way to log into and manage a remote Linux server over a network.  
**Why it matters:** SSH is a common attack target. Weak SSH settings can allow unauthorized access.  
**Command:**
```bash
sudo sshd -T | grep -E 'permitrootlogin|passwordauthentication|pubkeyauthentication'
```
**What output means:** Shows the *effective* SSH server settings (after includes/matches).  
**How ServerGuard uses it:** `modules/ssh.py` prefers `sshd -T` to audit real SSH behavior.  
**Exercise:** Run `python3 serverguard.py ssh` and review the SSH findings.

## 4. What a Firewall Does

**Simple explanation:** A firewall controls which network connections are allowed in or out.  
**Why it matters:** It reduces exposure by blocking unwanted inbound traffic.  
**Command:**
```bash
sudo ufw status verbose
```
**What output means:** Shows whether UFW is active, default policies, and rules.  
**How ServerGuard uses it:** `modules/firewall.py` checks UFW status, default incoming policy, and SSH rule presence.  
**Exercise:** Run `python3 serverguard.py firewall`. If inactive, read the recommendation but do not enable blindly.

## 5. What an Open Port Means

**Simple explanation:** An open/listening port means a program is waiting for network connections on that port.  
**Why it matters:** Unneeded open ports increase attack surface.  
**Command:**
```bash
sudo ss -lntup
```
**What output means:** `-l` listening, `-n` numeric, `-t` TCP, `-u` UDP, `-p` process. Shows port and owning process.  
**How ServerGuard uses it:** Flags ports not in your configured allowlist (`config/settings.yaml`).  
**Exercise:** Add an expected port to `config/settings.yaml` under `scan.allowed_ports` and rerun the scan.

## 6. What Brute-Force Attacks Are

**Simple explanation:** A brute-force attack tries many passwords/logins until one works.  
**Why it matters:** Internet-facing SSH servers commonly receive automated login attempts.  
**Command:**
```bash
sudo grep "Failed password" /var/log/auth.log | tail -n 20
```
**What output means:** Recent failed SSH password attempts (user/IP/time depending on log format).  
**How ServerGuard uses it:** `modules/intrusion.py` counts failed/success auth patterns and highlights suspicious bursts for review.  
**Exercise:** Run `python3 serverguard.py intrusion` and inspect failed login counts.

## 7. What Privileged Users Are

**Simple explanation:** Privileged users can perform administrative actions (e.g., via `sudo` or UID 0).  
**Why it matters:** Too many admins or unknown UID 0 accounts increase risk.  
**Command:**
```bash
getent group sudo
awk -F: '$3 == 0 {print $1}' /etc/passwd
```
**What output means:** First shows sudo group members; second shows accounts with UID 0 (should normally be only `root`).  
**How ServerGuard uses it:** `modules/accounts.py` audits UID 0 and sudo/wheel/admin memberships.  
**Exercise:** Run `python3 serverguard.py users` and confirm only root has UID 0.

## 8. What Fail2ban Does

**Simple explanation:** Fail2ban monitors logs for repeated failures and can temporarily ban offending IPs.  
**Why it matters:** It reduces brute-force noise and risk.  
**Command:**
```bash
sudo fail2ban-client status sshd
```
**What output means:** Shows jail status and banned IP counts (if jail exists).  
**How ServerGuard uses it:** `modules/fail2ban.py` checks install/service/jail visibility.  
**Exercise:** Run `python3 serverguard.py intrusion` and see Fail2ban findings.

## 9. What System Logs Are

**Simple explanation:** Logs are text records of system and service events (logins, errors, sudo use, service changes).  
**Why it matters:** Logs provide evidence during troubleshooting and incident response.  
**Command:**
```bash
sudo journalctl -u ssh --since "1 hour ago" --no-pager
```
**What output means:** Recent SSH service logs from systemd journal.  
**How ServerGuard uses it:** Reads configured auth logs (read-only) for suspicious patterns.  
**Exercise:** Compare `journalctl` output with `reports/*.json` intrusion section.

## 10. What Security Auditing Means

**Simple explanation:** A security audit checks current configuration against good practices and reports gaps.  
**Why it matters:** You can't fix what you can't see. Audits create a baseline.  
**Command:**
```bash
python3 serverguard.py scan --output reports/my-first-scan.json
```
**What output means:** Terminal summary + JSON report with findings, severity, status, and score.  
**How ServerGuard uses it:** `core/scanner.py` orchestrates modules, scoring, and reporting.  
**Exercise:** Run a scan, open the JSON report, and pick one HIGH finding to remediate safely.

## Safe Next Steps

1. Run a read-only scan.
2. Fix the highest-risk findings first.
3. Re-run scan after each change.
4. Never apply SSH/firewall changes without a rollback plan and remote access confirmation.
5. Read: [SSH_SECURITY.md](SSH_SECURITY.md), [FIREWALL_SECURITY.md](FIREWALL_SECURITY.md), [WSL_GUIDE.md](WSL_GUIDE.md).
