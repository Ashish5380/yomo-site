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
    def test_hero_prioritises_invite_and_financial_value(self):
        html = page('index.html')
        hero = html.split('<div class="ix-cover-copy">', 1)[1].split('<div class="ix-orbit"', 1)[0]
        self.assertIn('what you can afford', text(hero))
        self.assertRegex(hero, r'class="ix-cover-primary" href="#request">Request invite</a>')
        self.assertIn('Try the sample ledger', hero)
        self.assertNotIn('data-open-roast', hero)
        self.assertEqual(html.count('data-open-roast'), 1)
        self.assertIn('records you choose to connect', html.split('</head>')[0])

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
        ids = re.findall(r'id="(feature-[a-z]+)"', page('index.html'))
        self.assertEqual(ids, ['feature-pacing', 'feature-merchant', 'feature-holdings', 'feature-tax'])


if __name__ == '__main__':
    unittest.main()
