"""Anonymous public production audit, never authenticated, no writes or third-party requests."""
import asyncio, hashlib, json, math, os, time, urllib.request
from pathlib import Path
from datetime import datetime, timezone
from playwright.async_api import async_playwright, expect

ORIGIN='https://authority-engine-app.vercel.app'
ASSETS='/cinematic-assets/living-frontier-20261210/'
EXPECTED=json.loads(Path('public'+ASSETS+'receipt.json').read_text())
OUT=Path('anonymous-documentary-receipt.json')
# PR runs verify the still-live baseline; dispatch on deployed main requires new subtitles.
REQUIRE_TRANSLATION=os.environ.get('GITHUB_EVENT_NAME')!='pull_request'
receipt={'started':datetime.now(timezone.utc).isoformat(),'origin':ORIGIN,'scope':'Unauthenticated GitHub-hosted Linux browser emulation; not physical devices, geographic availability in China, independent audience ratings or human listening.','expected_film_sha256':EXPECTED['files']['film.mp4']['sha256'],'http':[],'browsers':[],'timings':[],'status':'running'}

def save():OUT.write_text(json.dumps(receipt,indent=2)+'\n')
def fetch(path,headers=None):
    req=urllib.request.Request(ORIGIN+path,headers={'User-Agent':'AuthorityEngineAnonymousQA/1.0','Accept-Encoding':'identity',**(headers or {})})
    with urllib.request.urlopen(req,timeout=30) as res:
        assert res.geturl().startswith(ORIGIN+'/'),(path,res.geturl())
        return res.status,res.headers,res.read()

def http():
    status,h,body=fetch('/cinematic')
    assert status==200 and b'Watch the 87-second evidence-led documentary preview' in body
    assert 'frame-ancestors' in h.get('Content-Security-Policy','')
    live=json.loads(fetch(ASSETS+'receipt.json')[2]);assert live==EXPECTED
    # Supplemental translation is deliberately outside the frozen master receipt.
    if REQUIRE_TRANSLATION:
        status,h,zh=fetch(ASSETS+'captions.zh-CN.vtt')
        expected_zh=Path('public'+ASSETS+'captions.zh-CN.vtt').read_bytes()
        assert status==200 and zh==expected_zh and h.get('Content-Type','').startswith('text/vtt')
        receipt['supplemental_subtitles']={'language':'zh-CN','bytes':len(zh),'sha256':hashlib.sha256(zh).hexdigest()};save()
    else:
        receipt['supplemental_subtitles']={'status':'not tested against pre-deployment production baseline'};save()
    files=dict(EXPECTED['files'])
    if REQUIRE_TRANSLATION:
        mobile=json.loads(Path('public'+ASSETS+'mobile-receipt.json').read_text())
        assert json.loads(fetch(ASSETS+'mobile-receipt.json')[2])==mobile
        files['film-mobile.mp4']=mobile
    for name,meta in files.items():
        status,h,body=fetch(ASSETS+name)
        assert status==200 and len(body)==meta['bytes'] and hashlib.sha256(body).hexdigest()==meta['sha256'],name
        entry={'file':name,'status':status,'bytes':len(body),'sha256':meta['sha256'],'content_type':h.get('Content-Type')}
        if name.endswith('.mp4'):
            assert h.get('Content-Type','').startswith('video/mp4')
            code,rh,part=fetch(ASSETS+name,{'Range':'bytes=0-1023'})
            assert code==206 and rh.get('Content-Range')==f"bytes 0-1023/{len(body)}" and part==body[:1024],(name,code,rh)
            for start,end in [(0,1),(len(body)-2,len(body)-1)]:
                code,rh,part=fetch(ASSETS+name,{'Range':f'bytes={start}-{end}'})
                assert code==206 and rh.get('Content-Range')==f'bytes {start}-{end}/{len(body)}' and part==body[start:end+1],(name,code,rh)
            entry['range']=206
            entry['two_byte_ranges']='passed'
        receipt['http'].append(entry);save()


async def until(check, label, timeout=30):
    # Poll function-valued locator evaluations from Python. Never evaluate string
    # expressions inside the page or relax its Content Security Policy.
    deadline=time.monotonic()+timeout
    while time.monotonic()<deadline:
        if await check():return
        await asyncio.sleep(.1)
    raise AssertionError('Timed out: '+label)

