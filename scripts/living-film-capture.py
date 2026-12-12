"""Capture genuine public interfaces with fixed, read-only navigation.
Raw rushes, not editorially approved footage; no automatic publication.
"""
import asyncio, hashlib, json, sys
from pathlib import Path
from datetime import datetime, timezone
from urllib.parse import urlsplit
from playwright.async_api import async_playwright

ORIGIN='https://authority-engine-app.vercel.app'
SHOTS=[
 ('opening',ORIGIN+'/about',None,15),
 ('operations',ORIGIN+'/maxwell-excel',None,21),
 ('learning','https://lamportfolio.pythonanywhere.com/',None,17),
 ('living-water','https://velyqua.vercel.app/',None,20),
 ('accountable-intelligence',ORIGIN+'/trust-fabric.html','Verify receipt',21),
 ('discovery','https://the-portal-ten.vercel.app/',None,18),
 ('imagined-worlds','https://living-worlds-andrew-lam-singapore.vercel.app/',None,18),
 ('genesis','https://sky-tablet.vercel.app/',None,17),
 ('continuity',ORIGIN+'/verification-centre.html',None,21),
 ('closing',ORIGIN+'/evidence',None,15)
]
async def main(out):
 out=Path(out).resolve();out.mkdir(parents=True,exist_ok=False); results=[]
 async with async_playwright() as p:
  browser=await p.chromium.launch()
  selected=set(sys.argv[2:])
  if selected and not selected.issubset({s[0] for s in SHOTS}):raise ValueError('Unknown scene ID')
  for id,url,button,seconds in SHOTS:
   if selected and id not in selected:continue
   context=await browser.new_context(viewport={'width':1920,'height':1080},device_scale_factor=1,record_video_dir=str(out),record_video_size={'width':1920,'height':1080},service_workers='block',accept_downloads=False,reduced_motion='reduce')
   async def readonly(route):
    u=urlsplit(route.request.url)
    if route.request.method in ('GET','HEAD','OPTIONS') and u.scheme=='https' and u.netloc==urlsplit(url).netloc:
     await route.continue_()
    else: await route.abort()
   await context.route('**/*',readonly)
   page=await context.new_page(); video=page.video
   rec={'id':id,'url':url,'observed_at':datetime.now(timezone.utc).isoformat(),'publication_authorized':False,'capture_type':'public synthetic receipt demonstration' if button else 'public page observation, not operational footage','target_seconds':seconds}
   try:
    response=await page.goto(url,wait_until='domcontentloaded',timeout=30000)
    if not response or response.status!=200 or urlsplit(page.url).netloc!=urlsplit(url).netloc: raise RuntimeError('public page not established')
    await page.locator('body').wait_for(state='visible',timeout=10000)
    await page.wait_for_timeout(1800)
    rec['title']=await page.title()
    rec['final_url']=page.url
    rec['text_excerpt']=(await page.locator('body').inner_text())[:500]
    if button:
     await page.get_by_role('button',name=button,exact=True).click(timeout=12000)
     await page.get_by_role('heading',name='VALID',exact=True).wait_for(timeout=10000)
     rec['synthetic_receipt_verified']=True
    # Spread deliberate scroll motion throughout the shot rather than a long static hold.
    for _ in range(8):
     await page.mouse.wheel(0,240)
     await page.wait_for_timeout(int(seconds*1000/8)+600)
    rec['browser_version']=browser.version
    rec['observed_actions']=['read-only public navigation','paced scroll']+(['verified synthetic receipt'] if button else [])
    rec['editorial_acceptance']='pending; no real-world operational claim'
    rec['capture_succeeded']=True
   except Exception as e:
    rec['capture_succeeded']=False; rec['error']=str(e)[:500]
   finally:
    await context.close()
    file=out/(id+'.webm')
    await video.save_as(file)
    rec['file']=file.name
    with file.open('rb') as f:rec['sha256']=hashlib.file_digest(f,'sha256').hexdigest()
    # Playwright creates a second original in record_video_dir; preserve only named copy.
    original=Path(await video.path())
    if original!=file:original.unlink(missing_ok=True)
    results.append(rec)
    (out/'capture-receipts.json').write_text(json.dumps({'publication_authorized':False,'results':results},indent=2))
  await browser.close()
 if not all(r['capture_succeeded'] for r in results):raise SystemExit('One or more captures failed; inspect receipts. No substitutes.')
if __name__=='__main__':asyncio.run(main(sys.argv[1]))
