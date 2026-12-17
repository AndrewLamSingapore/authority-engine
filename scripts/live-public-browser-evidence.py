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
CHINESE_ROUTES = (
    "/zh-CN.html", "/gateway-zh.html",
    "/orqevia?lang=zh-CN", "/portal?lang=zh-CN",
    "/maxwell-excel?lang=zh-CN", "/velyqua?lang=zh-CN",
    "/living-worlds?lang=zh-CN", "/sky-tablet?lang=zh-CN",
    "/contact?source=orqevia&intent=collaboration&lang=zh-CN",
)
CHINESE_PRODUCTS = CHINESE_ROUTES[2:8]
CURRENT_FILM = "/cinematic-assets/living-frontier-20261210/film-480p.mp4"
RETIRED_FILMS = (
    "/cinematic-assets/frontier-full.mp4",
    "/cinematic-assets/frontier-iphone-light.mp4",
    "/cinematic-assets/frontier-compatible.webm",
    "/cinematic-assets/authority-film-v2.mp4",
    "/cinematic-assets/authority-film-v2.webm",
)


async def observe_greater_vision(page, item, filename, chinese=False):
    """Inspect the public vision itself, not just the first viewport."""
    section = page.locator("#greater-vision")
    await section.wait_for(state="visible", timeout=10000)
    heading = "未来愿景" if chinese else "The Greater Vision"
    await section.get_by_role("heading", name=heading, exact=True).wait_for(state="visible")
    expected = (
        ["超越对话。", "超越孤立的智能体。", "迈向互联、可问责的智能。"]
        if chinese else
        ["Beyond conversation.", "Beyond isolated agents.", "Towards interconnected, accountable intelligence."]
    )
    copy = section.locator(".oq-vision-copy")
    closing = section.locator(".oq-vision-closing > span")
    await copy.wait_for(state="visible")
    if await closing.all_inner_texts() != expected:
        raise RuntimeError("Greater Vision closing statement missing or out of order")
    if not all([await line.is_visible() for line in await closing.all()]):
        raise RuntimeError("Greater Vision closing statement is not fully visible")
    metrics = await section.evaluate("""el => {
        const p = el.querySelector('.oq-vision-copy');
        const c = el.querySelector('.oq-vision-closing');
        const s = getComputedStyle(p);
        const cs = getComputedStyle(c);
        const r = p.getBoundingClientRect();
        const concealed = [el, p, c, ...c.children].some(node => {
          for (let n = node; n; n = n.parentElement) {
            const style = getComputedStyle(n);
            if (n.hidden || n.getAttribute('aria-hidden') === 'true' ||
                style.display === 'none' || style.visibility !== 'visible' ||
                Number(style.opacity) === 0 || (n.tagName === 'DETAILS' && !n.open)) return true;
          }
          return false;
        });
        return {size: parseFloat(s.fontSize), line: parseFloat(s.lineHeight),
                family: s.fontFamily, weight: s.fontWeight,
                closing_size: parseFloat(cs.fontSize), closing_line: parseFloat(cs.lineHeight),
                width: r.width, language: el.closest('[lang]')?.lang,
                overflow: Math.max(0, p.scrollWidth-p.clientWidth, c.scrollWidth-c.clientWidth),
                concealed, fits_viewport: r.left >= -1 && r.right <= innerWidth + 1};
    }""")
    if not (18 <= metrics["size"] <= 20.1 and metrics["line"] / metrics["size"] >= 1.7
            and metrics["closing_size"] >= 20 and metrics["closing_line"] / metrics["closing_size"] >= 1.5
            and metrics["overflow"] <= 1 and metrics["fits_viewport"] and not metrics["concealed"]
            and metrics["language"] == ("zh-CN" if chinese else "en")):
        raise RuntimeError("Greater Vision readability or visibility regression: " + json.dumps(metrics))
    if not any(font in metrics["family"] for font in ("system-ui", "PingFang SC", "Microsoft YaHei")):
        raise RuntimeError("Greater Vision native font stack missing")
    await section.screenshot(path=OUT / filename, animations="disabled", timeout=15000)
    item["greater_vision"] = metrics
    item["greater_vision_screenshot"] = filename
    item["greater_vision_sha256"] = hashlib.sha256((OUT / filename).read_bytes()).hexdigest()


