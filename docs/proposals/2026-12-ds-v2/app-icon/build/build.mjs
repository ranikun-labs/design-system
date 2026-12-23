import { CANDS } from "./shapes.mjs"; import { shoot, noOverflow } from "./shoot.mjs"; import { writeFileSync, readFileSync } from "fs";
const dir = new URL("..", import.meta.url).pathname;
const NOTE = "<!-- 시안, 정식 브랜드 아님. 내부 제작. 색은 기존 이메일 그림의 후보색과 그 명암만 쓴다. -->";
const svg = (label, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" role="img" aria-label="${label}">\n${NOTE}\n${body}\n</svg>\n`;
const jobs = [];
for (const { id, name, base, small } of CANDS) {
  const L = `Dev AI 앱 아이콘 후보 ${id.toUpperCase()}, ${name}`, { w, l } = base;
  const side = (d, c) => [14, 11, 8, 5, 2].map((y) => `<path transform="translate(0 ${y})" fill="${c}" d="${d}"/>`).join("");
  const files = {
    raised: svg(L, `<defs>
<linearGradient id="bg" x1="0" y1="0" x2="0.6" y2="1"><stop offset="0" stop-color="#216247"/><stop offset="1" stop-color="#1b3a2e"/></linearGradient>
<linearGradient id="paper" x1="0" y1="0" x2="0.5" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dce3dc"/></linearGradient>
<linearGradient id="hl" x1="0" y1="0" x2="0.5" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".4"/><stop offset=".6" stop-color="#ffffff" stop-opacity="0"/></linearGradient>
<filter id="sh" color-interpolation-filters="sRGB" x="-30%" y="-30%" width="160%" height="180%"><feDropShadow dx="0" dy="14" stdDeviation="12" flood-color="#172520" flood-opacity=".42"/></filter>
</defs>
<rect width="512" height="512" rx="116" fill="url(#bg)"/>
<g filter="url(#sh)">${side(w, "#b3c8bc")}${side(l, "#93b676")}</g>
<path class="w" fill="url(#paper)" d="${w}"/>
<path class="l" fill="#e0f4a5" d="${l}"/><path fill="url(#hl)" d="${l}"/>`),
    flat: svg(L, `<rect width="512" height="512" rx="116" fill="#216247"/>\n<path class="w" fill="#ffffff" d="${w}"/>\n<path class="l" fill="#e0f4a5" d="${l}"/>`),
    "mono-black": svg(L + ", 단색 검정", `<path class="w" d="${w}"/>\n<path class="l" d="${l}"/>`),
    "mono-white": svg(L + ", 단색 흰색", `<g fill="#ffffff"><path class="w" d="${w}"/>\n<path class="l" d="${l}"/></g>`),
    small: svg(L + ", 16px용", `<rect width="512" height="512" rx="112" fill="#216247"/>\n<path class="w" fill="#ffffff" d="${small.w}"/>\n<path class="l" fill="#e0f4a5" d="${small.l}"/>`),
    "small-mono-black": svg(L + ", 16px용 단색", `<path class="w" d="${small.w}"/>\n<path class="l" d="${small.l}"/>`),
  };
  for (const [k, s] of Object.entries(files)) writeFileSync(`${dir}icons/${id}-${k}.svg`, s);
  const px = (k, s, out) => jobs.push({ html: `<style>html,body{margin:0;background:transparent}svg{display:block;width:${s}px;height:${s}px}</style>${files[k]}`, w: s, h: s, transparent: true, out: `${dir}png/${out}` });
  px("small", 16, `${id}-16.png`); px("flat", 32, `${id}-32.png`);
  for (const s of [48, 128, 1024]) px("raised", s, `${id}-${s}.png`);
  px("flat", 1024, `${id}-flat-1024.png`); px("small-mono-black", 16, `${id}-mono-16.png`); px("mono-black", 1024, `${id}-mono-1024.png`);
}
await shoot(jobs);

// 확대 비교표
const css = `body{margin:0;padding:32px;background:#f6f6f1;color:#172520;font:15px/1.6 'Pretendard Variable',Pretendard,-apple-system,'Apple SD Gothic Neo','Noto Sans KR',sans-serif;word-break:keep-all}main{max-width:1240px;margin:auto}h1{font-size:24px;margin:0 0 4px}h2{font-size:18px;margin:36px 0 12px}p{margin:0;color:#53645c}.g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px}@media(max-width:860px){.g{grid-template-columns:minmax(0,1fr)}}@media(max-width:1260px){.r{flex-wrap:wrap!important}}@media(max-width:480px){body{padding:24px 16px}}.r{display:flex;flex-wrap:wrap;align-items:center;gap:18px;padding:20px;border-radius:16px;background:#fff;margin-top:12px}.k{background:#162e25}.px{image-rendering:pixelated}img{display:block}`;
const col = (f) => `<div class="g">${CANDS.map((c) => `<div>${f(c)}</div>`).join("")}</div>`;
const im = (s, w, x = "") => `<img src="${s}" width="${w}" height="${w}" alt="" ${x}>`;
const sheet = `<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>아이콘 후보 비교표 (시안)</title><style>${css}</style></head><body><main><p>시안, 정식 브랜드 아님</p><h1>Dev AI 앱 아이콘 개선 후보 3개</h1>
${col((c) => `<div class="r">${`<img src="icons/${c.id}-raised.svg" width="200" height="200" alt="${c.alt}">`}</div><h2 style="margin:16px 0 0">${c.id.toUpperCase()}. ${c.name}</h2><p>${c.desc}</p>`)}
<h2>평면형, 단색형(검정, 흰색)</h2>${col((c) => `<div class="r">${im(`icons/${c.id}-flat.svg`, 88)}${im(`icons/${c.id}-mono-black.svg`, 88)}<div class="k" style="border-radius:16px">${im(`icons/${c.id}-mono-white.svg`, 88)}</div></div>`)}
<h2>실제 크기 128, 48, 32, 16px</h2>${col((c) => ["", "k"].map((k) => `<div class="r ${k}">${[128, 48, 32, 16].map((s) => im(`png/${c.id}-${s}.png`, s)).join("")}</div>`).join(""))}
<h2>확대(보간 없음): 32px 4배, 16px 7배, 16px 단색 7배</h2>${col((c) => `<div class="r" style="gap:12px;padding:12px 8px;flex-wrap:nowrap">${im(`png/${c.id}-32.png`, 128, 'class="px"')}${im(`png/${c.id}-16.png`, 112, 'class="px"')}${im(`png/${c.id}-mono-16.png`, 112, 'class="px"')}</div>`)}
<h2>16px 보정 전과 후(8배)</h2>${col((c) => `<div class="r"><img class="px" src="shots/${c.id}-16-uncorrected.png" width="128" height="128" alt="보정 전">${im(`png/${c.id}-16.png`, 128, 'class="px"')}</div>`)}
</main></body></html>`;
writeFileSync(dir + "index.html", sheet);
await shoot(CANDS.map((c) => ({ html: `<style>html,body{margin:0}svg{display:block;width:16px;height:16px}</style>${readFileSync(`${dir}icons/${c.id}-flat.svg`)}`, w: 16, h: 16, transparent: true, out: `${dir}shots/${c.id}-16-uncorrected.png` })));
await shoot([{ url: "file://" + dir + "index.html", w: 1320, h: 200, full: true, out: dir + "shots/sheet.png" }, { url: "file://" + dir + "index.html", w: 375, h: 200, full: true, act: noOverflow, out: dir + "shots/sheet-375.png" }]);
