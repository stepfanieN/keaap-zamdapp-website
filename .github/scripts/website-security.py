"""Fail closed on unexpected public files and credential-shaped material.
Only counts/categories are logged; never print credential values or file contents.
"""
from pathlib import Path
import collections
import re
import subprocess
import sys
import shutil

root = Path(sys.argv[1]).resolve()
tracked = subprocess.check_output(["git", "-C", str(root), "ls-files", "-z"]).decode().split("\0")
allowed_meta = {".gitignore", ".nojekyll", "robots.txt", "sitemap.xml", "CNAME",
    ".github/workflows/website-qa.yml", ".github/scripts/website-static.py",
    ".github/scripts/website-browser.cjs", ".github/scripts/website-security.py"}
runtime_ext = {".html", ".css", ".js", ".jpg", ".jpeg", ".png", ".webp", ".svg", ".ttf"}
issues = collections.Counter()
secrets = {
    "private-key": re.compile(rb"-----BEGIN (?:RSA |EC |OPENSSH |DSA |ENCRYPTED )?PRIVATE KEY-----"),
    "github-token": re.compile(rb"\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{60,})\b"),
    "cloud-key": re.compile(rb"\b(?:AKIA|ASIA)[A-Z0-9]{16}\b"),
    "google-key": re.compile(rb"\bAIza[0-9A-Za-z_-]{35}\b"),
    "payment-key": re.compile(rb"\b(?:sk_live_|rk_live_)[0-9A-Za-z]{16,}\b"),
    "service-key": re.compile(rb"\b(?:sk-(?:proj-|svcacct-)?[A-Za-z0-9_-]{24,}|xox[baprs]-[A-Za-z0-9-]{16,})\b"),
    "credential-assignment": re.compile(rb"""(?i)\b(?:api[_-]?key|secret[_-]?key|client[_-]?secret|access[_-]?token|password)\s*[:=]\s*["'][A-Za-z0-9_+/=-]{20,}["']"""),
}
paths = [name for name in tracked if name]
# Cloudflare Pages preview: python3 .github/scripts/website-security.py . --pages
# Publish only dist/. Preview hosts remain noindex; production GitHub Pages is indexable.
csp = ("default-src 'none'; script-src 'self'; style-src 'self'; font-src 'self'; "
       "img-src 'self'; connect-src 'none'; base-uri 'self'; form-action 'none'; "
       "object-src 'none'; frame-src 'none'; worker-src 'none'; media-src 'none'; manifest-src 'self'")
headers = f"""/*
  Content-Security-Policy: {csp}; frame-ancestors 'none'
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()
  Strict-Transport-Security: max-age=86400
  X-Robots-Tag: noindex
  ! Access-Control-Allow-Origin
"""
public = []
runtime = 0
for name in paths:
    p = root / name
    if p.is_symlink() or not p.is_file(): 
        issues["unexpected tracked file type"] += 1
        continue
    if name in allowed_meta:
        continue
    rel = Path(name)
    allowed = (rel.suffix == ".html" and len(rel.parts) == 1) or (
        rel.parts[0] in {"assets", "zamdapp"} and rel.suffix.lower() in runtime_ext
    ) or name in {"assets/fonts/OFL.txt", "assets/fonts/OFL-BodoniModa.txt"}
    if not allowed or any(part.startswith(".") for part in rel.parts):
        issues["non-allowlisted public file"] += 1
        continue
    public.append(name)
    runtime += 1
    if re.search(r"(?i)(?:^|[/_.-])(?:admin|debug|backup|private|credentials?|secrets?|\.env)(?:[/_.-]|$)", name):
        issues["sensitive-looking path"] += 1
    if rel.suffix.lower() in {".html", ".js", ".css", ".svg"}:
        blob = p.read_bytes()
        for key, regex in secrets.items():
            if regex.search(blob): issues[key] += 1
        if re.search(rb"(?i)https?://(?:www\.)?formspree\.io/", blob):
            issues["retired form endpoint"] += 1
        if rel.suffix == ".js" and re.search(rb"\b(?:eval\s*\(|new\s+Function\s*\(|debugger\s*;)", blob):
            issues["dynamic executable or debug code"] += 1
        if rel.suffix == ".html":
            if re.search(rb"(?i)<(?:form|iframe|object|embed)\b", blob):
                # Contact forms must not exist. Local search/filter forms are allowed only without a submission target.
                for form in re.findall(rb"(?i)<form\b[^>]*>", blob):
                    if re.search(rb"(?i)\baction\s*=", form): issues["form submission target"] += 1
                if re.search(rb"(?i)<(?:iframe|object|embed)\b", blob): issues["embedded active content"] += 1
            if ('http-equiv="Content-Security-Policy" content="' + csp + '"').encode() not in blob:
                issues["Pages and HTML policy mismatch"] += 1
            if b"connect-src 'none'" not in blob or b"form-action 'none'" not in blob:
                issues["missing restricted CSP"] += 1
print(f"Checked {len(paths)} tracked files; {runtime} public runtime files.")
for category, count in sorted(issues.items()):
    print(f"BLOCKING: {category}: {count}")
print(f"Current-tree security findings: {sum(issues.values())}")
if issues:
    sys.exit(1)

if sys.argv[2:] == ["--pages"]:
    out = root / "dist"
    out.mkdir(exist_ok=False)
    for name in public:
        src = root / name
        if name not in paths or src.resolve() != src:
            sys.exit("Invalid preview input")
        dest = out / name
        dest.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(src, dest)
    (out / "robots.txt").write_text("User-agent: *\nDisallow:\n", encoding="utf-8")
    (out / "_headers").write_text(headers, encoding="utf-8")
    (out / "404.html").write_text(
        '<!doctype html><html lang="en"><meta charset="utf-8">'
        '<meta name="viewport" content="width=device-width, initial-scale=1">'
        f'<meta http-equiv="Content-Security-Policy" content="{csp}">'
        '<title>Page not found</title><main><h1>Page not found</h1>'
        '<a href="/">Return home</a><p lang="sw">Ukurasa haupatikani. '
        '<a href="/">Rudi mwanzo</a></p></main></html>', encoding="utf-8")
    print("Cloudflare Pages preview built in dist/")


