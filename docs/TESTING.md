# Testing Guide

## Test Philosophy
ServerGuard tests are defensive and host-safe:
- no real firewall/SSH/system config changes
- system commands are mocked
- temp files are used for report/config tests

## Run Tests

```bash
python3 -m unittest discover -s tests -p "test_*.py" -v
```

## What Is Covered

- `test_system.py` - safe command runner behavior (missing command, timeout, success)
- `test_accounts.py` - UID 0 and sudo membership checks
- `test_network.py` - port parsing/audit behavior
- `test_ssh.py` - SSH effective-config parsing and severity/status mapping
- `test_firewall.py` - UFW inactive/active/missing cases
- `test_reporting.py` - JSON report structure, redaction, text rendering
- `test_security_score.py` - scoring/grade logic
- `test_remediation.py` - dry-run and confirmation enforcement
- `test_config.py` - config defaults and YAML subset parsing

## Adding Tests
1. Add a `tests/test_<module>.py` file.
2. Mock `run_command`, file reads, and environment-specific functions.
3. Test PASS/FAIL/REVIEW/UNKNOWN paths.
4. Run full suite.

## Manual Smoke Checks (Read-Only)

```bash
python3 serverguard.py --help
python3 serverguard.py scan --output reports/manual-scan.json
python3 serverguard.py ssh
python3 serverguard.py firewall
```

## Before Release
- All tests pass
- `python -m py_compile` passes
- CLI help works
- Sample report JSON is valid
- Docs match actual command names/options
