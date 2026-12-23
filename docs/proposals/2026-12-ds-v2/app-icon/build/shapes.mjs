// 후보 3개의 뼈대. 입체형·평면형·단색형은 모두 같은 함수 결과를 쓰고, 16px용만 틈과 크기 값을 바꾼다.
import { rp } from "./path.mjs";
const n = (v) => +v.toFixed(2);
// 두 원의 교점(모서리 둥글리기 중심을 정확히 구한다)
function cc(a, ra, b, rb, pick) {
  const dx = b[0] - a[0], dy = b[1] - a[1], D = Math.hypot(dx, dy), h = (ra * ra - rb * rb + D * D) / (2 * D), k = Math.sqrt(ra * ra - h * h);
  const p = [-1, 1].map((s) => [a[0] + (h * dx) / D - (s * k * dy) / D, a[1] + (h * dy) / D + (s * k * dx) / D]);
  return p.sort(pick)[0];
}
const toward = (c, t, r) => { const l = Math.hypot(t[0] - c[0], t[1] - c[1]); return [c[0] + ((t[0] - c[0]) / l) * r, c[1] + ((t[1] - c[1]) / l) * r]; };
const P = (p) => `${n(p[0])} ${n(p[1])}`;

// B1 품은 모서리: 흰 덩어리의 둥근 모서리가 라임 덩어리의 오목한 자리에 들어간다.
export function b1({ lo = 92, white = 222, big = 132, gap = 24, limeAt = 172, r = 76, sr = 40, f = 24 } = {}) {
  const hi = 512 - lo, e = lo + white, c = e - big, R = big + gap;
  const w = rp([[lo, lo, r], [e, lo, sr], [e, e, big], [lo, e, sr]]);
  const cx = limeAt + f, dy = Math.sqrt((R + f) ** 2 - (cx - c) ** 2), C = [cx, c + dy]; // 왼쪽 끝 둥글림 중심
  const t = toward([c, c], C, R), m = (p) => [p[1], p[0]];
  const l = `M${P(t)}A${f} ${f} 0 0 0 ${P([limeAt, C[1]])}V${n(hi - sr)}A${sr} ${sr} 0 0 0 ${n(limeAt + sr)} ${hi}H${hi - r}A${r} ${r} 0 0 0 ${hi} ${hi - r}V${n(limeAt + sr)}A${sr} ${sr} 0 0 0 ${n(hi - sr)} ${limeAt}H${n(C[1])}A${f} ${f} 0 0 0 ${P(m(t))}A${n(R)} ${n(R)} 0 0 1 ${P(t)}Z`;
  return { w, l };
}
// B2 완성되는 마름모: 라임 마름모가 흰 받침의 홈에 앉아 큰 마름모가 된다.
export function b2({ half = 136, lime = 158, gap = 24, r = 50, lr = 46, tip = 18, cy = 256 } = {}) {
  const q = Math.SQRT1_2, T = ([x, y, rr]) => [256 + (x - y) * q, cy + (x + y) * q, rr];
  const a = -half, b = half, k = a + lime, g = k + gap;
  const w = rp([[g, a, tip], [b, a, r - 6], [b, b, r], [a, b, r - 6], [a, g, tip], [g, g, lr + gap]].map(T));
  const l = rp([[a, a, r], [k, a, tip], [k, k, lr], [a, k, tip]].map(T));
  return { w, l };
}
// B3 감싸는 원: 라임 띠가 흰 원을 받쳐 더 큰 원을 이룬다.
export function b3({ R = 168, r = 112, gap = 24, inset = 0, f = 22 } = {}) {
  const O = [256, 256], off = (R - r - inset) * Math.SQRT1_2, I = [256 - off, 256 - off];
  const w = `M${P([I[0] - r, I[1]])}A${r} ${r} 0 1 1 ${P([I[0] + r, I[1]])}A${r} ${r} 0 1 1 ${P([I[0] - r, I[1]])}Z`;
  const rr = r + gap, c = cc(O, R - f, I, rr + f, (p, q) => p[0] - q[0]);
  const out = toward(O, c, R), inn = toward(I, c, rr), m = (p) => [p[1], p[0]];
  const big = out[0] + out[1] < 512 ? 1 : 0; // 끝점이 중심선을 넘으면 180도보다 큰 호
  const l = `M${P(out)}A${R} ${R} 0 ${big} 0 ${P(m(out))}A${f} ${f} 0 0 0 ${P(m(inn))}A${rr} ${rr} 0 ${inn[0] + inn[1] < 2 * I[0] ? 1 : 0} 1 ${P(inn)}A${f} ${f} 0 0 0 ${P(out)}Z`;
  return { w, l };
}
export const CANDS = [
  { id: "b1", name: "품은 모서리", desc: "흰 덩어리의 둥근 모서리가 라임 덩어리의 오목한 자리에 들어가요.", alt: "흰 덩어리의 둥근 모서리를 라임 덩어리가 받쳐 안은 모양", base: b1(), small: b1({ lo: 64, white: 258, big: 150, gap: 44, limeAt: 160, r: 80, sr: 40, f: 16 }) },
  { id: "b2", name: "완성되는 마름모", desc: "라임 조각이 흰 받침의 홈에 앉아 큰 마름모가 돼요.", alt: "라임 마름모가 흰 받침의 홈에 앉아 큰 마름모를 이룬 모양", base: b2(), small: b2({ half: 150, lime: 172, gap: 46, r: 44, lr: 34, tip: 12 }) },
  { id: "b3", name: "감싸는 원", desc: "라임 띠가 흰 원을 받쳐 더 큰 원이 돼요.", alt: "흰 원을 라임 띠가 오른쪽 아래에서 감싸 큰 원을 이룬 모양", base: b3(), small: b3({ R: 192, r: 106, gap: 42, f: 20 }) },
];
