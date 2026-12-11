// 자사 시안 v0.2·v0.4의 "제품 화면 영역"만 같은 조건(1440x900, dsf 1, ?chrome=0)으로 재측정한다.
// 사용: node measure-product.js <시안 루트 디렉터리> <출력 디렉터리>
//   <시안 루트>/pd02/devai-v0.2.html, <시안 루트>/pd04/devai/index.html 을 읽는다. (시안 원본은 저장소에 없음)
//   출력: <출력 디렉터리>/measure-product-out.json, v02-product-1440-top.png, v04-product-1440-top.png
// 영역 정의 (선택자와 실제 역할):
//   v0.2: 제품 화면 = #stage (기본 화면 1단계 목업 프레임). 제외 = header.app-head, section.controls, nav.stepper-wrap, div.tabs
//   v0.4: 제품 랜딩 = #product (고지 띠 + header.lp-nav + main.lp-wrap). 제외 = section#spec (제품 밖 구현 명세)
// 캡처는 제외 요소를 display:none 처리한 뒤 뷰포트 상단 1440x900을 찍는다. 영역 밖 body 배경은 그대로 남는다.
const { chromium } = require('playwright');
const path = require('path');
const [, , SRC, OUT] = process.argv;
if (!SRC || !OUT) { console.error('usage: node measure-product.js <src-root> <out-dir>'); process.exit(2); }

const targets = [
  { id: 'v02', file: path.join(SRC, 'pd02', 'devai-v0.2.html'), region: '#stage',
    sel: { heading: '.hero-h', body: 'p.lead', cta: '.btn.primary' },
    role: { heading: 'h2.hero-h (제품 히어로 제목, 영역 내 h1 없음)', body: 'p.lead (히어로 리드 문단)', cta: 'button.btn.primary (히어로 주 버튼)' },
    exclude: ['header.app-head', 'section.controls', 'nav.stepper-wrap', 'div.tabs'] },
  { id: 'v04', file: path.join(SRC, 'pd04', 'devai', 'index.html'), region: '#product',
    sel: { heading: '.hero h1', body: '.hero p.lead', cta: '.hero .cta .btn.primary' },
    role: { heading: 'section.hero h1 (제품 히어로 제목)', body: 'p.lead (히어로 리드 문단)', cta: '.hero .cta button.btn.primary (히어로 주 버튼)' },
    exclude: ['section#spec'] },
];

(async () => {
  const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const out = { condition: { viewport: '1440x900', deviceScaleFactor: 1, query: '?chrome=0', fonts: 'Pretendard 미설치 환경 → 폴백 글꼴로 렌더 (NOT_RUN: 실제 Pretendard 렌더)' } };
  for (const t of targets) {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
    const errs = [];
    page.on('pageerror', e => errs.push(String(e).slice(0, 200)));
    await page.goto('file://' + t.file + '?chrome=0', { waitUntil: 'load' });
    await page.waitForTimeout(400);
    // 제외 요소 숨김 (캡처와 측정 모두 같은 상태)
    await page.evaluate(sels => sels.forEach(s => document.querySelectorAll(s).forEach(el => { el.style.display = 'none'; })), t.exclude);
    await page.screenshot({ path: path.join(OUT, t.id + '-product-1440-top.png'), clip: { x: 0, y: 0, width: 1440, height: 900 } });
    out[t.id] = await page.evaluate(({ region, sel, role }) => {
      const R = document.querySelector(region);
      if (!R) return { error: 'region not found: ' + region };
      const cs = el => getComputedStyle(el);
      const vis = el => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && cs(el).display !== 'none' && cs(el).visibility !== 'hidden'; };
      const pack = el => { const c = cs(el); return { tag: el.tagName.toLowerCase(), cls: (el.className && el.className.baseVal === undefined ? el.className : '').toString().slice(0, 60), text: (el.innerText || '').trim().slice(0, 40), fs: c.fontSize, fw: c.fontWeight, lh: c.lineHeight, ls: c.letterSpacing, ff: c.fontFamily.slice(0, 50) }; };
      const all = [...R.querySelectorAll('*')].filter(vis);
      // h1: 영역 안 첫 h1. 없으면 역할 표기 "없음"(영역 밖 h1을 끌어오지 않는다)
      // 선택자는 실제 DOM 확인 결과(v0.2: 제목은 h2.hero-h, v0.4: section.hero h1). 영역 밖 요소는 끌어오지 않는다.
      const h1 = R.querySelector(sel.heading);
      const firstP = R.querySelector(sel.body);
      const cta = [...R.querySelectorAll(sel.cta)].find(vis) || null;
      const sizes = new Set();
      all.forEach(e => { if (e.children.length === 0 && e.textContent.trim()) sizes.add(cs(e).fontSize); });
      const bordered = all.filter(e => parseFloat(cs(e).borderTopWidth) > 0 && cs(e).borderTopStyle !== 'none');
      const shadowed = all.filter(e => cs(e).boxShadow !== 'none');
      const cardLike = all.filter(e => /card|panel|tile|row|step|item/i.test(typeof e.className === 'string' ? e.className : ''));
      return {
        region_rect: (() => { const r = R.getBoundingClientRect(); return { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) }; })(),
        roles: role,
        heading: h1 && vis(h1) ? pack(h1) : null,
        body: firstP && vis(firstP) ? pack(firstP) : null,
        primary_cta: cta ? pack(cta) : null,
        font_size_kinds: sizes.size,
        font_sizes: [...sizes].sort((a, b) => parseFloat(a) - parseFloat(b)),
        bordered_elements: bordered.length,
        box_shadow_elements: shadowed.length,
        card_like_class_count: cardLike.length,
        // 주의: 카운트는 class 이름 정규식 기반 근사치. 의미 있는 카드 수로 해석하지 않는다.
      };
    }, { region: t.region, sel: t.sel, role: t.role });
    out[t.id].page_errors = errs;
    await page.close();
  }
  await browser.close();
  require('fs').writeFileSync(path.join(OUT, 'measure-product-out.json'), JSON.stringify(out, null, 1) + '\n');
  console.log('ok');
})().catch(e => { console.error('FAIL', e); process.exit(1); });