async def observe_chinese(p, results):
    # Browser emulation is not physical iOS Safari, WeChat or mainland carrier evidence.
    browser = await p.webkit.launch()
    context = await browser.new_context(
        **p.devices["iPhone 13"], locale="zh-CN", color_scheme="light",
        reduced_motion="reduce", service_workers="block", accept_downloads=False,
    )

    async def read_only(route):
        req = route.request
        u = urlsplit(req.url)
        if req.method not in ("GET", "HEAD", "OPTIONS") or u.scheme != "https" or u.netloc != urlsplit(ORIGIN).netloc:
            await route.abort()
        else:
            await route.continue_()

    await context.route("**/*", read_only)
    # Record WebKit's diagnostic capability separately from functional taps.
    try:
        for path in CHINESE_ROUTES:
            page = await context.new_page()
            errors = []
            page.on("pageerror", lambda error: errors.append(str(error)[:240]))
            item = {"browser": "webkit", "device": "iPhone 13 emulation", "route": path,
                    "physical_device": False, "network_scope": "CI runner; not a mainland carrier"}
            try:
                response = await page.goto(ORIGIN + path, wait_until="domcontentloaded", timeout=30000)
                await page.locator("main h1").first.wait_for(timeout=15000)
                await page.wait_for_function("document.documentElement.lang === 'zh-CN'")
                await page.evaluate("() => document.fonts.ready")
                item.update({
                    "http_status": response.status if response else None,
                    "final_url": page.url,
                    "h1": await page.locator("main h1").first.inner_text(),
                    "language": await page.locator("html").get_attribute("lang"),
                    "overflow_px": await page.evaluate("() => Math.max(0,document.documentElement.scrollWidth-innerWidth)"),
                    "touch_points_reported": await page.evaluate("() => navigator.maxTouchPoints"),
                    "navigation_timing_ms": await page.evaluate("""() => {
                      const n=performance.getEntriesByType('navigation')[0];
                      return n ? {responseStart:Math.round(n.responseStart),domContentLoaded:Math.round(n.domContentLoadedEventEnd)} : null;
                    }"""),
                })
                slug = urlsplit(path).path.strip("/").replace("/", "-").replace(".html", "")
                filename = f"webkit-iphone13-zh-{slug}.png"
                await page.screenshot(path=OUT / filename, animations="disabled", timeout=15000)
                item["screenshot"] = filename
                item["sha256"] = hashlib.sha256((OUT / filename).read_bytes()).hexdigest()
                if path in ("/zh-CN.html", "/gateway-zh.html"):
                    links = await page.locator("main a").evaluate_all("(els) => els.map(a=>a.getAttribute('href'))")
                    item["chinese_product_links"] = [r for r in CHINESE_PRODUCTS if r in links]
                    if set(item["chinese_product_links"]) != set(CHINESE_PRODUCTS):
                        raise RuntimeError("Missing Chinese product overview link")
                if path == "/orqevia?lang=zh-CN":
                    await observe_greater_vision(page, item, "webkit-iphone13-zh-greater-vision.png", chinese=True)
                    nav = page.get_by_role("navigation", name="ORQEVIA 产品导航")
                    await nav.get_by_role("link", name="创建", exact=True).wait_for(state="visible")
                    await nav.get_by_role("button", name="Switch to English", exact=True).tap()
                    await page.wait_for_function("document.documentElement.lang === 'en'")
                    await page.reload(wait_until="domcontentloaded")
                    await page.wait_for_function("document.documentElement.lang === 'en'")
                    await page.get_by_role("button", name="Switch to Simplified Chinese", exact=True).tap()
                    await page.wait_for_function("document.documentElement.lang === 'zh-CN'")
                    item["language_reload_verified"] = True
                    item["emulated_tap_navigation_verified"] = True
                item["page_errors"] = errors
                item["passed"] = (item["http_status"] == 200 and item["overflow_px"] <= 1
                                  and not errors)
            except Exception as exc:
                item["passed"] = False
                item["error"] = str(exc)[:500]
            finally:
                await page.close()
            results.append(item)
            print("CHINESE_MOBILE_BROWSER", json.dumps(item, ensure_ascii=True), flush=True)
    finally:
        await context.close()
        await browser.close()


