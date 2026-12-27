"""Unauthenticated public production browser capture. No writes to the website."""
import asyncio
import hashlib
import json
import os
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import urlsplit
from xml.etree import ElementTree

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
PUBLICATION = "/orqevia-publication-20261219.html"
PUBLICATION_TITLE = "ORQEVIA — Intelligence in Service of Humanity"
SANITY_READ_HOSTS = {"h3pl1rfx.api.sanity.io", "h3pl1rfx.apicdn.sanity.io"}


def allow_public_read(req):
    u = urlsplit(req.url)
    if req.method not in ("GET", "HEAD", "OPTIONS") or u.scheme != "https":
        return False
    return u.netloc == urlsplit(ORIGIN).netloc or (
        u.netloc in SANITY_READ_HOSTS and u.path == "/v2024-01-01/data/query/production"
    )


def source_routes():
    pages = json.loads(Path("src/data/public-pages.json").read_text(encoding="utf-8"))
    routes = {route for route, metadata in pages.items() if not metadata.get("noindex")}
    routes.update("/" + file.relative_to("public").as_posix()
                  for file in Path("public").glob("*.html") if file.name != "404.html")
    return routes


async def discover_routes(p):
    request = await p.request.new_context()
    try:
        response = await request.get(ORIGIN + "/sitemap.xml", timeout=15000)
        if response.status != 200:
            raise RuntimeError("Public sitemap unavailable")
        root = ElementTree.fromstring(await response.text())
        if root.tag != "{http://www.sitemaps.org/schemas/sitemap/0.9}urlset":
            raise RuntimeError("Unexpected sitemap document")
        routes = set()
        for loc in root.findall("{http://www.sitemaps.org/schemas/sitemap/0.9}url/{http://www.sitemaps.org/schemas/sitemap/0.9}loc"):
            raw = loc.text or ""
            u = urlsplit(raw)
            if u.scheme != "https" or u.netloc != urlsplit(ORIGIN).netloc or u.query or u.fragment:
                raise RuntimeError("Unexpected sitemap destination: " + raw)
            if u.path in routes:
                raise RuntimeError("Duplicate sitemap destination: " + raw)
            routes.add(u.path)
        defined = source_routes()
        missing = defined - routes
        unexpected = {r for r in routes - defined if not r.startswith("/insights/") or len(r.split("/")) != 3}
        if missing or unexpected:
            raise RuntimeError("Publication inventory mismatch: " + json.dumps({"missing": sorted(missing), "unexpected": sorted(unexpected)}))
        return sorted(routes, key=lambda route: (route != "/", route))
    finally:
        await request.dispose()


async def await_revision(p, expected):
    # A GitHub push precedes Vercel production publication. Wait for the exact
    # reviewed revision; never accept the preceding deployment as this release.
    deadline = asyncio.get_running_loop().time() + 480
    last = "unavailable"
    while True:
        try:
            last = await read_revision(p)
        except Exception as exc:
            last = str(exc)[:160]
        if last == expected:
            return last
        if asyncio.get_running_loop().time() >= deadline:
            raise RuntimeError("Expected production revision was not observed: " + expected + "; last: " + last)
        print("WAIT_FOR_DEPLOYMENT", expected, last, flush=True)
        await asyncio.sleep(15)


async def observe_public_visibility(page, item):
    # Inspect editorial material even below the fold. Do not confuse legitimate
    # accessible names, responsive record alternatives or print-only styles
    # with hidden public copy.
    if await page.locator("main details").count():
        raise RuntimeError("Collapsed public material remains")
    concealed = await page.locator("main").evaluate("""root => {
      const elements = root.querySelectorAll('h1,h2,h3,h4,h5,h6,p,li,dt,dd,figcaption,article,section[id],[hidden]');
      return [...elements].filter(el => {
        if (!el.textContent.trim() || el.closest('svg,.sr-only,.visually-hidden')) return false;
        for (let n=el;n && n!==root.parentElement;n=n.parentElement) {
          const style=getComputedStyle(n);
          if (n.hidden || n.getAttribute('aria-hidden') === 'true' || style.display === 'none' ||
              ['hidden','collapse'].includes(style.visibility) || style.contentVisibility === 'hidden' || Number(style.opacity) === 0) return true;
        }
        const rect = el.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return true;
        for (let n=el.parentElement;n && n!==root.parentElement;n=n.parentElement) {
          const style=getComputedStyle(n), box=n.getBoundingClientRect();
          if (['hidden','clip'].includes(style.overflowY) &&
              (rect.bottom <= box.top || rect.top >= box.bottom)) return true;
          if (['hidden','clip'].includes(style.overflowX) &&
              (rect.right <= box.left || rect.left >= box.right)) return true;
        }
        return false;
      }).map(el => ({tag: el.tagName, id: el.id, text: el.textContent.trim().slice(0,100)}));
    }""")
    item["concealed_editorial_material"] = concealed
    if concealed:
        raise RuntimeError("Hidden public material: " + json.dumps(concealed, ensure_ascii=True)[:450])
    item["collapsed_public_material"] = 0


