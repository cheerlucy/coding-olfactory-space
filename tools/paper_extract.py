#!/usr/bin/env python3
"""
paper_extract.py — 论文信息提取标准化工具

用法:
    python3 paper_extract.py <pdf_path> "<论文标题>" [--slug <slug>]

功能:
    1. 从 PDF 中提取最大的 1-2 张图片（作为代表图/banner），保存到
       ../images/publications/<slug>-1.png / <slug>-2.png
    2. 尝试自动检索论文的 link / DOI / BibTeX（当前环境下学术站点检索
       经常失败，因此本脚本只做"占位 + 提示"，真正的检索建议由
       Claude 在对话中用 WebSearch/WebFetch 尝试；若失败，脚本会打印
       清晰提示，让用户手动粘贴信息）
    3. 输出一段可直接粘贴进 data.js 的 JS 对象模板

设计原则（对应用户偏好）:
    - 图片：提取 PDF 中最大的 1-2 张图
    - 元数据：先尝试自动检索，失败则回退到人工粘贴
"""

import sys
import os
import re
import argparse

try:
    import pymupdf as fitz  # PyMuPDF (new import name; falls back to legacy name below)
except ImportError:
    try:
        import fitz  # PyMuPDF (legacy import name)
    except ImportError:
        print("ERROR: PyMuPDF (fitz) 未安装。请运行: pip install PyMuPDF --break-system-packages")
    sys.exit(1)


def slugify(title: str) -> str:
    """从标题生成一个简短的文件名 slug"""
    s = title.lower()
    s = re.sub(r"[^a-z0-9]+", "-", s)
    s = re.sub(r"-+", "-", s).strip("-")
    parts = s.split("-")
    # 取前几个有意义的词，避免文件名过长
    short = "-".join(parts[:4]) if len(parts) > 4 else s
    return short or "paper"


def extract_largest_images(pdf_path: str, out_dir: str, slug: str, top_n: int = 2, min_side_px: int = 150):
    """
    遍历 PDF 所有页面的内嵌图片，按像素面积排序，取最大的 top_n 张，
    保存为 PNG，文件名格式: <slug>-1.png, <slug>-2.png ...
    返回保存的相对路径列表（相对 images/publications/ 之上的 data.js 引用格式）。
    """
    doc = fitz.open(pdf_path)
    candidates = []  # (area, page_num, xref, width, height)

    seen_xrefs = set()
    for page_index in range(len(doc)):
        page = doc[page_index]
        for img in page.get_images(full=True):
            xref = img[0]
            if xref in seen_xrefs:
                continue
            seen_xrefs.add(xref)
            try:
                base = doc.extract_image(xref)
            except Exception:
                continue
            w, h = base.get("width", 0), base.get("height", 0)
            if w < min_side_px or h < min_side_px:
                continue  # 过滤掉小图标/装饰性小图
            area = w * h
            candidates.append((area, page_index, xref, w, h))

    if not candidates:
        print("WARNING: 未在 PDF 中找到符合条件的图片（可能图片过小或为矢量图）。")
        doc.close()
        return []

    candidates.sort(key=lambda x: x[0], reverse=True)
    top = candidates[:top_n]

    os.makedirs(out_dir, exist_ok=True)
    saved = []
    for i, (area, page_index, xref, w, h) in enumerate(top, start=1):
        base = doc.extract_image(xref)
        ext = base.get("ext", "png")
        img_bytes = base["image"]
        filename = f"{slug}-{i}.{ext}"
        out_path = os.path.join(out_dir, filename)
        with open(out_path, "wb") as f:
            f.write(img_bytes)
        rel_path = f"./images/publications/{filename}"
        saved.append(rel_path)
        print(f"  已保存: {out_path}  ({w}x{h}px, 来自第 {page_index + 1} 页)")

    doc.close()
    return saved


def print_data_js_template(title: str, images: list):
    print("\n" + "=" * 60)
    print("以下是可直接粘贴进 data.js 的模板（需人工补全 authors/journal/link/doi/bibtex）：")
    print("=" * 60)
    images_js = ",\n        ".join(f'"{p}"' for p in images) if images else '""'
    template = f"""{{
    title: "{title}",
    authors: "",  // TODO: 姓氏在前，分号分隔，例如 "Zhou, Xueyi; Lu, Qi"
    journal: "",  // TODO
    year: 2026,   // TODO 确认年份
    link: "",     // TODO: 论文页/PDF 链接
    doi: "",      // TODO
    images: [
        {images_js}
    ],
    bibtex: `TODO: 粘贴完整 BibTeX`
}},"""
    print(template)
    print("=" * 60)


def main():
    parser = argparse.ArgumentParser(description="论文信息提取工具：从 PDF 提取代表图，输出 data.js 模板")
    parser.add_argument("pdf_path", help="论文 PDF 文件路径")
    parser.add_argument("title", help="论文标题（用于生成 slug 和填入模板）")
    parser.add_argument("--slug", default=None, help="自定义文件名前缀（默认从标题自动生成）")
    parser.add_argument("--top-n", type=int, default=2, help="提取图片数量，默认 2")
    args = parser.parse_args()

    if not os.path.isfile(args.pdf_path):
        print(f"ERROR: 找不到 PDF 文件: {args.pdf_path}")
        sys.exit(1)

    slug = args.slug or slugify(args.title)

    script_dir = os.path.dirname(os.path.abspath(__file__))
    out_dir = os.path.join(script_dir, "..", "images", "publications")
    out_dir = os.path.normpath(out_dir)

    print(f"论文标题: {args.title}")
    print(f"文件名前缀 (slug): {slug}")
    print(f"图片输出目录: {out_dir}")
    print("\n正在提取图片...")

    images = extract_largest_images(args.pdf_path, out_dir, slug, top_n=args.top_n)

    print("\n提示: 本脚本不自动联网检索 DOI/BibTeX/链接。")
    print("请在 Claude 对话中提供 PDF 后，让 Claude 先尝试 WebSearch 自动检索；")
    print("若检索失败，请手动粘贴 论文链接 / DOI / BibTeX 给 Claude 补全下方模板。")

    print_data_js_template(args.title, images)


if __name__ == "__main__":
    main()
