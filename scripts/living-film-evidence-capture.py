"""Capture verifiable application actions, not passive page tours.
Review only; local Flask lab and synthetic workload inputs are explicitly scoped.
"""
import asyncio, hashlib, json, sys
from datetime import datetime,timezone
from pathlib import Path
from urllib.parse import urlsplit
from playwright.async_api import async_playwright

SHOTS={
 'operations':('https://maxwell-operations-toolkit.vercel.app/workload.html','Live public educational calculator; invented inputs, not commercial performance'),
 'learning':('http://127.0.0.1:5071/database-lab','Local source reproduction ae649adf3f376703a3dea90a5e3c7d241569e944; fictional SQLite data; NOT live PythonAnywhere'),
 'accountable-intelligence':('https://authority-engine-app.vercel.app/trust-fabric.html','Public synthetic signed-receipt lab; not protected ORQEVIA runtime')
}
async def pause(p,ms=1600):await p.wait_for_timeout(ms)
async def show(p,locator):
 await locator.scroll_into_view_if_needed()
 await pause(p,700)
async def capture(page,id):
 if id=='operations':
  result=page.locator('#workload-result')
  await result.wait_for()
  await page.wait_for_function("document.querySelector('#workload-result').textContent.includes('Estimated worker-hours:')")
  await show(page,page.locator('input[name=cartons]'))
  await page.locator('input[name=cartons]').fill('800')
  await page.locator('input[name=skus]').fill('20')
  await page.locator('input[name=crew]').fill('4')
  await show(page,result)
  await pause(page,2200)
  before=await result.inner_text()
  assert '14.350' in before and '4.0' in before,before
  await show(page,page.locator('input[name=cartons]'))
  await page.locator('input[name=cartons]').fill('400')
  await page.get_by_role('button',name='Calculate workload and compare crews').click()
  await show(page,result)
  await pause(page,2600)
  after=await result.inner_text()
  assert '7.550' in after and '2.0' in after and before!=after,after
  await show(page,page.locator('#crew-comparison'))
  await pause(page,2500)
  return {'inputs_before':{'cartons':800,'skus':20,'crew':4},'inputs_after':{'cartons':400,'skus':20,'crew':4},'before':before,'after':after,'comparison':await page.locator('#crew-comparison').inner_text()}
 if id=='learning':
  await page.get_by_role('heading',name='Transaction committed',exact=True).wait_for()
  await show(page,page.locator('#result-heading'))
  await pause(page,2500)
  await show(page,page.locator('input[value=rollback]'))
  await page.locator('input[value=rollback]').check()
  await page.get_by_role('button',name='Run SQLite experiment').click()
  await page.get_by_role('heading',name='Transaction rolled back',exact=True).wait_for()
  await show(page,page.locator('#result-heading'))
  await pause(page,3000)
  rollback=await page.locator('section[aria-labelledby=result-heading]').inner_text()
  assert 'After: 1 record(s)' in rollback
  await show(page,page.locator('input[value=constraint]'))
  await page.locator('input[value=constraint]').check()
  await page.get_by_role('button',name='Run SQLite experiment').click()
  await page.get_by_role('heading',name='Duplicate key rejected',exact=True).wait_for()
  await show(page,page.locator('#result-heading'))
  await pause(page,3000)
  return {'commit':'Transaction committed','rollback':rollback,'constraint':'Duplicate key rejected'}
 if id=='accountable-intelligence':
  await page.get_by_role('button',name='Verify receipt',exact=True).click()
  valid=page.get_by_role('heading',name='VALID',exact=True)
  await valid.wait_for()
  await show(page,valid)
  await pause(page,3000)
  await page.get_by_role('button',name='Tamper with artifact',exact=True).click()
  await page.get_by_role('button',name='Verify receipt',exact=True).click()
  invalid=page.get_by_role('heading',name='INVALID',exact=True)
  await invalid.wait_for()
  await show(page,invalid)
  await pause(page,3000)
  return {'untampered':'VALID','tampered':'INVALID','scope':'synthetic client-side lab'}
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
