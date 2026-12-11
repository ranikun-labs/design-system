const { chromium } = require('playwright');
const fs = require('fs');
// 출력 루트는 환경변수로 받는다(저장소에 작업 경로를 남기지 않는다). 예: CAPTURE_OUT=/path/to/out node capture.js
const S = process.env.CAPTURE_OUT || './capture-out';
const OUT = S + '/ad/ref';
const SITES = [
  ['pickle', 'https://www.pickle.com/'],
  ['pickle-presskit', 'https://www.pickle.com/press-kit'],
  ['muse', 'https://muse.ai/'],
  ['linear', 'https://linear.app/'],
  ['granola', 'https://www.granola.ai/'],
  ['gamma', 'https://gamma.app/'],
];
const STYLE_FN = () => {
  const vis = (el) => { const r = el.getBoundingClientRect(); const s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none' && r.top < innerHeight && r.bottom > 0; };
  const pick = (sel) => [...document.querySelectorAll(sel)].find(el => vis(el) && el.innerText && el.innerText.trim().length > 0);
  const pack = (el) => { if (!el) return null; const s = getComputedStyle(el); return { text: el.innerText.trim().slice(0, 60), fontFamily: s.fontFamily, fontSize: s.fontSize, fontWeight: s.fontWeight, lineHeight: s.lineHeight, letterSpacing: s.letterSpacing, color: s.color, background: s.backgroundColor, bgImage: s.backgroundImage !== 'none' ? s.backgroundImage.slice(0, 120) : null, radius: s.borderRadius }; };
  const ctaRe = /(start|get|try|book|sign|demo|contact|free|talk|request|log in|join|시작|무료|문의|시도|get started)/i;
  const ctaEls = [...document.querySelectorAll('a,button')].filter(el => vis(el) && ctaRe.test(el.innerText || ''));
  const cta = ctaEls.find(el => getComputedStyle(el).backgroundColor !== 'rgba(0, 0, 0, 0)') || ctaEls[0];
  return { title: document.title, body: pack(document.body), h1: pack(pick('h1')), h2: pack(pick('h2')), p: pack(pick('p')), cta: pack(cta), ctaCount: ctaEls.length };
};
const HIST_FN = async (dataUrl) => new Promise((resolve, reject) => {
  const img = new Image();
  img.onload = () => {
    const scale = Math.min(1, 720 / img.width);
    const c = document.createElement('canvas'); c.width = Math.round(img.width * scale); c.height = Math.round(img.height * scale);
    const ctx = c.getContext('2d'); ctx.drawImage(img, 0, 0, c.width, c.height);
    const d = ctx.getImageData(0, 0, c.width, c.height).data;
    const bins = new Map(); let n = 0, sSum = 0, lSum = 0, neutral = 0;
    for (let i = 0; i < d.length; i += 4) {
      const r = d[i] / 255, g = d[i + 1] / 255, b = d[i + 2] / 255;
      const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2;
      const sat = mx === mn ? 0 : (l > 0.5 ? (mx - mn) / (2 - mx - mn) : (mx - mn) / (mx + mn));
      sSum += sat; lSum += l; if (sat < 0.12) neutral++;
      const key = [d[i] >> 5, d[i + 1] >> 5, d[i + 2] >> 5].join(',');
      bins.set(key, (bins.get(key) || 0) + 1); n++;
    }
    const top = [...bins.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8).map(([k, v]) => { const [r, g, b] = k.split(',').map(x => (+x) * 32 + 16); return { rgb: `rgb(${r},${g},${b})`, areaPct: +(100 * v / n).toFixed(1) }; });
    resolve({ top8: top, meanSaturation: +(sSum / n).toFixed(3), meanLightness: +(lSum / n).toFixed(3), neutralAreaPct: +(100 * neutral / n).toFixed(1), sampledPx: n });
  };
  img.onerror = () => reject(new Error('img decode fail'));
  img.src = dataUrl;
});
(async () => {
  const browser = await chromium.launch({ args: ['--no-sandbox'], proxy: process.env.HTTPS_PROXY ? { server: process.env.HTTPS_PROXY, bypass: 'localhost,127.0.0.1' } : undefined
  const result = {};
  const histPage = await browser.newPage();
  for (const [slug, url] of SITES) {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    try {
      await page.goto(url, { waitUntil: 'load', timeout: 45000 });
      await page.waitForTimeout(3000);
      const topPath = `${OUT}/${slug}-top.png`;
      const topBuf = await page.screenshot({ path: topPath, type: 'png' });
      const style = await page.evaluate(STYLE_FN);
      const hTop = await histPage.evaluate(HIST_FN, 'data:image/png;base64,' + topBuf.toString('base64'));
      // full page: progressively scroll to trigger lazy content, then capture once
      const h = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < h; y += 700) { await page.evaluate(v => window.scrollTo(0, v), y); await page.waitForTimeout(120); }
      await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(500);
      const fullPath = `${OUT}/${slug}-full.png`;
      const fullBuf = await page.screenshot({ path: fullPath, type: 'png', fullPage: true });
      const hFull = await histPage.evaluate(HIST_FN, 'data:image/png;base64,' + fullBuf.toString('base64'));
      result[slug] = { url, status: 'OK', pageHeight: h, style, histTop: hTop, histFull: hFull, files: [topPath, fullPath] };
      console.log(slug, 'OK', h);
    } catch (e) {
      result[slug] = { url, status: 'NOT_RUN', reason: String(e.message).split('\n')[0].slice(0, 200) };
      console.log(slug, 'NOT_RUN', result[slug].reason);
    }
    await ctx.close();
  }
  fs.writeFileSync(S + '/ad/measure.json', JSON.stringify(result, null, 2));
  await browser.close();
})();
