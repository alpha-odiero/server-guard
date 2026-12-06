# Firewall Security Guide (UFW)

## What a Firewall Does
A firewall filters network traffic. On servers, it should usually deny unsolicited inbound traffic and allow only required services (like SSH).

## Check UFW Status
```bash
sudo ufw status verbose
```
Meaning:
- `Status: active/inactive`
- Default policies (incoming/outgoing)
- Rules (allowed/denied ports)

## Safe UFW Setup (Remote SSH Server)

**Warning:** Enabling a firewall incorrectly can lock you out of SSH.

1. Confirm SSH port (default 22):
   ```bash
   sudo ss -tulpen | grep ssh
   ```
2. Allow SSH first:
   ```bash
   sudo ufw allow 22/tcp
   ```
3. Set sensible defaults:
   ```bash
   sudo ufw default deny incoming
   sudo ufw default allow outgoing
   ```
4. Review rules:
   ```bash
   sudo ufw status verbose
   ```
5. Enable only after verification:
   ```bash
   sudo ufw enable
   ```

## ServerGuard Firewall Checks
- Detects UFW installation.
- Reads active/inactive state.
- Checks default incoming policy.
- Looks for SSH allow rule.

## ServerGuard Safe Remediation
```bash
# Plan only (no changes)
python3 serverguard.py harden firewall --dry-run

# Apply with per-action confirmation
python3 serverguard.py harden firewall --apply
```

ServerGuard plans `allow SSH` before `enable UFW`, but you must still verify the correct SSH port and access path.

## WSL Note
WSL networking differs from a VPS. Windows Firewall and WSL modes also affect exposure. Treat WSL firewall results as learning/practice, then validate on real Linux hosts.
