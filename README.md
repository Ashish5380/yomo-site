# meetyomo.in

Static Yomo marketing site, deployed from this repository's `main` branch through GitHub Pages (`CNAME`: `meetyomo.in`). This is separate from the Yomo app repository.

## Build

`python3 scripts/build.py` generates the four committed HTML pages. Do not edit generated HTML directly.

- `scripts/index_template.html` is the approved interactive home-page design, adapted from the design preview. Its original motion and layout live in `assets/preview-design.css` and `assets/preview-interactions.js`. `assets/preview-tailwind.css` is the captured, local Tailwind utility stylesheet, so the home-page design does not depend on the Tailwind CDN. All imagery uses the existing local `assets/mascot.png`.
- `scripts/build_site.py`, `scripts/pages_other.py`, `assets/site.css`, `assets/preview-brand.css`, and `assets/site.js` render the Pricing, Security, and About pages with the same cream/green palette. `scripts/pages_index.py` retains the old page body only because `pages_other.py` imports its shared invite-form helper.
- The build fingerprints stylesheet/script URLs. Run it after every source or asset change and commit the resulting HTML.

Preview with `python3 -m http.server 8109` and open `http://localhost:8109/`. The home page's invite forms open a prefilled email to `hello@prasthana.in`; there is no form backend. Plans are Free, Plus ₹399/month (₹3,990/year), and Pro ₹899/month (₹7,999/year); beta upgrades are activated manually.

Before deploying, run `python3 -m unittest discover -s tests -v` after the build. The copy contracts cover hero priorities, qualified affordability, Gmail permission versus app filtering, deletion/backup wording, and spending-first feature order. Do not advertise the confirmation-first commitment workflow as available until the app release is deployed and verified.

Test the home page at desktop and phone widths, including the floating-card introduction/replay, sample ledger calculation, Roast Mode, walkthrough, billing switch, mobile menu, dark mode, and reduced-motion behavior. Then push `main`, wait for the GitHub Pages build for that commit, and check the public page and its fingerprinted assets.
