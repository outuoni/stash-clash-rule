#!/usr/bin/env python3
"""一次性同步脚本：抓取规则索引页，下载全部规则集，生成自建仓库内容。

在 GitHub Actions (ubuntu) 仓库根目录运行：python3 scripts/sync_rules.py
成功后删除自身。
"""
import html as html_mod
import os
import random
import re
import sys
import time
import urllib.error
import urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed

INDEX_URL = "https://yfamilys.com/strule"
BASE = "https://yfamilys.com"
UA = ("Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) "
      "AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 "
      "Mobile/15E148 Safari/604.1")
MIN_COUNT = 1000
MAX_FAIL_RATE = 0.05
RAW_BASE = "https://raw.githubusercontent.com/outuoni/stash-clash-rule/main"


def fetch(url, timeout=30):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return resp.read().decode("utf-8", errors="replace")


def clean_name(text):
    text = re.sub(r"<[^>]+>", " ", text or "")
    text = html_mod.unescape(text)
    return re.sub(r"\s+", " ", text).strip()


def parse_index(page):
    """返回 [(中文名, 文件名, 完整URL)]，按文件名去重、保持页面顺序。"""
    entries = {}
    order = []

    def add(name, filename):
        if filename not in entries:
            entries[filename] = clean_name(name) or filename[:-5]
            order.append(filename)
        elif entries[filename] == filename[:-5] and clean_name(name):
            entries[filename] = clean_name(name)

    # 策略一：<a href=".../rule/xxx.rule">卡片文本</a>
    anchor_re = re.compile(
        r'<a\b[^>]*href=["\']([^"\']*/rule/([A-Za-z0-9_.\-]+\.rule))["\'][^>]*>(.*?)</a>',
        re.S | re.I)
    for _href, filename, inner in anchor_re.findall(page):
        add(inner, filename)

    # 策略二：JSON 式数据 {"name":"中文名", ... "url":".../rule/xxx.rule"}
    # 或 {"title":...} / 中文名与 .rule 链接在同一小段内
    if len(order) < MIN_COUNT:
        pair_re = re.compile(
            r'["\'](?:name|title|label)["\']\s*:\s*["\']([^"\']{1,60})["\']'
            r'.{0,300}?/rule/([A-Za-z0-9_.\-]+\.rule)', re.S)
        for name, filename in pair_re.findall(page):
            add(name, filename)
        pair_re2 = re.compile(
            r'/rule/([A-Za-z0-9_.\-]+\.rule).{0,300}?'
            r'["\'](?:name|title|label)["\']\s*:\s*["\']([^"\']{1,60})["\']', re.S)
        for filename, name in pair_re2.findall(page):
            add(name, filename)

    # 策略三：兜底扫描全部 /rule/*.rule 出现位置，取其前最近的中文文本作名称
    if len(order) < MIN_COUNT:
        for m in re.finditer(r'/rule/([A-Za-z0-9_.\-]+\.rule)', page):
            filename = m.group(1)
            if filename in entries:
                continue
            before = page[max(0, m.start() - 400):m.start()]
            texts = re.findall(r'>([^<>]{1,60})<', before)
            name = ""
            for t in reversed(texts):
                t = clean_name(t)
                if t and re.search(r'[一-鿿]', t):
                    name = t
                    break
            add(name, filename)

    return [(entries[f], f, f"{BASE}/rule/{f}") for f in order]


def process_content(name, text):
    """只保留 payload 部分，去掉注释行，换自有注释头。返回 (内容, 规则数) 或 None。"""
    lines = text.splitlines()
    start = None
    for i, line in enumerate(lines):
        if line.strip() == "payload:":
            start = i
            break
    if start is None:
        return None
    kept = []
    count = 0
    for line in lines[start:]:
        stripped = line.strip()
        if stripped.startswith("#"):
            continue
        if "yfamily" in line.lower():
            continue
        kept.append(line.rstrip())
        if stripped.startswith("- "):
            count += 1
    if count == 0:
        return None
    header = [f"# {name}",
              "# Stash/Clash 规则集，引用时自选策略",
              f"# 规则数 {count}"]
    return "\n".join(header + kept).rstrip() + "\n", count


