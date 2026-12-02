"""Public GitHub Pages adaptation contracts; run after scripts/build.py."""
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
APP = "https://ashish-optiplex-3050.tailc5a2c0.ts.net"


class PublicWebsiteTests(unittest.TestCase):
    def test_all_public_app_links_use_funnel_https_port(self):
        for name in ('index.html', 'pricing.html', 'security.html', 'about.html',
                     'assets/website_static.js', 'scripts/website_static.js',
                     'scripts/home_fallback.html', 'scripts/build_site.py'):
            with self.subTest(file=name):
                content = (ROOT / name).read_text()
                self.assertNotIn('.ts.net:8443', content)
                self.assertNotIn('.ts.net:8444', content)
                self.assertIn(APP, content)

    def test_home_has_readable_no_script_content_and_source_design(self):
        html = (ROOT / "index.html").read_text()
        self.assertIn('<noscript>', html)
        self.assertIn('Give your money', html)
        self.assertIn('SAMPLE LEDGER', html)
        self.assertIn('RECORDED SAMPLE', html)
        self.assertIn('web-landing', html)
        self.assertIn('assets/website-landing.css?v=', html)
        self.assertIn('assets/website_static.js?v=', html)
        self.assertIn('href="pricing.html"', html)
        self.assertIn('href="security.html"', html)
        self.assertIn('href="about.html"', html)
        self.assertIn(f'href="{APP}/#route=login"', html)
        self.assertIn(f'href="{APP}/#route=pair"', html)
        self.assertIn(f'href="{APP}/privacy"', html)
        self.assertNotIn('https://fonts.googleapis.com', html)

    def test_static_adapter_is_real_local_app_route_without_fake_auth(self):
        adapter = (ROOT / "assets/website_static.js").read_text()
        design = (ROOT / "assets/website_design.js").read_text()
        self.assertIn('createWebsite', adapter)
        self.assertIn('getLang', design)
        self.assertIn('aria-live', design)
        self.assertIn('aria-expanded', design)
        self.assertIn('web-mobile-menu', design)
        self.assertIn('website-${voiceLang}', design)
        self.assertIn('/assets/audio/', design)
        self.assertNotIn('/static/audio/', design)
        self.assertNotRegex(adapter, r'fetch\(|/login\b|/me\b')
        self.assertRegex(adapter, r'website_design\.js\?v=[0-9a-f]{12}')
        self.assertRegex(design, r'dom\.js\?v=[0-9a-f]{12}')
        self.assertRegex(design, r'i18n\.js\?v=[0-9a-f]{12}')
        self.assertEqual(len(list((ROOT / 'assets/audio').glob('website-*.mp3'))), 12)

    def test_subpages_share_new_brand_without_remote_runtime_assets(self):
        for name in ('pricing.html', 'security.html', 'about.html'):
            with self.subTest(page=name):
                html = (ROOT / name).read_text()
                self.assertIn('assets/website-landing.css?v=', html)
                self.assertIn('href="index.html"', html)
                self.assertIn('href="pricing.html"', html)
                self.assertIn('href="security.html"', html)
                self.assertIn('href="about.html"', html)
                self.assertIn('Read-only', html)
                self.assertNotIn('cdn.tailwindcss.com', html)
                self.assertNotIn('fonts.googleapis.com', html)
                self.assertIn(f'href="{APP}/#route=login"', html)


if __name__ == '__main__':
    unittest.main()
