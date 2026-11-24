// node sheet.js out.png title "cap1|img1" "cap2|img2" ...
const {chromium}=require('playwright');const path=require('path');
const [out,title,...items]=process.argv.slice(2);
const cols=items.map(s=>{const [cap,img]=s.split('|');return `<figure><figcaption>${cap}</figcaption><img src="${img}"></figure>`}).join('');
const html=`<html><body style="margin:0;background:#dde1e6;font-family:'Pretendard Variable',sans-serif"><h1 style="font-size:22px;margin:24px 32px 8px;color:#191f28">${title}</h1>
<p style="margin:0 32px 16px;color:#4e5968;font-size:14px">${process.env.SUB||"같은 기능·같은 합성 데이터·같은 상태·Phone 393."}</p>
<div style="display:flex;gap:28px;padding:0 32px 32px;align-items:flex-start">${cols}</div>
<style>figure{margin:0;width:393px}figcaption{font-size:15px;font-weight:700;color:#191f28;margin:0 0 10px;white-space:pre-line;line-height:22px}img{width:393px;display:block;border-radius:12px;box-shadow:0 1px 0 #c8ced5}</style></body></html>`;
(async()=>{const fs=require('fs');const b=await chromium.launch();const p=await b.newPage({viewport:{width:120+items.length*421,height:800},deviceScaleFactor:1});require('fs').writeFileSync('_sheet.html',html);await p.goto('file://'+path.resolve('_sheet.html'));await p.waitForLoadState('networkidle');await p.screenshot({path:out,fullPage:true});await b.close()})();
