const { chromium } = require('playwright');
const path = require('path');
const S = process.argv[2];
const targets = [
  { id: 'v02', url: 'file://' + S + '/pd02/devai-v0.2.html?chrome=0' },
  { id: 'v04', url: 'file://' + S + '/pd04/devai/index.html?chrome=0' },
];
(async () => {
  const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const out = {};
  for (const t of targets) {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
    const errs = [];
    page.on('pageerror', e => errs.push(String(e)));
    await page.goto(t.url, { waitUntil: 'load' });
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(S, 'ad/ours', t.id + '-1440-top.png') });
    out[t.id] = await page.evaluate(() => {
      const cs = el => getComputedStyle(el);
      const pick = sel => { const el = document.querySelector(sel); if (!el) return null; const c = cs(el);
        return { tag: el.tagName, text: (el.textContent || '').trim().slice(0, 40), fs: c.fontSize, fw: c.fontWeight, lh: c.lineHeight, ls: c.letterSpacing, ff: c.fontFamily.slice(0, 40) }; };
      const btns = [...document.querySelectorAll('a,button')].filter(b => b.getBoundingClientRect().top < 900 && b.getBoundingClientRect().width > 0);
      const primary = btns.find(b => /신청|시작|Beta|연결/.test(b.textContent)) || btns[0];
      const pc = primary ? cs(primary) : null;
      const all = [...document.querySelectorAll('body *')].filter(e => e.getBoundingClientRect().width > 0);
      const bordered = all.filter(e => { const c = cs(e); return parseFloat(c.borderTopWidth) > 0 && c.borderTopStyle !== 'none'; });
      const shadowed = all.filter(e => cs(e).boxShadow !== 'none');
      const cardLike = all.filter(e => /card|panel|tile|item|step|row/i.test(e.className && e.className.baseVal === undefined ? e.className : ''));
      const sizes = new Set();
      all.forEach(e => { if (e.children.length === 0 && e.textContent.trim()) sizes.add(cs(e).fontSize); });
      const h1 = document.querySelector('h1');
      return {
        h1: pick('h1'),
        body_p: pick('p'),
        primary_cta: primary ? { text: primary.textContent.trim().slice(0, 30), fs: pc.fontSize, fw: pc.fontWeight, bg: pc.backgroundColor, color: pc.color, radius: pc.borderRadius, pad: pc.padding } : null,
        bordered_elements: bordered.length,
        box_shadow_elements: shadowed.length,
        card_like_class_count: cardLike.length,
        leaf_text_font_sizes: [...sizes].sort(),
        h1_lines: h1 ? Math.round(h1.getBoundingClientRect().height / parseFloat(cs(h1).lineHeight || cs(h1).fontSize)) : null,
        page_height: document.documentElement.scrollHeight,
        page_errors: null,
        dark_media_rules: [...document.styleSheets].reduce((n, s) => { try { return n + [...s.cssRules].filter(r => r.media && /prefers-color-scheme: dark/.test(r.media.mediaText)).length; } catch (e) { return n; } }, 0),
      };
    });
    out[t.id].page_errors = errs;
    await page.close();
  }
  await browser.close();
  console.log(JSON.stringify(out, null, 1));
})().catch(e => { console.error('FAIL', e); process.exit(1); });
