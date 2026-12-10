"""Review-only real-media browser acceptance of the pinned 87-second film."""
import asyncio, hashlib, importlib.util, json, re, shutil, subprocess, threading, time
from pathlib import Path
from functools import partial
from http.server import ThreadingHTTPServer
from playwright.async_api import async_playwright

spec=importlib.util.spec_from_file_location("fixture_qa","scripts/living-film-viewer-qa.py")
fixture=importlib.util.module_from_spec(spec)
spec.loader.exec_module(fixture)
source=Path("actual-film")
root=Path("actual-viewer").resolve()
EXPECTED="08b269e6b8cf563a133c44fc65c12a8e04e22bd6265be023174c1df5ca20e593"
def sha(p):
 with p.open("rb") as f:return hashlib.file_digest(f,"sha256").hexdigest()
def run(args):subprocess.run(args,check=True)
def prepare():
 root.mkdir()
 receipt=json.loads((source/"receipt.json").read_text())
 assert sha(source/"concise-review.mp4")==EXPECTED==receipt["video_sha256"]
 assert sha(source/"captions.vtt")==receipt["caption_sha256"]
 shutil.copyfile(source/"concise-review.mp4",root/"mobile.mp4")
 shutil.copyfile(source/"captions.vtt",root/"captions.vtt")
 run(["ffmpeg","-v","error","-y","-i",str(root/"mobile.mp4"),"-map","0:v","-map","0:a","-vf","scale=854:480","-c:v","libx264","-crf","24","-preset","fast","-c:a","copy","-movflags","+faststart",str(root/"fullhd.mp4")])
 run(["ffmpeg","-v","error","-y","-ss","2","-i",str(root/"mobile.mp4"),"-frames:v","1",str(root/"poster.jpg")])
 html=Path("review/living-film-viewer/index.html").read_text()
 html=re.sub(r'<p class="review">.*?</p>','<p class="review">Actual 87-second film, review only. Listening and external acceptance pending.</p>',html,count=1,flags=re.S)
 html=html.replace("1080p (upscaled)","480p (low bandwidth)").replace("English (review timing)","English (sentence timing)")
 timeline=receipt["timeline"]; i=iter(timeline)
 def chapter(m):
  s=next(i);t=s["start"];stamp=f"{int(t)//60}:{int(t)%60:02d}"
  return f'data-time="{t:.6f}" aria-label="Seek to {m[1]} at {stamp}"><span class="time">{stamp}</span>'
 html,n=re.subn(r'data-time="[^"]+" aria-label="Seek to (.*?) at [^"]+"><span class="time">[^<]+</span>',chapter,html)
 assert n==10
 import html as escaping
 i=iter(timeline)
 def transcript(m):
  s=next(i);t=s["start"];stamp=f"{int(t)//60}:{int(t)%60:02d}"
  return f'<section><h3>{stamp} · {m[1]}</h3><p>{escaping.escape(" ".join(s["sentences"]))}</p></section>'
 html,n=re.subn(r'<section><h3>\d+:\d+ · ([^<]+)</h3><p>.*?</p></section>',transcript,html,flags=re.S)
 assert n==10
 (root/"index.html").write_text(html)
 return receipt

async def main():
 receipt=prepare()
 server=ThreadingHTTPServer(("127.0.0.1",0),partial(fixture.RangeHandler,directory=str(root)))
 threading.Thread(target=server.serve_forever,daemon=True).start()
 url=f"http://127.0.0.1:{server.server_port}/"
 results=[]
 try:
  async with async_playwright() as p:
   for engine in ["chromium","webkit"]:
    browser=await getattr(p,engine).launch()
    for width in [320,390,768,1440]:
     page=await browser.new_page(viewport={"width":width,"height":900},reduced_motion="reduce")
     errors=[]
     page.on("pageerror",lambda e:errors.append(str(e)))
     # Prevent the review from reaching external services.
     await page.route("**/*",lambda route:route.continue_() if route.request.url.startswith(url) else route.abort())
     await page.goto(url)
     v=page.locator("video")
     await page.wait_for_function("document.querySelector('video').readyState>=1",timeout=20000)
     assert abs(await v.evaluate("(v)=>v.duration")-receipt["duration_seconds"])<.15
     assert await page.evaluate("document.documentElement.scrollWidth<=innerWidth+1")
     assert await v.evaluate("(v)=>v.paused && !v.autoplay")
     response=await page.request.get(url+"mobile.mp4",headers={"Range":"bytes=0-1023"})
     assert response.status==206 and len(await response.body())==1024
     # Each chapter must seek to the real timeline, including the closing.
     for idx,s in enumerate(receipt["timeline"]):
      await page.locator(".chapter").nth(idx).click()
      await page.wait_for_function("(t)=>Math.abs(document.querySelector('video').currentTime-t)<.3 && !document.querySelector('video').seeking",arg=s["start"],timeout=15000)
      assert await v.evaluate("(v)=>v.paused")
     await page.locator(".chapter").nth(3).click()
     await page.wait_for_function("Math.abs(document.querySelector('video').currentTime-29.375)<.3")
     await page.locator("#captions").click()
     assert await page.locator("#captions").get_attribute("aria-pressed")=="false"
     await page.locator("#captions").click()
     assert await page.locator("#captions").get_attribute("aria-pressed")=="true"
     await page.locator("#quality").select_option("fullhd.mp4")
     await page.wait_for_function("!document.querySelector('#quality').disabled && document.querySelector('video').readyState>=1")
     assert await v.evaluate("(v)=>Math.abs(v.currentTime-29.375)<.5 && v.paused")
     await page.locator("#quality").select_option("mobile.mp4")
     await page.wait_for_function("!document.querySelector('#quality').disabled && document.querySelector('video').readyState>=1")
     await page.locator(".chapter").first.click()
     await page.wait_for_function("document.querySelector('video').currentTime<.3")
     start=time.monotonic()
     await page.locator("#play").click()
     await page.wait_for_function("document.querySelector('video').currentTime>.5 && !document.querySelector('video').paused")
     elapsed=round(time.monotonic()-start,3)
     await page.locator("#play").click()
     assert await v.evaluate("(v)=>v.paused")
     await page.locator("#transcript summary").click()
     assert await page.locator("#transcript details").get_attribute("open") is not None
     assert not errors,errors
     results.append({"engine":engine,"width":width,"status":"passed","chapters_seeked":10,"play_to_half_second_wall_s":elapsed,"scope":"loopback test; not network performance or physical device"})
     await page.close()
    await browser.close()
 finally:
  server.shutdown()
  Path("actual-viewer-receipt.json").write_text(json.dumps({"publication_authorized":False,"actual_film_sha256":EXPECTED,"results":results,"scope":"actual concise film and derived 480p, not latest evidence/portrait edits, no physical device or public host"},indent=2))
if __name__=="__main__":asyncio.run(main())