async def observe_repository_navigation(page, item, chinese=False):
    profiles = json.loads(Path("src/data/repository-profiles.json").read_text(encoding="utf-8"))
    directory = page.locator("#repositories")
    await directory.wait_for(state="visible")
    entries = directory.locator(".v2-repository-entry")
    if len(profiles) != 10 or await entries.count() != len(profiles):
        raise RuntimeError("Public repository directory inventory mismatch")
    for profile in profiles:
        link = directory.locator('a[href="' + profile["repository"] + '"]')
        if await link.count() != 1 or not await link.is_visible():
            raise RuntimeError("Missing, hidden or duplicate source link: " + profile["slug"])
        if await link.get_attribute("aria-label") != "Inspect GitHub source: " + profile["name"]:
            raise RuntimeError("Repository link missing its distinct accessible name")
    projects = page.locator("#builds .v2-ecosystem-projects a")
    expected = {"/portal", "/orqevia", "/velyqua", "/living-worlds", "/sky-tablet", "/maxwell-excel"}
    actual = {urlsplit(await link.get_attribute("href")).path for link in await projects.all() if await link.is_visible()}
    if await projects.count() != len(expected) or actual != expected:
        raise RuntimeError("Project navigation mismatch: " + str(sorted(actual)))
    for selector in ('.v2-metric-link[href="#repositories"]', '#builds a[href="#repositories"]'):
        link = page.locator(selector)
        await link.wait_for(state="visible")
        if await link.count() != 1 or (await link.bounding_box())["height"] < 44:
            raise RuntimeError("Repository entry point is missing or too small")
    await page.locator('#builds a[href="' + ("/ecosystem-architecture.html#chinese" if chinese else "/ecosystem-architecture.html") + '"]').wait_for(state="visible")
    item["visible_source_destinations"] = len(profiles)
    item["visible_project_destinations"] = len(expected)


async def visible_public_destinations(page, routes):
    # Count real rendered links, not URLs embedded in text, scripts or metadata.
    hrefs = await page.locator("a[href]").evaluate_all("""links => links.filter(a => {
      if (!a.getClientRects().length || a.closest('[hidden],[aria-hidden="true"]')) return false;
      for (let n=a;n;n=n.parentElement) {
        const s=getComputedStyle(n);
        if (s.display==='none' || s.visibility==='hidden' || s.visibility==='collapse' ||
            s.contentVisibility==='hidden' || Number(s.opacity)===0) return false;
      }
      return true;
    }).map(a=>a.href)""")
    origin = urlsplit(page.url)
    public = set(routes)
    return sorted({u.path for href in hrefs if (u := urlsplit(href)).netloc == origin.netloc
                   and u.scheme == origin.scheme and u.path in public})


def reachable_public_routes(edges):
    reached = {"/"}
    pending = ["/"]
    while pending:
        for destination in edges.get(pending.pop(), ()):
            if destination not in reached:
                reached.add(destination)
                pending.append(destination)
    return reached


