#!/usr/bin/env python3
"""Print a compact shortlist from the resource catalogue for an agent to choose from.

Standard library only. Reads the bundled data/resources.json, falling back to
the published copy when the skill is installed without the repository.

    python3 shortlist.py --stage ui-systems-and-tokens --pricing free,open-source
    python3 shortlist.py --mcp --query figma
"""

from __future__ import annotations

import argparse
import json
import sys
import urllib.request
from pathlib import Path

LOCAL_DATA = Path(__file__).resolve().parents[2] / "data" / "resources.json"
REMOTE_DATA = "https://abd-rahmane.github.io/ai-uiux-design-resources/data/resources.json"
FETCH_TIMEOUT_SECONDS = 20
SEARCH_FIELDS = ("name", "category", "best_for", "caveat", "license")


def load_catalogue() -> list[dict]:
    if LOCAL_DATA.is_file():
        return json.loads(LOCAL_DATA.read_text(encoding="utf-8"))
    with urllib.request.urlopen(REMOTE_DATA, timeout=FETCH_TIMEOUT_SECONDS) as response:
        return json.load(response)


def matches(entry: dict, args: argparse.Namespace) -> bool:
    if entry.get("status") != "active" or entry.get("link_status") == "dead":
        return False
    if args.stage and entry.get("stage") != args.stage:
        return False
    if args.pricing and entry.get("pricing") not in args.pricing.split(","):
        return False
    if args.mcp and not entry.get("mcp_support"):
        return False
    text = " ".join(str(entry.get(field, "")) for field in SEARCH_FIELDS).lower()
    return all(word in text for word in args.query.lower().split())


def describe(entry: dict) -> str:
    mcp = "mcp" if entry.get("mcp_support") else "no-mcp"
    head = f"[{entry['id']}] {entry['name']} | {entry['stage']} | {entry['category']} | {entry['pricing']} | {mcp}"
    return f"{head}\n  url: {entry['url']}\n  best for: {entry['best_for']}\n  watch out for: {entry['caveat']}"


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    parser.add_argument("--stage", default="", help="lifecycle stage key")
    parser.add_argument("--pricing", default="", help="comma-separated: free,freemium,paid,open-source")
    parser.add_argument("--mcp", action="store_true", help="only resources with an MCP server")
    parser.add_argument("--query", default="", help="words that must all appear in the entry")
    args = parser.parse_args()
    try:
        catalogue = load_catalogue()
    except (OSError, ValueError) as exc:
        print(f"Could not load the catalogue: {exc}", file=sys.stderr)
        return 1
    selected = [entry for entry in catalogue if matches(entry, args)]
    print(f"{len(selected)} of {len(catalogue)} resources match\n")
    print("\n\n".join(describe(entry) for entry in selected))
    return 0


if __name__ == "__main__":
    sys.exit(main())
