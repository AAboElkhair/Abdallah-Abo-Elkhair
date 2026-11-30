"""Adds browser security rules to every published page (GitHub Pages cannot send security headers, so they go in <meta> tags).

    python3 _build/harden.py          # update every .html page in place (safe to run again and again)
    python3 _build/harden.py --check  # only report pages whose rules are missing or out of date (exit 1 if any)

Each page gets, right after <meta charset>:
  - a Content-Security-Policy that lets the page run only its own scripts (files from this site, plus the exact inline
    scripts it has now, by SHA-256 hash) and Google Analytics, and load fonts only from Google Fonts. Anything injected
    later (a hijacked link, a bad extension, a script someone slips in) is blocked by the browser;
  - a Referrer-Policy, so full page addresses are not sent to other sites.

Run it after any build that changes a page's inline <script> (build_articles.py and build_mq.py call it at the end).
If a page's inline script changes and this is not re-run, that script is blocked: the --check mode finds such pages.
Pages synced from the Egyptian-Healthcare-Code repo (ehfg/ = code text, ehfg/rooms/ = room models) are covered too once this is run after the sync.
"""
import base64
import hashlib
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SKIP_DIRS = {'.git', '_build', '_content', 'node_modules'}

GA = 'https://www.googletagmanager.com'
GA_DATA = 'https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com'
# the A+ MQ trial form talks to its signup server and to FormSubmit
APLUS_CONNECT = 'https://aamq-signup.abdallah-aboelkhair.workers.dev https://formsubmit.co'

CSP_RE = re.compile(r'<meta http-equiv="Content-Security-Policy" content="[^"]*">')
REF_RE = re.compile(r'<meta name="referrer" content="[^"]*">')
INLINE_RE = re.compile(r'<script(?![^>]*\bsrc=)([^>]*)>(.*?)</script>', re.S | re.I)
CHARSET_RE = re.compile(r'<meta charset="[^"]*">', re.I)


def inline_hashes(html):
    out = []
    for m in INLINE_RE.finditer(html):
        attrs, body = m.group(1), m.group(2)
        t = re.search(r'type="([^"]*)"', attrs)
        if t and t.group(1).lower() not in ('text/javascript', 'module', 'application/javascript'):
            continue  # JSON-LD and other data blocks are not run, so CSP does not apply to them
        h = base64.b64encode(hashlib.sha256(body.encode('utf-8')).digest()).decode()
        if h not in out:
            out.append(h)
    return out


def policy(rel, html):
    connect = "'self' " + GA_DATA
    if rel.parts and rel.parts[0] == 'aplus-mq':
        connect += ' ' + APLUS_CONNECT
    scripts = ' '.join("'sha256-%s'" % h for h in inline_hashes(html))
    return '; '.join([
        "default-src 'self'",
        ("script-src 'self' %s %s" % (scripts, GA)).replace('  ', ' '),
        "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
        "font-src 'self' data: https://fonts.gstatic.com",
        "img-src 'self' data: blob: " + GA_DATA,
        "connect-src " + connect,
        "media-src 'self'",
        "frame-src 'none'",
        "worker-src 'self' blob:",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self' https://formsubmit.co",
        "upgrade-insecure-requests",
    ])


def harden(text, rel):
    text = CSP_RE.sub('', text)
    text = REF_RE.sub('', text)
    m = CHARSET_RE.search(text)
    if not m:
        return None
    tags = ('<meta http-equiv="Content-Security-Policy" content="%s">' % policy(rel, text) +
            '<meta name="referrer" content="strict-origin-when-cross-origin">')
    return text[:m.end()] + tags + text[m.end():]


def pages():
    for p in sorted(ROOT.rglob('*.html')):
        rel = p.relative_to(ROOT)
        if any(part in SKIP_DIRS for part in rel.parts):
            continue
        if p.name.startswith('google') and p.stat().st_size < 200:
            continue  # Google's site-verification file must stay byte for byte
        yield p, rel


def main(argv=None):
    check = '--check' in (argv or sys.argv[1:])
    changed, skipped = [], []
    for p, rel in pages():
        old = p.read_text(encoding='utf-8')
        new = harden(old, rel)
        if new is None:
            skipped.append(str(rel))
            continue
        if new != old:
            changed.append(str(rel))
            if not check:
                p.write_text(new, encoding='utf-8')
    for s in skipped:
        print('no <meta charset>, left as is:', s)
    if check:
        for c in changed:
            print('out of date:', c)
        return 1 if changed else 0
    print('security rules updated on %d page(s)' % len(changed))
    return 0


if __name__ == '__main__':
    sys.exit(main())
