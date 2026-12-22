const { chromium } = require('playwright');
const path = require('path');
const dir = __dirname;
(async () => {
  const b = await chromium.launch();
  const out = {};
  for (const scheme of ['light','dark']) for (const w of [390,768,1280]) {
    const ctx = await b.newContext({ viewport:{width:w,height:900}, deviceScaleFactor:2, colorScheme:scheme });
    const p = await ctx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(String(e))); p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
    await p.goto('file://'+dir+'/diagrams.html');
    const r = await p.evaluate(() => {
      const de=document.documentElement; const vw=de.clientWidth;
      const over=[...document.querySelectorAll('body *')].filter(e=>{const b=e.getBoundingClientRect();return b.width>0&&(b.right>vw+1||b.left<-1)}).map(e=>e.tagName+'.'+e.className).slice(0,5);
      const clip=[...document.querySelectorAll('body *')].filter(e=>e.scrollWidth>e.clientWidth+1 && getComputedStyle(e).display!=='inline' && getComputedStyle(e).overflow!=='visible'? true : (e.scrollWidth>e.clientWidth+1 && e.children.length===0 && getComputedStyle(e).display!=='inline')).map(e=>e.tagName+'.'+e.className).slice(0,5);
      return {scrollW:de.scrollWidth, clientW:vw, overflowEls:over, clipped:clip, minFont:Math.min(...[...document.querySelectorAll('body *')].filter(e=>e.childNodes.length&&[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())).map(e=>parseFloat(getComputedStyle(e).fontSize)))};
    });
    out[scheme+'-'+w]={...r,errs};
    if (scheme==='light' && w===1280) {
      for (const [id,name] of [['arch','arch-layers'],['tokens','token-flow'],['skill','skill-validator-flow'],['road','roadmap']]) {
        await p.locator('#'+id).screenshot({ path: dir+'/'+name+'.png' });
      }
    }
    if (process.argv[2]==='mobile' && scheme==='light' && w===390) await p.screenshot({path:dir+'/_m390.png',fullPage:true});
    await ctx.close();
  }
  // PNG at DSF 2
  await b.close();
  console.log(JSON.stringify(out,null,1));
})();