async def observe_chromium_touch(p, results):
    """Independent trusted touch-event evidence on an actual product control."""
    path = "/orqevia?lang=zh-CN"
    item = {"browser": "chromium", "device": "Pixel 7 emulation", "route": path,
            "physical_device": False, "network_scope": "CI runner; not a mainland carrier",
            "check": "trusted touch delivery and functional language switch"}
    browser = await p.chromium.launch()
    context = await browser.new_context(
        **p.devices["Pixel 7"], locale="zh-CN", color_scheme="light",
        reduced_motion="reduce", service_workers="block", accept_downloads=False,
    )

    async def read_only(route):
        req = route.request
        u = urlsplit(req.url)
        if req.method not in ("GET", "HEAD", "OPTIONS") or u.scheme != "https" or u.netloc != urlsplit(ORIGIN).netloc:
            await route.abort()
        else:
            await route.continue_()

    await context.route("**/*", read_only)
    page = await context.new_page()
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)[:240]))
    try:
        response = await page.goto(ORIGIN + path, wait_until="domcontentloaded", timeout=30000)
        item["http_status"] = response.status if response else None
        await page.wait_for_function("document.documentElement.lang === 'zh-CN'")
        button = page.get_by_role("navigation", name="ORQEVIA 产品导航").get_by_role("button", name="Switch to English", exact=True)
        await button.wait_for(state="visible", timeout=15000)
        await button.evaluate("""b => {
          window.touchEvidence = {touchstart:0,touchend:0,pointerTouch:0,click:0};
          for (const t of ['touchstart','touchend','click'])
            b.addEventListener(t,e=>{if(e.isTrusted) window.touchEvidence[t]++}, true);
          b.addEventListener('pointerdown',e=>{
            if(e.isTrusted && e.pointerType==='touch') window.touchEvidence.pointerTouch++;
          }, true);
        }""")
        item["touch_points_reported"] = await page.evaluate("() => navigator.maxTouchPoints")
        await button.tap(timeout=10000)
        await page.wait_for_function("document.documentElement.lang === 'en'")
        evidence = await page.evaluate("() => window.touchEvidence")
        item["emulated_touch_evidence"] = evidence
        item["language_switch_verified"] = True
        item["overflow_px"] = await page.evaluate("() => Math.max(0,document.documentElement.scrollWidth-innerWidth)")
        item["page_errors"] = errors
        item["passed"] = (item["http_status"] == 200 and item["overflow_px"] <= 1 and not errors
                          and evidence["click"] > 0
                          and ((evidence["touchstart"] > 0 and evidence["touchend"] > 0)
                               or evidence["pointerTouch"] > 0))
        filename = "chromium-pixel7-zh-touch.png"
        await page.screenshot(path=OUT / filename, animations="disabled", timeout=15000)
        item["screenshot"] = filename
        item["sha256"] = hashlib.sha256((OUT / filename).read_bytes()).hexdigest()
    except Exception as exc:
        item["passed"] = False
        item["error"] = str(exc)[:500]
    finally:
        await context.close()
        await browser.close()
    results.append(item)
    print("CHINESE_TOUCH_BROWSER", json.dumps(item, ensure_ascii=True), flush=True)


