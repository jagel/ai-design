#!/usr/bin/env python3
"""Make a finished Jagel-UI report: one HTML file with the styles inside, so it opens offline.

    python3 jgl-report.py report.md            Markdown -> report.html
    python3 jgl-report.py report.html -o x.html   put the CSS inside a report made from a template

Options: -o FILE, --theme jagel-light|jagel-dark (Markdown only), --link (Markdown only: link the CSS, don't include it).
Needs only Python 3, no packages. The CSS comes from the folder of this script's package, or from the CDN.

Markdown: headings, paragraphs, bold, italic, code, links, lists (nested, numbered, checkboxes), tables, quotes,
fenced code and rules. HTML in the Markdown is shown as text, except <br>.
"""
import argparse
import html
import re
import sys
import urllib.request
from pathlib import Path

# The build (packages/css/scripts/build.mjs) replaces this with the CDN address of the same version.
CSS_BASE = "../dist/"
HERE = Path(__file__).resolve().parent
CDN = r"https://cdn\.jsdelivr\.net/npm/@jagel/ui-css@[\w.-]+/dist/"
STYLE_LINK = re.compile(rf'<link\s+rel="stylesheet"\s+href="({CDN}|\.\./dist/)([\w-]+\.css)"\s*/?>')

PAGE = """<!doctype html>
<html lang="en" data-theme="{theme}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>{title}</title>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500&amp;family=JetBrains+Mono:wght@400;500&amp;display=swap" />
    <link rel="stylesheet" href="{css}jagel-ui.css" />
    <link rel="stylesheet" href="{css}report.css" />
  </head>
  <body>
    <main class="jgl-report">
{body}
    </main>
  </body>
</html>
"""

FENCE = re.compile(r"^\s*(`{3,}|~{3,})\s*([\w+-]*)")
HEADING = re.compile(r"^(#{1,6})\s+(.*?)\s*#*$")
RULE = re.compile(r"^\s*([-*_])(\s*\1){2,}\s*$")
ITEM = re.compile(r"^(\s*)([-*+]|\d+[.)])\s+(.*)")
TABLE_LINE = re.compile(r"^\s*\|?\s*:?-+:?\s*(\|\s*:?-+:?\s*)*\|?\s*$")


def inline(text):
    """Bold, italic, code and links. Everything else is escaped."""
    kept = []

    def keep(markup):
        kept.append(markup)
        return f"\x00{len(kept) - 1}\x00"

    def link(m):
        label, url = m.group(1), m.group(2)
        # Only web, mail and relative addresses: never javascript: or data:
        if re.match(r"[a-z][a-z0-9+.-]*:", html.unescape(url), re.I) and not re.match(r"(https?|mailto):", url, re.I):
            return label
        return keep(f'<a href="{url}">') + label + keep("</a>")

    text = text.replace("\x00", "")
    text = re.sub(r"(`+)(.+?)\1", lambda m: keep(f"<code>{html.escape(m.group(2).strip())}</code>"), text)
    text = html.escape(text)
    text = re.sub(r"&lt;br\s*/?&gt;", "<br />", text)
    text = re.sub(r"\[([^\]]+)\]\(([^)\s]+)\)", link, text)
    text = re.sub(r"&lt;(https?://\S+?)&gt;", lambda m: keep(f'<a href="{m.group(1)}">{m.group(1)}</a>'), text)
    text = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", text)
    text = re.sub(r"(?<![\w*])\*(?!\s)([^*]+?)(?<!\s)\*(?![\w*])", r"<em>\1</em>", text)
    return re.sub(r"\x00(\d+)\x00", lambda m: kept[int(m.group(1))], text)


def cells(line):
    """The cells of a table row. A pipe inside `code` or written \\| isn't a border."""
    line = re.sub(r"`[^`]*`", lambda m: m.group(0).replace("|", "\x01"), line.strip()).replace("\\|", "\x01")
    return [c.strip().replace("\x01", "|") for c in line.removeprefix("|").removesuffix("|").split("|")]


def table(lines):
    head = "".join(f'<th scope="col">{inline(c)}</th>' for c in cells(lines[0]))
    rows = "".join("<tr>" + "".join(f"<td>{inline(c)}</td>" for c in cells(r)) + "</tr>\n" for r in lines[2:])
    return (
        f'<div class="jgl-report-table"><table>\n<thead><tr>{head}</tr></thead>\n<tbody>\n{rows}</tbody>\n</table></div>'
    )


