"""Unauthenticated public production browser capture. No writes to the website."""
import asyncio
import hashlib
import json
import os
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import urlsplit

from playwright.async_api import async_playwright


async def read_revision(p):
    request = await p.request.new_context()
    try:
        response = await request.get(ORIGIN + '/api/health', timeout=15000)
        if response.status != 200:
            raise RuntimeError('Public health endpoint unavailable')
        body = await response.json()
        revision = body.get('revision')
        if body.get('service') != 'authority-engine' or not isinstance(revision, str) or len(revision) != 40 or any(c not in '0123456789abcdef' for c in revision):
            raise RuntimeError('Public deployment revision not established')
        return revision
    finally:
        await request.dispose()


ORIGIN = "https://authority-engine-app.vercel.app"
ROUTES = ["/", "/about", "/evidence", "/frameworks", "/cinematic", "/orqevia", "/velyqua", "/contact", "/professional-brief.html"]
OUT = Path("public-browser-evidence")
OUT.mkdir(exist_ok=True)


async def main():
    results = []
    observed_at = datetime.now(timezone.utc).isoformat()
    async with async_playwright() as p:
        expected = os.environ.get("EXPECTED_PRODUCTION_REVISION", "")
        for attempt in range(30):
            revision_before = await read_revision(p)
            if not expected or revision_before == expected:
                break
            if attempt == 29:
                raise RuntimeError("Expected production revision did not become available")
            await asyncio.sleep(10)
        routes = list(ROUTES)
        request = await p.request.new_context()
        try:
            for path in ("/public-browser-evidence.html", "/trust-fabric.html", "/ai-web3-briefing.html", "/ecosystem-architecture.html", "/maxwell-receipt.html", "/velyqua-receipt.html", "/portal-receipt.html", "/genesis-receipt.html", "/living-worlds-receipt.html", "/verification-centre.html"):
                response = await request.get(ORIGIN + path, timeout=15000)
                if response.status == 200 and ('href="' + ORIGIN + path + '"') in await response.text():
                    routes.append(path)
                elif expected and Path('public' + path).is_file():
                    raise RuntimeError('Expected public route not deployed: ' + path)
        finally:
            await request.dispose()
        for name in ("chromium", "webkit"):
            browser = await getattr(p, name).launch()
            for width, height in ((390, 844), (1440, 900)):
                context = await browser.new_context(
                    viewport={"width": width, "height": height},
                    device_scale_factor=1,
                    color_scheme="light",
                    reduced_motion="reduce",
                    service_workers="block",
                    accept_downloads=False,
                )

                async def read_only(route):
                    req = route.request
                    u = urlsplit(req.url)
                    if req.method not in ("GET", "HEAD", "OPTIONS") or u.scheme != "https" or u.netloc != urlsplit(ORIGIN).netloc:
                        await route.abort()
                    else:
                        await route.continue_()

                await context.route("**/*", read_only)
                for path in routes:
                    page = await context.new_page()
                    errors = []
                    page.on("pageerror", lambda error: errors.append(str(error)[:240]))
                    slug = path.strip("/").replace("/", "-").replace(".html", "") or "home"
                    item = {"browser": name, "viewport": [width, height], "route": path}
                    try:
                        response = await page.goto(ORIGIN + path, wait_until="domcontentloaded", timeout=30000)
                        await page.locator("main h1").first.wait_for(timeout=15000)
                        await page.evaluate("() => document.fonts.ready")
                        await page.wait_for_timeout(500)
                        item.update({
                            "http_status": response.status if response else None,
                            "final_url": page.url,
                            "title": await page.title(),
                            "h1": await page.locator("main h1").first.inner_text(),
                            "overflow_px": await page.evaluate("() => Math.max(0,document.documentElement.scrollWidth-innerWidth)"),
                            "page_errors": errors,
                        })
                        filename = f"{name}-{width}-{slug}.png"
                        await page.screenshot(path=OUT / filename, animations="disabled", timeout=15000)
                        item["screenshot"] = filename
                        item["sha256"] = hashlib.sha256((OUT / filename).read_bytes()).hexdigest()
                        item["passed"] = item["http_status"] == 200 and item["overflow_px"] <= 1 and not errors
                        if path == "/cinematic":
                            await page.get_by_role("button", name="Watch the film", exact=False).click(timeout=10000)
                            # Avoid Playwright string-predicate eval under production CSP.
                            # Poll an actual element using direct evaluate; never bypass CSP.
                            video = page.locator("video").first
                            await video.wait_for(state="visible", timeout=10000)
                            for _ in range(50):
                                playing = await video.evaluate("(v) => v.currentTime > 2 && !v.paused && v.videoWidth > 0")
                                if playing:
                                    break
                                await asyncio.sleep(0.5)
                            else:
                                raise RuntimeError("Playback did not advance within 25 seconds")
                            filename = f"{name}-{width}-{slug}-playing.png"
                            await page.screenshot(path=OUT / filename, animations="disabled", timeout=15000)
                            item["playback_screenshot"] = filename
                            item["playback_sha256"] = hashlib.sha256((OUT / filename).read_bytes()).hexdigest()
                            item["playback_observed"] = True
                        if path in ("/maxwell-receipt.html", "/velyqua-receipt.html", "/portal-receipt.html", "/genesis-receipt.html", "/living-worlds-receipt.html"):
                            await page.get_by_role("button", name="Verify receipt").click()
                            await page.get_by_role("heading", name="VALID", exact=True).wait_for(timeout=10000)
                            for label in ("Tamper with artifact", "Change scope to production", "Tamper with signature"):
                                await page.get_by_role("button", name=label).click()
                                await page.get_by_role("button", name="Verify receipt").click()
                                await page.get_by_role("heading", name="INVALID", exact=True).wait_for(timeout=10000)
                            item[{"/maxwell-receipt.html": "maxwell_receipt_verified", "/velyqua-receipt.html": "velyqua_receipt_verified", "/portal-receipt.html": "portal_receipt_verified", "/genesis-receipt.html": "genesis_receipt_verified", "/living-worlds-receipt.html": "living_worlds_receipt_verified"}[path]] = True
                            if path == "/living-worlds-receipt.html":
                                await page.get_by_role("button", name="Assert unsupported real-world authority").click()
                                await page.get_by_role("button", name="Verify receipt").click()
                                await page.get_by_role("heading", name="INVALID", exact=True).wait_for(timeout=10000)
                            if path == "/genesis-receipt.html":
                                await page.get_by_role("button", name="Assert unsupported historical proof").click()
                                await page.get_by_role("button", name="Verify receipt").click()
                                await page.get_by_role("heading", name="INVALID", exact=True).wait_for(timeout=10000)
                            if path == "/portal-receipt.html":
                                await page.get_by_role("button", name="Promote hypothesis to verified").click()
                                await page.get_by_role("button", name="Verify receipt").click()
                                await page.get_by_role("heading", name="INVALID", exact=True).wait_for(timeout=10000)
                        if path == "/verification-centre.html":
                            await page.get_by_role("heading", name="Ecosystem Intelligence & Verification Centre", exact=True).wait_for(timeout=10000)
                            for slug in ("maxwell", "velyqua", "portal", "genesis", "living-worlds"):
                                await page.locator('a[href="/' + slug + '-receipt.html"]').first.wait_for(state="visible", timeout=10000)
                            item["verification_centre_links"] = 5
                        if path == "/ecosystem-architecture.html":
                            diagrams = page.locator("figure img")
                            if await diagrams.count() != 3 or not await diagrams.evaluate_all("(imgs) => imgs.every(i => i.complete && i.naturalWidth > 0)"):
                                raise RuntimeError("Architecture diagrams missing or failed to load")
                            item["architecture_diagrams_observed"] = 3
                        if path == '/trust-fabric.html':
                            await page.get_by_role('button', name='Verify receipt').click()
                            await page.get_by_role('heading', name='VALID', exact=True).wait_for(timeout=10000)
                            await page.get_by_role('button', name='Tamper with artifact').click()
                            await page.get_by_role('button', name='Verify receipt').click()
                            await page.get_by_role('heading', name='INVALID', exact=True).wait_for(timeout=10000)
                            item['synthetic_tamper_check'] = True
                        if path in ("/", "/about"):
                            filename = f"{name}-{width}-{slug}-full.png"
                            await page.screenshot(path=OUT / filename, full_page=True, animations="disabled", timeout=15000)
                            item["full_page_screenshot"] = filename
                            item["full_page_sha256"] = hashlib.sha256((OUT / filename).read_bytes()).hexdigest()
                    except Exception as exc:
                        item["passed"] = False
                        item["error"] = str(exc)[:500]
                    finally:
                        await page.close()
                    results.append(item)
                    print("PUBLIC_BROWSER", json.dumps(item, ensure_ascii=True), flush=True)
                await context.close()
            await browser.close()
        revision_after = await read_revision(p)
    report = {
        "revision_before": revision_before,
        "revision_after": revision_after,
        "revision_stable": revision_before == revision_after,
        "origin": ORIGIN,
        "observed_at_utc": observed_at,
        "scope": "Unauthenticated public production, first viewport captures, full home/about, selected film playback. External origins and non-read requests blocked. No physical device, authenticated workflow, audio judgment, or exhaustive audit.",
        "passed": sum(r["passed"] for r in results),
        "total": len(results),
        "results": results,
    }
    (OUT / "report.json").write_text(json.dumps(report, indent=2), encoding="utf-8")
    print("PUBLIC_BROWSER_SUMMARY", report["passed"], "/", report["total"], flush=True)
    if report["passed"] != report["total"] or not report["revision_stable"]:
        raise SystemExit(1)


if __name__ == "__main__":
    asyncio.run(main())
