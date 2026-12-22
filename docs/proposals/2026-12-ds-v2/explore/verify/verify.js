const {chromium}=require('playwright');const fs=require('fs');
const D=__dirname+'/..';const URL='file://'+D+'/design-exploration.html';
const SC=['landing','login','consent','settings','components','states'];
const CHECK=()=>{
 const fr=document.querySelector('.frame');const fb=fr.getBoundingClientRect();
 const out={docOverflow:document.documentElement.scrollWidth>window.innerWidth+1,clipped:[],outside:[],lowContrast:[],small:[],n:0};
 const parse=s=>{const m=s.match(/rgba?\(([^)]+)\)/);if(!m)return null;const p=m[1].split(/[ ,\/]+/).filter(Boolean).map(Number);return {r:p[0],g:p[1],b:p[2],a:p[3]===undefined?1:p[3]}};
 const lum=c=>{const f=v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};return .2126*f(c.r)+.7152*f(c.g)+.0722*f(c.b)};
 const blend=(t,b)=>({r:t.r*t.a+b.r*(1-t.a),g:t.g*t.a+b.g*(1-t.a),b:t.b*t.a+b.b*(1-t.a),a:1});
 const bgOf=el=>{const stack=[];let e=el;while(e&&e!==document.documentElement){const c=parse(getComputedStyle(e).backgroundColor);if(c&&c.a>0){stack.push(c);if(c.a===1)break}e=e.parentElement}let b={r:255,g:255,b:255,a:1};for(let i=stack.length-1;i>=0;i--)b=blend(stack[i],b);return b};
 const cr=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
 const sel=e=>e.tagName.toLowerCase()+(e.className&&typeof e.className==='string'?'.'+e.className.trim().split(/\s+/).join('.'):'');
 fr.querySelectorAll('*').forEach(e=>{
  out.n++;
  const cs=getComputedStyle(e);
  if(e.scrollWidth>e.clientWidth+1&&e.clientWidth>0&&!['inline'].includes(cs.display)&&!/auto|scroll/.test(cs.overflowX))out.clipped.push(sel(e)+` sw${e.scrollWidth}>cw${e.clientWidth}`);
  const r=e.getBoundingClientRect();if(r.width>0&&r.right>fb.right+1)out.outside.push(sel(e)+` r${Math.round(r.right-fb.right)}`);
  const own=[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim());
  if(own&&!e.closest('[disabled],.is-disabled,.ex-tag,svg')){
   const fg=parse(cs.color);let bg=bgOf(e);const f=blend(fg,bg);const ratio=cr(f,bg);
   const fs=parseFloat(cs.fontSize),bold=+cs.fontWeight>=700;const large=fs>=24||(fs>=18.66&&bold);
   if(ratio<(large?3:4.5)) out.lowContrast.push(sel(e)+` "${e.textContent.trim().slice(0,18)}" ${ratio.toFixed(2)}`);
  }
  if(e.matches('.btn:not(.is-disabled),.inp,.lnk,.navlinks a,.alts a,.sidenav a')&&!e.closest('.btnmx')&&r.height>0&&r.height<43.5)out.small.push(sel(e)+` h${Math.round(r.height)}`);
 });
 return out;
};
(async()=>{
 const b=await chromium.launch();const res=[];
 for(const W of [1280,390]){
  for(const d of ['A','B','C']) for(const s of SC){
   const ctx=await b.newContext({viewport:{width:W,height:900}});const p=await ctx.newPage();const errs=[];
   p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
   await p.goto(URL+`?d=${d}&s=${s}&w=${W}&cmp=0&fit=0`);await p.waitForSelector('.frame');await p.waitForTimeout(150);
   const r=await p.evaluate(CHECK);r.W=W;r.d=d;r.s=s;r.errs=errs;res.push(r);await ctx.close();
  }
 }
 // BA
 for(const W of [1280,390]){const ctx=await b.newContext({viewport:{width:W,height:900}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));await p.goto(URL+`?s=ba&w=${W}&fit=0`);await p.waitForSelector('.frame');const r=await p.evaluate(CHECK);r.W=W;r.d='-';r.s='ba';r.errs=errs;res.push(r);await ctx.close();}
 fs.writeFileSync(D+'/verify/render-results.json',JSON.stringify(res,null,1));
 // PNG
 const shots=[['compare-landing','landing',1280,2400],['compare-login','login',1280,2400],['compare-consent','consent',1280,2400],['compare-settings','settings',1280,2400],['components-abc','components',1280,2400],['states-abc','states',1280,2400],['mobile-abc','landing',390,1300],['mobile-consent-abc','consent',390,1300],['mobile-login-abc','login',390,1300],['mobile-settings-abc','settings',390,1300]];
 for(const [n,s,w,vw] of shots){const ctx=await b.newContext({viewport:{width:vw,height:900},deviceScaleFactor:2});const p=await ctx.newPage();await p.goto(URL+`?s=${s}&w=${w}&cmp=1`);await p.waitForSelector('.frame');await p.waitForTimeout(200);await p.screenshot({path:D+`/${n}.png`,fullPage:true});await ctx.close();}
 {const ctx=await b.newContext({viewport:{width:1400,height:900},deviceScaleFactor:2});const p=await ctx.newPage();await p.goto(URL+`?s=ba&w=1280&fit=1`);await p.waitForSelector('.frame');await p.screenshot({path:D+'/before-after.png',fullPage:true});await ctx.close();}
 await b.close();
 let tot={err:0,doc:0,clip:0,out:0,low:0,small:0};
 for(const r of res){tot.err+=r.errs.length;tot.doc+=r.docOverflow?1:0;tot.clip+=r.clipped.length;tot.out+=r.outside.length;tot.low+=r.lowContrast.length;tot.small+=r.small.length}
 console.log('combos',res.length,JSON.stringify(tot));
 for(const r of res){const bad=[r.errs.length&&'err:'+r.errs[0],r.docOverflow&&'DOCOVF',r.clipped.length&&'clip:'+r.clipped.slice(0,3).join('|'),r.outside.length&&'out:'+r.outside.slice(0,3).join('|'),r.lowContrast.length&&'low:'+r.lowContrast.slice(0,4).join('|'),r.small.length&&'small:'+r.small.slice(0,3).join('|')].filter(Boolean);if(bad.length)console.log(r.d,r.s,r.W,bad.join(' ## '))}
})();