def item_list(lines):
    """A list. Deeper lines are part of the item above them, and are converted on their own."""
    first = ITEM.match(lines[0])
    indent = len(first.group(1))
    items = []
    for line in lines:
        m = ITEM.match(line)
        if m and len(m.group(1)) <= indent:
            items.append([m.group(3), []])
        else:
            items[-1][1].append(line)
    out = []
    for text, more in items:
        while more and more[0].strip() and not starts_block(more, 0):
            text += " " + more.pop(0).strip()  # the same paragraph, wrapped
        box = re.match(r"\[([ xX])\]\s+(.*)", text)
        if box:
            checked = " checked" if box.group(1) != " " else ""
            text = box.group(2)
        mark = f'<input type="checkbox" disabled{checked} /> ' if box else ""
        depth = min((len(x) - len(x.lstrip()) for x in more if x.strip()), default=0)
        inner = blocks([x[depth:] for x in more])
        out.append(f"<li>{mark}{inline(text)}{inner}</li>")
    if first.group(2)[0].isdigit():
        start = int(first.group(2)[:-1])
        return f"<ol{f' start={chr(34)}{start}{chr(34)}' if start != 1 else ''}>\n" + "\n".join(out) + "\n</ol>"
    return "<ul>\n" + "\n".join(out) + "\n</ul>"


def is_table(lines, i):
    return "|" in lines[i] and i + 1 < len(lines) and "-" in lines[i + 1] and "|" in lines[i + 1] and bool(TABLE_LINE.match(lines[i + 1]))


def starts_block(lines, i):
    line = lines[i]
    return bool(
        FENCE.match(line) or HEADING.match(line) or RULE.match(line) or ITEM.match(line) or line.lstrip().startswith(">")
    ) or is_table(lines, i)


def blocks(lines):
    out, i = [], 0
    while i < len(lines):
        line = lines[i]
        start = i
        if not line.strip():
            i += 1
        elif m := FENCE.match(line):
            i += 1
            while i < len(lines) and not lines[i].strip().startswith(m.group(1)):
                i += 1
            out.append(f"<pre><code>{html.escape(chr(10).join(lines[start + 1:i]))}</code></pre>")
            i += 1
        elif m := HEADING.match(line):
            level = len(m.group(1))
            out.append(f"<h{level}>{inline(m.group(2))}</h{level}>")
            i += 1
        elif RULE.match(line):
            out.append("<hr />")
            i += 1
        elif line.lstrip().startswith(">"):
            while i < len(lines) and lines[i].lstrip().startswith(">"):
                i += 1
            out.append("<blockquote>" + blocks([re.sub(r"^\s*> ?", "", x) for x in lines[start:i]]) + "</blockquote>")
        elif is_table(lines, i):
            while i < len(lines) and "|" in lines[i]:
                i += 1
            out.append(table(lines[start:i]))
        elif m := ITEM.match(line):
            indent, ordered = len(m.group(1)), m.group(2)[0].isdigit()
            i += 1
            while i < len(lines):
                n = ITEM.match(lines[i])
                if n and len(n.group(1)) <= indent:
                    if n.group(2)[0].isdigit() != ordered:
                        break
                elif not lines[i].strip():
                    # A blank line ends the list, unless an item or an indented line follows
                    after = next((x for x in lines[i:] if x.strip()), "")
                    if not (ITEM.match(after) or after[: indent + 2].isspace()):
                        break
                elif not n and not lines[i][: indent + 1].isspace() and starts_block(lines, i):
                    break
                i += 1
            out.append(item_list(lines[start:i]))
        else:
            i += 1
            while i < len(lines) and lines[i].strip() and not starts_block(lines, i):
                i += 1
            out.append(f"<p>{inline(' '.join(x.strip() for x in lines[start:i]))}</p>")
    return "\n".join(out)


def from_markdown(text, theme="jagel-light"):
    lines = text.expandtabs(4).splitlines()
    body = blocks(lines)
    heading = re.search(r"<h1>(.*?)</h1>", body)
    title = re.sub(r"<[^>]+>", "", heading.group(1)) if heading else "Report"
    return PAGE.format(theme=theme, title=title, css=CSS_BASE, body=body)


def read_css(base, name):
    local = HERE.parent / name if base.startswith("http") else HERE / base / name
    if base == CSS_BASE and local.is_file():
        return local.read_text(encoding="utf-8")
    if not base.startswith("http"):
        raise OSError(f"{local} not found: run pnpm build first")
    with urllib.request.urlopen(base + name, timeout=30) as r:
        return r.read().decode("utf-8")


def include_css(page):
    return STYLE_LINK.sub(lambda m: f"<style>\n{read_css(m.group(1), m.group(2))}</style>", page)


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("input", type=Path)
    p.add_argument("-o", "--output", type=Path)
    p.add_argument("--theme", choices=["jagel-light", "jagel-dark"], default="jagel-light")
    p.add_argument("--link", action="store_true")
    a = p.parse_args()
    markdown = a.input.suffix.lower() in (".md", ".markdown")
    output = a.output or (a.input.with_suffix(".html") if markdown else None)
    if output is None:
        p.error("an HTML report needs -o FILE, so the original is kept")
    try:
        text = a.input.read_text(encoding="utf-8")
        page = from_markdown(text, a.theme) if markdown else text
        if not (markdown and a.link):
            page = include_css(page)
        output.write_text(page, encoding="utf-8")
    except OSError as e:
        sys.exit(f"error: {e}")
    print(output)


if __name__ == "__main__":
    main()
