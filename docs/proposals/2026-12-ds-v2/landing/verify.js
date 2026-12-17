const { chromium } = require('playwright');
const path=require('path');
const URL='file://'+path.resolve(__dirname,'landing-v3.html');
const widths=[360,768,1280], themes=['light','dark'];
const lum=c=>{const f=v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};return .2126*f(c[0])+.7152*f(c[1])+.0722*f(c[2])};
(async()=>{
 const b=await chromium.launch();const out=[];
 for(const w of widths)for(const t of themes)for(const view of ['after','work']){
  const ctx=await b.newContext({viewport:{width:w,height:900},deviceScaleFactor:1,colorScheme:t});
  const pg=await ctx.newPage();await pg.goto(URL+`?view=${view}&theme=${t}`);
  const r=await pg.evaluate(()=>{
   const parse=s=>{const m=s.match(/[\d.]+/g).map(Number);return {c:m.slice(0,3),a:m.length>3?m[3]:1}};
   const bgOf=el=>{let layers=[];for(let e=el;e;e=e.parentElement){const x=parse(getComputedStyle(e).backgroundColor);if(x.a>0){layers.push(x);if(x.a>=1)break}}
     let base=[255,255,255];for(const l of layers.reverse())base=base.map((v,i)=>l.c[i]*l.a+v*(1-l.a));return base};
   const f=v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};
   const L=c=>.2126*f(c[0])+.7152*f(c[1])+.0722*f(c[2]);
   const low=[];let n=0;
   const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
   const seen=new Set();
   while(walker.nextNode()){const tn=walker.currentNode;if(!tn.textContent.trim())continue;const el=tn.parentElement;
    if(seen.has(el)||el.closest('[hidden],script,style,.sr'))continue;seen.add(el);
    if(el.closest('.tool'))continue;
    const cs=getComputedStyle(el);if(cs.visibility==='hidden'||el.offsetParent===null&&cs.position!=='fixed')continue;
    const fg=parse(cs.color).c;const bg=bgOf(el);const a=L(fg),bb=L(bg);const cr=(Math.max(a,bb)+.05)/(Math.min(a,bb)+.05);n++;
    const dis=el.closest('[aria-disabled="true"]');
    if(cr<4.5)low.push({t:tn.textContent.trim().slice(0,30),cr:+cr.toFixed(2),dis:!!dis})}
   const small=[];
   document.querySelectorAll('.view:not([hidden]) a,.view:not([hidden]) button').forEach(e=>{const r=e.getBoundingClientRect();if(r.width&&(r.height<44-.5||r.width<44-.5))small.push({t:e.textContent.trim().slice(0,20),w:Math.round(r.width),h:Math.round(r.height)})});
   const tsmall=[];document.querySelectorAll('.tool button').forEach(e=>{const r=e.getBoundingClientRect();if(r.height<43.5||r.width<43.5)tsmall.push(e.textContent)});
   return {over:document.documentElement.scrollWidth-document.documentElement.clientWidth,n,low,small,tsmall,len:document.body.scrollHeight}});
  // focus
  const foc=[];for(let i=0;i<6;i++){await pg.keyboard.press('Tab');foc.push(await pg.evaluate(()=>{const e=document.activeElement;const cs=getComputedStyle(e);return parseFloat(cs.outlineWidth)>=2&&cs.outlineStyle!=='none'}))}
  r.focusOK=foc.every(Boolean);
  out.push({w,t,view,...r});
  await pg.screenshot({path:`png/${view}-${w}-${t}.png`,fullPage:true});
  await ctx.close();
 }
 for(const t of themes){const ctx=await b.newContext({viewport:{width:1280,height:900},colorScheme:t});const pg=await ctx.newPage();
  for(const v of ['compare','before']){await pg.goto(URL+`?view=${v}&theme=${t}`);const o=await pg.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);out.push({w:1280,t,view:v,over:o,shot:1});await pg.screenshot({path:`png/${v}-1280-${t}.png`,fullPage:true})}
  await ctx.close()}
 await b.close();
 for(const o of out)console.log(JSON.stringify(o));
})();