def download(item):
    name, filename, url = item
    last_err = None
    rate_limit_waits = [5, 15, 30]  # HTTP 429 退避：共最多 4 次尝试
    other_retries = 2  # 其他错误重试 2 次
    while True:
        time.sleep(random.uniform(0.2, 0.5))  # 请求间隔随机延迟，防限流
        try:
            text = fetch(url, timeout=20)
            result = process_content(name, text)
            if result is None:
                return filename, None, "内容无 payload 或规则数为 0"
            return filename, result[0], None
        except urllib.error.HTTPError as e:
            last_err = str(e)
            if e.code == 429 and rate_limit_waits:
                time.sleep(rate_limit_waits.pop(0))
                continue
            if e.code != 429 and other_retries > 0:
                other_retries -= 1
                continue
            return filename, None, last_err
        except Exception as e:  # noqa: BLE001
            last_err = str(e)
            if other_retries > 0:
                other_retries -= 1
                continue
            return filename, None, last_err


def part_of(filename):
    return filename[0].upper()


def main():
    page = fetch(INDEX_URL, timeout=30)
    items = parse_index(page)
    print(f"解析到规则条目 {len(items)} 条")
    if len(items) < MIN_COUNT:
        print(f"错误：解析条数 {len(items)} < {MIN_COUNT}，页面结构可能已变化，未写任何文件")
        return 1

    results = {}
    failures = []
    with ThreadPoolExecutor(max_workers=3) as pool:
        futures = {pool.submit(download, item): item for item in items}
        for fut in as_completed(futures):
            filename, content, err = fut.result()
            if content is None:
                failures.append((filename, err))
            else:
                results[filename] = content

    print(f"下载成功 {len(results)}，失败 {len(failures)}")
    for filename, err in failures[:20]:
        print(f"  失败 {filename}: {err}")
    if len(failures) / len(items) > MAX_FAIL_RATE:
        print("错误：失败率超过 5%，未写任何文件")
        return 1

    rows = []
    for idx, (name, filename, _url) in enumerate(items, 1):
        if filename not in results:
            continue
        part = part_of(filename)
        rel = f"rule/split/part{part}/{filename}"
        os.makedirs(os.path.dirname(rel), exist_ok=True)
        with open(rel, "w", encoding="utf-8", newline="\n") as f:
            f.write(results[filename])
        rows.append((idx, name, filename, rel))

    example_rel = rows[0][3] if rows else "rule/split/partA/example.rule"
    example_name = rows[0][2][:-5] if rows else "example"
    readme = [
        "# Stash/Clash 代理规则",
        "",
        "Stash 与 Clash 通用的分流规则集（payload 格式，不带策略，引用时自选策略）。",
        f"共 {len(rows)} 个分类，按文件名首字符分组存放于 `rule/split/partX/`。",
        "",
        "## 使用方法",
        "",
        "在配置中添加 rule-providers 引用需要的分类，再用 RULE-SET 指定策略：",
        "",
        "```yaml",
        "rule-providers:",
        f"  {example_name}:",
        "    type: http",
        "    behavior: classical",
        f'    url: "{RAW_BASE}/{example_rel}"',
        f"    path: ./ruleset/{example_name}.rule",
        "    interval: 86400",
        "rules:",
        f"  - RULE-SET,{example_name},<策略组名>",
        "```",
        "",
        "## 规则索引",
        "",
        "| 序号 | 名称 | 文件 | Raw |",
        "| --- | --- | --- | --- |",
    ]
    for idx, name, filename, rel in rows:
        safe_name = name.replace("|", "\\|")
        readme.append(f"| {idx} | {safe_name} | {filename} | [Raw]({RAW_BASE}/{rel}) |")
    readme.append("")
    with open("README.md", "w", encoding="utf-8", newline="\n") as f:
        f.write("\n".join(readme))

    # 成功后删除脚本自身
    self_path = os.path.abspath(__file__)
    os.remove(self_path)
    scripts_dir = os.path.dirname(self_path)
    if os.path.isdir(scripts_dir) and not os.listdir(scripts_dir):
        os.rmdir(scripts_dir)

    print(f"完成：共 {len(items)} 条，成功写入 {len(rows)} 个文件，失败 {len(failures)} 个")
    return 0


if __name__ == "__main__":
    sys.exit(main())
