import hashlib
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from scripts.china_publication import build, origin, verify_mirrors, REPOSITORIES, ROOT


class ChinaPublicationTests(unittest.TestCase):
    def test_portable_assets_and_manifest(self):
        with tempfile.TemporaryDirectory() as tmp:
            out = Path(tmp) / "release"
            receipt = build(out, "https://publication.example")
            page = (out / "index.html").read_text(encoding="utf-8")
            self.assertIn('lang="zh-CN"', page)
            self.assertIn('rel="canonical" href="https://publication.example/"', page)
            self.assertIn('href="/zh-CN.css"', page)
            self.assertIn('https://authority-engine-app.vercel.app/contact?', page)
            self.assertIn("Gitee 镜像尚待验证", page)
            self.assertNotIn("<script", page.lower())
            self.assertIn("https://publication.example/", (out / "sitemap.xml").read_text())
            for file, digest in receipt["files"].items():
                self.assertEqual(hashlib.sha256((out / file).read_bytes()).hexdigest(), digest)
            with self.assertRaises(FileExistsError):
                build(out, "https://publication.example")

    def test_origin_validation(self):
        for bad in ("http://example.com", "https://u:p@example.com", "https://example.com/path",
                    "https://example.com?token=secret", "https://example.com:443"):
            with self.subTest(bad=bad), self.assertRaises(ValueError):
                origin(bad)

    def test_mirror_readonly_and_mismatch(self):
        sample = {"refs/heads/main": "a" * 40, "refs/tags/v1": "b" * 40}
        with patch("scripts.china_publication.refs", return_value=sample) as reader:
            rows = verify_mirrors("approved-owner")
        self.assertEqual(len(rows), len(REPOSITORIES))
        self.assertTrue(all(row["matched"] for row in rows))
        self.assertEqual(reader.call_count, 20)
        with patch("scripts.china_publication.refs", side_effect=[sample, {"refs/heads/main": "c"*40}]*10):
            self.assertFalse(any(row["matched"] for row in verify_mirrors("approved-owner")))


if __name__ == "__main__":
    unittest.main()
