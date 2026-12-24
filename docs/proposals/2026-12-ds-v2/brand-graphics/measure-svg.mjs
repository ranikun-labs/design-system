// SVG 원본에 적힌 값(색, 명암 방향, 옆면, 그림자, 기울기)을 뽑아 Markdown 표로 출력한다. 파일은 바꾸지 않는다.
// 실행: node measure-svg.mjs  (Playwright가 있는 환경). 그림자 방향은 원본 dx·dy에 요소의 실제 변환(CTM)을 곱한 화면 방향이다.
import { createRequire } from "node:module";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
const { chromium } = createRequire(import.meta.url)("playwright");
const root = fileURLToPath(new URL("..", import.meta.url));
// 아이콘 후보는 확정 전이라 이 브랜치에 없을 수 있다. 없는 폴더는 건너뛰고 표준 오류로 알린다.
const list = (dir, re) => !existsSync(root + dir) ? (console.error(`건너뜀: ${dir} 없음`), []) : readdirSync(root + dir).filter((f) => re.test(f)).sort().map((f) => dir + f);
const files = [...list("email/art/", /\.svg$/), ...list("app-icon/icons/", /-(raised|flat|small)\.svg$/), ...list("app-icon/sketches/", /^previous-b\.svg$/)];
const browser = await chromium.launch(), page = await browser.newPage(), rows = [];
for (const f of files) {
  await page.setContent(`<body style="margin:0">${readFileSync(root + f, "utf8")}</body>`);
  rows.push([f, await page.evaluate(() => {
    const svg = document.querySelector("svg"), vb = svg.viewBox.baseVal, q = (s, r = svg) => [...r.querySelectorAll(s)], num = (e, a) => +(e.getAttribute(a) ?? 0), r1 = (v) => Math.round(v * 10) / 10;
    svg.setAttribute("width", vb.width); svg.setAttribute("height", vb.height); // 화면 배율을 1로 맞춘다
    const lum = (h) => { const n = h.length === 4 ? h.slice(1).replace(/./g, "$&$&") : h.slice(1); return [0, 2, 4].reduce((s, i, k) => { const v = parseInt(n.slice(i, i + 2), 16) / 255; return s + [0.2126, 0.7152, 0.0722][k] * (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); }, 0); };
    const grads = q("linearGradient").map((g) => {
      const s = q("stop", g), a = [s[0], s.at(-1)], w = a.map((e) => lum(e.getAttribute("stop-color")) * +(e.getAttribute("stop-opacity") ?? 1));
      const c = a.map((e) => e.getAttribute("stop-color") + (e.hasAttribute("stop-opacity") ? `(${e.getAttribute("stop-opacity")})` : ""));
      return { id: g.id, text: `${c.join("→")} 방향 ${num(g, "x2") - num(g, "x1")},${num(g, "y2") - num(g, "y1")} ${w[0] > w[1] ? "밝음→어두움" : "어두움→밝음"}` };
    });
    const flt = q("filter")[0], drops = flt ? q("feDropShadow", flt).map((d) => ({ dx: num(d, "dx"), dy: num(d, "dy"), sd: num(d, "stdDeviation"), c: d.getAttribute("flood-color"), o: num(d, "flood-opacity") })) : [];
    const uses = q("[filter]"), dirs = drops.length ? [...new Set(uses.map((e) => { const m = e.getCTM(), d = drops[0]; return `${r1(m.a * d.dx + m.c * d.dy)},${r1(m.b * d.dx + m.d * d.dy)}`; }))] : [];
    const tilt = [...new Set(q("rect,path,circle").filter((e) => !e.closest("defs")).map((e) => { const m = e.getCTM(); return `${r1((Math.atan2(m.b, m.a) * 180) / Math.PI)}/${r1((Math.atan2(m.d, m.c) * 180) / Math.PI)}`; }))];
    // 옆면: 윤곽이 같은 요소를 아래로 옮겨 겹친 것 중 가장 먼 값
    const at = (e) => { const t = /translate\(\s*0[ ,]+([\d.]+)\)/.exec(e.getAttribute("transform") ?? ""); return t ? +t[1] : 0; }, d = q("path").filter((e) => !e.closest("defs"));
    const side = Math.max(0, ...d.filter((e) => at(e) && d.some((o) => !at(o) && o.getAttribute("d") === e.getAttribute("d"))).map(at));
    const flat = [...new Set(q("[fill],[stroke]").filter((e) => !e.closest("defs")).flatMap((e) => [e.getAttribute("fill"), e.getAttribute("stroke")]).filter((c) => /^#/.test(c)))];
    return { w: vb.width, grads, drops, dirs, tilt, side, flat, cs: flt?.getAttribute("color-interpolation-filters") ?? (flt ? "미지정(linearRGB)" : "없음"), text: q("text,tspan").length, ext: q("image,use[href^='http']").length };
  })]);
}
await browser.close();
const cell = (a) => a.join("<br>") || "없음", out = (h, f) => console.log(`| ${h.join(" | ")} |\n|${h.map(() => "---").join("|")}|\n${rows.map(([n, r]) => `| ${n} | ${f(r).join(" | ")} |`).join("\n")}\n`);
out(["원본", "그림자 dx,dy / 번짐 / 색 / 불투명도", "화면에서의 큰 그림자 방향", "필터 색 계산", "옆면", "기울기 x축/y축(도)", "글자", "외부 이미지"], (r) => [cell(r.drops.map((d) => `${d.dx},${d.dy} / ${d.sd} / ${d.c} / ${d.o}`)), cell(r.dirs), r.cs, r.side || "없음", cell(r.tilt), r.text, r.ext]);
out(["원본", "그라디언트", "단색"], (r) => [cell(r.grads.map((g) => `${g.id}: ${g.text}`)), r.flat.join(" ")]);
