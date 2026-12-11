#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
一键将「行业动态监测」最新公开动态与月度复盘同步到作品集静态站 data/intel-data.js。
安全说明：本脚本仅读取企业名称、分类顺序、已抓取的公开标题/链接与月度复盘 Markdown，
绝不读取、输出或复制任何 API Key、Token 或 Webhook 等敏感配置。

用法：
  python scripts/sync_intel.py
  python scripts/sync_intel.py --batch 2026-11-30
  python scripts/sync_intel.py --source "../行业动态监测"
"""
import argparse
import json
import os
import re
import sys
import tempfile
from datetime import datetime
from urllib.parse import urlsplit, urlunsplit


SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
SITE_DIR = os.path.dirname(SCRIPT_DIR)
DEFAULT_SOURCE_DIR = os.path.normpath(os.path.join(SITE_DIR, "..", "行业动态监测"))
OUTPUT_JS = os.path.join(SITE_DIR, "data", "intel-data.js")


def normalize_url(url: str) -> str:
    if not url:
        return ""
    u = url.strip()
    try:
        parts = urlsplit(u)
        path = parts.path.rstrip("/") or "/"
        return urlunsplit((parts.scheme.lower(), parts.netloc.lower(), path, parts.query, ""))
    except Exception:
        return u


def clean_title(title: str) -> str:
    if not title:
        return ""
    return re.sub(r"\s+", " ", title).strip()


def format_date(raw: str) -> str:
    if not raw:
        return ""
    s = str(raw).strip()
    m = re.search(r"(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})", s)
    if m:
        return f"{int(m.group(1)):04d}-{int(m.group(2)):02d}-{int(m.group(3)):02d}"
    for fmt in ("%B %d, %Y", "%b %d, %Y", "%Y%m%d"):
        try:
            return datetime.strptime(s, fmt).strftime("%Y-%m-%d")
        except ValueError:
            continue
    return s[:10]


def neg_date_key(date_str: str) -> int:
    try:
        return -datetime.strptime(date_str, "%Y-%m-%d").toordinal()
    except Exception:
        return 0


def load_json(path: str, default):
    if not os.path.exists(path):
        return default
    with open(path, "r", encoding="utf-8") as f:
        try:
            return json.load(f)
        except json.JSONDecodeError:
            return default


def parse_monthly_markdown(md_text: str):
    """将 monthly_review.md 解析为结构化对象，便于 intel.html 渲染。"""
    if not md_text or not md_text.strip():
        return None

    period = ""
    m_period = re.search(r"月度(?:观察|复盘)（(\d{4})年(\d{1,2})月）", md_text)
    if m_period:
        period = f"{m_period.group(1)}年{int(m_period.group(2))}月"

    lines = md_text.splitlines()
    summary = ""
    sections = []

    i = 0
    current_heading = None
    in_summary_block = False

    while i < len(lines):
        line = lines[i].strip()

        if not line or line.startswith("# "):
            i += 1
            continue

        # Section heading (### or ##)
        if line.startswith("### ") or line.startswith("## "):
            heading = re.sub(r"^#{2,3}\s+", "", line).strip()
            if "概要" in heading:
                in_summary_block = True
                current_heading = None
            else:
                in_summary_block = False
                current_heading = heading
            i += 1
            continue

        # Monthly summary paragraph
        if in_summary_block:
            summary = (summary + " " + line).strip() if summary else line
            i += 1
            continue

        # Markdown table
        if line.startswith("|"):
            table_lines = []
            while i < len(lines) and lines[i].strip().startswith("|"):
                table_lines.append(lines[i].strip())
                i += 1
            if len(table_lines) >= 2:
                headers = [c.strip() for c in table_lines[0].strip("|").split("|")]
                rows = []
                for row_line in table_lines[2:]:
                    cells = [c.strip() for c in row_line.strip("|").split("|")]
                    if any(cells):
                        rows.append(cells)
                nowrap_cols = []
                for idx, h in enumerate(headers):
                    if any(k in h for k in ("分类", "日期", "状态", "区域")):
                        nowrap_cols.append(idx)
                sections.append(
                    {
                        "heading": current_heading or "",
                        "type": "table",
                        "headers": headers,
                        "nowrapCols": nowrap_cols,
                        "rows": rows,
                    }
                )
                current_heading = None
            continue

        # Bold trend item (**Title**：Description)
        m_trend = re.match(r"^\*\*(.+?)\*\*[：:]\s*(.+)$", line)
        if m_trend:
            trends = []
            while i < len(lines):
                s = lines[i].strip()
                if not s:
                    i += 1
                    continue
                mt = re.match(r"^\*\*(.+?)\*\*[：:]\s*(.+)$", s)
                if not mt:
                    break
                trends.append({"title": mt.group(1).strip(), "desc": mt.group(2).strip()})
                i += 1
            sections.append(
                {
                    "heading": current_heading or "",
                    "type": "trends",
                    "items": trends,
                }
            )
            current_heading = None
            continue

        # Fallback paragraph
        if sections and sections[-1]["type"] == "paragraphs" and current_heading is None:
            sections[-1]["items"].append(line)
        else:
            sections.append(
                {
                    "heading": current_heading or "",
                    "type": "paragraphs",
                    "items": [line],
                }
            )
            current_heading = None
        i += 1

    return {
        "period": period or "—",
        "summary": summary,
        "sections": sections,
    }


def build_intel_data(source_dir: str, batch_date: str = None) -> dict:
    cfg_path = os.path.join(source_dir, "config.json")
    if not os.path.exists(cfg_path):
        cfg_path = os.path.join(source_dir, "config.example.json")
    cfg = load_json(cfg_path, {})

    companies_cfg = [
        {"key": c.get("key", ""), "name": c.get("name", c.get("key", ""))}
        for c in (cfg.get("companies") or [])
        if isinstance(c, dict) and c.get("key")
    ]
    company_map = {c["key"]: c["name"] for c in companies_cfg}

    cat_order = ((cfg.get("llm") or {}).get("prompt") or {}).get("categories") or [
        "产品/技术",
        "展会/市场",
        "品牌/ESG",
        "非医药业务",
    ]
    cat_rank = {c: idx for idx, c in enumerate(cat_order)}

    state_file = os.path.join(source_dir, cfg.get("state_file", "seen_items.json"))
    state = load_json(state_file, {"seen": {}})
    enrich = load_json(os.path.join(source_dir, "ai_enrich.json"), {"summary": [], "items": {}})

    enrich_items = enrich.get("items") or {}
    enrich_items_norm = {normalize_url(k): v for k, v in enrich_items.items()}

    # Collect non-baseline public items
    seen = state.get("seen") or {}
    all_items = []
    for ck, fps in seen.items():
        if not isinstance(fps, dict):
            continue
        for _, meta in fps.items():
            if not isinstance(meta, dict) or meta.get("is_baseline", False):
                continue
            url = (meta.get("url") or "").strip()
            title = clean_title(meta.get("title") or "")
            if not url or not title:
                continue
            first_seen = (meta.get("first_seen") or "").strip()
            all_items.append(
                {
                    "title": title,
                    "url": url,
                    "company_key": ck,
                    "company": company_map.get(ck, ck),
                    "source": (meta.get("source") or "").strip(),
                    "date": format_date(meta.get("date") or first_seen),
                    "first_seen": first_seen,
                }
            )

    if batch_date:
        target_date = batch_date
        items = [it for it in all_items if it["first_seen"] == target_date]
    else:
        all_sorted = sorted(all_items, key=lambda x: x["first_seen"] or "", reverse=True)
        target_date = all_sorted[0]["first_seen"] if all_sorted else datetime.now().strftime("%Y-%m-%d")
        items = [it for it in all_sorted if it["first_seen"] == target_date]

    # Enrich titles & categories
    for it in items:
        em = enrich_items.get(it["url"]) or enrich_items_norm.get(normalize_url(it["url"])) or {}
        zh_title = (em.get("zh_title") or "").strip()
        if zh_title:
            it["title"] = zh_title
        it["category"] = (em.get("category") or "").strip()

    # Group by company & sort by category order + descending date
    by_company = {}
    for it in items:
        by_company.setdefault(it["company_key"], []).append(it)

    for ck in by_company:
        by_company[ck].sort(
            key=lambda x: (cat_rank.get(x.get("category") or "", len(cat_rank)), neg_date_key(x.get("date") or ""))
        )

    ordered_keys = [c["key"] for c in companies_cfg if c["key"] in by_company]
    for ck in by_company:
        if ck not in ordered_keys:
            ordered_keys.append(ck)

    ordered_keys.sort(key=lambda ck: len(by_company[ck]), reverse=True)

    companies_out = []
    for ck in ordered_keys:
        companies_out.append(
            {
                "key": ck,
                "name": company_map.get(ck, ck),
                "items": [
                    {
                        "title": e["title"],
                        "url": e["url"],
                        "source": e["source"],
                        "category": e.get("category") or "",
                        "date": e["date"],
                    }
                    for e in by_company[ck]
                ],
            }
        )

    # Monthly review
    mr_path = os.path.join(source_dir, "monthly_review.md")
    monthly_obj = None
    if os.path.exists(mr_path):
        with open(mr_path, "r", encoding="utf-8") as f:
            monthly_obj = parse_monthly_markdown(f.read())

    summary_list = enrich.get("summary") or []
    if enrich.get("batch") and enrich.get("batch") != target_date and batch_date:
        # 指定历史批次时，若 ai_enrich.json 属于其他批次，则不混用摘要
        summary_list = []

    return {
        "updateDate": target_date,
        "totalCount": len(items),
        "activeCompanyCount": len(companies_out),
        "summary": summary_list,
        "companies": companies_out,
        "monthly": monthly_obj,
    }


def write_intel_js(data: dict, out_path: str):
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    header = (
        "/**\n"
        " * 药用胶塞行业动态数据（由 scripts/sync_intel.py 自动同步生成，亦可手动编辑）\n"
        f" * 同步时间：{datetime.now().strftime('%Y-%m-%d %H:%M:%S')}\n"
        " */\n"
        "window.INTEL_DATA = "
    )
    payload = header + json.dumps(data, ensure_ascii=False, indent=2) + ";\n"

    fd, tmp_path = tempfile.mkstemp(prefix=".intel_", suffix=".tmp", dir=os.path.dirname(out_path))
    try:
        with os.fdopen(fd, "w", encoding="utf-8", newline="\n") as f:
            f.write(payload)
        os.replace(tmp_path, out_path)
    finally:
        if os.path.exists(tmp_path):
            os.remove(tmp_path)


def main():
    parser = argparse.ArgumentParser(description="同步行业动态监测数据到作品集网站")
    parser.add_argument("--source", default=DEFAULT_SOURCE_DIR, help="行业动态监测项目目录路径")
    parser.add_argument("--batch", default=None, help="指定同步的批次日期（如 2026-11-30），默认取最新一期")
    parser.add_argument("--output", default=OUTPUT_JS, help="输出 JS 文件路径")
    args = parser.parse_args()

    if not os.path.isdir(args.source):
        print(f"[错误] 找不到源目录：{args.source}", file=sys.stderr)
        sys.exit(1)

    data = build_intel_data(args.source, batch_date=args.batch)
    write_intel_js(data, args.output)
    print(
        f"[同步成功] 批次 {data['updateDate']} · 共 {data['totalCount']} 条记录 · "
        f"{data['activeCompanyCount']} 家企业 -> {args.output}"
    )


if __name__ == "__main__":
    main()
