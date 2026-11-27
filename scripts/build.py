#!/usr/bin/env python3
"""Render the Yomo marketing site. Usage: python3 scripts/build.py

The home page is the approved interactive design export, with its exact
animation CSS and JavaScript kept in local assets. The other three pages use
the shared shell in build_site.py and their bodies in pages_other.py.
"""
import sys
from hashlib import sha256
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))

from build_site import page  # noqa: E402
from pages_other import ABOUT, PRICING, SECURITY  # noqa: E402

PAGES = {
    "pricing.html": dict(
        title="Pricing — Free, Plus ₹399/mo, Pro ₹899/mo | Yomo",
        desc=("Yomo pricing: start free, then Plus at ₹399/month (₹3,990/year) for the full picture, or Pro at "
              "₹899/month (₹7,999/year) for tax and what-if planning. Exporting and deleting your data stay free."),
        active="pricing",
        body=PRICING,
    ),
    "security.html": dict(
        title="Security & privacy — read-only account access | Yomo",
        desc=("How Yomo reads Indian bank alerts, statements and broker holdings without a bank password: read-only "
              "feeds, Gmail permission details, encrypted storage, in-app deletion and backup retention."),
        active="security",
        body=SECURITY,
    ),
    "about.html": dict(
        title="About Yomo — a money app that counts like an accountant",
        desc=("Yomo is a chat-first money assistant built in India by Prasthana. Understand spending and affordability with "
              "code-computed calculations and read-only account access. Check the records behind your answer."),
        active="about",
        body=ABOUT,
    ),
}

root = HERE.parent
template = (HERE / "index_template.html").read_text(encoding="utf-8")
for marker, filename in {
    "__TAILWIND_HASH__": "preview-tailwind.css",
    "__SITE_CSS_HASH__": "site.css",
    "__DESIGN_HASH__": "preview-design.css",
    "__SCRIPT_HASH__": "preview-interactions.js",
}.items():
    template = template.replace(marker, sha256((root / "assets" / filename).read_bytes()).hexdigest()[:12])
(root / "index.html").write_text(template, encoding="utf-8")
print(f"wrote {'index.html':16} {len(template.encode('utf-8')):>7,} bytes")
for filename, spec in PAGES.items():
    html = page(filename, spec["title"], spec["desc"], spec["active"], spec["body"])
    (root / filename).write_text(html, encoding="utf-8")
    print(f"wrote {filename:16} {len(html):>7,} bytes")