async def main():
    results = []
    observed_at = datetime.now(timezone.utc).isoformat()
    async with async_playwright() as p:
        expected = os.environ.get("EXPECTED_PRODUCTION_REVISION", "")
        acceptance = os.environ.get("RELEASE_ACCEPTANCE_REQUESTED", "false") == "true"
        if acceptance and not expected:
            raise RuntimeError("Exact expected production revision required for release acceptance")
        if expected and (
            len(expected) != 40
            or any(c not in "0123456789abcdef" for c in expected)
            or expected != os.environ.get("CHECKOUT_REVISION")
        ):
            raise RuntimeError("Expected production revision must match reviewed checkout")
        revision_before = await read_revision(p)
        if expected and revision_before != expected:
            raise RuntimeError("Expected production revision is not live; release acceptance held")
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
                        if path == "/orqevia":
                            await observe_greater_vision(page, item, f"{name}-{width}-greater-vision.png")
                        if path == "/":
                            vision_link = page.locator('a[href="/orqevia#greater-vision"]')
                            await vision_link.wait_for(state="visible", timeout=10000)
                            item["greater_vision_link_visible"] = True
                        if path == "/cinematic":
                            item["film_present"] = bool(await page.locator("video").count())
                            if expected:
                                video = page.locator(".living-film video")
                                if await video.count() != 1 or await video.get_attribute("src") != CURRENT_FILM:
                                    raise RuntimeError("Expected current documentary is missing or incorrect")
                                if not await video.evaluate("(v)=>v.paused && !v.autoplay && v.controls && v.playsInline"):
                                    raise RuntimeError("Documentary playback controls are incorrect")
                                for retired in RETIRED_FILMS:
                                    probe = await page.request.get(ORIGIN + retired, headers={"Range": "bytes=0-31"}, timeout=15000)
                                    if probe.headers.get("content-type", "").startswith("video/"):
                                        raise RuntimeError("Retired video still served: " + retired)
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
                            new_heading = "Beyond agentic AI: building an interconnected intelligence ecosystem"
                            old_heading = "One coordinator. Independent systems. Evidence you can inspect."
                            observed_heading = (await page.locator("main h1").inner_text()).strip()
                            if observed_heading not in (new_heading, old_heading) or (expected and observed_heading != new_heading):
                                raise RuntimeError("Unexpected ecosystem heading for observed release")
                            await page.get_by_role("heading", name=observed_heading, exact=True).wait_for(timeout=10000)
                            if await page.locator(".architecture-flow li").count() != 4 or await page.locator('section[aria-labelledby="systems-title"] .system-grid article').count() != 6:
                                raise RuntimeError("Ecosystem flow or domain cards missing")
                            capabilities = page.locator('section[aria-labelledby="capability-title"] article')
                            if observed_heading == new_heading:
                                if await capabilities.count() != 10 or not all([await card.is_visible() for card in await capabilities.all()]):
                                    raise RuntimeError("Visible ORQEVIA capability cards missing")
                                if await page.locator("main details").count():
                                    raise RuntimeError("Collapsed ecosystem material remains")
                                item["architecture_capability_cards"] = 10
                            else:
                                item["architecture_capability_cards"] = None
                            item["architecture_heading_observed"] = observed_heading
                            item["expanded_architecture_observed"] = observed_heading == new_heading
                            intro = await page.locator("header .intro").evaluate("""el=>{const s=getComputedStyle(el);return {size:parseFloat(s.fontSize),line:parseFloat(s.lineHeight),family:s.fontFamily}}""")
                            if intro["size"] < 18 or intro["line"] / intro["size"] < 1.6 or "system-ui" not in intro["family"]:
                                raise RuntimeError("Ecosystem introductory typography below reading standard")
                            columns = await page.locator('section[aria-labelledby="systems-title"] .system-grid').evaluate("el=>getComputedStyle(el).gridTemplateColumns.split(' ').length")
                            if columns != (1 if width <= 540 else 3):
                                raise RuntimeError("Ecosystem domain grid does not match viewport")
                            if "remain unverified" not in await page.locator("header .boundary").inner_text():
                                raise RuntimeError("Ecosystem evidence boundary missing")
                            if await page.get_by_role("link", name="Try the ORQEVIA walkthrough").get_attribute("href") != "/orqevia":
                                raise RuntimeError("ORQEVIA walkthrough link missing")
                            await page.get_by_role("link", name="中文简介").click()
                            await page.locator("#chinese").wait_for(state="visible", timeout=10000)
                            if not await page.locator("#chinese").evaluate("el=>el.getBoundingClientRect().top < innerHeight && el.getBoundingClientRect().bottom > 0"):
                                raise RuntimeError("Chinese introduction anchor did not navigate")
                            disclosure = page.get_by_text("Technical architecture and historical materials", exact=True)
                            await disclosure.wait_for(state="visible")
                            for diagram in ("public-positioning", "target-technical", "master-architecture"):
                                href = "/ecosystem/" + diagram + ".svg"
                                await page.locator('a[href="' + href + '"]').wait_for(state="visible", timeout=10000)
                                response = await page.request.get(ORIGIN + href, timeout=15000)
                                if not response.ok or "<svg" not in await response.text():
                                    raise RuntimeError("Archived architecture asset unavailable: " + diagram)
                            await page.evaluate("window.scrollTo(0, 0)")
                            item["architecture_flow_steps"] = 4
                            item["architecture_domain_cards"] = 6
                            item["architecture_archived_diagrams_available"] = 3
                            item["architecture_typography"] = intro
                            item["architecture_grid_columns"] = columns
                            item["architecture_chinese_navigation"] = True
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
        await observe_chinese(p, results)
        await observe_chromium_touch(p, results)
        revision_after = await read_revision(p)
    report = {
        "evidence_mode": "exact_revision_acceptance" if expected else "live_observation_only",
        "expected_revision": expected or None,
        "checkout_revision": os.environ.get("CHECKOUT_REVISION"),
        "publication_authorized": False,
        "revision_before": revision_before,
        "revision_after": revision_after,
        "revision_stable": revision_before == revision_after,
        "origin": ORIGIN,
        "observed_at_utc": observed_at,
        "scope": "Unauthenticated public production, first viewport captures, full home/about, documentary checks and Chinese iPhone 13 WebKit functional tap emulation and separate Chromium Pixel 7 trusted touch-event validation. External origins and non-read requests blocked. Timings reflect the CI runner only. No physical device, WeChat, mainland carrier, authenticated workflow, audio judgment, or exhaustive audit.",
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
