#!/usr/bin/env python3
"""Builds mockups/style.html, the style guide at real size.

usage: python3 mockups/style.py [--check]

The page is made from three sources, so it can't drift from the site:

- the site's own CSS bundle, from a fresh build in a temporary directory;
- pieces of real pages, as the browser draws them (headless Chrome, after
  the scripts have run);
- the tables in mockups/STYLE.md: colours, the type scale, spacing.

It stops if a colour or a text size in STYLE.md isn't the one in the CSS, or
if a page no longer has a piece it shows. --check does all that and writes
nothing. Run it after a change to the look or to STYLE.md.

Needs hugo ($HUGO) and Chrome ($CHROME).
"""
import base64, functools, html, http.server, os, re, shutil, subprocess, sys, tempfile, threading
from html.parser import HTMLParser
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
OUT = HERE / "style.html"
VOID = set("area base br col embed hr img input link meta source track wbr".split())

RECIPE = "/recipes/oklahoma-fried-onion-burger/"
PERCENT = "/recipes/breakfast-sausage/"
OATMEAL = "/recipes/baked-oatmeal/"
ESSAY = "/essays/technique-essays/why-ingredients-matter-in-stock/"
LOG = "/the-food-log/"

# (name in STYLE.md, page, tag or None, class, how many, wrapper, what to know)
PROSE = '<div class="prose dark:prose-invert max-w-none"><div class="article-content max-w-prose" data-page-key="style">{}</div></div>'
SIDE = '<div class="prose dark:prose-invert sg-side"><div class="recipe-sidebar">{}</div></div>'
READ = '<div class="prose dark:prose-invert sg-side"><div class="reading-sidebar">{}</div></div>'
GRID = '<div class="recipe-grid sg-grid">{}</div>'
PLAIN = "{}"
PIECES = [
    ("Navigation", [
        ("Nav item with mega-menu, Current section", RECIPE, None, "site-nav", 1, PLAIN, "Shown on a recipe, so Recipes is marked."),
        ("Site footer, Theme toggle", "/", "footer", None, 1, PLAIN, ""),
    ]),
    ("Cards and lists", [
        ("Recipe card", "/recipes/", None, "rcard", 3, GRID, ""),
        ("Filter pill", "/", None, "filter-row", 1, PLAIN, "Under the homepage's search."),
        ("Search box", "/", None, "search-box", 1, PLAIN, ""),
        ("Browse list row", "/cuisine/", None, "browse-list", 5, PLAIN, ""),
    ]),
    ("A recipe", [
        ("Cuisine chip, Tag", RECIPE, None, "tags-row", 1, PLAIN, ""),
        ("Principle chip, Method chip", "/methods/pan-sauces/", None, "tags-row", 1, PLAIN, ""),
        ("Mechanic line, Fold", RECIPE, None, "mechanic-callout", 1, PROSE, "Open it: the link stays where it is."),
        ("Table, Scaling callout", PERCENT, None, "table-scroll", 1, PROSE, "A percentage recipe's ingredients, with the row that scales it, laid out for a desktop. On a phone the page's script moves the notes under the names."),
        ("Notes sheet", RECIPE, None, "recipe-notes", 1, PROSE, ""),
        ("Stat rail", RECIPE, None, "recipe-meta", 1, SIDE, "As the recipe sidebar has it."),
        ("Variations panel", OATMEAL, None, "recipe-variations", 1, SIDE, ""),
    ]),
    ("Reading pages", [
        ("Reading sidebar", ESSAY, None, "rs-toc", 1, READ, "On this page."),
        ("Photos", "/about/", None, "photo-grid", 1, PROSE, "A run of three or more photos."),
        ("Formula diagram", RECIPE, None, "formula", 1, '<div class="prose dark:prose-invert max-w-none">{}</div>', "Full size, as on paper and in essays."),
        ("Exploded build diagram", "/methods/burgers/", None, "rcard", 3, GRID, "Build cards."),
    ]),
]

WRITTEN = PROSE.format("""
<h2>A section (h2)</h2>
<p>Body text is Lora, 1rem at 1.5, in <code>--ink</code>. <strong>Bold is the same colour</strong> and stands out by its weight. A link to a recipe is a <a class="wikilink" href="/recipes/chili/">wiki link</a>, one to another site is an <a class="extlink" href="https://en.wikipedia.org/wiki/Stock_(food)">external link</a>, and a term has its <span class="pop-host"><a class="glossary-link" href="/reference/glossary/#deglaze">definition</a></span>.</p>
<h3>A sub-section (h3)</h3>
<ul><li>A list item is a line of the prose around it.</li><li>4px between them, no more.</li></ul>
<h4>A heading inside a section (h4)</h4>
<ol><li>Numbers are ink, like the text.</li><li>Bullets are <code>--ink-faint</code>: marks, not words.</li></ol>
<blockquote><p>A quote is set in ink too, with a quiet bar.</p></blockquote>
<hr>
<p>A rule has 1em on each side.</p>
""")


