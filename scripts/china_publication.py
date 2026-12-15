"""Build a self-contained Chinese overview for a separately approved HTTPS origin.

Does not provision infrastructure, register domains, push Git refs or claim filing.
Python standard library only. Run from any directory.
"""
from __future__ import annotations

import argparse
import hashlib
import os
import json
import re
import shutil
import subprocess
import tempfile
import zipfile
from pathlib import Path
from urllib.parse import urlsplit
from xml.sax.saxutils import escape

ROOT = Path(__file__).resolve().parents[1]
INTERNATIONAL = "https://authority-engine-app.vercel.app"
OWNER = "AndrewLamSingapore"
FORGES = {"gitee": "https://gitee.com", "atomgit": "https://atomgit.com"}
RELEASE_FILES = {"index.html", "zh-CN.css", "favicon.svg", "og-preview.png", "sitemap.xml", "robots.txt"}
MANIFEST_NAME = "release-manifest.json"
MAX_RELEASE_FILE = 32 * 1024 * 1024
REPOSITORIES = (
    "AndrewLamSingapore", "authority-engine", "orqevia", "velyqua",
    "velyqua-website", "the-portal", "living-worlds", "sky-tablet",
    "maxwell-operations-toolkit", "lam-flask-portfolio",
)


def origin(value: str) -> str:
    u = urlsplit(value)
    if (u.scheme != "https" or not u.hostname or u.username or u.password
            or u.path not in ("", "/") or u.query or u.fragment
            or u.port is not None
            or not re.fullmatch(r"[A-Za-z0-9.-]+", u.hostname)
            or "." not in u.hostname or u.hostname.endswith(".")):
        raise ValueError("Specify an approved HTTPS domain origin without a path.")
    return "https://" + u.hostname.lower()


def checked_owner(value: str) -> str:
    if not re.fullmatch(r"[A-Za-z0-9_-]{1,80}", value):
        raise ValueError("Invalid mirror namespace")
    return value


def refs(url: str) -> dict[str, str]:
    # Anonymous verification: ignore inherited Git credentials, configuration
    # and checkout-specific URL rewrites. No interactive credential prompts.
    env = {k: v for k, v in os.environ.items() if not k.upper().startswith("GIT_")}
    env.update(GIT_CONFIG_NOSYSTEM="1", GIT_CONFIG_GLOBAL=os.devnull,
               GIT_TERMINAL_PROMPT="0", GIT_ASKPASS="", SSH_ASKPASS="")
    with tempfile.TemporaryDirectory(prefix="china-refs-") as work:
        result = subprocess.run(
            ["git", "-c", "credential.helper=", "-c", "core.askPass=",
             "-c", "http.followRedirects=false", "ls-remote", "--heads", "--tags", url],
            cwd=work, env=env, check=True, capture_output=True, text=True, timeout=60)

    out = {}
    for line in result.stdout.splitlines():
        sha, name = line.split("\t", 1)
        if not re.fullmatch(r"[0-9a-f]{40,64}", sha):
            raise ValueError("Invalid Git ref digest")
        out[name] = sha
    return out


def verify_mirrors(namespace: str, forge: str = "gitee", scope: str = "all") -> list[dict]:
    """Read-only comparison, never push, force-update or delete remote refs."""
    namespace = checked_owner(namespace)
    if forge not in FORGES or scope not in {"all", "release"}:
        raise ValueError("Unknown mirror forge or comparison scope")
    def selected(items):
        return items if scope == "all" else {k: v for k, v in items.items()
                                            if k == "refs/heads/main" or k.startswith("refs/tags/")}
    results = []
    for repo in REPOSITORIES:
        source = f"https://github.com/{OWNER}/{repo}.git"
        mirror = f"{FORGES[forge]}/{namespace}/{repo}.git"
        try:
            a, b = selected(refs(source)), selected(refs(mirror))
            missing = sorted(k for k, v in a.items() if b.get(k) != v)
            extra = sorted(set(b) - set(a))
            results.append({"repository": repo, "source": source, "mirror": mirror, "forge": forge, "scope": scope,
                            "source_main": a.get("refs/heads/main"),
                            "mirror_main": b.get("refs/heads/main"),
                            "matched": bool(a.get("refs/heads/main")) and not missing and not extra,
                            "missing_or_different": missing, "extra_refs": extra})
        except (OSError, subprocess.SubprocessError, ValueError):
            results.append({"repository": repo, "source": source, "mirror": mirror, "forge": forge, "scope": scope,
                            "matched": False, "error": "Git refs unavailable"})
    return results


