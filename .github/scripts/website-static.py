#!/usr/bin/env python3
"""Static safety and integrity checks. No network access; never print matched secrets."""
import json
import re
import sys
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlsplit, unquote
from xml.etree import ElementTree as ET

ROOT = Path(sys.argv[1] if len(sys.argv) > 1 else ".").resolve()
ORIGIN = "https://hacrc.org/"
ORIGIN_URL = urlsplit(ORIGIN)
errors, warnings, counts = set(), set(), Counter()
# Construct markers in pieces so the rule source itself does not resemble a credential.
secret = re.compile(r"-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|\bgh[pousr]_[A-Za-z0-9]{25,}|\bgithub_pat_[A-Za-z0-9_]{30,}|\b(?:AKIA|ASIA)[A-Z0-9]{16}\b|\bsk_live_[A-Za-z0-9]{16,}", re.I)
unfinished = re.compile(r"\b(?:placeholder|lorem ipsum|coming soon|to be added|to be confirmed|TBD)\b|picha itaongezwa", re.I)

def note(bucket, file, rule):
    bucket.add((file.relative_to(ROOT).as_posix(), rule))

class Page(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.refs, self.ids, self.text, self.jsonld = [], [], [], []
        self.base, self.title, self.lang = None, False, False
        self.redirect, self.csp, self.in_json, self.hidden_text = False, False, False, 0
        self.buffer = []
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag in ("script", "style"): self.hidden_text += 1
        if tag == "script" and a.get("type") == "application/ld+json":
            self.in_json, self.buffer = True, []
        if tag == "html": self.lang = bool(a.get("lang"))
        if tag == "title": self.title = True
        if tag == "base" and a.get("href"): self.base = a["href"]
        if tag == "meta":
            equiv = (a.get("http-equiv") or "").lower()
            self.redirect |= equiv == "refresh"
            self.csp |= equiv == "content-security-policy"
        if a.get("id"): self.ids.append(a["id"])
        for name in ("href", "src", "poster", "action"):
            if tag != "base" and a.get(name):
                self.refs.append((tag, name, a[name], a))
        if tag == "img" and "alt" not in a: self.text.append(("missing-alt", ""))
        if any(k.lower().startswith("on") for k in a): self.text.append(("inline-handler", ""))
        if tag == "img" and unfinished.search(a.get("alt") or ""): self.text.append(("placeholder", ""))
    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)
        if tag in ("script", "style"): self.handle_endtag(tag)
    def handle_endtag(self, tag):
        if tag in ("script", "style"): self.hidden_text = max(0, self.hidden_text - 1)
        if tag == "script" and self.in_json:
            self.jsonld.append("".join(self.buffer)); self.in_json = False
    def handle_data(self, data):
        if self.in_json: self.buffer.append(data)
        if not self.hidden_text and unfinished.search(data): self.text.append(("placeholder", ""))

def relative_target(file, value, base=None):
    relative = file.relative_to(ROOT).as_posix()
    url = urljoin(urljoin(ORIGIN, relative), base) if base else urljoin(ORIGIN, relative)
    # In nested pages fragments are anchored to the current document.
    resolved = urlsplit(urljoin(urljoin(ORIGIN, relative) if value.startswith("#") else url, value))
    if resolved.netloc != ORIGIN_URL.netloc or resolved.scheme != ORIGIN_URL.scheme:
        return None, None
    if not resolved.path.startswith(ORIGIN_URL.path): return False, None
    target = (ROOT / unquote(resolved.path[len(ORIGIN_URL.path):])).resolve()
    if not target.is_relative_to(ROOT): return False, None
    if target.is_dir(): target /= "index.html"
    return target, unquote(resolved.fragment)

def check_ref(file, value, tag, attr, attrs, base=None):
    counts["references"] += 1
    value = value.strip()
    if not value: return
    u = urlsplit(value)
    if u.scheme.lower() in ("javascript", "vbscript", "file"):
        note(errors, file, "unsafe URL scheme"); return
    if attr in {"src", "poster", "action"} or tag == "link":
        if u.scheme.lower() == "http": note(errors, file, "unencrypted resource or form endpoint")
    if attr == "action" and u.netloc and (u.scheme != "https" or u.netloc != "formspree.io"):
        note(errors, file, "unexpected external form endpoint")
    if attrs.get("target") == "_blank" and u.netloc and "noopener" not in (attrs.get("rel") or "").split():
        note(warnings, file, "external new-tab link missing explicit noopener")
    if u.scheme and u.scheme not in ("http", "https"): return
    target, fragment = relative_target(file, value, base)
    if target is False or (target is not None and not target.is_file()):
        note(errors, file, "missing or out-of-root internal target"); return
    if target and fragment and target in pages and fragment not in pages[target].ids:
        # Client-rendered headings can differ; confirm in browser rather than fail static checks.
        note(warnings, file, "fragment not in generated HTML; check rendered page")

