import hashlib
import tempfile
import zipfile
import json
from types import SimpleNamespace
import unittest
from pathlib import Path
from unittest.mock import patch

from scripts.china_publication import (build, origin, verify_mirrors, REPOSITORIES, ROOT,
                                       package_release, verify_archive, verify_release, refs)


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
            self.assertIn('href="https://authority-engine-app.vercel.app/gateway-zh.html"', page)
            self.assertNotIn('href="/gateway-zh.html"', page)
            for route in ("orqevia", "portal", "maxwell-excel", "velyqua", "living-worlds", "sky-tablet"):
                self.assertIn(f'href="https://authority-engine-app.vercel.app/{route}?lang=zh-CN"', page)
                self.assertNotIn(f'href="/{route}?lang=zh-CN"', page)
            self.assertIn('href="https://authority-engine-app.vercel.app/?lang=en"', page)
            self.assertNotIn('href="/?lang=en"', page)
            self.assertIn("选择应用（国际站）", page)
            self.assertLess(page.index('id="projects"'), page.index('id="evidence"'))
            self.assertIn('href="#contact"', page)
            self.assertIn('href="#main" lang="en"', page)
            self.assertIn("全部产品镜像一致性仍需独立核验", page)
            self.assertNotIn("<script", page.lower())
            self.assertIn("https://publication.example/", (out / "sitemap.xml").read_text())
            for file, digest in receipt["files"].items():
                self.assertEqual(hashlib.sha256((out / file).read_bytes()).hexdigest(), digest)
            with self.assertRaises(FileExistsError):
                build(out, "https://publication.example")

    def test_chinese_entry_points_offer_localized_overviews_first(self):
        for file in ("zh-CN.html", "gateway-zh.html"):
            page = (ROOT / "public" / file).read_text(encoding="utf-8")
            for route in ("orqevia", "portal", "maxwell-excel", "velyqua", "living-worlds", "sky-tablet"):
                with self.subTest(file=file, route=route):
                    self.assertIn(f'href="/{route}?lang=zh-CN"', page)
                    card = next(part for part in page.split("<article") if f'href="/{route}?lang=zh-CN"' in part)
                    self.assertEqual(card.split('href="', 1)[1].split('"', 1)[0], f"/{route}?lang=zh-CN")
            self.assertIn('property="og:locale" content="zh_CN"', page)
            self.assertIn('rel="alternate" hreflang="zh-CN"', page)
        home = (ROOT / "public" / "zh-CN.html").read_text(encoding="utf-8")
        self.assertIn('class="language" href="/?lang=en"', home)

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

    def test_atomgit_release_scope_and_anonymous_git(self):
        source = {"refs/heads/main": "a"*40, "refs/tags/v1": "b"*40, "refs/heads/dev": "c"*40}
        mirror = {"refs/heads/main": "a"*40, "refs/tags/v1": "b"*40}
        with patch("scripts.china_publication.refs", side_effect=[source, mirror]*10) as reader:
            rows = verify_mirrors("approved-owner", "atomgit", "release")
            self.assertTrue(all(row["matched"] for row in rows))
            self.assertTrue(all(row["scope"] == "release" for row in rows))
            self.assertTrue(reader.call_args_list[1].args[0].startswith("https://atomgit.com/approved-owner/"))
        with patch("scripts.china_publication.refs", side_effect=[source, mirror]*10):
            self.assertFalse(any(row["matched"] for row in verify_mirrors("approved-owner", "atomgit")))
        with patch("scripts.china_publication.subprocess.run", return_value=SimpleNamespace(stdout="a"*40+"\trefs/heads/main\n")) as git:
            self.assertEqual(refs("https://atomgit.com/approved-owner/example.git"), {"refs/heads/main": "a"*40})
            self.assertEqual(git.call_args.kwargs["env"]["GIT_TERMINAL_PROMPT"], "0")
            self.assertIn("credential.helper=", git.call_args.args[0])
        with self.assertRaises(ValueError):
            verify_mirrors("approved-owner", "unknown")

    def test_reproducible_package_and_recovery_integrity(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            site = root / "site"
            receipt = build(site, "https://publication.example")
            first, second = root / "one.zip", root / "two.zip"
            self.assertEqual(verify_release(site), receipt)
            packed = package_release(site, first)
            package_release(site, second)
            self.assertEqual(first.read_bytes(), second.read_bytes())
            self.assertEqual(verify_archive(first), receipt)
            self.assertEqual(packed["archive_sha256"], hashlib.sha256(first.read_bytes()).hexdigest())
            with self.assertRaises(FileExistsError):
                package_release(site, first)
            (site / "index.html").write_text("tampered")
            with self.assertRaisesRegex(ValueError, "checksum mismatch"):
                verify_release(site)
            self.assertEqual(verify_archive(first), receipt)
            with zipfile.ZipFile(first, "a") as z:
                z.writestr("../unexpected.txt", "not allowed")
            with self.assertRaisesRegex(ValueError, "unsafe archive"):
                verify_archive(first)

    def test_directory_rejects_unlisted_files_and_manifest_paths(self):
        with tempfile.TemporaryDirectory() as tmp:
            out = Path(tmp) / "site"
            manifest = build(out, "https://publication.example")
            (out / "unexpected.txt").write_text("no")
            with self.assertRaisesRegex(ValueError, "Unexpected release contents"):
                verify_release(out)
            (out / "unexpected.txt").unlink()
            manifest["files"]["../escape"] = "a"*64
            (out / "release-manifest.json").write_text(json.dumps(manifest))
            with self.assertRaisesRegex(ValueError, "Unexpected release manifest"):
                verify_release(out)


if __name__ == "__main__":
    unittest.main()
