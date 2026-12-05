#!/usr/bin/env python3
"""Forgeyn blog — port the HTML to the Studio design system.

- Strips external Google Fonts links (fonts now self-hosted).
- Replaces text brand lockups with the ForgeMark lockup (f mark + wordmark).
- Swaps inline UI SVG glyphs for Material Symbols Rounded ligatures.
- Adds the studio's inverted "Start building" CTA to the header.
- Keeps every id/class/aria contract intact so main.js keeps working.
"""
import re, sys, pathlib

PUB = pathlib.Path("/home/z/work/forgeyn-blog/public")
PAGES = ["index.html", "fsp.html", "studio.html", "metering.html", "orchestrator.html", "404.html"]

MARK = (
    '<svg class="brand__mark" viewBox="0 0 128 128" fill="none" aria-hidden="true">'
    '<g class="mark-ink" fill="currentColor">'
    '<polygon points="24,110 50,110 72.9,18 46.9,18"/>'
    '<polygon points="73.5,40 101.5,40 121.5,20 78.4,20"/>'
    '<polygon points="64.5,76 90.5,76 110.5,56 69.5,56"/>'
    '</g>'
    '<g class="mark-blue" fill="#3B82F6">'
    '<polygon points="24,110 50,110 72.9,18 46.9,18"/>'
    '<polygon points="73.5,40 101.5,40 121.5,20 78.4,20"/>'
    '<polygon points="64.5,76 90.5,76 110.5,56 69.5,56"/>'
    '</g>'
    '</svg>'
)

def lockup(href, tag=None, word="Forgeyn"):
    tag_html = f'<span class="brand__tag">{tag}</span>' if tag else ""
    return (
        f'<a class="brand" href="{href}">{MARK}'
        f'<span class="brand__word">{word}</span>{tag_html}</a>'
    )

def footer_lockup(href, word="Forgeyn"):
    return (
        f'<a class="footer-brand" href="{href}">{MARK}'
        f'<span class="brand__word">{word}</span></a>'
    )

# --- SVG glyph -> Material Symbols Rounded ligature (regex on path data) ---
GLYPHS = [
    (r'<svg([^>]*?)>\s*<path d="M3\.5 6\.5h17M3\.5 12h17M3\.5 17\.5h17"/>\s*</svg>', "menu"),
    (r'<svg([^>]*?)>\s*<path d="M5\.5 5\.5l13 13M18\.5 5\.5l-13 13"/>\s*</svg>', "close"),
    (r'<svg([^>]*?)>\s*<circle cx="11" cy="11" r="7"/>\s*<path d="m16\.6 16\.6 4\.4 4\.4"/>\s*</svg>', "search"),
    (r'<svg([^>]*?)>\s*<path d="M20\.6 14\.1A8\.6 8\.6 0 1 1 9\.9 3\.4a7 7 0 0 0 10\.7 10\.7Z"/>\s*</svg>', "dark_mode"),
    (r'<svg([^>]*?)>\s*<circle cx="12" cy="12" r="4\.5"/>\s*<path d="M12 2\.5v2\.4M12 19\.1v2\.4M2\.5 12h2\.4M19\.1 12h2\.4M5\.3 5\.3 7 7M17 17l1\.7 1\.7M18\.7 5\.3 17 7M7 17l-1\.7 1\.7"/>\s*</svg>', "light_mode"),
    (r'<svg([^>]*?)>\s*<circle cx="12" cy="12" r="9"/>\s*<path d="M3 12h18"/>\s*<path d="M12 3c2\.7 2\.5 4\.2 5\.7 4\.2 9S14\.7 18\.5 12 21c-2\.7-2\.5-4\.2-5\.7-4\.2-9S9\.3 5\.5 12 3Z"/>\s*</svg>', "language"),
    (r'<svg([^>]*?)>\s*<path d="m6 9\.5 6 6 6-6"/>\s*</svg>', "expand_more"),
    (r'<svg([^>]*?)>\s*<path d="M4\.5 12h15"/>\s*<path d="m13\.5 6 6 6-6 6"/>\s*</svg>', "arrow_forward"),
    (r'<svg([^>]*?)>\s*<path d="m20 6\.5-10\.5 11L4 12"/>\s*</svg>', "check"),
    (r'<svg([^>]*?)>\s*<path d="M10\.2 13\.8a5 5 0 0 0 7\.1 0l2\.9-2\.9a5 5 0 0 0-7\.1-7\.1l-1\.4 1\.4"/>\s*<path d="M13\.8 10\.2a5 5 0 0 0-7\.1 0l-2\.9 2\.9a5 5 0 0 0 7\.1 7\.1l1\.4-1\.4"/>\s*</svg>', "link"),
]

def swap_glyphs(html):
    for pattern, ligature in GLYPHS:
        def repl(m):
            attrs = m.group(1)
            cls = re.search(r'class="([^"]+)"', attrs)
            if cls:
                return f'<span class="msr {cls.group(1)}" aria-hidden="true">{ligature}</span>'
            return f'<span class="msr" aria-hidden="true">{ligature}</span>'
        html = re.sub(pattern, repl, html)
    return html

def transform(html):
    # 1. strip external font links
    html = re.sub(r'[ \t]*<link rel="preconnect" href="https://fonts\.[^"]*"[^>]*>\n', "", html)
    html = re.sub(r'[ \t]*<link rel="stylesheet" href="https://fonts\.googleapis\.com[^"]*">\n', "", html)

    # 2. brand lockups
    html = re.sub(
        r'<a class="brand" href="([^"]*)">Forgeyn<span class="brand__dot"[^>]*></span><span class="brand__tag">([^<]*)</span></a>',
        lambda m: lockup(m.group(1), m.group(2)), html)
    html = re.sub(
        r'<a class="brand" href="([^"]*)">Forgeyn<span class="brand__dot"[^>]*></span></a>',
        lambda m: lockup(m.group(1)), html)
    html = re.sub(
        r'<a class="footer-brand" href="([^"]*)">Forgeyn<span class="brand__dot"[^>]*></span></a>',
        lambda m: footer_lockup(m.group(1)), html)
    html = re.sub(
        r'<a class="brand" href="([^"]*)">Forgeyn<span class="brand__dot"[^>]*></span>',
        lambda m: f'<a class="brand" href="{m.group(1)}">{MARK}<span class="brand__word">Forgeyn</span>', html)

    # 3. UI glyphs -> Material Symbols
    html = swap_glyphs(html)

    # 4. the studio's inverted CTA at the end of header-actions
    html = html.replace(
        '</div>\n    </div>\n    <div class="mobile-menu"',
        '</div>\n        <a class="header-cta" href="https://forgeyn.com">Start building</a>\n      </div>\n    </div>\n    <div class="mobile-menu"', 1)

    # 5. theme-color follows the theme (mobile browser chrome)
    html = html.replace(
        'document.documentElement.setAttribute("data-theme",t);}catch(e)',
        'document.documentElement.setAttribute("data-theme",t);var m=document.querySelector(\'meta[name="theme-color"]\');if(m){m.setAttribute("content",t==="dark"?"#161514":"#ffffff");}}catch(e')
    return html

changed = 0
for page in PAGES:
    p = PUB / page
    if not p.exists():
        print(f"SKIP {page} (missing)")
        continue
    src = p.read_text()
    out = transform(src)
    if out != src:
        p.write_text(out)
        changed += 1
        print(f"OK   {page}: transformed")
    else:
        print(f"NOOP {page}")
print(f"\n{changed}/{len(PAGES)} pages transformed")