def stop(msg):
    sys.exit(f"style.py: {msg}")


class Finder(HTMLParser):
    """The source of each element with a tag and/or class, outermost only."""

    def __init__(self, src, tag, cls):
        super().__init__(convert_charrefs=False)
        self.src, self.tag, self.cls = src, tag, cls
        self.lines = [0]
        for line in src.splitlines(keepends=True):
            self.lines.append(self.lines[-1] + len(line))
        self.found, self.start, self.depth = [], None, 0
        self.feed(src)

    def at(self):
        line, col = self.getpos()
        return self.lines[line - 1] + col

    def handle_starttag(self, tag, attrs):
        if self.start is None:
            classes = (dict(attrs).get("class") or "").split()
            if (not self.tag or tag == self.tag) and (not self.cls or self.cls in classes):
                self.start, self.name, self.depth = self.at(), tag, 1
        elif tag == self.name and tag not in VOID:
            self.depth += 1

    def handle_startendtag(self, tag, attrs):
        pass  # svg shapes; none of the pieces is one

    def handle_endtag(self, tag):
        if self.start is not None and tag == self.name:
            self.depth -= 1
            if not self.depth:
                self.found.append(self.src[self.start:self.at() + len(f"</{tag}>")])
                self.start = None


def chrome_bin():
    for c in (os.environ.get("CHROME"), "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
              shutil.which("google-chrome"), shutil.which("chromium")):
        if c and os.path.exists(c):
            return c
    stop("no Chrome found; set CHROME to its path")


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def table(md, heading, columns):
    """The rows of the first table with these column heads after a heading."""
    part = md.split(heading, 1)
    if len(part) < 2:
        stop(f"STYLE.md has no “{heading.strip('# ')}”")
    rows = []
    for line in part[1].splitlines():
        cells = [c.strip() for c in line.strip().strip("|").split("|")] if line.startswith("|") else None
        if cells is None:
            if rows:
                break
            continue
        rows.append(cells)
    if not rows or [c.lower() for c in rows[0]] != columns:
        stop(f"the table under “{heading.strip('# ')}” isn't {columns}")
    return rows[2:]


def text(s):
    """STYLE.md's inline marks, as HTML."""
    s = html.escape(s, quote=False)
    s = re.sub(r"`([^`]+)`", r"<code>\1</code>", s)
    return re.sub(r"\*\*([^*]+)\*\*", r"<strong>\1</strong>", s)


def colours(md, css):
    groups, bad = [], []
    blocks = {}
    for theme, opener in (("light", r"^:root \{"), ("dark", r"^\.dark \{")):
        rules = re.findall(opener + r"(.*?)^\}", css, flags=re.M | re.S)
        blocks[theme] = dict(re.findall(r"(--[\w-]+):\s*(#[0-9A-Fa-f]{6})", "".join(rules)))
        if "--ink" not in blocks[theme]:
            stop(f"custom.css has no {theme} colours where they were")
    part = md.split("## Color tokens", 1)[1].split("### Where the palette", 1)[0]
    for sect in re.split(r"^### ", part, flags=re.M)[1:]:
        title, body = sect.split("\n", 1)
        sw = []
        for name, light, dark, use in re.findall(r"^\| `(--[\w-]+)` \| `(#\w+)` \| `(#\w+)` \| (.*?) \|$", body, flags=re.M):
            for theme, said in (("light", light), ("dark", dark)):
                has = blocks[theme].get(name)
                if has and has.lower() != said.lower():
                    bad.append(f"{name} ({theme}): STYLE.md says {said}, custom.css {has}")
            sw.append(f'<div class="sg-sw"><i style="background:{light}"></i><i style="background:{dark}"></i>'
                      f'<b>{name}</b><span>{light} · {dark}</span><p>{text(use)}</p></div>')
        if sw:
            groups.append(f"<h3>{text(title)}</h3><div class=\"sg-swatches\">{''.join(sw)}</div>")
    if bad:
        stop("colours disagree:\n  " + "\n  ".join(bad))
    return "".join(groups)


