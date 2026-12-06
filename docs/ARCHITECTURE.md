# Architecture

## Overview
ServerGuard is a modular Python CLI application. The CLI parses commands, the scanner orchestrates audits, modules collect/check data, and the reporting layer produces JSON and terminal summaries.

## Components

- `serverguard.py` - CLI entry point and command routing.
- `core/config.py` - loads defaults + YAML config (with safe fallback parser).
- `core/utils.py` - safe subprocess execution (`shell=False`, timeout, arg lists).
- `core/models.py` - Finding/Severity/Status models.
- `core/scanner.py` - orchestrates module runs and builds report.
- `core/security_score.py` - transparent scoring.
- `core/reporting.py` - JSON/text report rendering, redaction, file output.
- `core/remediation.py` - dry-run remediation plans and confirmed execution.
- `core/logger.py` - logging setup.
- `modules/*.py` - domain-specific audit collectors.

## Data Flow

1. User runs `python3 serverguard.py scan`.
2. CLI loads config and creates `Scanner`.
3. Scanner detects environment (Linux/WSL).
4. Each selected module returns `(data, findings)`.
5. Findings are scored and assembled into a report.
6. Report is printed and saved as JSON.

## Design Principles

- **Read-only first:** audits do not alter system state.
- **Safe subprocesses:** no `shell=True`, timeouts, explicit args.
- **Graceful degradation:** missing commands/files produce `UNKNOWN`/`REVIEW` findings.
- **Beginner clarity:** findings include summary and recommendation.
- **Separation of concerns:** collection/audit logic is separate from CLI/output.
- **Testability:** command execution and file reads are mockable.

## Extension Points

Add a new module:
1. Create `modules/newcheck.py` with `audit_newcheck(config, timeout) -> (data, findings)`.
2. Register it in `core/scanner.py`.
3. Add CLI subcommand/category in `serverguard.py`.
4. Add tests under `tests/`.
5. Document behavior in `docs/`.