async def observe_latest_engineering(page, item, locale, section_id="latest-engineering", result_id=None):
    data = json.loads(Path("src/data/latest-engineering.json").read_text(encoding="utf-8"))
    results = [result for result in data["results"] if result_id is None or result.get("id") == result_id]
    if not results:
        raise RuntimeError("Missing engineering evidence: " + str(result_id))
    section = page.locator("#" + section_id)
    await section.wait_for(state="visible", timeout=10000)
    await section.get_by_role("heading", name=data["title"][locale], exact=True).wait_for(state="visible")
    if await section.locator("article").count() != len(results):
        raise RuntimeError("Unexpected engineering evidence inventory: " + section_id)
    for index, result in enumerate(results):
        article = section.locator("article").nth(index)
        for field in ("title", "description", "limitation"):
            await article.get_by_text(result[field][locale], exact=True).wait_for(state="visible")
        link = article.get_by_role("link", name=result["linkLabel"][locale], exact=True)
        await link.wait_for(state="visible")
        if await link.get_attribute("href") != result["url"]:
            raise RuntimeError("Engineering evidence link mismatch: " + section_id)
    item["engineering_evidence_" + locale] = len(results)


async def observe_publication(page, path, routes):
    route_path = urlsplit(path).path
    if route_path in ("/", "/orqevia", "/gateway.html", "/gateway-zh.html", "/zh-CN.html"):
        if await page.locator('main a[href^="' + PUBLICATION + '"]').count():
            raise RuntimeError("Historical publication competes with primary public navigation: " + path)
    if route_path == "/insights":
        link = page.locator('main a[href="' + PUBLICATION + '"]')
        await link.wait_for(state="visible", timeout=10000)
        await page.get_by_text("Historical publication", exact=False).wait_for(state="visible")
        await page.locator('[aria-busy="false"]').wait_for(state="visible", timeout=20000)
        listed = set(await page.locator('main a[href^="/insights/"]').evaluate_all(
            "els=>els.map(a=>a.getAttribute('href'))"))
        published = {route for route in routes if route.startswith("/insights/")}
        if listed != published:
            raise RuntimeError("Published Insights and sitemap differ: " + json.dumps({"missing_from_list": sorted(published-listed), "missing_from_sitemap": sorted(listed-published)}))
        if await page.get_by_role("alert").count():
            raise RuntimeError("Published CMS article list failed to load")
    if path == PUBLICATION:
        await page.get_by_role("heading", name=PUBLICATION_TITLE, exact=True).wait_for(state="visible")
        for phrase in ("119/119", "2,662/2,662", "What remains unproven"):
            await page.locator("main").get_by_text(phrase, exact=False).first.wait_for(state="visible")
        await page.locator("#zh").wait_for(state="visible")
        await page.locator('a[href="https://github.com/AndrewLamSingapore/orqevia/pull/1060"]').wait_for(state="visible")

OUT = Path("public-browser-evidence")
OUT.mkdir(exist_ok=True)
CHINESE_ROUTES = (
    "/zh-CN.html", "/gateway-zh.html",
    "/orqevia?lang=zh-CN", "/portal?lang=zh-CN",
    "/maxwell-excel?lang=zh-CN", "/velyqua?lang=zh-CN",
    "/living-worlds?lang=zh-CN", "/sky-tablet?lang=zh-CN",
    "/contact?source=orqevia&intent=collaboration&lang=zh-CN",
    "/capstone?lang=zh-CN", "/?lang=zh-CN",
)
CHINESE_PRODUCTS = CHINESE_ROUTES[2:8]
CURRENT_FILM = "/cinematic-assets/living-frontier-20261210/film-mobile.mp4"
RETIRED_FILMS = (
    "/cinematic-assets/frontier-full.mp4",
    "/cinematic-assets/frontier-iphone-light.mp4",
    "/cinematic-assets/frontier-compatible.webm",
    "/cinematic-assets/authority-film-v2.mp4",
    "/cinematic-assets/authority-film-v2.webm",
)