paths = sorted(p for p in ROOT.rglob("*") if p.is_file() and not any(part.startswith(".") for part in p.relative_to(ROOT).parts) and "node_modules" not in p.relative_to(ROOT).parts)
pages = {}
for p in paths:
    if p.suffix.lower() != ".html": continue
    raw = p.read_text(encoding="utf-8")
    page = Page(); page.feed(raw); page.close(); pages[p] = page
    counts["HTML pages"] += 1
    if not re.match(r"\s*<!doctype html\s*>", raw, re.I): note(warnings, p, "missing HTML doctype")
    if not page.title or not page.lang: note(errors, p, "missing page title or language")
    if len(page.ids) != len(set(page.ids)): note(errors, p, "duplicate IDs")
    if not page.csp: note(warnings, p, "no meta CSP; check hosting policy before publication")
    for raw_json in page.jsonld:
        try: json.loads(raw_json)
        except ValueError: note(errors, p, "invalid JSON-LD")
    for kind, _ in page.text:
        note(warnings, p, {"missing-alt":"image missing alt attribute", "inline-handler":"inline event handler", "placeholder":"possible unfinished public text"}[kind])
for p, page in pages.items():
    for tag, attr, value, attrs in page.refs: check_ref(p, value, tag, attr, attrs, page.base)
for p in paths:
    ext = p.suffix.lower()
    if ext in (".html", ".js", ".css", ".json", ".xml", ".svg", ".txt", ".md", ".cjs", ".yml", ".yaml"):
        try: raw = p.read_text(encoding="utf-8")
        except UnicodeDecodeError: note(errors, p, "invalid UTF-8"); continue
        if secret.search(raw): note(errors, p, "credential-like value detected; inspect privately")
        if ext == ".css":
            for m in re.finditer(r"url\(\s*(['\"]?)(.*?)\1\s*\)", raw, re.I):
                check_ref(p, m.group(2), "stylesheet", "src", {})
        if ext in (".xml", ".svg"):
            try: ET.fromstring(raw)
            except ET.ParseError: note(errors, p, "invalid XML")
        if ext == ".svg" and re.search(r"<(?:script|foreignObject)\b|\bon\w+\s*=", raw, re.I):
            note(errors, p, "active SVG content")
    if "site-placeholder" in p.name.lower() or "tamtrp-orci-team" in p.name.lower():
        note(warnings, p, "legacy asset requires removal before launch")

# For production, require a complete sitemap of approved public canonical pages.
canonical_urls = set()
for file in pages:
    raw = file.read_text(encoding="utf-8")
    canonical = re.findall(r'<link rel="canonical" href="([^"]+)">', raw)
    if len(canonical) != 1 or not canonical[0].startswith(ORIGIN):
        note(errors, file, "missing or invalid production canonical URL")
        continue
    canonical_urls.add(canonical[0])
    if not re.search(r'<meta name="robots" content="index, follow">', raw):
        note(errors, file, "public page indexing directive missing")
    if re.search(r'<meta[^>]+name=["\'](?:robots|googlebot)["\'][^>]+noindex', raw, re.I):
        note(errors, file, "unexpected public noindex directive")
try:
    sitemap = ET.parse(ROOT / "sitemap.xml").getroot()
    sitemap_ns = "{http://www.sitemaps.org/schemas/sitemap/0.9}"
    locations = [node.text for node in sitemap.findall(sitemap_ns + "url/" + sitemap_ns + "loc")]
    if sitemap.tag != sitemap_ns + "urlset" or len(locations) != len(set(locations)) or set(locations) != canonical_urls:
        note(errors, ROOT / "sitemap.xml", "sitemap must list every unique canonical URL exactly once")
except (OSError, ET.ParseError):
    note(errors, ROOT / "sitemap.xml", "missing or invalid sitemap")
if (ROOT / "robots.txt").read_text(encoding="utf-8") != "User-agent: *\nDisallow:\n\nSitemap: " + ORIGIN + "sitemap.xml\n":
    note(errors, ROOT / "robots.txt", "public robots policy or sitemap declaration changed")

if not pages or ROOT / "index.html" not in pages: errors.add(("index.html", "missing entry page"))
print("Static audit:", ", ".join(f"{v} {k}" for k, v in counts.items()))
for label, findings in (("WARNING", warnings), ("ERROR", errors)):
    for file, rule in sorted(findings):
        print(f"{label}: {file}: {rule}")
print(f"{len(errors)} blocking findings; {len(warnings)} advisory findings")
sys.exit(bool(errors))
