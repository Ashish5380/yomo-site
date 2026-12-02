"""Verify visible gaps between animated words, locally or on the live site."""
import functools
import http.server
import json
import sys
import threading
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parents[1]
server = None
if len(sys.argv) > 1:
    base = sys.argv[1]
else:
    server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(ROOT)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    base = f'http://127.0.0.1:{server.server_port}/'
results = []
try:
    with sync_playwright() as p:
        browser = p.chromium.launch(channel='chrome', headless=True)
        for width in (360, 390, 768, 1440):
            for motion in ('reduce', 'no-preference'):
                page = browser.new_page(viewport={'width':width, 'height':900}, reduced_motion=motion)
                page.goto(base, wait_until='networkidle')
                page.locator('.web-words').wait_for()
                for lang in ('en', 'hi'):
                    if lang == 'hi':
                        page.locator('#landing-lang').click(force=True)
                    page.locator('.web-words').scroll_into_view_if_needed()
                    page.evaluate('document.fonts.ready')
                    gaps = page.locator('.web-words').evaluate('''e => {
                      const r = [...e.children].map(n => n.getBoundingClientRect());
                      return r.slice(1).flatMap((b,i) => Math.abs(b.top-r[i].top)<2 ? [b.left-r[i].right] : []);
                    }''')
                    assert gaps and min(gaps) >= 4, (width, motion, lang, gaps)
                    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1')
                    results.append({'width':width,'motion':motion,'lang':lang,'min_gap':min(gaps)})
                page.close()
        browser.close()
    print(json.dumps({'base':base, 'passed':len(results), 'cases':results}, indent=2))
finally:
    if server:
        server.shutdown()
