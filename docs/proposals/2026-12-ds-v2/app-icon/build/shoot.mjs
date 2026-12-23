import { createRequire } from "module";
const { chromium } = createRequire(import.meta.url)("playwright");
export const noOverflow = async (p) => { const x = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (x > 0) throw new Error("가로 넘침 " + x); };
export async function shoot(jobs) { // [{html|url, out, w, h, sel, scale, transparent, act}]
  const b = await chromium.launch();
  await Promise.all(jobs.map(async (j) => {
    const p = await b.newPage({ viewport: { width: j.w, height: j.h || 800 }, deviceScaleFactor: j.scale || 1 });
    const bad = []; p.on("request", (r) => { if (/^https?:/.test(r.url())) bad.push(r.url()); }); p.on("pageerror", (e) => bad.push(String(e))); p.on("requestfailed", (r) => bad.push("fail " + r.url()));
    if (j.url) await p.goto(j.url); else await p.setContent(j.html);
    await p.evaluate(() => Promise.all([...document.images].map((i) => i.decode().catch(() => { throw new Error("이미지 실패 " + i.src); }))));
    if (j.act) await j.act(p);
    await p.screenshot({ path: j.out, fullPage: !!j.full, omitBackground: !!j.transparent });
    if (bad.length) throw new Error(bad.join("\n"));
    await p.close();
  }));
  await b.close();
}