async def observe_home_artwork(page, item, chinese=False):
    artwork = page.locator("main figure.ae-home-illustration")
    if await artwork.count() != 1:
        raise RuntimeError("Expected exactly one homepage editorial illustration")
    name = "从运营到证据" if chinese else "From operations to evidence"
    caption = ("从运营到分析与证据。概念插图，不含实测数据。" if chinese else
               "From operations to analysis and evidence. Concept illustration; no measured data.")
    image = artwork.get_by_role("img", name=name, exact=True)
    await image.wait_for(state="visible")
    image_bounds = await image.bounding_box()
    if not image_bounds or image_bounds["width"] <= 0 or image_bounds["height"] <= 0:
        raise RuntimeError("Homepage SVG has no rendered area")
    vision = ("我的志向不止于人工智能技术本身，更在于让智能成为推动人类进步的力量。" if chinese else
              "My ambition extends beyond artificial intelligence as a technology, towards intelligence as a force for human progress.")
    await page.locator("main").get_by_text(vision, exact=True).wait_for(state="visible")
    await artwork.get_by_text(caption, exact=True).wait_for(state="visible")
    if await artwork.locator("[style]").count() or await page.locator("main .ae-visitor-paths").count():
        raise RuntimeError("Redundant visitor navigation or inline artwork styling")
    bounds = await artwork.bounding_box()
    width = await page.evaluate("() => innerWidth")
    if not bounds or bounds["width"] <= 0 or bounds["height"] <= 0 or bounds["x"] < -1 or bounds["x"] + bounds["width"] > width + 1:
        raise RuntimeError("Homepage illustration is clipped or has no rendered area")
    item["editorial_artwork_visible"] = True


