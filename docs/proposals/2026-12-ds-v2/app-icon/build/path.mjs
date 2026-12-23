// 꼭짓점 [x, y, r] 목록을 원호로 둥글린 닫힌 path로 바꾼다. 외부 의존성 없음.
const n = (v) => +v.toFixed(2);
export function rp(pts) {
  let d = "";
  pts.forEach((p, i) => {
    const a = pts[(i + pts.length - 1) % pts.length], b = pts[(i + 1) % pts.length], r = p[2] || 0;
    const u = [a[0] - p[0], a[1] - p[1]], v = [b[0] - p[0], b[1] - p[1]];
    const lu = Math.hypot(...u), lv = Math.hypot(...v);
    const ang = Math.acos((u[0] * v[0] + u[1] * v[1]) / (lu * lv));
    const t = r / Math.tan(ang / 2);
    const s = [p[0] + (u[0] / lu) * t, p[1] + (u[1] / lu) * t], e = [p[0] + (v[0] / lv) * t, p[1] + (v[1] / lv) * t];
    const sweep = u[0] * v[1] - u[1] * v[0] < 0 ? 1 : 0;
    d += `${i ? "L" : "M"}${n(s[0])} ${n(s[1])}`;
    if (r) d += `A${r} ${r} 0 0 ${sweep} ${n(e[0])} ${n(e[1])}`;
  });
  return d + "Z";
}