def scale(md, css):
    rows, bad = [], []
    for size, name, use in table(md, "### Type scale", ["step", "variable", "used for"]):
        name = name.strip("`")
        has = re.search(rf"--fugu-text-{name}:\s*([\d.]+rem)", css)
        if not has or float(has[1][:-3]) != float(size[:-3]):
            bad.append(f"{name}: STYLE.md says {size}, fugu.css {has[1] if has else 'has none'}")
        face = "var(--fugu-font-body)" if name in ("body", "small", "side") else "var(--fugu-font-sans)"
        weight = 400 if name in ("body", "small", "side") else 700
        rows.append(f'<tr><td style="font:{weight} var(--fugu-text-{name})/1.2 {face}">Onion burger</td>'
                    f'<td class="sg-mono">{size}</td><td class="sg-mono">{name}</td><td>{text(use)}</td></tr>')
    if bad:
        stop("text sizes disagree:\n  " + "\n  ".join(bad))
    return f'<div class="sg-scroll"><table class="sg-table">{"".join(rows)}</table></div>'


def build(tmp):
    r = subprocess.run([os.environ.get("HUGO", "hugo"), "--quiet", "-D", "-s", str(ROOT), "-d", str(tmp / "site")],
                       capture_output=True, text=True)
    if r.returncode:
        stop("the site doesn't build:\n" + r.stdout + r.stderr)
    return tmp / "site"


def dump(chrome, port, page, tmp):
    r = subprocess.run([chrome, "--headless=new", "--disable-gpu", "--no-first-run", "--window-size=1280,2000",
                        f"--user-data-dir={tmp / 'chrome'}", "--virtual-time-budget=4000", "--dump-dom",
                        f"http://127.0.0.1:{port}{page}"], capture_output=True, text=True, timeout=90)
    if "</html>" not in r.stdout:
        stop(f"Chrome gave nothing for {page}")
    return r.stdout


def clean(piece, site):
    piece = re.sub(r"<script\b.*?</script>", "", piece, flags=re.S)
    piece = re.sub(r'\s(?:id|srcset|name|aria-describedby|aria-controls)="[^"]*"', "", piece)

    def inline(m):
        f = site / m[1].lstrip("/")
        kind = {".svg": "svg+xml", ".jpg": "jpeg"}.get(f.suffix, f.suffix[1:])
        return f'src="data:image/{kind};base64,{base64.b64encode(f.read_bytes()).decode()}"' if f.is_file() else m[0]
    # A field's amount is set by script, so the page's source doesn't have it.
    piece = re.sub(r'(<input\b[^>]*class="ing-pct-input[^"]*")', r'\1 value="1"', piece)
    return re.sub(r'\bsrc="(/[^"?]+)"', inline, piece)


def main():
    if sys.argv[1:] not in ([], ["--check"]):
        print(__doc__)
        sys.exit(0 if sys.argv[1:] in (["-h"], ["--help"]) else 2)
    md = (HERE / "STYLE.md").read_text()
    custom = (ROOT / "assets/css/custom.css").read_text()
    fugu = (ROOT / "themes/fugu/assets/css/fugu.css").read_text()
    swatches, sizes = colours(md, custom), scale(md, fugu)
    chrome = chrome_bin()
    tmp = Path(tempfile.mkdtemp(prefix="style-"))
    try:
        site = build(tmp)
        server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=str(site)))
        threading.Thread(target=server.serve_forever, daemon=True).start()
        pages, missing, sections = {}, [], []
        for title, pieces in PIECES:
            shown = []
            for name, page, tag, cls, n, wrap, note in pieces:
                if page not in pages:
                    pages[page] = dump(chrome, server.server_port, page, tmp)
                got = Finder(pages[page], tag, cls).found[:n]
                if len(got) < n:
                    missing.append(f"{name}: no {tag or ''}.{cls or ''} on {page}")
                    continue
                shown.append(f'<div class="sg-piece"><p class="sg-name">{name}<a href="{page}">{page}</a></p>'
                             + (f'<p class="sg-note">{note}</p>' if note else "")
                             + wrap.format("".join(clean(g, site) for g in got)) + "</div>")
            sections.append(f"<section><h2>{title}</h2>{''.join(shown)}</section>")
        server.shutdown()
        if missing:
            stop("pieces not found:\n  " + "\n  ".join(missing))
        home = pages["/"]
        link = re.search(r'href="(/css/main\.bundle[^"]+)"', home)
        fonts = "\n".join(re.findall(r'<link[^>]*fonts\.g[^>]*>', home))
        css = (site / link[1].lstrip("/")).read_text().replace("</style", "<\\/style")
    finally:
        shutil.rmtree(tmp, ignore_errors=True)
    space = md.split("## Spacing & radius", 1)[1].split("\n## ", 1)[0]
    space = "".join(f"<li>{text(' '.join(li.split()))}</li>" for li in re.findall(r"^- (.*)$", space, flags=re.M))
    out = PAGE.format(css=css, own=OWN, fonts=fonts, swatches=swatches, sizes=sizes, written=WRITTEN,
                      sections="".join(sections), space=space)
    if "--check" in sys.argv:
        print("style.py: STYLE.md, the CSS and the pages agree")
        return
    OUT.write_text(out)
    print(f"style.py: wrote {OUT.relative_to(ROOT)} ({len(out) // 1024} KB)")


