"""V4.1 interface QA against real 87-second source media, not frozen Contextual Plus bytes."""
import asyncio,hashlib,importlib.util,json,shutil,subprocess,threading
from functools import partial
from pathlib import Path
from http.server import ThreadingHTTPServer
from playwright.async_api import async_playwright

spec=importlib.util.spec_from_file_location("fixture","scripts/living-film-viewer-qa.py")
fixture=importlib.util.module_from_spec(spec);spec.loader.exec_module(fixture)
ROOT=Path("v41-test").resolve()
SOURCE=Path("actual-film")
SOURCE_HASH="08b269e6b8cf563a133c44fc65c12a8e04e22bd6265be023174c1df5ca20e593"
FROZEN_HASH="b9bb07e4bcd7997d3c26ee61bf99e9355aea2a5ba8af4f82ba2304f4f4fa2bd4"
def sha(p):
 with p.open("rb") as f:return hashlib.file_digest(f,"sha256").hexdigest()
def run(*args):subprocess.run(args,check=True)
def prepare():
 assert sha(SOURCE/"concise-review.mp4")==SOURCE_HASH
 receipt=json.loads((SOURCE/"receipt.json").read_text())
 assert sha(SOURCE/"captions.vtt")==receipt["caption_sha256"]
 ROOT.mkdir()
 shutil.copytree("review/living-film-v41",ROOT,dirs_exist_ok=True)
 shutil.copyfile(SOURCE/"concise-review.mp4",ROOT/"film.mp4")
 shutil.copyfile(SOURCE/"captions.vtt",ROOT/"captions.vtt")
 # Honest fixture identification in receipt links; do not represent these bytes as the frozen edition.
 for name in ["film-receipt.json","context-receipt.json"]:
  (ROOT/name).write_text(json.dumps({"review_only":True,"browser_fixture":"earlier real concise source","sha256":SOURCE_HASH}))
 run("ffmpeg","-v","error","-y","-i",str(ROOT/"film.mp4"),"-map","0:v","-map","0:a","-vf","scale=854:480","-c:v","libx264","-crf","24","-preset","fast","-c:a","copy","-movflags","+faststart",str(ROOT/"film-480p.mp4"))
 run("ffmpeg","-v","error","-y","-ss","2","-i",str(ROOT/"film.mp4"),"-frames:v","1",str(ROOT/"poster.jpg"))
 return receipt

