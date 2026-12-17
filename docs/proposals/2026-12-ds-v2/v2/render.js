const { chromium } = require('playwright');
const path = require('path');
const dir = __dirname;
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1100, height: 900 }, deviceScaleFactor: 2 });
  const pg = await ctx.newPage();
  const errs = [];
  pg.on('pageerror', e => errs.push(String(e)));
  pg.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await pg.goto('file://' + path.join(dir, 'ds-v2.html'));
  await pg.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' });
  await pg.click('#th-light');
  await pg.addStyleTag({content:'nav.top{position:static !important}'});
  const shot = async (sel, name) => pg.locator(sel).screenshot({ path: path.join(dir, name) });
  await pg.click('.layer >> nth=3');
  await shot('#layers', 'layers.png');
  await shot('#components', 'components.png');
  await shot('#screen-devai', 'screen-devai.png');
  await shot('#screen-finance', 'screen-finance.png');
  await shot('#screen-carelog', 'screen-carelog.png');
  await shot('#compare', 'compare.png');
  // 다크 확인용(보조)
  await pg.click('#th-dark');
  await shot('#components', 'check-dark-components.png');
  await shot('#screens', 'check-dark-screens.png');
  await pg.click('#th-light');
  // 상호작용: 제품 필터, 계층 클릭
  await pg.click('#pfilter [data-f=carelog]');
  const vis = await pg.evaluate(() => [...document.querySelectorAll('[data-stage]')].filter(s => s.style.display !== 'none').map(s => s.dataset.stage));
  await pg.click('#pfilter [data-f=all]');
  // 모바일 390
  await pg.setViewportSize({ width: 390, height: 800 });
  const ov = await pg.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  await pg.screenshot({ path: path.join(dir, 'check-mobile.png'), fullPage: true });
  await pg.click('#th-dark');
  const ovd = await pg.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  const ext = await pg.evaluate(() => [...document.querySelectorAll('script[src],link[href],img[src]')].map(e => e.src || e.href));
  console.log(JSON.stringify({ pageErrors: errs.length, errs, filterVisible: vis, mobileOverflowPx_light: ov, mobileOverflowPx_dark: ovd, externalRefs: ext }));
  await b.close();
})();
