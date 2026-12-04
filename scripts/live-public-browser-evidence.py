"""Unauthenticated public production browser capture. No writes to the website."""
import asyncio
import hashlib
import json
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import urlsplit

from playwright.async_api import async_playwright

ORIGIN = "https://authority-engine-app.vercel.app"
ROUTES = ["/", "/about", "/evidence", "/frameworks", "/cinematic", "/orqevia", "/velyqua", "/contact", "/professional-brief.html"]
OUT = Path("public-browser-evidence")
OUT.mkdir(exist_ok=True)


async def main():
    results = []
    observed_at = datetime.now(timezone.utc).isoformat()
    async with async_playwright() as p:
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
                for path in ROUTES:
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
    report = {
        "origin": ORIGIN,
        "observed_at_utc": observed_at,
        "scope": "Unauthenticated public production, first viewport captures, full home/about, selected film playback. External origins and non-read requests blocked. No physical device, authenticated workflow, audio judgment, or exhaustive audit.",
        "passed": sum(r["passed"] for r in results),
        "total": len(results),
        "results": results,
    }
    (OUT / "report.json").write_text(json.dumps(report, indent=2), encoding="utf-8")
    print("PUBLIC_BROWSER_SUMMARY", report["passed"], "/", report["total"], flush=True)
    if report["passed"] != report["total"]:
        raise SystemExit(1)


if __name__ == "__main__":
    asyncio.run(main())
