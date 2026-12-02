import assert from 'node:assert/strict';
import { chromium } from 'playwright';
const base=process.env.VISUAL_AUDIT_URL||'http://127.0.0.1:4173';
const browser=await chromium.launch({headless:true});
const routes=['/','/about','/evidence','/frameworks','/cinematic','/contact','/portal','/velyqua','/living-worlds','/sky-tablet'];
const report=[];
try {
 for(const viewport of [{width:1440,height:900},{width:768,height:1024},{width:390,height:844}])for(const theme of ['light','dark']){
  const context=await browser.newContext({viewport,colorScheme:theme,reducedMotion:'reduce'});
  await context.addInitScript(t=>localStorage.setItem('authority-engine-theme',t),theme);
  const page=await context.newPage();
  for(const route of routes){
   await page.goto(base+route,{waitUntil:'domcontentloaded'});
   await page.locator('main h1').first().waitFor({state:'visible',timeout:20000});
   await page.waitForFunction(t=>document.documentElement.dataset.theme===t,theme);
   const findings=await page.locator('main h1,main h2,main h3,footer h4').evaluateAll(nodes=>{
    const parse=s=>{const m=s.match(/^rgba?\\(([^)]+)\\)$/);if(!m)return null;const a=m[1].split(',').map(Number);return a.length>=3?a:null;};
    const l=a=>a.slice(0,3).map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0);
    return nodes.filter(n=>n.getBoundingClientRect().width&&n.getBoundingClientRect().height).map(n=>{const color=getComputedStyle(n).color;let bg=null,uncertain=false;for(let p=n;p;p=p.parentElement){const s=getComputedStyle(p);if(s.backgroundImage!=='none'){uncertain=true;break;}const c=parse(s.backgroundColor);if(c&&(c[3]??1)===1){bg=c;break;}if(c&&(c[3]??1)>0){uncertain=true;break;}}const fg=parse(color);const ratio=fg&&bg&&!uncertain?(Math.max(l(fg),l(bg))+.05)/(Math.min(l(fg),l(bg))+.05):null;const s=getComputedStyle(n);const size=parseFloat(s.fontSize),weight=parseInt(s.fontWeight);return {tag:n.tagName,text:n.textContent.trim().slice(0,85),color,ratio:ratio===null?null:Number(ratio.toFixed(2)),threshold:size>=24||(size>=18.67&&weight>=700)?3:4.5};});
   });
   report.push({route,theme,width:viewport.width,headings:findings,lowContrast:findings.filter(x=>x.ratio!==null&&x.ratio<x.threshold)});
   if(route==='/cinematic'){
    const headings=await page.locator('.cine-showcase h1,.cine-showcase h2,.cine-showcase h3,.cine-showcase h4').evaluateAll(nodes=>nodes.map(n=>getComputedStyle(n).color));
    assert.ok(headings.length>=9,'expected all cinematic headings');
    assert.ok(headings.every(c=>c==='rgb(247, 242, 232)'),JSON.stringify({theme,viewport,headings}));
    assert.equal(await page.locator('.cine-showcase').evaluate(n=>getComputedStyle(n).backgroundColor),'rgb(9, 13, 18)');
    assert.match(await page.locator('.cine-hero-copy').evaluate(n=>getComputedStyle(n).backgroundImage),/0\.76/);
    await page.getByRole('button',{name:'Switch to '+(theme==='light'?'dark':'light')+' theme'}).click();
    await page.waitForFunction(t=>document.documentElement.dataset.theme===t,theme==='light'?'dark':'light');
    assert.equal(await page.locator('#cine-title').evaluate(n=>getComputedStyle(n).color),'rgb(247, 242, 232)');
    await page.getByRole('button',{name:'Switch to '+theme+' theme'}).click();
    await page.waitForFunction(t=>document.documentElement.dataset.theme===t,theme);
    await page.screenshot({path:'visual-audit/cinematic-'+theme+'-'+viewport.width+'.png',fullPage:true});
   }
  }
  await context.close();
 }
}finally{const {writeFile}=await import('node:fs/promises');await writeFile('visual-audit/report.json',JSON.stringify(report,null,2));await browser.close();}
console.log('Cinematic computed heading colours passed in both themes and viewport sizes. Other route findings are diagnostic; image/gradient backgrounds require visual review.');
