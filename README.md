# meetyomo.in

Static GitHub Pages website, published only from this repository's `main` branch. The app lives separately. This branch changes the site source and generated pages only; building or testing does **not** publish, restart the app, or change DNS. `CNAME` remains `meetyomo.in`.

## Build

Run `python3 scripts/build.py` from any directory. Commit the generated `index.html`, `pricing.html`, `security.html`, `about.html`, `assets/website_design.js`, and `assets/website_static.js` with their sources. Never edit generated HTML or JS directly.

- `scripts/website_design.js` adapts the approved app landing composition (`money_agent/static/js/website_design.js`) for the public Pages site. `assets/website-landing.css` retains its local scroll, view, scan, card, and voice-wave animations, with reduced-motion handling. The build fingerprints the adapter, design module, its `dom.js` and `i18n.js` imports, and stylesheets.
- `scripts/website_static.js` is the small adapter: all Get started and Log in actions enter the real app's `/#route=login`; invite-link entry is `/#route=pair`; privacy opens the app's `/privacy`. The app remains responsible for login, pairing, consent, personal calculations, and paid-tier availability. The HTTPS app apex on port 443 is exposed publicly through Tailscale Funnel; ports 8443 and 8444 remain tailnet-only. Public DNS and a direct public-Funnel-IP probe verified the apex and `/health` returned 200 during this release check. Do not substitute a fake checkout or auth endpoint.
- `scripts/index_template.html` and `scripts/home_fallback.html` generate HTML with actual readable content, public prices, nav, and external links even with scripts off or an ES-module failure. The interactive examples and audio require JS. `assets/dom.js` and `assets/i18n.js` are small standalone helpers; they do not load authenticated app modules.
- Twelve sample clips, local Geist/Geist Mono/Noto Sans Devanagari fonts, and their license notices live under `assets/audio/` and `assets/vendor/website-geist/`. The recordings are supplied examples only; they do not listen or record. Avoid CDN fonts, hotlinked imagery, or fabricated user data.
- `scripts/pages_other.py` holds the document-page bodies; `scripts/build_site.py` holds their shared shell; `assets/public.css` gives those pages and the no-JS home the charcoal/cream/champagne palette. `assets/site.js` only handles mobile menu, scroll reveal, and the optional email draft form on document pages. The address stays `hello@prasthana.in`; a draft is not a submitted invite.

Free is available. Plus (₹399/month or ₹3,990/year) and Pro (₹899/month or ₹7,999/year) are **planned** on the approved landing; no public checkout exists. Plan figures in illustrations are not personal balances, booked savings, tax returns, or permission to spend.

## Checks

```
python3 scripts/build.py
python3 -m unittest discover -s tests -v
python3 tests/browser_smoke.py
```

The browser script launches real Chrome and its own local `python3 -m http.server` against the repo root—no successful API responses are mocked. It exercises desktop, phone, reduced motion, no-JS fallback, language, three English/Hindi sample choices, audio, what-if, FAQ, CTA route callbacks, navigation, and document pages. Screenshots and `evidence.json` go under `~/.hermes/cache/scratch/yomo-site-new-design/` (override with `YOMO_SMOKE_DIR`). Verify generated file repeatability after the build. Do not push/deploy this branch as part of local implementation.
