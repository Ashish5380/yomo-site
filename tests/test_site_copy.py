"""Public copy contracts; run after python3 scripts/build.py."""
import re
import unittest
from html import unescape
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def page(name):
    return (ROOT / name).read_text()


def text(html):
    return ' '.join(unescape(re.sub(r'<[^>]+>', ' ', html)).split())


class SiteCopyTests(unittest.TestCase):
    def test_hero_prioritises_app_entry_and_illustrative_value(self):
        html = page('index.html')
        hero = html.split('id="scene"', 1)[1].split('</section>', 1)[0]
        self.assertIn('what you can afford', text(hero))
        self.assertIn('href="https://ashish-optiplex-3050.tailc5a2c0.ts.net:8443/#route=login">Get started</a>', hero)
        self.assertIn('Try the sample ledger', hero)
        self.assertIn('records you choose to connect', hero)
        self.assertNotIn('Available to spend', hero)

    def test_public_claims_describe_limits_and_actual_controls(self):
        home = text(page('index.html'))
        security = text(page('security.html'))
        about = text(page('about.html'))
        for required in ('estimated room to spend', 'missing or outdated', 'categorised automatically', 'active database', '14 days'):
            with self.subTest(home_claim=required):
                self.assertIn(required, home)
        for required in ('not restricted to bank senders by Google', 'Yomo applies sender filtering', 'active database', '14 days'):
            with self.subTest(security_claim=required):
                self.assertIn(required, security)
        self.assertNotIn('Delete everything, whenever.', security)
        self.assertIn('Open the records and calculations', about)
        for name in ('index.html', 'security.html', 'about.html', 'pricing.html'):
            content = text(page(name))
            for obsolete in ('One number you can trust', 'Every guess is yours to approve', 'No tabs', 'never touch', 'bank password or an OTP', 'No retention queue', 'database never holds', 'no code path', 'No payment, transfer or order-placement code'):
                with self.subTest(page=name, obsolete=obsolete):
                    self.assertNotIn(obsolete, content)
            self.assertNotIn('Stay ahead of your bills', content, 'Do not market the unreleased commitment workflow as live')

    def test_spending_features_precede_portfolio_and_tax(self):
        features = text(page('index.html').split('id="features"', 1)[1].split('</section>', 1)[0])
        self.assertLess(features.index('Know what is left after bills.'), features.index('Review a category'))
        self.assertLess(features.index('Review a category'), features.index('Portfolio context.'))
        self.assertLess(features.index('Portfolio context.'), features.index('Tax comparison.'))


if __name__ == '__main__':
    unittest.main()
