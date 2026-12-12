"""Real-browser review player QA using synthetic video fixtures, never the actual film."""
import asyncio,json,subprocess,threading
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from functools import partial
import re
from playwright.async_api import async_playwright

ROOT=Path("review/living-film-viewer").resolve()
class RangeHandler(SimpleHTTPRequestHandler):
 def do_GET(self):
  match=re.fullmatch(r'bytes=(\d+)-(\d*)',self.headers.get('Range',''))
  file=Path(self.translate_path(self.path))
  if not match or file.suffix!='.mp4' or not file.is_file():return super().do_GET()
  size=file.stat().st_size
  start=int(match[1]);end=min(int(match[2]) if match[2] else size-1,size-1)
  if start>end:
   self.send_response(416);self.send_header('Content-Range',f'bytes */{size}');self.end_headers();return
  self.send_response(206);self.send_header('Content-Type','video/mp4');self.send_header('Accept-Ranges','bytes')
  self.send_header('Content-Range',f'bytes {start}-{end}/{size}');self.send_header('Content-Length',str(end-start+1));self.end_headers()
  try:
   with file.open('rb') as f:
    f.seek(start);remaining=end-start+1
    while remaining:
     data=f.read(min(65536,remaining))
     if not data:break
     self.wfile.write(data);remaining-=len(data)
  except (BrokenPipeError,ConnectionResetError):pass

async def main():
 for name,size in [('mobile.mp4','320x180'),('fullhd.mp4','640x360')]:
  subprocess.run(['ffmpeg','-v','error','-y','-f','lavfi','-i','testsrc2=size='+size+':rate=12','-t','152','-c:v','libx264','-preset','ultrafast','-pix_fmt','yuv420p','-movflags','+faststart',str(ROOT/name)],check=True)
 (ROOT/'captions.vtt').write_text('WEBVTT\n\n00:00:00.000 --> 00:00:05.000\nSynthetic QA cue only.\n')
 subprocess.run(['ffmpeg','-v','error','-y','-i',str(ROOT/'mobile.mp4'),'-frames:v','1',str(ROOT/'poster.jpg')],check=True)
 server=ThreadingHTTPServer(('127.0.0.1',0),partial(RangeHandler,directory=str(ROOT)))
 threading.Thread(target=server.serve_forever,daemon=True).start()
 url=f'http://127.0.0.1:{server.server_port}/'
 results=[]
 try:
  async with async_playwright() as p:
   for engine in ['chromium','webkit']:
    browser=await getattr(p,engine).launch()
    for width in [320,390,768,1440]:
     page=await browser.new_page(viewport={'width':width,'height':900},reduced_motion='reduce')
     errors=[]
     page.on('pageerror',lambda e:errors.append(str(e)))
     await page.goto(url)
     response=await page.request.get(url+'mobile.mp4',headers={'Range':'bytes=0-1023'})
     assert response.status==206 and len(await response.body())==1024
     await page.wait_for_function("document.querySelector('video').readyState>=1",timeout=20000)
     assert await page.evaluate("document.documentElement.scrollWidth<=innerWidth+1"),(engine,width,'overflow')
     assert await page.locator('video').evaluate('(v)=>v.paused && !v.autoplay')
     await page.locator('.chapter').nth(3).click()
     await page.wait_for_function("Math.abs(document.querySelector('video').currentTime-42.25)<0.5")
     assert await page.locator('video').evaluate('(v)=>v.paused')
     await page.locator('#captions').click()
     assert await page.locator('#captions').get_attribute('aria-pressed')=='false'
     await page.locator('#captions').click()
     assert await page.locator('#captions').get_attribute('aria-pressed')=='true'
     await page.locator('#quality').select_option('fullhd.mp4')
     await page.wait_for_function("!document.querySelector('#quality').disabled && document.querySelector('video').readyState>=1")
     assert await page.locator('video').evaluate('(v)=>Math.abs(v.currentTime-42.25)<0.5 && v.paused')
     await page.locator('#play').click()
     await page.wait_for_function("!document.querySelector('video').paused")
     await page.locator('#play').click()
     assert await page.locator('video').evaluate('(v)=>v.paused')
     await page.locator('#transcript summary').click()
     assert await page.locator('#transcript details').get_attribute('open') is not None
     assert not errors,errors
     results.append({'engine':engine,'width':width,'status':'passed','media':'synthetic fixture only'})
     await page.close()
    await browser.close()
 finally:
  server.shutdown()
  Path('viewer-browser-receipt.json').write_text(json.dumps({'publication_authorized':False,'fixture_only':True,'results':results},indent=2))
if __name__=='__main__':asyncio.run(main())
