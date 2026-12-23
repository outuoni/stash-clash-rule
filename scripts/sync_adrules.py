#!/usr/bin/env python3
"""Sync adrules + AdGuardSDNSFilter into Stash/Clash payload rule sets."""
import datetime
import os
import urllib.request

UA = (
    "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) "
    "AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1"
)

SOURCES = [
    (
        "https://adrules.top/adrules.list",
        "rule/split/partA/adrules.rule",
        "adrules 广告拦截",
        50000,
    ),
    (
        "https://raw.githubusercontent.com/outuoni/loon-rule/main/rule/AdGuardSDNSFilter.lsr",
        "rule/split/partA/AdGuardSDNSFilter.rule",
        "AdGuardSDNS 广告拦截",
        50000,
    ),
]


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=120) as resp:
        return resp.read().decode("utf-8", "ignore")


def parse_rules(text):
    rules = []
    for line in text.splitlines():
        line = line.strip()
        if not line or line.startswith("#"):
            continue
        rules.append(line)
    return list(dict.fromkeys(rules))


def render(name, rules, today):
    head = (
        f"# {name}\n\n"
        "# Stash/Clash 规则集，引用时自选策略\n\n"
        f"# 规则数 {len(rules)}\n\n"
        f"# 同步日期 {today}\n\n"
        "payload:\n\n"
    )
    body = "\n\n".join(f"  - {r}" for r in rules)
    return head + body + "\n"


def main():
    today = datetime.date.today().isoformat()
    for url, path, name, min_count in SOURCES:
        rules = parse_rules(fetch(url))
        assert len(rules) > min_count, (path, len(rules))
        content = render(name, rules, today)
        os.makedirs(os.path.dirname(path), exist_ok=True)
        old = None
        if os.path.exists(path):
            with open(path, encoding="utf-8") as f:
                old = f.read()
        # Compare ignoring the sync-date line so unchanged rules don't churn.
        def strip_date(s):
            return "\n".join(
                l for l in (s or "").splitlines() if not l.startswith("# 同步日期")
            )

        if strip_date(old) == strip_date(content):
            print(f"{path}: unchanged ({len(rules)} rules)")
            continue
        with open(path, "w", encoding="utf-8") as f:
            f.write(content)
        print(f"{path}: wrote {len(rules)} rules")


if __name__ == "__main__":
    main()
