#!/usr/bin/env python3
from __future__ import annotations

"""ServerGuard CLI entry point."""

import argparse
import json
import os
import sys
from pathlib import Path
from typing import List, Optional

# Ensure local imports work when run as script
ROOT = Path(__file__).resolve().parent
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from core.scanner import Scanner
from core.reporting import render_text_report, write_json_report, default_report_path
from core.remediation import plan_firewall, plan_ssh_hardening, execute_actions, backup_file
from core.config import load_config


def _add_common_args(p: argparse.ArgumentParser) -> None:
    p.add_argument("--config", default="config/settings.yaml", help="Path to config YAML/JSON file")
    p.add_argument("--json", action="store_true", help="Print JSON report to stdout")
    p.add_argument("--output", "-o", help="Write JSON report to this path")
    p.add_argument("--quiet", action="store_true", help="Reduce console output")


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(
        prog="serverguard",
        description="ServerGuard - defensive Linux server security auditing and hardening toolkit (read-only by default).",
    )
    sub = parser.add_subparsers(dest="command", required=True)

    scan = sub.add_parser("scan", help="Run a full security scan (read-only)")
    _add_common_args(scan)

    for name, cats, help_text in [
        ("system", ["system"], "Show system information"),
        ("users", ["accounts"], "Audit local users and privilege memberships"),
        ("ports", ["ports", "network"], "Show listening ports and exposure review"),
        ("ssh", ["ssh"], "Audit SSH configuration"),
        ("firewall", ["firewall"], "Audit firewall status"),
        ("intrusion", ["intrusion", "fail2ban"], "Review auth/fail2ban intrusion signals"),
        ("monitor", ["monitoring"], "Show system health and monitoring signals"),
    ]:
        p = sub.add_parser(name, help=help_text)
        _add_common_args(p)
        p.set_defaults(categories=cats)

    report = sub.add_parser("report", help="Run scan and save report")
    _add_common_args(report)
    report.add_argument("--format", choices=["json", "text"], default="json", help="Report output format")

    harden = sub.add_parser("harden", help="Show or apply safe remediation plans (requires confirmation)")
    harden.add_argument("target", choices=["ssh", "firewall"], help="Hardening target")
    harden.add_argument("--config", default="config/settings.yaml")
    harden.add_argument("--dry-run", action="store_true", help="Show planned actions without executing")
    harden.add_argument("--apply", action="store_true", help="Execute actions (still asks for confirmation per action)")
    harden.add_argument("--yes", action="store_true", help="Assume yes for confirmations (use with caution)")
    harden.add_argument("--backup", action="store_true", help="Backup relevant config before planning/execution where supported")

    return parser


def _run_scan(args: argparse.Namespace, categories: Optional[List[str]] = None) -> int:
    scanner = Scanner(config_path=args.config)
    cats = categories or getattr(args, "categories", None)
    report_obj = scanner.scan(categories=cats)
    out_path = None
    if getattr(args, "output", None):
        out_path = write_json_report(report_obj, args.output)
    else:
        # always save a timestamped report for traceability
        out_path = write_json_report(report_obj, default_report_path(scanner.config["reporting"]["output_dir"]))

    if args.json:
        print(json.dumps(report_obj, indent=2, ensure_ascii=False))
    elif not args.quiet:
        print(render_text_report(report_obj))
        print(f"\nJSON report saved to: {out_path}")
    else:
        print(out_path)
    return 0


def _confirm(prompt: str) -> bool:
    try:
        ans = input(prompt)
    except EOFError:
        return False
    return ans.strip().lower() in {"y", "yes"}


def _run_harden(args: argparse.Namespace) -> int:
    config = load_config(args.config)
    if args.target == "ssh":
        actions = plan_ssh_hardening(config)
        if args.backup:
            cfg_path = config.get("ssh", {}).get("config_path", "/etc/ssh/sshd_config")
            bdir = config.get("ssh", {}).get("backup_dir", "reports/ssh_backups")
            result = backup_file(cfg_path, bdir)
            print(json.dumps({"backup": result}, indent=2))
        # hard safety note
        print("SAFETY: ServerGuard will NOT disable SSH password auth automatically.")
        print("SAFETY: Confirm key-based login in a separate session before changing PasswordAuthentication.")
    else:
        actions = plan_firewall(config)
        print("SAFETY: Firewall changes can lock you out. Ensure SSH allow rule exists before enabling UFW.")

    dry_run = True
    if args.apply:
        dry_run = False
    if not args.apply and not args.dry_run:
        # default to dry-run
        dry_run = True

    results = execute_actions(actions, dry_run=dry_run, assume_yes=args.yes, confirm=_confirm)
    print(json.dumps({"target": args.target, "dry_run": dry_run, "results": results}, indent=2))
    if not args.apply:
        print("\nNo changes applied. Re-run with --apply to execute (confirmation required).")
    return 0


def main(argv: Optional[List[str]] = None) -> int:
    parser = build_parser()
    args = parser.parse_args(argv)

    try:
        if args.command == "scan":
            return _run_scan(args, categories=None)
        if args.command == "report":
            # report defaults to JSON file; can print text
            scanner = Scanner(config_path=args.config)
            report_obj = scanner.scan()
            out = Path(args.output) if args.output else default_report_path(scanner.config["reporting"]["output_dir"])
            if args.format == "text":
                out = out.with_suffix(".txt")
                out.parent.mkdir(parents=True, exist_ok=True)
                out.write_text(render_text_report(report_obj) + "\n", encoding="utf-8")
            else:
                write_json_report(report_obj, out)
            if args.json:
                print(json.dumps(report_obj, indent=2, ensure_ascii=False))
            else:
                print(render_text_report(report_obj))
                print(f"\nReport saved to: {out}")
            return 0
        if args.command == "harden":
            return _run_harden(args)
        # category commands
        cats = getattr(args, "categories", None)
        return _run_scan(args, categories=cats)
    except KeyboardInterrupt:
        print("Interrupted.", file=sys.stderr)
        return 130
    except Exception as e:
        print(f"Error: {e}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