async def browser_run(p):
    for engine in ['chromium','webkit']:
        browser=await getattr(p,engine).launch()
        for width in [320,390,768,1440]:
            context=await browser.new_context(viewport={'width':width,'height':900},reduced_motion='reduce',service_workers='block')
            async def safe(route):
                r=route.request
                if r.url.startswith(ORIGIN+'/') and r.method in ('GET','HEAD','OPTIONS') and '/api/' not in r.url:await route.continue_()
                else:await route.abort()
            await context.route('**/*',safe)
            page=await context.new_page()
            initial_media=[]
            page.on('request',lambda req:initial_media.append(req.url) if req.url.startswith(ORIGIN+ASSETS) and req.url.endswith('.mp4') else None)
            await page.goto(ORIGIN+'/',wait_until='domcontentloaded')
            await page.get_by_role('link',name='Watch Beyond Boundaries · 87 seconds',exact=True).click()
            await page.wait_for_url(ORIGIN+'/cinematic')
            if REQUIRE_TRANSLATION:
                await expect(page.get_by_role('link',name='Watch film directly · 3.7 MB',exact=True)).to_have_attribute('href',ASSETS+'film-mobile.mp4')
                await expect(page.locator('.living-film video')).to_have_count(0)
                assert not initial_media,initial_media
                await page.get_by_text('Watch in this page',exact=True).click()
            v=page.locator('.living-film video')
            await expect(v).to_be_visible()
            await until(lambda:v.evaluate('(v)=>v.readyState>=1'),'initial media metadata')
            if REQUIRE_TRANSLATION: assert await v.evaluate("v=>v.currentSrc.endsWith('/film-mobile.mp4')")
            assert await v.evaluate('(v)=>v.paused && !v.autoplay && v.controls && v.playsInline')
            assert abs(await v.evaluate('(v)=>v.duration')-EXPECTED['duration_seconds'])<.2
            assert await page.evaluate('()=>document.documentElement.scrollWidth<=innerWidth+1')
            await page.get_by_text('Chapters and transcript',exact=True).click()
            for i,s in enumerate(EXPECTED['timeline']):
                await page.locator('.living-film-chapters button').nth(i).click()
                await until(lambda:v.evaluate('(v,t)=>Math.abs(v.currentTime-t)<.3&&!v.seeking',s['start']),f"chapter {i+1}",20)
            await page.locator('.living-film-chapters button').nth(3).click()
            if REQUIRE_TRANSLATION:
                await v.evaluate("(v)=>{for(const t of v.textTracks)t.mode=t.language==='zh-CN'?'showing':'disabled'}")
                await until(lambda:v.evaluate("(v)=>Array.from(v.textTracks).some(t=>t.language==='zh-CN'&&t.cues&&t.cues.length===16)"),'Chinese subtitle cues')
            options=page.get_by_text('Playback options',exact=True)
            if await options.count(): await options.click()
            await page.locator('.living-film select').select_option('720p')
            await expect(page.locator('.living-film select')).to_be_enabled(timeout=30000)
            await expect(page.locator('.living-film select')).to_have_value('720p')
            await until(lambda:v.evaluate('(v)=>v.readyState>=1 && !v.seeking'),'720p metadata and seek')
            assert abs(await v.evaluate('(v)=>v.currentTime')-EXPECTED['timeline'][3]['start'])<.5
            play=page.get_by_role('button',name='Play film',exact=True)
            if await play.count(): await play.click()
            else: await v.evaluate('(v)=>v.play()')
            await until(lambda:v.evaluate('(v)=>!v.paused'),'playback started')
            await until(lambda:v.evaluate('(v,t)=>v.currentTime>t+.25',EXPECTED['timeline'][3]['start']),'playback time advanced')
            if REQUIRE_TRANSLATION:
                assert await v.evaluate("(v)=>Array.from(v.textTracks).some(t=>t.language==='zh-CN'&&t.mode==='showing')")
            await v.evaluate('(v)=>v.pause()')
            assert await v.evaluate("(v)=>Array.from(v.textTracks).some(t=>t.kind==='captions')")
            full_playback=False
            if width==390:
                if REQUIRE_TRANSLATION:
                    await page.locator('.living-film select').select_option('480p')
                    await expect(page.locator('.living-film select')).to_be_enabled(timeout=30000)
                    await until(lambda:v.evaluate("v=>v.readyState>=1 && v.currentSrc.endsWith('/film-mobile.mp4')"),'mobile default restored')
                await v.evaluate('(v)=>{v.currentTime=0;v.playbackRate=1}')
                await until(lambda:v.evaluate('(v)=>!v.seeking&&v.currentTime<.3'),'rewind before full playback')
                play=page.get_by_role('button',name='Play film',exact=True)
                if await play.count(): await play.click()
                else: await v.evaluate('(v)=>v.play()')
                await until(lambda:v.evaluate('(v)=>v.ended&&v.currentTime>=v.duration-.2'),'full normal-speed playback',120)
                full_playback=True
            receipt['browsers'].append({'engine':engine,'width':width,'chapter_seeks':10,'chinese_subtitles':'passed' if REQUIRE_TRANSLATION else 'pre-deployment baseline','full_normal_speed_playback':full_playback,'status':'passed'});save()
            await context.close()
        # PR runs observe the previous public release. Recovery is gated by the local PR test.
        if os.environ.get('GITHUB_EVENT_NAME')!='pull_request':
            # Reproduce the mobile failure: native network media requests fail, but
            # a complete same-origin fetch remains available. Verify real advancement,
            # not merely metadata or a visible play button.
            context=await browser.new_context(viewport={'width':390,'height':844},has_touch=True,service_workers='block')
            async def broken_media(route):
                r=route.request
                if r.url.startswith('blob:'+ORIGIN+'/') and r.method in ('GET','HEAD'):
                    await route.continue_()
                elif not r.url.startswith(ORIGIN+'/') or r.method not in ('GET','HEAD','OPTIONS') or '/api/' in r.url:
                    await route.abort()
                elif r.resource_type not in ('fetch','xhr') and r.url.startswith(ORIGIN+ASSETS) and r.url.endswith('.mp4'):
                    await route.fulfill(status=503,content_type='text/plain',body='Injected native media failure')
                else:
                    await route.continue_()
            await context.route('**/*',broken_media)
            page=await context.new_page()
            await page.goto(ORIGIN+'/cinematic',wait_until='domcontentloaded')
            play=page.get_by_role('button',name='Play film',exact=True)
            await page.get_by_text('Watch in this page',exact=True).click()
            retry=page.get_by_role('button',name='Retry playback · load 3.7 MB')
            # Wait for the player to mount before interacting.
            await expect(play.or_(retry)).to_be_visible(timeout=20000)
            if await play.is_visible():
                try:
                    await play.tap(timeout=5000)
                except Exception:
                    if not await retry.is_visible(): raise
            await expect(retry).to_be_visible(timeout=30000)
            await retry.tap()
            v=page.locator('.living-film video')
            await until(lambda:v.evaluate("(v)=>v.currentSrc.startsWith('blob:')&&v.readyState>=1"),'verified local media',60)
            await play.tap()
            await until(lambda:v.evaluate('(v)=>v.currentTime>0.5&&!v.paused'),'recovered media advancement')
            await v.evaluate('(v)=>v.pause()')
            receipt.setdefault('recovery',[]).append({'engine':engine,'status':'passed','method':'verified full-file blob after native media failure'});save()
            await context.close()
        if engine=='chromium':
            for profile in ['normal','4Mbps-150ms']:
                times=[]
                for _ in range(5):
                    context=await browser.new_context(viewport={'width':390,'height':844},service_workers='block')
                    async def allow(route):
                        if route.request.url.startswith(ORIGIN+'/') and route.request.method in ('GET','HEAD','OPTIONS') and '/api/' not in route.request.url:await route.continue_()
                        else:await route.abort()
                    await context.route('**/*',allow)
                    page=await context.new_page()
                    cdp=await context.new_cdp_session(page)
                    await cdp.send('Network.enable')
                    await cdp.send('Network.setCacheDisabled',{'cacheDisabled':True})
                    if profile!='normal':
                        await cdp.send('Network.emulateNetworkConditions',{'offline':False,'latency':150,'downloadThroughput':500000,'uploadThroughput':125000})
                    await page.goto(ORIGIN+'/cinematic',wait_until='domcontentloaded')
                    if REQUIRE_TRANSLATION: await page.get_by_text('Watch in this page',exact=True).click()
                    v=page.locator('.living-film video');await expect(v).to_be_visible()
                    # Measure play request to first presented frame; cold browser context, metadata preload allowed.
                    ms=await v.evaluate("""async v=>{if(!v.requestVideoFrameCallback)throw new Error('Frame callback unsupported');let t=performance.now();let frame=new Promise((resolve,reject)=>{let timer=setTimeout(()=>reject(new Error('First frame timeout')),20000);v.requestVideoFrameCallback(()=>{clearTimeout(timer);resolve(performance.now()-t)})});await v.play();let ms=await frame;v.pause();return ms}""")
                    times.append(round(ms));await context.close()
                p75=sorted(times)[math.ceil(.75*len(times))-1]
                limit=2500 if profile=='normal' else 5000
                receipt['timings'].append({'profile':profile,'milliseconds':times,'p75_ms':p75,'target_ms':limit,'passed':p75<=limit,'measurement':'play request to first presented frame after navigation; metadata preload allowed'});save()
        await browser.close()

async def main():
    async with async_playwright() as p:await browser_run(p)

try:
    save();http();asyncio.run(main())
    assert len(receipt['http'])==(5 if REQUIRE_TRANSLATION else 4) and len(receipt['browsers'])==8 and len(receipt['timings'])==2 and sum(x['full_normal_speed_playback'] for x in receipt['browsers'])==2 and (not REQUIRE_TRANSLATION or len(receipt['recovery'])==2)
    receipt['status']='passed' if all(t['passed'] for t in receipt['timings']) else 'performance-target-missed'
    assert receipt['status']=='passed',receipt['timings']
except Exception as e:
    receipt['status']='failed';receipt['error']=str(e);raise
finally:
    receipt['finished']=datetime.now(timezone.utc).isoformat();save()
