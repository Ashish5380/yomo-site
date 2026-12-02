#!/usr/bin/env python3
"""Build the Pages site from the adapted app design and the three document pages."""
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
        desc=("Yomo pricing: Free is available; Plus ₹399/month (₹3,990/year) and Pro ₹899/month "
              "(₹7,999/year) are planned, with no checkout. Exporting and deleting data stay free."),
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
assets = root / "assets"
def fingerprint(path):
    return sha256(path.read_bytes()).hexdigest()[:12]

# Keep browser imports versioned all the way down (adapter → design → helpers).
design = (HERE / "website_design.js").read_text(encoding="utf-8")
for name in ("dom", "i18n"):
    design = design.replace(f'"./{name}.js"', f'"./{name}.js?v={fingerprint(assets / (name + ".js"))}"')
(assets / "website_design.js").write_text(design, encoding="utf-8")
adapter = (HERE / "website_static.js").read_text(encoding="utf-8")
adapter = adapter.replace("__DESIGN_JS_HASH__", fingerprint(assets / "website_design.js"))
adapter = adapter.replace("__I18N_HASH__", fingerprint(assets / "i18n.js"))
(assets / "website_static.js").write_text(adapter, encoding="utf-8")

template = (HERE / "index_template.html").read_text(encoding="utf-8")
template = template.replace("__HOME_FALLBACK__", (HERE / "home_fallback.html").read_text(encoding="utf-8"))
for marker, filename in {
    "__DESIGN_CSS_HASH__": "website-landing.css",
    "__PUBLIC_CSS_HASH__": "public.css",
    "__ADAPTER_HASH__": "website_static.js",
}.items():
    template = template.replace(marker, fingerprint(assets / filename))
(root / "index.html").write_text(template, encoding="utf-8")
print(f"wrote {'index.html':16} {len(template.encode('utf-8')):>7,} bytes")
for filename, spec in PAGES.items():
    html = page(filename, spec["title"], spec["desc"], spec["active"], spec["body"])
    (root / filename).write_text(html, encoding="utf-8")
    print(f"wrote {filename:16} {len(html):>7,} bytes")
