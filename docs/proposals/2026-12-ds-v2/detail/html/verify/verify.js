const {chromium}=require('playwright');const fs=require('fs');
const D=__dirname+'/..';const URL='file://'+D+'/dev-ai-detail.html';
const SC=['landing','login','consent','settings','components','states','theme','ba'];
const CHECK=()=>{
 const fr=document.querySelector('.frame');const fb=fr.getBoundingClientRect();
 const out={docOverflow:document.documentElement.scrollWidth>window.innerWidth+1,clipped:[],outside:[],lowText:[],lowTextRepro:[],disabledLow:[],lowNonText:[],small:[],n:0,textN:0,minText:99,minTextEl:'',nonN:0,minNon:99,chip:null,h1em:null};
 const parse=s=>{const c=s.match(/color\(srgb ([\d.e-]+) ([\d.e-]+) ([\d.e-]+)(?: \/ ([\d.]+))?\)/);if(c)return {r:+c[1]*255,g:+c[2]*255,b:+c[3]*255,a:c[4]===undefined?1:+c[4]};const m=s.match(/rgba?\(([^)]+)\)/);if(!m)return null;const p=m[1].split(/[ ,\/]+/).filter(Boolean).map(Number);return {r:p[0],g:p[1],b:p[2],a:p[3]===undefined?1:p[3]}};
 const lum=c=>{const f=v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};return .2126*f(c.r)+.7152*f(c.g)+.0722*f(c.b)};
 const blend=(t,b)=>({r:t.r*t.a+b.r*(1-t.a),g:t.g*t.a+b.g*(1-t.a),b:t.b*t.a+b.b*(1-t.a),a:1});
 const bgOf=el=>{const stack=[];let e=el;while(e&&e!==document.documentElement){const c=parse(getComputedStyle(e).backgroundColor);if(c&&c.a>0){stack.push(c);if(c.a===1)break}e=e.parentElement}let b={r:255,g:255,b:255,a:1};for(let i=stack.length-1;i>=0;i--)b=blend(stack[i],b);return b};
 const cr=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
 const sel=e=>e.tagName.toLowerCase()+(e.className&&typeof e.className==='string'?'.'+e.className.trim().split(/\s+/).join('.'):'');
 fr.querySelectorAll('*').forEach(e=>{
  out.n++;const cs=getComputedStyle(e);
  const inSvg=e.closest('svg');
  if(e.scrollWidth>e.clientWidth+1&&e.clientWidth>0&&cs.display!=='inline'&&!/auto|scroll/.test(cs.overflowX)&&!inSvg)out.clipped.push(sel(e)+` sw${e.scrollWidth}>cw${e.clientWidth}`);
  const r=e.getBoundingClientRect();if(r.width>0&&r.right>fb.right+1&&!inSvg&&!e.closest('[style*="overflow-x"],.btnmx'))out.outside.push(sel(e)+` r${Math.round(r.right-fb.right)}`);
  const own=[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim());
  if(own&&!inSvg&&!e.closest('.ex-tag')){
   const fg=parse(cs.color);const bg=bgOf(e);const f=blend(fg,bg);const ratio=cr(f,bg);
   const fs=parseFloat(cs.fontSize),bold=+cs.fontWeight>=700;const large=fs>=24||(fs>=18.66&&bold);
   const need=large?3:4.5;
   const dis=e.closest('[disabled],.is-disabled');
   const item=sel(e)+` "${e.textContent.trim().slice(0,16)}" ${ratio.toFixed(2)}`;
   if(dis){if(ratio<need)out.disabledLow.push(item)}
   else{out.textN++;const nr=ratio/need*4.5;if(nr<out.minText){out.minText=nr;out.minTextEl=item}}
   if(!dis&&ratio<need){(e.closest('.repro')?out.lowTextRepro:out.lowText).push(item)}
  }
  // 비텍스트 3:1: 입력/Outline 테두리, 상태 아이콘
  if(e.matches('.inp:not(:disabled),.kinp:not(:disabled),.btn.out:not([disabled]),.kbtn.out:not([disabled])')){const bc=parse(cs.borderTopColor);const bg=bgOf(e.parentElement);const ratio=cr(blend(bc,bg),bg);out.nonN++;out.minNon=Math.min(out.minNon,ratio);if(ratio<3)out.lowNonText.push('border '+sel(e)+' '+ratio.toFixed(2))}
  if(e.matches('svg.i')&&!e.closest('[disabled],.is-disabled,.repro')){const fg=parse(getComputedStyle(e).color);const bg=bgOf(e.parentElement);const ratio=cr(blend(fg,bg),bg);out.nonN++;out.minNon=Math.min(out.minNon,ratio);if(ratio<3)out.lowNonText.push('icon '+sel(e.parentElement)+' '+ratio.toFixed(2))}
  if(e.matches('a,button,input,select,textarea')&&!e.closest('.repro')&&r.width>0){if(r.height<43.5||r.width<43.5)out.small.push(sel(e)+` ${Math.round(r.width)}x${Math.round(r.height)}`)}
 });
 // 툴바 터치
 document.querySelectorAll('.tool button').forEach(b=>{const r=b.getBoundingClientRect();if(r.height<43.5)out.small.push('tool '+b.textContent+' h'+Math.round(r.height))});
 const chip=fr.querySelector('.chip');if(chip){const r=chip.getBoundingClientRect();out.chip={w:Math.round(r.width),right:Math.round(r.right-fb.left),frameW:Math.round(fb.width),h:Math.round(r.height),wrap:r.height>48}}
 const em=fr.querySelector('.hero h1 em');if(em){const r=em.getBoundingClientRect(),h=fr.querySelector('.hero h1').getBoundingClientRect();out.h1em={w:Math.round(r.width),right:Math.round(r.right-fb.left),h1w:Math.round(h.width),frameW:Math.round(fb.width),lines:Math.round(h.height/parseFloat(getComputedStyle(fr.querySelector('.hero h1')).lineHeight))}}
 return out;
};
const TABPASS=async(p)=>{
 const res={visited:0,noIndicator:[],lowRing:[],orderBad:0,focusable:0};
 const total=await p.evaluate(()=>[...document.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])')].length);res.focusable=total;
 await p.evaluate(()=>{document.activeElement&&document.activeElement.blur&&document.activeElement.blur();window.scrollTo(0,0)});
 let prev=null;
 for(let i=0;i<total+4;i++){
  await p.keyboard.press('Tab');
  const r=await p.evaluate(()=>{const e=document.activeElement;if(!e||e===document.body)return null;const cs=getComputedStyle(e);
   const parse=s=>{const c=s.match(/color\(srgb ([\d.e-]+) ([\d.e-]+) ([\d.e-]+)(?: \/ ([\d.]+))?\)/);if(c)return {r:+c[1]*255,g:+c[2]*255,b:+c[3]*255,a:c[4]===undefined?1:+c[4]};const m=s.match(/rgba?\(([^)]+)\)/);if(!m)return null;const q=m[1].split(/[ ,\/]+/).filter(Boolean).map(Number);return {r:q[0],g:q[1],b:q[2],a:q[3]===undefined?1:q[3]}};
   const lum=c=>{const f=v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};return .2126*f(c.r)+.7152*f(c.g)+.0722*f(c.b)};
   const blend=(t,b)=>({r:t.r*t.a+b.r*(1-t.a),g:t.g*t.a+b.g*(1-t.a),b:t.b*t.a+b.b*(1-t.a),a:1});
   const bgOf=el=>{const stack=[];let x=el;while(x&&x!==document.documentElement){const c=parse(getComputedStyle(x).backgroundColor);if(c&&c.a>0){stack.push(c);if(c.a===1)break}x=x.parentElement}let b={r:255,g:255,b:255,a:1};for(let i=stack.length-1;i>=0;i--)b=blend(stack[i],b);return b};
   const ow=parseFloat(cs.outlineWidth),os=cs.outlineStyle;const hasOutline=os!=='none'&&ow>0;const hasShadow=cs.boxShadow!=='none';
   let ratio=null;if(hasOutline){const oc=parse(cs.outlineColor);const bg=bgOf(e.parentElement||e);const L1=lum(blend(oc,bg)),L2=lum(bg);ratio=(Math.max(L1,L2)+.05)/(Math.min(L1,L2)+.05)}
   return {tag:e.tagName.toLowerCase()+(e.className&&typeof e.className==='string'?'.'+e.className.split(' ')[0]:'')+':'+(e.textContent||e.getAttribute('aria-label')||'').trim().slice(0,10),has:hasOutline||hasShadow,ratio,pos:e.compareDocumentPosition?1:0}});
  if(!r)break;
  res.visited++;
  if(!r.has)res.noIndicator.push(r.tag);
  else if(r.ratio!==null&&r.ratio<3)res.lowRing.push(r.tag+' '+r.ratio.toFixed(2));
 }
 // 순서: DOM 순서와 Tab 순서 일치(tabindex 양수 미사용) 확인
 res.positiveTabindex=await p.evaluate(()=>document.querySelectorAll('[tabindex]:not([tabindex="0"]):not([tabindex="-1"])').length);
 return res;
};
(async()=>{
 const b=await chromium.launch();const res=[];
 for(const theme of ['light','dark'])for(const W of [1280,390])for(const s of SC){
  const ctx=await b.newContext({viewport:{width:W,height:900}});const p=await ctx.newPage();const errs=[];
  p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  await p.goto(URL+`?s=${s}&w=${W}&theme=${theme}&fit=0`);await p.waitForSelector('.frame');await p.waitForTimeout(120);
  const r=await p.evaluate(CHECK);r.W=W;r.s=s;r.theme=theme;r.errs=errs;r.tab=await TABPASS(p);res.push(r);await ctx.close();
 }
 fs.writeFileSync(D+'/verify/render-results.json',JSON.stringify(res,null,1));
 let tot={combos:res.length,err:0,doc:0,clip:0,out:0,low:0,lowRepro:0,nontext:0,small:0,noFocus:0,lowRing:0,disabledLow:0,tabVisited:0};
 for(const r of res){tot.err+=r.errs.length;tot.doc+=r.docOverflow?1:0;tot.clip+=r.clipped.length;tot.out+=r.outside.length;tot.low+=r.lowText.length;tot.lowRepro+=r.lowTextRepro.length;tot.nontext+=r.lowNonText.length;tot.small+=r.small.length;tot.noFocus+=r.tab.noIndicator.length;tot.lowRing+=r.tab.lowRing.length;tot.disabledLow+=r.disabledLow.length;tot.tabVisited+=r.tab.visited}
 console.log(JSON.stringify(tot));
 for(const r of res){const bad=[r.errs.length&&'err:'+r.errs[0],r.docOverflow&&'DOCOVF',r.clipped.length&&'clip:'+r.clipped.slice(0,3).join('|'),r.outside.length&&'out:'+r.outside.slice(0,3).join('|'),r.lowText.length&&'low:'+r.lowText.slice(0,4).join('|'),r.lowTextRepro.length&&'lowRepro('+r.lowTextRepro.length+'):'+r.lowTextRepro.slice(0,3).join('|'),r.lowNonText.length&&'nontext:'+r.lowNonText.slice(0,3).join('|'),r.small.length&&'small:'+r.small.slice(0,4).join('|'),r.tab.noIndicator.length&&'nofocus:'+r.tab.noIndicator.slice(0,3).join('|'),r.tab.lowRing.length&&'ring:'+r.tab.lowRing.slice(0,3).join('|'),r.tab.positiveTabindex&&'tabindex+'].filter(Boolean);if(bad.length)console.log(r.theme,r.s,r.W,bad.join(' ## '))}
 for(const r of res.filter(r=>r.s==='landing'||r.s==='login'))console.log('chip/h1',r.theme,r.s,r.W,JSON.stringify(r.chip),JSON.stringify(r.h1em));
 for(const r of res)console.log('min',r.theme,r.s,r.W,'textN',r.textN,'minText(norm4.5)',r.minText.toFixed(2),r.minTextEl,'nonN',r.nonN,'minNon',r.minNon.toFixed(2),'tab',r.tab.visited+'/'+r.tab.focusable);
 await b.close();
})();
