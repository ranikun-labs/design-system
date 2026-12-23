// 확인: 입체·평면·단색의 윤곽이 같은가, 16px에서 두 덩어리가 떨어져 보이는가, 1024px 투명 모서리와 크기.
import { createRequire } from "module"; import { readFileSync } from "fs"; import { CANDS } from "./shapes.mjs";
const { chromium } = createRequire(import.meta.url)("playwright");
const dir = new URL("..", import.meta.url).pathname, rd = (f) => readFileSync(dir + f);
const b = await chromium.launch(); let ok = true;
const px = async (p, buf, type, s) => { const r = await p.evaluate(async ([u, s]) => { const i = new Image(); i.src = u; await i.decode(); const c = new OffscreenCanvas(s || i.naturalWidth, s || i.naturalHeight), x = c.getContext("2d"); x.drawImage(i, 0, 0, c.width, c.height); return { w: c.width, h: c.height, d: await new Promise((ok) => { const f = new FileReader(); f.onload = () => ok(f.result.split(",")[1]); f.readAsDataURL(new Blob([x.getImageData(0, 0, c.width, c.height).data])); }) }; }, [`data:${type};base64,${buf.toString("base64")}`, s]); return { ...r, d: Buffer.from(r.d, "base64") }; };
const lum = (r, g, b) => { const f = (v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
const comps = (m, w) => { const s = new Set(m.flatMap((v, i) => (v ? [i] : []))); const out = []; while (s.size) { const q = [s.values().next().value]; s.delete(q[0]); let n = 0; while (q.length) { const i = q.pop(); n++; for (const dy of [-1, 0, 1]) for (const dx of [-1, 0, 1]) { const x = (i % w) + dx, j = i + dy * w + dx; if (x >= 0 && x < w && s.delete(j)) q.push(j); } } out.push(n); } return out.sort((a, b) => b - a); };
// 후보마다 페이지를 따로 열어 동시에 돌리고, 출력은 후보 순서대로 모은다.
const logs = await Promise.all(CANDS.map(async ({ id }) => {
  const p = await b.newPage(), log = [], say = (c, m) => { ok &&= c; log.push((c ? "통과 " : "실패 ") + m); };
  const ds = (k) => ["w", "l"].map((c) => rd(`icons/${id}-${k}.svg`).toString().match(new RegExp(`class="${c}"[^>]* d="([^"]+)"`))[1]).join("|");
  say(["flat", "mono-black", "mono-white"].every((k) => ds(k) === ds("raised")), `${id} 네 원본의 앞면 경로가 같다`);
  // 색이 아니라 실제 픽셀로 비교: 앞면 색(밝은 부분) 대 단색형 불투명 부분
  const mono = await px(p, rd(`icons/${id}-mono-black.svg`), "image/svg+xml", 512), white = await px(p, rd(`icons/${id}-mono-white.svg`), "image/svg+xml", 512), flat = await px(p, rd(`icons/${id}-flat.svg`), "image/svg+xml", 512);
  let diff = 0, area = 0; for (let i = 0; i < 512 * 512; i++) { const m = mono.d[i * 4 + 3] > 127, f = flat.d[i * 4 + 3] > 200 && flat.d[i * 4] > 137; area += m; diff += m !== f || m !== white.d[i * 4 + 3] > 127; }
  say(diff / area < 0.005, `${id} 평면형과 단색형 윤곽 차이 ${diff}px / ${area}px (${((diff / area) * 100).toFixed(2)}%)`);
  for (const [f, L] of [[`png/${id}-16.png`, "16px 컬러"], [`png/${id}-32.png`, "32px 컬러"], [`shots/${id}-16-uncorrected.png`, "16px 보정 전(참고)"]]) {
    const q = await px(p, rd(f), "image/png"); const c = [128, 90].map((t) => comps(Array.from({ length: q.w * q.h }, (_, i) => q.d[i * 4 + 3] > 200 && q.d[i * 4] > 33 + (222 * t) / 255 && !(i % q.w < 2 || i % q.w > q.w - 3 || i < q.w * 1 || i > q.w * (q.h - 1))), q.w));
    const g = c[0]; const m = `${id} ${L}: 덩어리 ${g.length}개 (${g.join("+")}px), 엄격 기준 ${c[1].length}개`; if (L.includes("참고")) log.push("참고 " + m); else say(g.length === 2, m);
  }
  for (const s of [16, 32, 48, 128, 1024]) { const q = await px(p, rd(`png/${id}-${s}.png`), "image/png"); if (q.w !== s || q.h !== s || q.d[3] > 127) say(false, `${id} ${s}px 크기 또는 모서리 투명도(16px는 가장자리 반투명 허용)`); }
  return log;
}));
console.log(logs.flat().join("\n"));
const c = (a, b) => ((Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)).toFixed(1);
const G = lum(0x21, 0x62, 0x47); console.log("대비 흰/초록", c(1, G), "라임/초록", c(lum(0xe0, 0xf4, 0xa5), G), "흰/라임", c(1, lum(0xe0, 0xf4, 0xa5)));
await b.close(); process.exit(ok ? 0 : 1);