async def main():
 receipt=prepare()
 server=ThreadingHTTPServer(("127.0.0.1",0),partial(fixture.RangeHandler,directory=str(ROOT)))
 threading.Thread(target=server.serve_forever,daemon=True).start()
 url=f"http://127.0.0.1:{server.server_port}/"
 results=[]
 try:
  async with async_playwright() as p:
   for engine in ("chromium","webkit"):
    browser=await getattr(p,engine).launch()
    for width in (320,390,768,1440):
     page=await browser.new_page(viewport={"width":width,"height":900},reduced_motion="reduce",accept_downloads=True)
     errors=[]
     page.on("pageerror",lambda e:errors.append(str(e)))
     await page.route("**/*",lambda route:route.continue_() if route.request.url.startswith(url) else route.abort())
     await page.goto(url)
     v=page.locator("#player")
     await page.wait_for_function("document.querySelector('video').readyState>=1",timeout=20000)
     assert abs(await v.evaluate("(v)=>v.duration")-receipt["duration_seconds"])<.15
     assert await page.evaluate("document.documentElement.scrollWidth<=innerWidth+1")
     assert await v.evaluate("(v)=>v.paused && !v.autoplay")
     await page.keyboard.press("Tab")
     assert await page.evaluate("document.activeElement.classList.contains('skip')")
     for idx,s in enumerate(receipt["timeline"]):
      await page.locator(".chapter").nth(idx).click()
      await page.wait_for_function("(t)=>Math.abs(document.querySelector('video').currentTime-t)<.35 && !document.querySelector('video').seeking",arg=s["start"],timeout=15000)
      assert await v.evaluate("(v)=>v.paused")
     await page.locator("#captions").click()
     assert await page.locator("#captions").get_attribute("aria-pressed")=="false"
     await page.locator("#captions").click()
     assert await page.locator("#captions").get_attribute("aria-pressed")=="true"
     t=receipt["timeline"][3]["start"]
     await page.locator(".chapter").nth(3).click()
     await page.wait_for_function("(t)=>Math.abs(document.querySelector('video').currentTime-t)<.35",arg=t)
     await page.locator("#quality").select_option("film-480p.mp4")
     await page.wait_for_function("!document.querySelector('#quality').disabled && document.querySelector('video').readyState>=1 && !document.querySelector('video').seeking")
     assert await v.evaluate("(v)=>v.paused && v.videoHeight===480")
     assert abs(await v.evaluate("(v)=>v.currentTime")-t)<.5
     await page.locator("#quality").select_option("film.mp4")
     await page.wait_for_function("!document.querySelector('#quality').disabled && document.querySelector('video').readyState>=1 && !document.querySelector('video').seeking")
     assert await v.evaluate("(v)=>v.paused && v.videoHeight===720")
     response=await page.request.get(url+"film.mp4",headers={"Range":"bytes=0-1023"})
     assert response.status==206 and len(await response.body())==1024
     await page.locator(".chapter").first.click()
     await page.wait_for_function("document.querySelector('video').currentTime<.3")
     await page.locator("#play").click()
     await page.wait_for_function("document.querySelector('video').currentTime>.5 && !document.querySelector('video').paused")
     await page.locator("#play").click()
     assert await v.evaluate("(v)=>v.paused")
     await page.locator("#transcript summary").click()
     assert await page.locator("#transcript details").evaluate("(d)=>d.open")
     assert await page.locator("#transcript h3").count()==10
     assert await page.locator(".grid a[aria-label]").count()==8
     await page.goto(url+"acceptance.html")
     assert await page.evaluate("document.documentElement.scrollWidth<=innerWidth+1")
     assert await page.locator('input[name=version]').input_value()==FROZEN_HASH
     assert await page.locator('select[name^=rating_]').count()==10
     assert await page.locator('select[name^=task_]').count()==6
     # Synthetic export explicitly marked affiliated and not tested; discard it, never count it as feedback.
     for k,val in {"relationship":"affiliated","device":"Desktop / laptop","connection":"Offline / local file","recommend":"no","overall":"not_tested"}.items():
      await page.locator(f'[name="{k}"]').select_option(val)
     await page.locator('[name=browser]').fill("AUTOMATED QA ONLY")
     for k in ("understanding","problems","defects"):await page.locator(f'[name="{k}"]').fill("Synthetic software test, not a viewer response.")
     for sel in await page.locator('select[name^=rating_],select[name^=task_]').all():await sel.select_option("not_tested")
     async with page.expect_download() as event:
      await page.locator('button[type=submit]').click()
     download=await event.value
     record=json.loads(Path(await download.path()).read_text())
     assert record["version"]==FROZEN_HASH and record["relationship"]=="affiliated" and record["overall"]=="not_tested" and record["publication_authorized"] is False
     await download.delete()
     assert not errors,errors
     results.append({"engine":engine,"width":width,"chapters_seeked":10,"player":"pass","form_export":"pass; discarded synthetic QA","actual_source_sha256":SOURCE_HASH})
     await page.close()
    await browser.close()
 finally:
  server.shutdown()
  Path("v41-interface-receipt.json").write_text(json.dumps({"publication_authorized":False,"frozen_film_sha256":FROZEN_HASH,"test_media_sha256":SOURCE_HASH,"interface_sha256":sha(ROOT/"index.html"),"form_sha256":sha(ROOT/"acceptance.html"),"results":results,"audience_responses":0,"scope":"V4.1 interface with earlier real concise source, not exact frozen film or physical devices"},indent=2))
if __name__=="__main__":asyncio.run(main())
