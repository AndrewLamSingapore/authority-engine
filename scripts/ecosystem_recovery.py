"""Revision-pinned public Git source recovery. No deployment or code execution.

Python standard library and a current Git installation. Fetch is explicit and
per repository, uses a fixed public HTTPS origin, and requires network access.
Recovery imports a verified bundle into a new bare repository without checkout.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[1]
LOCK = ROOT / "docs" / "ECOSYSTEM-SOURCE-LOCK.json"
OWNER = "AndrewLamSingapore"
REPOS = frozenset((
    OWNER, "authority-engine", "orqevia", "velyqua", "velyqua-website",
    "the-portal", "living-worlds", "sky-tablet", "maxwell-operations-toolkit",
    "lam-flask-portfolio",
))
REF = "refs/heads/recovery"
SHA = re.compile(r"[0-9a-f]{40}")
DIGEST = re.compile(r"[0-9a-f]{64}")


def sha256(path):
    h = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            h.update(chunk)
    return h.hexdigest()


def inventory(path=LOCK):
    data = json.loads(path.read_text(encoding="utf-8"))
    if data.get("schema") != 1 or data.get("owner") != OWNER:
        raise ValueError("Unexpected source inventory")
    rows = data["repositories"]
    if len(rows) != len(REPOS) or {r["repository"] for r in rows} != REPOS:
        raise ValueError("Inventory must contain exactly the ten public repositories")
    for row in rows:
        if not SHA.fullmatch(row["main"]):
            raise ValueError("Invalid canonical revision")
        prs = set()
        for item in row["candidates"]:
            pr = item["pr"]
            if type(pr) is not int or pr <= 0 or pr in prs or not SHA.fullmatch(item["commit"]):
                raise ValueError("Invalid candidate pin")
            if not item.get("passed_workflows") or any(
                type(x) is not int or x <= 0 for x in item["passed_workflows"]
            ):
                raise ValueError("Candidate needs recorded workflow identifiers")
            prs.add(pr)
    return data


def selection(repo, candidate=None, lock=LOCK):
    row = next((x for x in inventory(lock)["repositories"] if x["repository"] == repo), None)
    if row is None:
        raise ValueError("Unknown public repository")
    if candidate is None:
        return {"repository": repo, "revision": row["main"], "scope": "main", "pr": None}
    item = next((x for x in row["candidates"] if x["pr"] == candidate), None)
    if item is None:
        raise ValueError("Candidate not pinned in the reviewed inventory")
    return {"repository": repo, "revision": item["commit"], "scope": "candidate", "pr": candidate}


def git(work, *args, timeout=900):
    # Use the explicit cwd, no user/system config, no credential prompts,
    # inherited Git configuration, remote redirects or external hooks.
    env = {k: v for k, v in os.environ.items() if not k.upper().startswith("GIT_")}
    env.update(GIT_CONFIG_NOSYSTEM="1", GIT_CONFIG_GLOBAL=os.devnull,
               GIT_TERMINAL_PROMPT="0", GIT_ASKPASS="", SSH_ASKPASS="",
               GIT_ALLOW_PROTOCOL="https:file", GIT_PROTOCOL_FROM_USER="0")
    result = subprocess.run(
        ["git", "-c", "credential.helper=", "-c", "core.askPass=",
         "-c", "core.hooksPath=" + os.devnull, "-c", "http.followRedirects=false",
         "-c", "protocol.https.allow=always", "-c", "protocol.file.allow=always",
         *map(str, args)], cwd=work, env=env, check=True,
        capture_output=True, text=True, timeout=timeout,
    )
    return result.stdout.strip()


def init_bare(path):
    git(path.parent, "init", "--bare", "--initial-branch=recovery", path)
    # Never materialize source, run hooks, initialize submodules or load LFS.
    return path


def receipt_for(pin, bundle):
    return {"schema": 1, **pin, "bundle": "source.bundle",
            "bytes": bundle.stat().st_size, "sha256": sha256(bundle),
            "contains": "pinned revision and reachable Git commit history",
            "excludes": "dependencies, LFS objects, submodules, releases, credentials, databases, model weights and runtime state"}


def inspect_package(package, pin):
    if package.is_symlink() or not package.is_dir():
        raise ValueError("Expected an ordinary package directory")
    if {p.name for p in package.iterdir()} != {"source.bundle", "receipt.json"}:
        raise ValueError("Unexpected package contents")
    bundle, manifest = package / "source.bundle", package / "receipt.json"
    if any(p.is_symlink() or not p.is_file() for p in (bundle, manifest)):
        raise ValueError("Package cannot contain symlinks")
    if manifest.stat().st_size > 16384:
        raise ValueError("Receipt too large")
    record = json.loads(manifest.read_text(encoding="utf-8"))
    expected = receipt_for(pin, bundle)
    if record != expected:
        raise ValueError("Source receipt or checksum mismatch")
    return record


def import_bundle(package, pin, destination):
    record = inspect_package(package, pin)
    bundle = (package / "source.bundle").resolve()
    # Stage in the destination filesystem. Refuse existing directories.
    if destination.exists() or destination.is_symlink():
        raise FileExistsError("Recovery never overwrites an existing repository")
    destination.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(dir=destination.parent, prefix=".source-import-") as tmp:
        stage = init_bare(Path(tmp) / "repository")
        git(stage, "bundle", "verify", bundle)
        heads = git(stage, "bundle", "list-heads", bundle).splitlines()
        if heads != [pin["revision"] + " " + REF]:
            raise ValueError("Unexpected bundled revision or references")
        git(stage, "fetch", "--no-tags", "--no-recurse-submodules", bundle, REF + ":" + REF)
        if git(stage, "rev-parse", REF) != pin["revision"]:
            raise ValueError("Restored revision mismatch")
        git(stage, "fsck", "--full", "--no-reflogs")
        if sha256(bundle) != record["sha256"]:
            raise ValueError("Bundle changed during verification")
        # Exclusive reservation before moving the staged repository. No
        # existing working copy is used or overwritten.
        destination.mkdir()
        try:
            for child in stage.iterdir():
                child.rename(destination / child.name)
        except Exception:
            shutil.rmtree(destination)
            raise
    return record


def create_package(pin, destination, remote=None):
    # remote is an internal test seam. CLI always uses the fixed public URL.
    url = remote or f"https://github.com/{OWNER}/{pin['repository']}.git"
    if destination.exists() or destination.is_symlink():
        raise FileExistsError("Choose a new source package directory")
    destination.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(dir=destination.parent, prefix=".source-backup-") as tmp:
        root = Path(tmp)
        bare = init_bare(root / "repository")
        git(bare, "fetch", "--no-tags", "--no-recurse-submodules", url, pin["revision"])
        if git(bare, "rev-parse", "FETCH_HEAD") != pin["revision"]:
            raise ValueError("Fetched revision does not match the inventory")
        git(bare, "update-ref", REF, pin["revision"])
        stage = root / "package"
        stage.mkdir()
        bundle = stage / "source.bundle"
        git(bare, "bundle", "create", bundle, REF)
        record = receipt_for(pin, bundle)
        (stage / "receipt.json").write_text(json.dumps(record, indent=2) + "\n", encoding="utf-8")
        # Prove independent Git import from the bundle alone before accepting.
        import_bundle(stage, pin, root / "restore-check")
        destination.mkdir()
        try:
            for child in stage.iterdir():
                child.rename(destination / child.name)
        except Exception:
            shutil.rmtree(destination)
            raise
    return record


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    sub = parser.add_subparsers(dest="command", required=True)
    sub.add_parser("inventory")
    for name in ("backup", "verify", "restore"):
        cmd = sub.add_parser(name)
        cmd.add_argument("--repo", required=True, choices=sorted(REPOS))
        cmd.add_argument("--candidate", type=int)
        cmd.add_argument("--package", type=Path, required=True)
        if name == "restore":
            cmd.add_argument("--output", type=Path, required=True)
    args = parser.parse_args()
    if args.command == "inventory":
        result = inventory()
    else:
        pin = selection(args.repo, args.candidate)
        if args.command == "backup":
            result = create_package(pin, args.package)
        elif args.command == "restore":
            result = import_bundle(args.package, pin, args.output)
        else:
            # Full Git validation into a temporary bare repository, not only
            # a digest check. No network needed for verify or restore.
            with tempfile.TemporaryDirectory(prefix="source-verify-") as tmp:
                result = import_bundle(args.package, pin, Path(tmp) / "verified")
    print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
