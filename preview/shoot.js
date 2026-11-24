// usage: node shoot.js outdir width dsf file1.html file2.html ...  -> PNG + json(overflow, contrast fails)
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const [out,width,dsf,...files]=process.argv.slice(2);fs.mkdirSync(out,{recursive:true});
const C=`(()=>{const p=c=>c.match(/[\\d.]+/g).map(Number);const lin=v=>(v/=255)<=0.04045?v/12.92:((v+0.055)/1.055)**2.4;const L=c=>.2126*lin(c[0])+.7152*lin(c[1])+.0722*lin(c[2]);
function bg(el){while(el){const c=p(getComputedStyle(el).backgroundColor);if(c.length<4||c[3]>0.5)return c;el=el.parentElement}return[255,255,255]}
const o=[];for(const el of document.querySelectorAll('body *')){if(![...el.childNodes].some(n=>n.nodeType===3&&n.textContent.trim()))continue;const s=getComputedStyle(el);if(s.display==='none'||el.closest('[disabled]'))continue;if(el.getBoundingClientRect().width<=1)continue;
const a=L(p(s.color)),b=L(bg(el));const r=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);const big=parseFloat(s.fontSize)>=24||(parseFloat(s.fontSize)>=18.66&&+s.fontWeight>=700);if(r<(big?3:4.5))o.push([el.textContent.trim().slice(0,24),+r.toFixed(2)])}
const W=document.documentElement.clientWidth;return {sw:document.documentElement.scrollWidth,W,h:document.documentElement.scrollHeight,fails:o,small:[...document.querySelectorAll('button,a,[role=button]')].filter(b=>{const r=b.getBoundingClientRect();return r.width>0&&(r.width<24||r.height<24)}).map(b=>b.textContent.trim().slice(0,12))}})()`;
(async()=>{const br=await chromium.launch();const res={};
for(const f of files){const pg=await br.newPage({viewport:{width:+width,height:852},deviceScaleFactor:+dsf});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('file://'+path.resolve(f));await pg.evaluate(()=>document.fonts.ready);
const r=await pg.evaluate(C);r.errs=errs;r.font=await pg.evaluate(()=>document.fonts.check("16px 'Pretendard Variable'"));
const H=await pg.evaluate(()=>document.documentElement.scrollHeight);await pg.setViewportSize({width:+width,height:H});const name=path.basename(f,'.html')+'-'+width;await pg.screenshot({path:`${out}/${name}.png`,fullPage:true});res[name]=r;await pg.close()}
fs.writeFileSync(`${out}/check-${width}.json`,JSON.stringify(res,null,1));
for(const[k,v]of Object.entries(res))console.log(k,'sw',v.sw,'/',v.W,'h',v.h,'fails',JSON.stringify(v.fails),'small',JSON.stringify(v.small),'err',v.errs.length,'font',v.font);
await br.close()})();
