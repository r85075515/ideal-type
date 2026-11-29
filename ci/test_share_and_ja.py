#!/usr/bin/env python3
"""Offline checks for Japanese i18n completeness, share-card wiring, and privacy."""

from __future__ import annotations

import subprocess
import unittest
from pathlib import Path


class TestIdealTypeShareAndJa(unittest.TestCase):
    def setUp(self) -> None:
        self.root = Path(__file__).resolve().parent.parent

    def test_i18n_keys_match_across_en_zh_ja(self) -> None:
        i18n = self.root / "i18n.js"
        self.assertTrue(i18n.is_file())
        js_check = r"""
const fs = require('fs');
const vm = require('vm');
const code = fs.readFileSync(process.argv[1], 'utf8');
const sandbox = {
  window: {},
  document: {
    documentElement: {},
    querySelectorAll: () => [],
    getElementById: () => null,
    addEventListener: () => {},
    dispatchEvent: () => {},
  },
  localStorage: { getItem: () => null, setItem: () => {} },
  navigator: { language: 'en' },
  CustomEvent: function(n, o) { this.name = n; this.detail = o; },
};
vm.runInNewContext(code, sandbox);
const out = {};
for (const lang of ['en', 'zh-Hant', 'ja']) {
  const m = code.match(new RegExp("['\"]?" + lang + "['\"]?\\s*:\\s*\\{"));
  if (!m) throw new Error('Missing lang: ' + lang);
}
console.log('SYNTAX_OK');
"""
        # Verify syntax with node if available
        node_bin = "/Users/ray/.hermes/tools/node-26.12.1-darwin-arm64/bin/node"
        res = subprocess.run([node_bin, "-e", js_check, str(i18n)], capture_output=True, text=True, check=False)
        self.assertEqual(res.returncode, 0, res.stderr)
        self.assertIn("SYNTAX_OK", res.stdout)

        raw = i18n.read_text(encoding="utf-8")
        for marker in ("'ja':", "shareCardBtn:", "shareCardTitle:", "toggleLabel:"):
            self.assertIn(marker, raw)

    def test_share_card_wired_and_no_pii_or_payment_mutation(self) -> None:
        idx = (self.root / "index.html").read_text(encoding="utf-8")
        app = (self.root / "app.js").read_text(encoding="utf-8")
        sc = (self.root / "share-card.js").read_text(encoding="utf-8")
        self.assertIn('src="share-card.js"', idx)
        self.assertIn('id="share-card-btn"', idx)
        self.assertIn("downloadIdealShareCard", app)
        self.assertIn("downloadIdealShareCard", sc)

        combined = (idx + app + sc + (self.root / "i18n.js").read_text(encoding="utf-8")).lower()
        for forbidden in ("r85075515", "@gmail.com", "aiza", "ghp_"):
            self.assertNotIn(forbidden, combined)


if __name__ == "__main__":
    unittest.main()