def build(output: Path, domain: str, public: Path = ROOT / "public") -> dict:
    domain = origin(domain)
    if output.exists():
        raise FileExistsError("Choose a new output directory; never overwrite a release.")
    output.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(dir=output.parent, prefix=".china-release-") as tmp:
        stage = Path(tmp) / "site"
        stage.mkdir()
        page = (public / "zh-CN.html").read_text(encoding="utf-8")
        page = page.replace(INTERNATIONAL + "/zh-CN.html", domain + "/")
        page = page.replace(INTERNATIONAL + "/og-preview.png", domain + "/og-preview.png")
        # The standalone overview has no domestic product routes yet. Every
        # external product link remains explicitly labelled and optional.
        page = re.sub(r'href="(/(?:(?:orqevia|portal|maxwell-excel|velyqua|living-worlds|sky-tablet)(?:\?lang=zh-CN)?|gateway-zh\.html|contact[^"]*|public-browser-evidence\.html|\?lang=en)?)"',
                      lambda m: 'href="' + INTERNATIONAL + m[1] + '"', page)
        page = page.replace("六个核心项目提供中文介绍；独立应用可能使用英文界面。",
                            "中国发布候选：本页独立加载；产品链接指向国际站点，国内可达性待验证。全部产品镜像一致性仍需独立核验。")
        page = page.replace("访问英文主页（英文为主）", "访问国际站 Authority Engine")
        page = page.replace("按实际需求选择应用", "选择应用（国际站）")
        page = page.replace("（英文为主）", "（国际站点，国内可达性待验证）")
        page = page.replace("联系 Andrew", "联系 Andrew（国际站，国内可达性待验证）")
        (stage / "index.html").write_text(page, encoding="utf-8")
        for name in ("zh-CN.css", "favicon.svg", "og-preview.png"):
            shutil.copyfile(public / name, stage / name)
        (stage / "sitemap.xml").write_text(
            '<?xml version="1.0" encoding="UTF-8"?>\n'
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
            f'<url><loc>{escape(domain + "/")}</loc></url></urlset>\n', encoding="utf-8")
        (stage / "robots.txt").write_text(
            f"User-agent: *\nAllow: /\nSitemap: {domain}/sitemap.xml\n", encoding="utf-8")
        manifest = {"schema": 1, "origin": domain,
                    "scope": "static Chinese overview only; not domestic product runtime or filing approval",
                    "files": {p.name: hashlib.sha256(p.read_bytes()).hexdigest()
                              for p in sorted(stage.iterdir())}}
        (stage / "release-manifest.json").write_text(
            json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        stage.rename(output)
    return manifest


def _release_check(read) -> dict:
    manifest = json.loads(read(MANIFEST_NAME).decode("utf-8"))
    if not isinstance(manifest, dict) or manifest.get("schema") != 1:
        raise ValueError("Unsupported release manifest")
    if origin(manifest.get("origin", "")) != manifest["origin"]:
        raise ValueError("Noncanonical manifest origin")
    files = manifest.get("files")
    if not isinstance(files, dict) or set(files) != RELEASE_FILES:
        raise ValueError("Unexpected release manifest files")
    for name, digest in files.items():
        if not isinstance(digest, str) or not re.fullmatch(r"[0-9a-f]{64}", digest):
            raise ValueError("Invalid release digest")
        if hashlib.sha256(read(name)).hexdigest() != digest:
            raise ValueError("Release checksum mismatch: " + name)
    return manifest


def verify_release(directory: Path) -> dict:
    if directory.is_symlink() or not directory.is_dir():
        raise ValueError("Expected a real release directory")
    if {p.name for p in directory.iterdir()} != RELEASE_FILES | {MANIFEST_NAME}:
        raise ValueError("Unexpected release contents")
    def read(name):
        path = directory / name
        if path.is_symlink() or not path.is_file() or path.stat().st_size > MAX_RELEASE_FILE:
            raise ValueError("Invalid release file: " + name)
        return path.read_bytes()
    return _release_check(read)


def verify_archive(archive: Path) -> dict:
    """Verify exact names and digests without extracting or executing files."""
    with zipfile.ZipFile(archive) as z:
        entries = z.infolist()
        if (len(entries) != len(RELEASE_FILES) + 1
                or {x.filename for x in entries} != RELEASE_FILES | {MANIFEST_NAME}
                or any(x.is_dir() or x.file_size > MAX_RELEASE_FILE or x.flag_bits & 1
                       or ((x.external_attr >> 16) & 0o170000) not in {0, 0o100000}
                       for x in entries)):
            raise ValueError("Unexpected or unsafe archive contents")
        return _release_check(z.read)


def package_release(directory: Path, archive: Path) -> dict:
    """Create a reproducible archive from a verified overview; never overwrite."""
    expected = verify_release(directory)
    archive.parent.mkdir(parents=True, exist_ok=True)
    # Build and verify first, then publish exclusively. Fixed ZIP timestamps
    # ensure identical bytes for the same release, independent of file mtimes.
    with tempfile.TemporaryDirectory(dir=archive.parent, prefix=".china-package-") as tmp:
        candidate = Path(tmp) / "release.zip"
        with zipfile.ZipFile(candidate, "w", compression=zipfile.ZIP_DEFLATED) as z:
            for name in sorted(RELEASE_FILES | {MANIFEST_NAME}):
                path = directory / name
                if path.is_symlink() or not path.is_file() or path.stat().st_size > MAX_RELEASE_FILE:
                    raise ValueError("Invalid release file: " + name)
                item = zipfile.ZipInfo(name, date_time=(1980, 1, 1, 0, 0, 0))
                item.create_system = 3
                item.external_attr = 0o100644 << 16
                item.compress_type = zipfile.ZIP_DEFLATED
                z.writestr(item, path.read_bytes(), compresslevel=9)
        if verify_archive(candidate) != expected:
            raise ValueError("Release changed while packaging")
        with archive.open("xb") as out:
            try:
                with candidate.open("rb") as inp:
                    shutil.copyfileobj(inp, out)
            except Exception:
                out.close()
                archive.unlink(missing_ok=True)
                raise
    return {"manifest": expected, "archive_sha256": hashlib.sha256(archive.read_bytes()).hexdigest(),
            "scope": "portable overview; checksum integrity, not publisher signature"}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest="command", required=True)
    release = commands.add_parser("build")
    release.add_argument("--origin", required=True)
    release.add_argument("--output", type=Path, required=True)
    mirror = commands.add_parser("verify-mirrors")
    mirror.add_argument("--gitee-owner")  # backward-compatible Gitee invocation
    mirror.add_argument("--owner")
    mirror.add_argument("--forge", choices=sorted(FORGES), default="gitee")
    mirror.add_argument("--scope", choices=("all", "release"), default="all")
    package = commands.add_parser("package")
    package.add_argument("--directory", type=Path, required=True)
    package.add_argument("--output", type=Path, required=True)
    verify = commands.add_parser("verify-release")
    verify.add_argument("--path", type=Path, required=True)
    args = parser.parse_args()
    if args.command == "build":
        print(json.dumps(build(args.output, args.origin), ensure_ascii=False, indent=2))
    elif args.command == "package":
        print(json.dumps(package_release(args.directory, args.output), ensure_ascii=False, indent=2))
    elif args.command == "verify-release":
        result = verify_release(args.path) if args.path.is_dir() else verify_archive(args.path)
        print(json.dumps(result, ensure_ascii=False, indent=2))
    else:
        if bool(args.owner) == bool(args.gitee_owner) or (args.gitee_owner and args.forge != "gitee"):
            parser.error("Supply exactly one namespace; --gitee-owner is Gitee-only")
        result = verify_mirrors(args.owner or args.gitee_owner, args.forge, args.scope)
        print(json.dumps(result, ensure_ascii=False, indent=2))
        raise SystemExit(0 if all(r["matched"] for r in result) else 1)


if __name__ == "__main__":
    main()
