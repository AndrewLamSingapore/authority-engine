"""Build a self-contained Chinese overview for a separately approved HTTPS origin.

Does not provision infrastructure, register domains, push Git refs or claim filing.
Python standard library only. Run from any directory.
"""
from __future__ import annotations

import argparse
import hashlib
import html
import json
import re
import shutil
import subprocess
import tempfile
from pathlib import Path
from urllib.parse import urlsplit
from xml.sax.saxutils import escape

ROOT = Path(__file__).resolve().parents[1]
INTERNATIONAL = "https://authority-engine-app.vercel.app"
OWNER = "AndrewLamSingapore"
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
        raise ValueError("Invalid Gitee namespace")
    return value


def refs(url: str) -> dict[str, str]:
    result = subprocess.run(["git", "ls-remote", "--heads", "--tags", url],
                            check=True, capture_output=True, text=True, timeout=60)
    out = {}
    for line in result.stdout.splitlines():
        sha, name = line.split("\t", 1)
        if not re.fullmatch(r"[0-9a-f]{40,64}", sha):
            raise ValueError("Invalid Git ref digest")
        out[name] = sha
    return out


def verify_mirrors(namespace: str) -> list[dict]:
    """Read-only comparison, never push, force-update or delete remote refs."""
    namespace = checked_owner(namespace)
    results = []
    for repo in REPOSITORIES:
        source = f"https://github.com/{OWNER}/{repo}.git"
        mirror = f"https://gitee.com/{namespace}/{repo}.git"
        try:
            a, b = refs(source), refs(mirror)
            missing = sorted(k for k, v in a.items() if b.get(k) != v)
            extra = sorted(set(b) - set(a))
            results.append({"repository": repo, "source": source, "mirror": mirror,
                            "source_main": a.get("refs/heads/main"),
                            "mirror_main": b.get("refs/heads/main"),
                            "matched": bool(a.get("refs/heads/main")) and not missing and not extra,
                            "missing_or_different": missing, "extra_refs": extra})
        except (OSError, subprocess.SubprocessError, ValueError):
            results.append({"repository": repo, "source": source, "mirror": mirror,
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
        page = re.sub(r'href="(/(?:orqevia|contact[^"]*|public-browser-evidence\.html)?)"',
                      lambda m: 'href="' + INTERNATIONAL + m[1] + '"', page)
        page = page.replace("中文概览；链接进入现有产品页面（以英文为主）。",
                            "中国发布候选：本页独立加载；现有产品链接指向国际站点，国内可达性及 Gitee 镜像尚待验证。")
        page = page.replace("访问Authority Engine（现有页面）", "访问国际站 Authority Engine")
        page = page.replace("（现有页面）", "（国际站点，国内可达性待验证）")
        page = page.replace("联系 Andrew（英文表单）", "联系 Andrew（国际站英文表单）")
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


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest="command", required=True)
    release = commands.add_parser("build")
    release.add_argument("--origin", required=True)
    release.add_argument("--output", type=Path, required=True)
    mirror = commands.add_parser("verify-mirrors")
    mirror.add_argument("--gitee-owner", required=True)
    args = parser.parse_args()
    if args.command == "build":
        print(json.dumps(build(args.output, args.origin), ensure_ascii=False, indent=2))
    else:
        result = verify_mirrors(args.gitee_owner)
        print(json.dumps(result, ensure_ascii=False, indent=2))
        raise SystemExit(0 if all(r["matched"] for r in result) else 1)


if __name__ == "__main__":
    main()
