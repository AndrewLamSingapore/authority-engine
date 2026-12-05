import json
from pathlib import Path
import tempfile
import unittest

from scripts.ecosystem_recovery import (
    REPOS, create_package, git, import_bundle, inspect_package, inventory, selection,
)


class EcosystemRecoveryTests(unittest.TestCase):
    def test_inventory_and_explicit_candidate_selection(self):
        data = inventory()
        self.assertEqual({x["repository"] for x in data["repositories"]}, REPOS)
        self.assertEqual(selection("authority-engine")["scope"], "main")
        candidate = selection("authority-engine", 202)
        self.assertEqual(candidate["scope"], "candidate")
        self.assertNotEqual(candidate["revision"], selection("authority-engine")["revision"])
        self.assertEqual(sum(len(row["candidates"]) for row in data["repositories"]), 9)
        with self.assertRaises(ValueError):
            selection("authority-engine", 199)
        with self.assertRaises(ValueError):
            selection("authority-engine", 999999)
        with self.assertRaises(ValueError):
            selection("unknown")

    def test_real_local_git_backup_restore_and_tamper_rejection(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            source = root / "source"
            git(root, "init", "--initial-branch=main", source)
            (source / "README.md").write_text("non-sensitive synthetic fixture")
            git(source, "add", "README.md")
            git(source, "-c", "user.name=Fixture", "-c", "user.email=fixture@example.invalid",
                "commit", "-m", "fixture")
            sha = git(source, "rev-parse", "HEAD")
            pin = {"repository": "authority-engine", "revision": sha, "scope": "main", "pr": None}
            package, restored = root / "package", root / "restored.git"
            receipt = create_package(pin, package, remote=str(source))
            self.assertEqual(inspect_package(package, pin), receipt)
            self.assertEqual(import_bundle(package, pin, restored), receipt)
            self.assertEqual(git(restored, "rev-parse", "refs/heads/recovery"), sha)
            self.assertEqual(git(restored, "show", "refs/heads/recovery:README.md"),
                             "non-sensitive synthetic fixture")
            self.assertEqual(git(restored, "rev-parse", "--is-bare-repository"), "true")
            with self.assertRaises(FileExistsError):
                import_bundle(package, pin, restored)
            with self.assertRaises(FileExistsError):
                create_package(pin, package, remote=str(source))
            wrong = {**pin, "scope": "candidate", "pr": 199}
            with self.assertRaisesRegex(ValueError, "checksum mismatch"):
                inspect_package(package, wrong)
            with (package / "source.bundle").open("ab") as stream:
                stream.write(b"tamper")
            with self.assertRaisesRegex(ValueError, "checksum mismatch"):
                import_bundle(package, pin, root / "bad.git")
            self.assertFalse((root / "bad.git").exists())
            self.assertEqual(git(restored, "rev-parse", "refs/heads/recovery"), sha)

    def test_unlisted_files_rejected(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / "receipt.json").write_text("{}")
            (root / "source.bundle").write_bytes(b"fixture")
            (root / "unexpected").write_bytes(b"x")
            with self.assertRaisesRegex(ValueError, "Unexpected package contents"):
                inspect_package(root, selection("authority-engine"))


if __name__ == "__main__":
    unittest.main()
