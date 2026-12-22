const { chromium } = require('playwright');
const dir = __dirname;
(async () => {
  const b = await chromium.launch(); const results = [];
  for (const scheme of ['light','dark']) for (const vw of [1440, 390]) {
    const ctx = await b.newContext({ viewport:{width:vw,height:900}, deviceScaleFactor:1, colorScheme:scheme });
    const p = await ctx.newPage(); const errs=[];
    p.on('pageerror',e=>errs.push(String(e))); p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
    await p.goto('file://'+dir+'/content-compare.html'); await p.waitForTimeout(300);
    const r = await p.evaluate(() => {
      const lum=c=>{const a=c.map(v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)});return .2126*a[0]+.7152*a[1]+.0722*a[2]};
      const parse=s=>{const m=s.match(/rgba?\(([^)]+)\)/);if(!m)return null;const x=m[1].split(/[ ,\/]+/).filter(Boolean).map(Number);return {c:x.slice(0,3),a:x.length>3?x[3]:1}};
      const bgOf=el=>{while(el){const p=parse(getComputedStyle(el).backgroundColor);if(p&&p.a>0.99)return p.c;el=el.parentElement}return [255,255,255]};
      const ratio=(a,b)=>{const l1=lum(a),l2=lum(b);return (Math.max(l1,l2)+.05)/(Math.min(l1,l2)+.05)};
      const out={pageOverflow:document.documentElement.scrollWidth>document.documentElement.clientWidth+1,overflow:[],lowContrast:[],demoFailOverflow:[],minContrast:99,textNodes:0,theme:getComputedStyle(document.body).backgroundColor};
      document.querySelectorAll('.frame').forEach(f=>{
        const demo=f.hasAttribute('data-demo'); const fr=f.getBoundingClientRect();
        f.querySelectorAll('*').forEach(el=>{
          const cs=getComputedStyle(el);
          if(el.scrollWidth>el.clientWidth+1 && !el.hasAttribute('data-ellipsis') && cs.display!=='inline'){
            (demo?out.demoFailOverflow:out.overflow).push(el.className||el.tagName);
          }
          if(!demo){const r=el.getBoundingClientRect(); if(r.width&&r.right>fr.right+1) out.overflow.push('outside:'+(el.className||el.tagName));}
          const own=[...el.childNodes].some(n=>n.nodeType===3&&n.textContent.trim());
          if(own && !demo){
            out.textNodes++; const fg=parse(cs.color).c; const bg=bgOf(el); const cr=ratio(fg,bg);
            out.minContrast=Math.min(out.minContrast,cr);
            if(cr<4.5) out.lowContrast.push((el.className||el.tagName)+':'+cr.toFixed(2)+':'+el.textContent.trim().slice(0,20));
          }
        });
      });
      // 말줄임 슬롯은 실제로 말줄임이 걸린 곳만 data-ellipsis
      out.ellipsisCount=document.querySelectorAll('[data-ellipsis]').length;
      out.truncated=[...document.querySelectorAll('[data-ellipsis]')].filter(e=>e.scrollWidth>e.clientWidth+1).length;
      out.mustShowTruncated=[...document.querySelectorAll('.frame:not([data-demo]) [data-measure]:not([data-ellipsis])')].filter(e=>e.scrollWidth>e.clientWidth+1).length;
      // 줄 수 샘플(title 기본)
      out.titleMetrics=[...document.querySelectorAll('#h-title ~ .group')][0] && [...document.querySelectorAll('#h-title ~ .group')][0].innerText.match(/글자[^\n]*/g);
      return out;
    });
    r.errors=errs; r.scheme=scheme; r.vw=vw; results.push(r);
    if(vw===1440){ await p.setViewportSize({width:1440,height:900}); await p.screenshot({path:`${dir}/png/content-compare-${scheme}-1440.png`,fullPage:true}); }
    else { await p.screenshot({path:`${dir}/png/content-compare-${scheme}-390.png`,fullPage:true}); }
    await ctx.close();
  }
  require('fs').writeFileSync(dir+'/verify-results.json', JSON.stringify(results,null,1));
  console.log(JSON.stringify(results.map(r=>({s:r.scheme,vw:r.vw,pageOverflow:r.pageOverflow,overflow:r.overflow.length,ov:r.overflow.slice(0,5),low:r.lowContrast.slice(0,5),minC:r.minContrast.toFixed(2),texts:r.textNodes,demoFail:r.demoFailOverflow.length,ell:r.ellipsisCount,trunc:r.truncated,mustTrunc:r.mustShowTruncated,errs:r.errors,title:r.titleMetrics})),null,1));
  await b.close();
})();
