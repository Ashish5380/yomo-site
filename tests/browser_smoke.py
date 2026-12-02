"""Real Chrome smoke against a local static server: python3 tests/browser_smoke.py."""
import json
import os
import subprocess
import time
import urllib.request
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
PORT = 18109
BASE = f"http://127.0.0.1:{PORT}"
OUT = Path(os.environ.get("YOMO_SMOKE_DIR", str(Path.home() / ".hermes/cache/scratch/yomo-site-new-design")))
OUT.mkdir(parents=True, exist_ok=True)
results = []

def check(name, assertion):
    if not assertion:
        raise AssertionError(name)
    results.append(name)

def measure(page):
    return page.evaluate("""() => ({width: document.documentElement.clientWidth, doc: document.documentElement.scrollWidth,
      scroll: document.querySelector('.web-scroll')?.scrollWidth || 0, scrollClient: document.querySelector('.web-scroll')?.clientWidth || 0})""")

server = subprocess.Popen(["python3", "-m", "http.server", str(PORT), "--bind", "127.0.0.1"], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
try:
    for _ in range(40):
        try:
            with urllib.request.urlopen(BASE + "/") as response:
                check("real_static_http_200", response.status == 200)
            break
        except OSError:
            time.sleep(.15)
    else:
        raise RuntimeError("Static HTTP server did not start")
    with sync_playwright() as p:
        browser = p.chromium.launch(channel="chrome", headless=True)
        try:
            desktop = browser.new_context(viewport={"width": 1440, "height": 900}, reduced_motion="no-preference")
            page = desktop.new_page()
            errors = []
            bad = []
            page.on("pageerror", lambda e: errors.append(str(e)))
            page.on("response", lambda r: bad.append(f"{r.status} {r.url}") if r.status >= 400 and r.url.startswith(BASE) else None)
            page.goto(BASE + "/", wait_until="networkidle")
            page.locator("#landing .web-hero h1").wait_for()
            page.screenshot(path=str(OUT / "desktop-hero.png"))
            check("desktop_app_design_mounted", "Give your money" in page.locator("#landing h1").inner_text())
            check("desktop_font_local", "WebGeist" in page.locator("#landing").evaluate("e => getComputedStyle(e).fontFamily"))
            check("desktop_no_overflow", measure(page)["doc"] <= measure(page)["width"] + 1)
            scroll = page.locator(".web-scroll")
            scroll.evaluate("e => e.scrollTop = 900")
            page.wait_for_timeout(200)
            phone_opacity = page.locator(".web-phone-stage").evaluate("e => Number(getComputedStyle(e).opacity)")
            check("scroll_timeline_phone_enters", phone_opacity > 0)
            page.locator(".web-hero button", has_text="Try the sample ledger").click(force=True)
            page.wait_for_timeout(750)
            check("sample_nav_scrolls", scroll.evaluate("e => e.scrollTop") > 1000)
            page.locator(".web-ask-choices button").nth(1).click()
            check("ask_second_working", "₹3,400" in page.locator(".web-ask-answer").inner_text())
            page.locator(".web-ask-choices button").nth(2).click()
            check("ask_tax_qualified", "planned tax comparison" in page.locator(".web-ask-answer").inner_text())
            page.locator(".web-spend-list button").nth(2).click()
            check("what_if_selection", "Astrology app" in page.locator(".web-spend-title").inner_text())
            page.locator(".web-spend-control button", has_text="+").click()
            check("what_if_zero_is_not_savings", page.locator(".web-spend-total").inner_text() == "₹0")
            page.locator(".web-spend-control button", has_text="−").click()
            check("what_if_updates_aria_live", "not booked savings" in page.locator(".web-spend-phone [role=status]").inner_text())
            page.locator("#voice .web-voice-choices button").nth(2).click()
            check("en_three_samples", "laptop" in page.locator(".web-voice-question").inner_text().lower())
            page.locator("#voice .web-lang-group button").nth(1).click()
            check("hi_three_samples", "लैपटॉप" in page.locator(".web-voice-question").inner_text())
            for lang, fragments in (("hi", ("वीकेंड", "सेविंग्स", "लैपटॉप")), ("en", ("weekend", "savings", "laptop"))):
                page.locator("#voice .web-lang-group button").nth(1 if lang == "hi" else 0).click()
                for index, fragment in enumerate(fragments):
                    page.locator("#voice .web-voice-choices button").nth(index).click()
                    check(f"voice_{lang}_{index + 1}_transcript", fragment in page.locator(".web-voice-question").inner_text().lower())
            page.locator("#voice .web-play").click()
            page.wait_for_timeout(400)
            check("audio_explicit_play_and_wave", page.locator(".web-voice-wave.is-playing").count() == 1)
            check("audio_local_english_clip", "/assets/audio/website-en-q3.mp3" in page.locator("#voice audio").get_attribute("src"))
            page.locator("#voice .web-voice-choices button").nth(0).click()
            check("audio_stops_on_question", page.locator("#voice audio").count() == 0)
            page.locator("#pricing .web-billing", has_text="Yearly").click()
            check("annual_prices", "₹3,990" in page.locator("#pricing").inner_text() and "₹7,999" in page.locator("#pricing").inner_text())
            check("planned_not_checkout", "No checkout available" in page.locator("#pricing").inner_text())
            page.locator("#faq .web-faq-row button").nth(2).click()
            check("faq_toggle", page.locator("#web-faq-2").is_visible())
            page.locator("#landing-lang").click()
            check("language_hinglish", page.locator("#landing").get_attribute("data-lang") == "hi")
            check("language_voice_independent", page.locator(".web-voice-card").get_attribute("lang") == "en")
            page.locator("#landing-lang").click()
            check("language_english", page.locator("#landing").get_attribute("data-lang") == "en")
            page.screenshot(path=str(OUT / "desktop-ask.png"))
            # Route callbacks are checked by click; no request is made to the private app.
            requested = []
            def abort_external(route):
                requested.append(route.request.url)
                route.abort()
            page.route("https://ashish-optiplex-3050.tailc5a2c0.ts.net:8443/**", abort_external)
            page.locator(".web-header-end button", has_text="Get started").click()
            page.wait_for_timeout(250)
            check("start_cta_external_login", requested == ["https://ashish-optiplex-3050.tailc5a2c0.ts.net:8443/"] and 'navigate("#route=login")' in (ROOT / 'assets/website_static.js').read_text())
            check("no_desktop_page_errors", not errors and not bad)
            desktop.close()

            mobile = browser.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, device_scale_factor=1)
            mp = mobile.new_page()
            mp_errors = []
            mp.on("pageerror", lambda e: mp_errors.append(str(e)))
            mp.goto(BASE + "/", wait_until="networkidle")
            mp.locator("#landing h1").wait_for()
            mp.screenshot(path=str(OUT / "mobile-hero.png"))
            check("mobile_no_overflow", measure(mp)["doc"] <= measure(mp)["width"] + 1 and measure(mp)["scroll"] <= measure(mp)["scrollClient"] + 1)
            check("mobile_header_cta_visible", mp.locator(".web-header-end button", has_text="Get started").is_visible())
            mp.locator(".web-menu-toggle").click()
            check("mobile_menu_expands", mp.locator(".web-menu-toggle").get_attribute("aria-expanded") == "true" and mp.locator("#web-mobile-menu").is_visible())
            check("mobile_nav_links", [mp.locator("#web-mobile-menu a").nth(i).get_attribute("href") for i in range(3)] == ["pricing.html", "security.html", "about.html"])
            mp.locator("#web-mobile-menu button", has_text="Features").click()
            check("mobile_menu_collapses", mp.locator(".web-menu-toggle").get_attribute("aria-expanded") == "false")
            mp.locator("#voice").scroll_into_view_if_needed()
            mp.screenshot(path=str(OUT / "mobile-voice.png"))
            check("mobile_no_page_errors", not mp_errors)
            mobile.close()

            reduced = browser.new_context(viewport={"width": 390, "height": 844}, reduced_motion="reduce")
            rp = reduced.new_page()
            rp.goto(BASE + "/", wait_until="networkidle")
            rp.locator("#landing h1").wait_for()
            check("reduced_motion_hero_visible", rp.locator(".web-hero").is_visible())
            check("reduced_motion_no_animations", rp.locator(".web-aurora-one").evaluate("e => getComputedStyle(e).animationName") == "none")
            rp.screenshot(path=str(OUT / "reduced-mobile.png"))
            reduced.close()

            nojs = browser.new_context(java_script_enabled=False, viewport={"width": 1280, "height": 800})
            np = nojs.new_page()
            np.goto(BASE + "/")
            check("noscript_home_readable", np.locator("#website-root h1").inner_text().startswith("Give your money"))
            check("noscript_external_ctas", np.locator('a[href$="#route=pair"]').count() >= 1)
            check("noscript_pricing_readiness", "planned" in np.locator("#pricing").inner_text())
            check("noscript_mobile_menu_present", np.locator(".web-fallback-menu summary").count() == 1)
            np.set_viewport_size({"width": 390, "height": 844})
            np.locator(".web-fallback-menu summary").click()
            check("noscript_mobile_navigation_opens", np.locator(".web-fallback-menu nav").is_visible())
            np.screenshot(path=str(OUT / "noscript-hero.png"))
            nojs.close()

            # A blocked module must leave the server-rendered document usable.
            ctx = browser.new_context()
            broken = ctx.new_page()
            broken.route("**/assets/website_static.js*", lambda route: route.abort())
            broken.goto(BASE + "/index.html")
            check("module_failure_preserves_home", broken.locator(".web-fallback h1").is_visible())
            check("module_failure_preserves_pricing_link", broken.locator('.web-fallback a[href="pricing.html"]').count() > 0)
            ctx.close()

            for name in ("pricing", "security", "about"):
                ctx = browser.new_context(viewport={"width": 1280, "height": 800})
                doc = ctx.new_page()
                doc.goto(BASE + f"/{name}.html", wait_until="networkidle")
                check(f"{name}_page_h1", doc.locator("h1").is_visible())
                check(f"{name}_site_navigation", doc.locator('header a[href="index.html"]').count() > 0)
                check(f"{name}_font_local", "WebGeist" in doc.locator("body").evaluate("e => getComputedStyle(e).fontFamily"))
                check(f"{name}_no_overflow", measure(doc)["doc"] <= measure(doc)["width"] + 1)
                if name == "pricing":
                    check("pricing_desktop_three_columns", doc.locator("#plans > .grid").evaluate("e => getComputedStyle(e).gridTemplateColumns.split(' ').length") == 3)
                if name == "security":
                    check("security_desktop_four_columns", doc.locator("main .lg\\:grid-cols-4").evaluate("e => getComputedStyle(e).gridTemplateColumns.split(' ').length") == 4)
                doc.screenshot(path=str(OUT / f"{name}.png"))
                if name == "pricing":
                    doc.locator('header a[href="index.html#features"]').first.click()
                    doc.locator("#landing").wait_for()
                    check("subpage_to_home_feature_anchor", doc.locator(".web-scroll").evaluate("e => e.scrollTop") > 1000)
                ctx.close()
        finally:
            browser.close()
    (OUT / "evidence.json").write_text(json.dumps({"base": BASE, "checks": results, "count": len(results), "desktop_phone_opacity_at_900px": phone_opacity, "screenshots": [str(p) for p in sorted(OUT.glob('*.png'))]}, indent=2))
    print(json.dumps({"passed": len(results), "evidence": str(OUT / 'evidence.json'), "screenshots": [str(p) for p in sorted(OUT.glob('*.png'))]}, indent=2))
finally:
    server.terminate()
    server.wait(timeout=5)
