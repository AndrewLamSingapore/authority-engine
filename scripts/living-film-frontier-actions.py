"""Second set of source-grounded, review-only public project interactions."""
import asyncio, hashlib, json, sys
from datetime import datetime,timezone
from pathlib import Path
from urllib.parse import urlsplit
from playwright.async_api import async_playwright

SHOTS={
 'living-water':('https://velyqua.vercel.app/','Synthetic aquarium walkthrough; no live sensing, diagnosis or equipment control'),
 'discovery':('https://the-portal-ten.vercel.app/local-discovery','Deterministic local hypotheses; no model, retrieval or discovered facts'),
 'imagined-worlds':('https://living-worlds-andrew-lam-singapore.vercel.app/tabletop/practice','Browser-only character example; not a hosted saved campaign'),
 'genesis':('https://sky-tablet.vercel.app/#lab','Illustrative geometry sensitivity; no evidence of ancient intent')
}
async def pause(p,ms=1600):await p.wait_for_timeout(ms)
async def show(p,locator):
 await locator.scroll_into_view_if_needed()
 await pause(p,700)
async def capture(page,id):
 if id=='living-water':
  await page.get_by_role('button',name='2 · Compare',exact=True).click(timeout=20000)
  initial=page.get_by_text('6.7 mg/L',exact=True)
  await initial.wait_for()
  await show(page,initial)
  await pause(page,2500)
  await page.get_by_role('button',name='Measurement unavailable',exact=True).click()
  changed=page.get_by_text('A missing measurement changes the question',exact=True)
  await changed.wait_for()
  await show(page,changed)
  await pause(page,3000)
  await page.get_by_text('Unavailable',exact=True).wait_for()
  await page.get_by_text('Do not infer an oxygen value.',exact=False).wait_for()
  return {'sample':'6.7 mg/L (fictional)','missing':'Unavailable','result':'No oxygen value inferred'}
 if id=='discovery':
  await page.locator('#seed').fill('How could a city reduce water waste?')
  await page.get_by_role('button',name='Build local discovery plan').click()
  status=page.locator('#local-status')
  await status.filter(has_text='Model calls: 0').wait_for()
  await show(page,status)
  await pause(page,2500)
  article=page.locator('#local-results article').first
  await article.wait_for()
  await show(page,article)
  result=await article.inner_text()
  assert 'Falsifier:' in result and 'Proposed experiment:' in result
  await pause(page,3500)
  return {'status':await status.inner_text(),'hypothesis_template':result,'scope':'Unperformed proposal'}
 if id=='imagined-worlds':
  demo=page.locator('#characterDemo')
  status=demo.get_by_role('status')
  await status.filter(has_text='Intent: patrol · Trust: 0').wait_for()
  await show(page,status)
  await pause(page,2500)
  before=await status.inner_text()
  await demo.locator('select').select_option('aid')
  await status.filter(has_text='Intent: assist · Trust: 3').wait_for()
  await show(page,status)
  await pause(page,3500)
  after=await status.inner_text()
  await demo.get_by_role('button',name='Reset example').click()
  await status.filter(has_text='Intent: patrol · Trust: 0').wait_for()
  await pause(page,2500)
  return {'before':before,'after':after,'reset':await status.inner_text(),'scope':'Local deterministic example'}
 if id=='genesis':
  radius=page.locator('#radius')
  await radius.wait_for()
  await show(page,page.locator('#scale'))
  before=await radius.inner_text()
  assert '6,328.8' in before,before
  await pause(page,2500)
  await page.locator('#scale').fill('40000')
  await radius.filter(has_text='5,860').wait_for()
  await show(page,radius)
  await pause(page,3000)
  fitted=page.locator('#scale-controls')
  assert 'not independent predictions' in await fitted.inner_text()
  await show(page,fitted)
  await pause(page,2500)
  return {'scale_before':43200,'radius_before':before,'scale_after':40000,'radius_after':await radius.inner_text(),'fitting_disclosure':await fitted.inner_text()}
async def main(out):
 out=Path(out).resolve();out.mkdir(parents=True,exist_ok=False)
 records=[]
 async with async_playwright() as p:
  browser=await p.chromium.launch()
  for id,(url,scope) in SHOTS.items():
   context=await browser.new_context(viewport={'width':1280,'height':800},device_scale_factor=1,record_video_dir=str(out),record_video_size={'width':1280,'height':800},service_workers='block',accept_downloads=False,reduced_motion='reduce',color_scheme='light')
   async def readonly(route):
    req=route.request; target=urlsplit(req.url); origin=urlsplit(url)
    if req.method in ('GET','HEAD','OPTIONS') and (target.scheme,target.netloc)==(origin.scheme,origin.netloc):await route.continue_()
    else:await route.abort()
   await context.route('**/*',readonly)
   page=await context.new_page();video=page.video
   rec={'id':id,'url':url,'scope':scope,'browser_version':browser.version,'observed_at':datetime.now(timezone.utc).isoformat(),'publication_authorized':False}
   try:
    response=await page.goto(url,wait_until='domcontentloaded',timeout=30000)
    assert response and response.status==200
    rec['observed_result']=await capture(page,id)
    rec['capture_succeeded']=True
   except Exception as e:
    rec['capture_succeeded']=False;rec['error']=str(e)[:800]
   finally:
    await context.close()
    file=out/(id+'.webm');await video.save_as(file)
    original=Path(await video.path())
    if original!=file:original.unlink(missing_ok=True)
    rec['file']=file.name
    with file.open('rb') as f:rec['sha256']=hashlib.file_digest(f,'sha256').hexdigest()
    records.append(rec)
    (out/'capture-receipts.json').write_text(json.dumps({'publication_authorized':False,'results':records},indent=2))
  await browser.close()
 if not all(r['capture_succeeded'] for r in records):raise SystemExit('Evidence action failed; review receipts, no substitutes')
if __name__=='__main__':asyncio.run(main(sys.argv[1]))
