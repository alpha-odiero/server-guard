from __future__ import annotations

"""Audit helpers - wraps scanner results for specific views."""

from typing import Any, Dict, List, Optional
from .scanner import Scanner


def run_audit(config_path: str = "config/settings.yaml", categories: Optional[List[str]] = None) -> Dict[str, Any]:
    return Scanner(config_path=config_path).scan(categories=categories)