async def observe_greater_vision(page, item, filename, chinese=False):
    section = page.locator("#greater-vision")
    await section.wait_for(state="visible", timeout=10000)
    heading = "未来愿景" if chinese else "The Greater Vision"
    await section.get_by_role("heading", name=heading, exact=True).wait_for(state="visible")
    hero = page.locator(".oq-manifesto")
    expected = ["人类能力加速器", "最大化人类福祉。", "最小化人类代价。"] if chinese else [
        "Human Capability Accelerator", "Maximise human benefit.", "Minimise human cost."]
    for phrase in expected:
        await hero.get_by_text(phrase, exact=False).first.wait_for(state="visible", timeout=10000)
    if await section.locator('a[href^="' + PUBLICATION + '"]').count():
        raise RuntimeError("The current vision must not promote a historical publication")
    charter = section.locator('a[href="https://github.com/AndrewLamSingapore/orqevia/blob/main/docs/STRATEGIC-MISSION.md#guiding-principles"]')
    await charter.wait_for(state="visible", timeout=10000)
    if await section.locator('a[href*="docs/STRATEGIC-MISSION.md"]').count() != 1:
        raise RuntimeError("Expected one canonical founding charter link")
    charter_heading = "指导原则" if chinese else "Guiding principles"
    await section.get_by_role("heading", name=charter_heading, exact=True).wait_for(state="visible")
    vision_text = "独立、本地优先的数字同事" if chinese else "independent, local-first digital colleague"
    await section.get_by_text(vision_text, exact=False).wait_for(state="visible")
    copy = json.loads(Path("src/data/orqevia-vision.json").read_text(encoding="utf-8"))
    locale = copy["zh" if chinese else "en"]
    effective = section.locator("#effective-intelligence")
    if await effective.count() != 1:
        raise RuntimeError("Expected exactly one effective intelligence explanation")
    for key in ("efficiencyPrinciple", "efficiencyExample", "efficiencyConclusion"):
        await effective.get_by_text(locale[key], exact=True).wait_for(state="visible", timeout=10000)
    evidence = effective.get_by_role("link", name=locale["efficiencyEvidenceLink"], exact=True)
    await evidence.wait_for(state="visible", timeout=10000)
    if await evidence.get_attribute("href") != copy["efficiencyEvidenceUrl"] or await section.locator('a[href="' + copy["efficiencyEvidenceUrl"] + '"]').count() != 1:
        raise RuntimeError("Missing or duplicate pinned probability test evidence")
    if not await effective.evaluate("el => Boolean(el.compareDocumentPosition(document.querySelector('#founding-charter-title')) & Node.DOCUMENT_POSITION_FOLLOWING)"):
        raise RuntimeError("The supporting example must precede the founding charter")
    evidence_metrics = await evidence.evaluate("el => {const r=el.getBoundingClientRect();return {height:r.height,size:parseFloat(getComputedStyle(el).fontSize),fits:r.left>=-1&&r.right<=innerWidth+1}}")
    if evidence_metrics["height"] < 44 or evidence_metrics["size"] < 16 or not evidence_metrics["fits"]:
        raise RuntimeError("Probability test evidence link readability regression")
    item["effective_intelligence"] = evidence_metrics
    principles = section.locator('ul[aria-labelledby="founding-charter-title"] > li')
    if len(locale["principles"]) != 7 or await principles.count() != len(locale["principles"]) or not all([await principle.is_visible() for principle in await principles.all()]):
        raise RuntimeError("Missing or hidden guiding principle summaries")
    for principle in locale["principles"]:
        await principles.get_by_text(principle["title"], exact=True).wait_for(state="visible", timeout=10000)
        await principles.get_by_text(principle["description"], exact=True).wait_for(state="visible", timeout=10000)
    boundary = "独立的生产验收仍未得到验证" if chinese else "independent production acceptance remain unverified"
    await section.get_by_text(boundary, exact=False).wait_for(state="visible")
    if not await section.evaluate("el => Boolean(el.querySelector('h2').compareDocumentPosition(el.querySelector('h3')) & Node.DOCUMENT_POSITION_FOLLOWING)"):
        raise RuntimeError("Founding charter must follow the vision")
    # Measure the canonical charter link, independent of presentation classes.
    metrics = await charter.evaluate("""link => {
        const el=link.closest('#greater-vision');
        const r=link.getBoundingClientRect(), s=getComputedStyle(link);
        return {size:parseFloat(s.fontSize), language:el.closest('[lang]')?.lang,
                fits_viewport:r.left>=-1 && r.right<=innerWidth+1,
                overflow:Math.max(0,el.scrollWidth-el.clientWidth)};
    }""")
    if metrics["size"] < 16 or not metrics["fits_viewport"] or metrics["overflow"] > 1 or metrics["language"] != ("zh-CN" if chinese else "en"):
        raise RuntimeError("Vision link readability regression: " + json.dumps(metrics))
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
        if not allow_public_read(req):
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
                await page.locator("#root > main").wait_for(state="detached", timeout=15000)
                await page.locator("main h1").first.wait_for(timeout=15000)
                await observe_public_visibility(page, item)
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
                slug = urlsplit(path).path.strip("/").replace("/", "-").replace(".html", "") or "home"
                filename = f"webkit-iphone13-zh-{slug}.png"
                await page.screenshot(path=OUT / filename, animations="disabled", timeout=15000)
                item["screenshot"] = filename
                item["sha256"] = hashlib.sha256((OUT / filename).read_bytes()).hexdigest()
                if path in ("/zh-CN.html", "/gateway-zh.html", "/?lang=zh-CN", "/orqevia?lang=zh-CN"):
                    await observe_publication(page, path, ())
                if path in ("/zh-CN.html", "/gateway-zh.html"):
                    links = await page.locator("main a").evaluate_all("(els) => els.map(a=>a.getAttribute('href'))")
                    item["chinese_product_links"] = [r for r in CHINESE_PRODUCTS if r in links]
                    if set(item["chinese_product_links"]) != set(CHINESE_PRODUCTS):
                        raise RuntimeError("Missing Chinese product overview link")
                if path == "/zh-CN.html":
                    await observe_latest_engineering(page, item, "zh")
                if path == "/?lang=zh-CN":
                    await observe_home_artwork(page, item, chinese=True)
                    await observe_repository_navigation(page, item, chinese=True)
                    await observe_latest_engineering(page, item, "zh")
                if path == "/capstone?lang=zh-CN":
                    await page.get_by_role("heading", name="我的贡献", exact=True).wait_for(state="visible")
                    await page.get_by_role("link", name="打开团队应用", exact=True).wait_for(state="visible")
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
        if not allow_public_read(req):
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
        revision_before = await await_revision(p, expected) if expected else await read_revision(p)
        routes = await discover_routes(p)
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
                    if not allow_public_read(req):
                        await route.abort()
                    else:
                        await route.continue_()

                await context.route("**/*", read_only)
                edges = {}
                for path in routes:
                    page = await context.new_page()
                    errors = []
                    page.on("pageerror", lambda error: errors.append(str(error)[:240]))
                    slug = path.strip("/").replace("/", "-").replace(".html", "") or "home"
                    item = {"browser": name, "viewport": [width, height], "route": path}
                    try:
                        response = await page.goto(ORIGIN + path, wait_until="domcontentloaded", timeout=30000)
                        await page.locator("#root > main").wait_for(state="detached", timeout=15000)
                        await page.locator("main h1").first.wait_for(timeout=20000)
                        await page.evaluate("() => document.fonts.ready")
                        await observe_publication(page, path, routes)
                        await observe_public_visibility(page, item)
                        edges[path] = await visible_public_destinations(page, routes)
                        item["visible_public_destinations"] = edges[path]
                        canonical_links = page.locator('link[rel="canonical"]')
                        if await canonical_links.count() != 1:
                            raise RuntimeError("Expected exactly one canonical link on the public route")
                        canonical = await canonical_links.get_attribute("href")
                        if canonical != ORIGIN + path:
                            raise RuntimeError("Wrong canonical destination: " + str(canonical))
                        if await page.locator('meta[name="robots"][content*="noindex"]').count():
                            raise RuntimeError("Public sitemap route is noindexed")
                        if path == "/capstone":
                            await page.get_by_role("heading", name="My individual contribution", exact=True).wait_for(state="visible")
                            await page.get_by_role("link", name="Open the team application", exact=True).wait_for(state="visible")
                            if await page.locator("main #builds").count():
                                raise RuntimeError("Capstone mixed with ecosystem")
                        if path in ("/about", "/contact"):
                            if path == "/about":
                                await page.locator(".v2-about-portrait figcaption").wait_for(state="visible")
                                await page.locator('#repositories a[href="/#repositories"]').wait_for(state="visible")
                                if await page.locator("#repository-directory-title, #repositories .v2-repository-entry").count():
                                    raise RuntimeError("Duplicate repository directory on About")
                            else:
                                await page.get_by_text("On-site, hybrid and remote opportunities", exact=True).wait_for(state="visible")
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
                            await observe_home_artwork(page, item)
                            await observe_repository_navigation(page, item)
                            await observe_latest_engineering(page, item, "en")
                        if path == "/zh-CN.html":
                            await observe_latest_engineering(page, item, "zh")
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
                        if path == "/public-browser-evidence.html":
                            await observe_latest_engineering(page, item, "en", result_id="authority-engine-public-browser")
                        if path == "/ecosystem-architecture.html":
                            await page.get_by_role("heading", name="Ecosystem", exact=True).wait_for(state="visible")
                            for selector in ("#products", "#architecture", "#chinese"):
                                await page.locator(selector).wait_for(state="visible")
                            await page.get_by_text("No products have yet been admitted", exact=False).wait_for(state="visible")
                            if await page.locator("main details, main [hidden], main [aria-expanded]").count():
                                raise RuntimeError("Concealed or expandable ecosystem content")
                            await page.get_by_role("link", name="中文", exact=True).click()
                            await page.locator("#chinese").wait_for(state="visible")
                            item["architecture_heading_observed"] = "Ecosystem"
                            item["architecture_chinese_navigation"] = True
                            if await page.locator('section[aria-labelledby="products"] article, section[aria-labelledby="architecture"] article').count():
                                raise RuntimeError("Unqualified product listed as admitted")
                            await observe_latest_engineering(page, item, "en")
                            await observe_latest_engineering(page, item, "zh", "latest-engineering-zh")
                            item["architecture_admitted_products"] = 0
                        if path == '/trust-fabric.html':
                            await page.get_by_role('button', name='Verify receipt').click()
                            await page.get_by_role('heading', name='VALID', exact=True).wait_for(timeout=10000)
                            await page.get_by_role('button', name='Tamper with artifact').click()
                            await page.get_by_role('button', name='Verify receipt').click()
                            await page.get_by_role('heading', name='INVALID', exact=True).wait_for(timeout=10000)
                            item['synthetic_tamper_check'] = True
                        if path in ("/", "/about", PUBLICATION):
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
                missing = sorted(set(routes) - reachable_public_routes(edges))
                if missing:
                    raise RuntimeError("Public routes unreachable from home through visible links: " + json.dumps(missing))
                print("PUBLIC_NAVIGATION_REACHABLE", name, width, len(routes), flush=True)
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
        "scope": "All public sitemap routes reconciled with deployed source inventory, first viewport captures, full home/about/publication, editorial visibility and publication links, documentary checks, Chinese iPhone 13 WebKit emulation and Chromium Pixel 7 trusted touch validation. Only same-origin and the known public Sanity query endpoint may be read; no external writes, physical device, authenticated workflow, audio judgment or exhaustive security/accessibility audit.",
        "public_routes": routes,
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
