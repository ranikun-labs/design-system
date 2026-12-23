// node email/build.mjs : out/ 아래에 발송용 HTML 후보(.html)와 Plain Text(.txt)를 만든다.
// 샘플 값은 example.com과 가짜 값만 쓴다. 인증번호·유효시간은 예시 값이며 정책이 아니다.
// 결과: out/<product>/<type>-<locale>.html|.txt, out/manifest.js (Playground가 file:// 에서도 읽도록 스크립트로 둔다)
import { mkdirSync, writeFileSync, rmSync, copyFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { renderEmail, BRANDS } from "./render.mjs";
import { renderLongCases } from "./long-cases.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const OUT = join(here, "out");
// 매 실행마다 out/ 전체를 지우고 다시 만든다(out/long 포함). 같은 입력이면 같은 바이트가 나와야 한다.
rmSync(OUT, { recursive: true, force: true });

const SAMPLES = {
  "verify-code": { codeLength: 6, code: "482913", expiresMinutes: 10, supportContact: "support@example.com" },
  "verify-link": { verifyUrl: "https://example.com/verify?t=sample-token", expiresMinutes: 30 },
  // 재설정·연결 확인: 앱 이름·아이디·번호·유효시간은 모두 예시 값이다. 실제 값은 발송 코드가 넘긴다.
  "password-reset": { loginId: "sample-user", codeLength: 6, code: "482913", expiresMinutes: 10 },
  "connect-code": { appName: "Example AI", codeLength: 6, code: "482913", expiresMinutes: 5 },
  welcome: { displayName: "홍길동", ctaUrl: "https://example.com/start" },
  "beta-invite": { inviteUrl: "https://example.com/invite#t=sample_TOKEN-1", expiresHours: 72, supportContact: "support@example.com" },
  "security-alert": { eventTime: "2026-12-21 09:00", deviceName: "Example Browser on Linux", locationText: "서울", actionUrl: "https://example.com/security" },
  notice: { title: "예약 시간이 다가와요", body: "오늘 오후 3시에 예정된 일정이 있어요. 미리 확인해 보세요.", ctaLabel: "일정 확인하기", ctaUrl: "https://example.com/schedule" },
};
// 인증은 한 유형(verify)에 method로 선택한다. 출력 파일명은 verify-code / verify-link로 유지한다.
const VARIANTS = { "verify-code": { type: "verify", vars: { method: "code", ...SAMPLES["verify-code"] } }, "verify-link": { type: "verify", vars: { method: "link", ...SAMPLES["verify-link"] } } };
const SAMPLE_VARS = {
  "verify-code": VARIANTS["verify-code"],
  "verify-link": VARIANTS["verify-link"],
  welcome: SAMPLES.welcome,
  "beta-invite": SAMPLES["beta-invite"],
  "security-alert": SAMPLES["security-alert"],
  notice: SAMPLES.notice,
  "password-reset": SAMPLES["password-reset"],
  "connect-code": SAMPLES["connect-code"],
};
const TYPE_IDS = Object.keys(SAMPLE_VARS);
const ITEMS = {};
let count = 0;
for (const product of Object.keys(BRANDS)) {
  mkdirSync(join(OUT, product), { recursive: true });
  for (const type of TYPE_IDS) {
    for (const locale of ["ko", "en"]) {
      const spec = SAMPLE_VARS[type].type ? SAMPLE_VARS[type] : { type, vars: SAMPLE_VARS[type] };
      const r = renderEmail({ product, type: spec.type, locale, vars: spec.vars });
      const base = `${type}-${locale}`;
      writeFileSync(join(OUT, product, `${base}.html`), r.html, "utf8");
      writeFileSync(join(OUT, product, `${base}.txt`), r.text, "utf8");
      ITEMS[`${product}|${type}|${locale}`] = { subject: r.subject, preheader: r.preheader, html: r.html, text: r.text, file: `${product}/${base}.html`, textFile: `${product}/${base}.txt` };
      count += 1;
    }
  }
}

// premium 변형: out/premium/ 아래 같은 파일 규칙으로 생성한다. minimal 결과(out/ 루트)는 바이트 동일하게 둔다.
// 발송 후보(out/premium/)의 그래픽은 cid:<product>-<type>이다. 브라우저 미리보기(out/premium-preview/)만 상대경로 PNG로 바꾼다.
// 치환은 렌더러가 아니라 build에서만 한다(렌더러는 cid 값을 그대로 받는다).
const ART_TYPES = ["verify", "welcome", "beta-invite"];
const PREMIUM_ITEMS = {};
const PREVIEW_ITEMS = {};
let premiumCount = 0;
mkdirSync(join(OUT, "premium-preview", "art"), { recursive: true });
for (const product of Object.keys(BRANDS)) {
  mkdirSync(join(OUT, "premium", product), { recursive: true });
  mkdirSync(join(OUT, "premium-preview", product), { recursive: true });
  for (const type of TYPE_IDS) {
    for (const locale of ["ko", "en"]) {
      const spec = SAMPLE_VARS[type].type ? SAMPLE_VARS[type] : { type, vars: SAMPLE_VARS[type] };
      const hasArt = ART_TYPES.includes(spec.type);
      const artName = `${product}-${spec.type}`;
      const options = hasArt ? { variant: "premium", artSrc: `cid:${artName}` } : { variant: "premium" };
      const r = renderEmail({ product, type: spec.type, locale, vars: spec.vars, options });
      const base = `${type}-${locale}`;
      writeFileSync(join(OUT, "premium", product, `${base}.html`), r.html, "utf8");
      writeFileSync(join(OUT, "premium", product, `${base}.txt`), r.text, "utf8");
      // 미리보기: 파일은 out/premium-preview/<product>/ 기준 ../art, Playground(srcdoc)는 email/ 기준 out/premium-preview/art 경로를 쓴다.
      const previewFile = hasArt ? r.html.split(`src="cid:${artName}"`).join(`src="../art/${artName}.png"`) : r.html;
      const previewSrcdoc = hasArt ? r.html.split(`src="cid:${artName}"`).join(`src="out/premium-preview/art/${artName}.png"`) : r.html;
      writeFileSync(join(OUT, "premium-preview", product, `${base}.html`), previewFile, "utf8");
      PREMIUM_ITEMS[`${product}|${type}|${locale}`] = { subject: r.subject, html: r.html, text: r.text, file: `premium/${product}/${base}.html`, textFile: `premium/${product}/${base}.txt` };
      // Playground: 화면은 미리보기(html), 링크는 발송 후보 파일(out/premium)과 Plain Text 파일을 가리킨다.
      PREVIEW_ITEMS[`${product}|${type}|${locale}`] = { subject: r.subject, html: previewSrcdoc, text: r.text, file: `out/premium/${product}/${base}.html`, textFile: `out/premium/${product}/${base}.txt` };
      premiumCount += 1;
    }
  }
  for (const t of ART_TYPES) copyFileSync(join(here, "art", `${product}-${t}.png`), join(OUT, "premium-preview", "art", `${product}-${t}.png`));
}
writeFileSync(join(OUT, "premium", "manifest.js"), "window.EMAIL_BUILD_PREMIUM = " + JSON.stringify({ items: PREMIUM_ITEMS }).replace(/</g, "\\u003c") + ";\n", "utf8");
writeFileSync(join(OUT, "premium-preview", "manifest.js"), "window.EMAIL_BUILD_PREMIUM = " + JSON.stringify({ items: PREVIEW_ITEMS }).replace(/</g, "\\u003c") + ";\n", "utf8");

const data = {
  products: Object.fromEntries(Object.values(BRANDS).map((b) => [b.id, { name: b.serviceName, nameStatus: b.nameStatus, colorStatus: b.colorStatus, colorBasis: b.colorBasis, sources: b.sources, strong: b.light.strong, subtle: b.light.subtle }])),
  types: TYPE_IDS,
  items: ITEMS,
};
mkdirSync(join(OUT, "long"), { recursive: true });
for (const [name, html] of Object.entries(renderLongCases())) writeFileSync(join(OUT, "long", `${name}.html`), html, "utf8");

const js = "window.EMAIL_BUILD = " + JSON.stringify(data).replace(/</g, "\\u003c") + ";\n";
writeFileSync(join(OUT, "manifest.js"), js, "utf8");
// 비교 페이지(정적): 제품별·유형별 Minimal과 Premium을 나란히 보여준다. 제안 상태이며 실제 수신 확인은 NOT_RUN이다.
const COMPARE_TYPES = ["verify-code", "welcome", "beta-invite", "security-alert", "notice"];
const COMPARE_ROWS = Object.keys(BRANDS).flatMap((product) => COMPARE_TYPES.map((type) => `<section><h2>${product} · ${type} · ko</h2><div class="pair"><figure><figcaption>Minimal (현재 기준)</figcaption><iframe title="${product} ${type} minimal" src="out/${product}/${type}-ko.html"></iframe></figure><figure><figcaption>Premium (개선 시안)</figcaption><iframe title="${product} ${type} premium" src="out/premium-preview/${product}/${type}-ko.html"></iframe></figure></div></section>`));
writeFileSync(join(here, "compare.html"), `<!doctype html>
<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Email Minimal / Premium 비교 (제안)</title>
<style>body{margin:0;font-family:-apple-system,'Apple SD Gothic Neo','Malgun Gothic',sans-serif;background:#f2f4f6;color:#191f28}header{padding:24px 32px;background:#fff;border-bottom:1px solid #e5e8eb}h1{margin:0 0 8px;font-size:22px}p.note{margin:0;font-size:14px;color:#4e5968}section{padding:24px 32px}h2{font-size:15px;margin:0 0 12px}.pair{display:flex;gap:24px;flex-wrap:wrap}figure{margin:0}figcaption{font-size:13px;color:#5b6673;margin-bottom:8px}iframe{width:375px;height:720px;border:1px solid #e5e8eb;border-radius:12px;background:#fff}</style></head>
<body><header><h1>이메일 Minimal / Premium 비교</h1><p class="note">상태: Premium 시각 디자인 승인(2026-12-22). 발송 승인은 아니며, 실제 수신(메일 클라이언트) 확인은 NOT_RUN입니다. Premium 그래픽은 후보 자산입니다. 375px 폭 기준.</p></header>
${COMPARE_ROWS.join("\n")}
</body></html>
`, "utf8");

console.log(`built ${count} minimal + ${premiumCount} premium email variants (3 products x ${TYPE_IDS.length} types x ko/en) into ${OUT}`);
