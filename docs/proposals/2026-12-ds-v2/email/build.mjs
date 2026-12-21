// node email/build.mjs : out/ 아래에 발송용 HTML 후보(.html)와 Plain Text(.txt)를 만든다.
// 샘플 값은 example.com과 가짜 값만 쓴다. 인증번호·유효시간은 예시 값이며 정책이 아니다.
// 결과: out/<product>/<type>-<locale>.html|.txt, out/manifest.js (Playground가 file:// 에서도 읽도록 스크립트로 둔다)
import { mkdirSync, writeFileSync, rmSync } from "node:fs";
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
const PREMIUM_ITEMS = {};
let premiumCount = 0;
for (const product of Object.keys(BRANDS)) {
  mkdirSync(join(OUT, "premium", product), { recursive: true });
  for (const type of TYPE_IDS) {
    for (const locale of ["ko", "en"]) {
      const spec = SAMPLE_VARS[type].type ? SAMPLE_VARS[type] : { type, vars: SAMPLE_VARS[type] };
      const r = renderEmail({ product, type: spec.type, locale, vars: spec.vars, options: { variant: "premium" } });
      const base = `${type}-${locale}`;
      writeFileSync(join(OUT, "premium", product, `${base}.html`), r.html, "utf8");
      writeFileSync(join(OUT, "premium", product, `${base}.txt`), r.text, "utf8");
      PREMIUM_ITEMS[`${product}|${type}|${locale}`] = { subject: r.subject, html: r.html, text: r.text, file: `premium/${product}/${base}.html`, textFile: `premium/${product}/${base}.txt` };
      premiumCount += 1;
    }
  }
}
writeFileSync(join(OUT, "premium", "manifest.js"), "window.EMAIL_BUILD_PREMIUM = " + JSON.stringify({ items: PREMIUM_ITEMS }).replace(/</g, "\\u003c") + ";\n", "utf8");

const data = {
  products: Object.fromEntries(Object.values(BRANDS).map((b) => [b.id, { name: b.serviceName, nameStatus: b.nameStatus, colorStatus: b.colorStatus, colorBasis: b.colorBasis, sources: b.sources, strong: b.light.strong, subtle: b.light.subtle }])),
  types: TYPE_IDS,
  items: ITEMS,
};
mkdirSync(join(OUT, "long"), { recursive: true });
for (const [name, html] of Object.entries(renderLongCases())) writeFileSync(join(OUT, "long", `${name}.html`), html, "utf8");

const js = "window.EMAIL_BUILD = " + JSON.stringify(data).replace(/</g, "\\u003c") + ";\n";
writeFileSync(join(OUT, "manifest.js"), js, "utf8");
console.log(`built ${count} minimal + ${premiumCount} premium email variants (3 products x ${TYPE_IDS.length} types x ko/en) into ${OUT}`);
