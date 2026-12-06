# SSH Security Guide

## Why SSH Security Matters
SSH gives remote admin access. Attackers commonly scan for SSH and attempt brute-force or credential-stuffing attacks.

## Key Settings ServerGuard Checks

| Setting | Safer Value | Why |
|---|---|---|
| `PermitRootLogin` | `no` (or `prohibit-password` in controlled cases) | Reduces direct root attack surface |
| `PasswordAuthentication` | `no` (after key setup) | Keys resist brute force better than passwords |
| `PubkeyAuthentication` | `yes` | Enables key-based login |
| `PermitEmptyPasswords` | `no` | Blocks empty-password logins |

## Inspect Effective SSH Config
```bash
sudo sshd -T | grep -E 'permitrootlogin|passwordauthentication|pubkeyauthentication|permitemptypasswords|maxauthtries'
```

Why `sshd -T`? It shows effective settings including defaults/includes, which is more reliable than only reading one file.

## Safe SSH Key Workflow (Before Disabling Passwords)
1. Generate key on your client:
   ```bash
   ssh-keygen -t ed25519 -C "you@laptop"
   ```
2. Copy key to server:
   ```bash
   ssh-copy-id user@server-ip
   ```
3. Test login in a **new terminal/session**:
   ```bash
   ssh user@server-ip
   ```
4. Only after success, consider disabling password auth.

## Safe Config Change Procedure
```bash
# Backup
sudo cp -a /etc/ssh/sshd_config /etc/ssh/sshd_config.bak.serverguard

# Edit (manual)
sudo nano /etc/ssh/sshd_config

# Validate syntax
sudo sshd -t

# Reload/restart (distro/service name may vary)
sudo systemctl reload ssh
# or: sudo systemctl restart sshd
```

## Rollback
```bash
sudo cp -a /etc/ssh/sshd_config.bak.serverguard /etc/ssh/sshd_config
sudo sshd -t && sudo systemctl reload ssh
```

## ServerGuard Behavior
- Audits SSH safely/read-only.
- Recommends changes but does **not** auto-disable password auth.
- Provides dry-run hardening plan:
  ```bash
  python3 serverguard.py harden ssh --dry-run
  ```
- Backup helper:
  ```bash
  python3 serverguard.py harden ssh --backup --dry-run
  ```