OWN = """
.sg { max-width: 1100px; margin: 0 auto; padding: 48px 20px 40px; font-family: var(--fugu-font-body); font-size: var(--fugu-text-body); line-height: 1.5; color: var(--ink); }
.sg > header h1 { font: 700 var(--fugu-text-title)/1.1 var(--fugu-font-sans); margin: 0 0 8px; }
.sg > header p { max-width: 65ch; color: var(--ink-muted); margin: 0 0 12px; }
.sg > section { border-top: 1px solid var(--border); margin-top: 48px; padding-top: 24px; }
.sg > section > h2 { font: 700 var(--fugu-text-section)/1.2 var(--fugu-font-sans); margin: 0 0 12px; }
.sg > section > h3 { font: 700 var(--fugu-text-heading)/1.3 var(--fugu-font-sans); margin: 24px 0 8px; }
.sg-piece { margin: 0 0 40px; }
.sg-name { font: 700 var(--fugu-text-side)/1.5 var(--fugu-font-sans); margin: 0 0 4px; display: flex; flex-wrap: wrap; gap: 0 12px; }
.sg-name a { font: 400 var(--fugu-text-label)/1.7 var(--fugu-font-mono); color: var(--ink-muted); }
.sg-note { font-size: var(--fugu-text-small); color: var(--ink-muted); margin: 0 0 10px; }
.sg-side { max-width: 20.6rem; }
.sg-grid { display: grid; gap: 16px; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); }
.sg-swatches { display: grid; gap: 16px; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); }
.sg-sw i { display: inline-block; width: 50%; height: 44px; border: 1px solid var(--border-strong); }
.sg-sw b { display: block; font: 600 var(--fugu-text-side)/1.5 var(--fugu-font-mono); }
.sg-sw span { font: 400 var(--fugu-text-label)/1.5 var(--fugu-font-mono); color: var(--ink-muted); }
.sg-sw p { font-size: var(--fugu-text-side); color: var(--ink-muted); margin: 2px 0 0; }
.sg-scroll { overflow-x: auto; }
.sg-table td { padding: 10px 16px 10px 0; border-top: 1px solid var(--border); vertical-align: baseline; }
.sg-table td:first-child { white-space: nowrap; }
@media (max-width: 680px) { .sg-table tr { display: flex; flex-wrap: wrap; gap: 0 12px; padding: 10px 0; border-top: 1px solid var(--border); } .sg-table td { padding: 0; border: 0; } .sg-table td:is(:first-child, :last-child) { flex-basis: 100%; } }
.sg-mono { font: 400 var(--fugu-text-side)/1.5 var(--fugu-font-mono); }
.sg ul.sg-space { list-style: disc; padding-left: 1.2em; }
.sg-theme { font: 600 var(--fugu-text-side)/1.5 var(--fugu-font-sans); padding: 7px 10px; border: 1px solid var(--border-strong); border-radius: 3px; cursor: pointer; }
"""

PAGE = """<!doctype html>
<!-- Built by mockups/style.py from the site's CSS and pages. Don't edit it: change the site or STYLE.md, then run the script. -->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex">
<title>Cookbook style</title>
{fonts}
<style>{css}</style>
<style>{own}</style>
</head>
<body>
<main class="sg">
<header>
<h1>Bruce loves to cook: style</h1>
<p>The style guide at real size: the site's own CSS, and pieces of its real pages. The rules and the reasons are in <code>STYLE.md</code>. Made by <code>mockups/style.py</code>; run it again after a change to the look.</p>
<button class="sg-theme" type="button">Light or dark</button>
</header>
<section><h2>Colour</h2><p>Light, then dark.</p>{swatches}</section>
<section><h2>Type scale</h2>{sizes}</section>
<section><h2>Prose</h2>{written}</section>
{sections}
<section><h2>Spacing and corners</h2><ul class="sg-space">{space}</ul></section>
</main>
<script>
const root = document.documentElement;
const set = dark => {{ root.classList.toggle('dark', dark); root.dataset.theme = dark ? 'dark' : 'light'; }};
set(matchMedia('(prefers-color-scheme: dark)').matches);
document.querySelector('.sg-theme').onclick = () => set(!root.classList.contains('dark'));
document.querySelectorAll('.sg-piece form, .sg-piece button').forEach(el => el.addEventListener(el.tagName === 'FORM' ? 'submit' : 'click', e => e.preventDefault()));
</script>
</body>
</html>
"""

if __name__ == "__main__":
    main()
