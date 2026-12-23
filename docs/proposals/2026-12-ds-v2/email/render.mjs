// 공통 이메일 렌더러. 의존성 0 (Node 내장 모듈만 사용). 로그를 출력하지 않는다.
// 출력: renderEmail({ product, type, locale, vars, options }) -> { subject, preheader, html, text }
// 구현: table 레이아웃 + inline CSS, <style>은 head에만 두고 다크 모드 보강(prefers-color-scheme)만 담는다.
// 주의: 오류 메시지에는 필드 이름만 넣고 값(인증번호·토큰·URL)은 절대 넣지 않는다.

import { BRANDS } from "./brands.mjs";
import { TYPES, LOCALES, FOOTER, KICKER, CODE_TYPES, composeContent } from "./content.mjs";

export class EmailTemplateError extends Error {
  constructor(message) {
    super(message);
    this.name = "EmailTemplateError";
  }
}

const VARIANTS = ["minimal", "premium"];
const CONTROL = /[\u0000-\u001f\u007f-\u009f\u2028\u2029]/;
// 비가시·방향 제어 문자: 제목·preheader·변수·URL에서 글자 순서를 뒤집거나 숨겨 사람이 보는 값과 실제 값을 어긋나게 한다.
// U+FEFF는 String.prototype.trim()이 지우므로 trim 전 원본에서 따로 검사한다.
// 범위: Default_Ignorable_Code_Point(soft hyphen, 한글 filler, 태그 문자 등) + Bidi 제어 U+061C + U+FFF9–FFFB.
// U+FE00–FE0F(VS1–16)는 여기서 빼고 SELECTOR_MISUSE에서 따로 본다(단일 선택자만 허용).
// U+E0100–E01EF(VS17–256)는 숨은 데이터를 실을 수 있어 DCP로 계속 거부한다.
// U+FFF9–FFFB는 DCP에 없어서 따로 넣는다(Node 22 ICU 기준 확인). DCP 집합은 Unicode 버전에 따라 바뀔 수 있다.
const INVISIBLE = /(?![\uFE00-\uFE0F])[\p{Default_Ignorable_Code_Point}\u061C\uFFF9-\uFFFB]/u;
// 선택자 운반 방지: 선택자 2개 이상 연속, 또는 글자 없이 문자열 맨 앞·공백 뒤에 오는 선택자는 거부한다.
// 단일 선택자(❤️, 1️⃣ 등)는 허용한다. 연속·선행 선택자는 문자당 여러 비트를 실을 수 있어 숨은 데이터 운반 경로가 된다.
const SELECTOR_MISUSE = /[\uFE00-\uFE0F]{2,}|(?:^|\s)[\uFE00-\uFE0F]/u;
// 비가시 문자와 선택자 오용을 함께 본다. validateLine과 validateHttpsUrl이 같은 검사를 쓴다.
const hiddenChar = (value) => INVISIBLE.test(value) || SELECTOR_MISUSE.test(value);
const FONT = "-apple-system, BlinkMacSystemFont, 'Apple SD Gothic Neo', 'Malgun Gothic', 'Segoe UI', Roboto, 'Noto Sans KR', Arial, sans-serif";

// HTML 텍스트·속성 값 escaping (텍스트·속성 모두 같은 규칙으로 처리)
export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

// 이 길이를 넘는 단어는 공백 없는 긴 이름으로 보고 nowrap 묶음에서 제외한다(꼬리 묶음이 칸을 넘기지 않게).
const LONG_TOKEN = 20;

// 의미 단위 줄바꿈: 문장마다 줄을 나누고, 문장 끝 두 단어(동사구)를 nowrap으로 묶어 "알려주지 / 마세요" 같은 분리를 막는다.
// 텍스트는 먼저 escape한 뒤 감싼다. 한두 글자 고립도 끝 두 단어가 함께 내려가 줄여준다.
export function meaningBreakHtml(text, tailWords = 2) {
  return String(text)
    .split(/(?<=[.!?。])\s+/)
    .map((sentence) => {
      const words = sentence.split(" ");
      if (words.length <= tailWords) return escapeHtml(sentence);
      // 꼬리에 긴 단어(공백 없는 이름 등)가 있으면 묶지 않는다. nowrap 안에서는 overflow-wrap도 깨지지 않아 칸을 넘친다.
      if (words.slice(-tailWords).some((w) => w.length > LONG_TOKEN)) return escapeHtml(sentence);
      const head = words.slice(0, -tailWords).join(" ");
      const tail = words.slice(-tailWords).join(" ");
      return `${escapeHtml(head)} <span style="white-space:nowrap;">${escapeHtml(tail)}</span>`;
    })
    .join("<br>");
}

function fail(field, reason) {
  throw new EmailTemplateError(`${field}: ${reason}`);
}

// 한 줄 텍스트: 개행·제어문자 거부, 길이 상한
export function validateLine(value, field, max) {
  if (typeof value !== "string") fail(field, "문자열이어야 합니다");
  const v = value.trim();
  if (v.length === 0) fail(field, "비어 있으면 안 됩니다");
  if (v.length > max) fail(field, `${max}자를 넘으면 안 됩니다`);
  if (CONTROL.test(v) || hiddenChar(value)) fail(field, "개행·제어문자·비가시 문자를 넣을 수 없습니다");
  return v;
}

// https URL 검증. 반환값은 파싱 결과(url.href)다. 검증한 값과 HTML·텍스트에 출력하는 값이 같아야 하므로
// 원본 문자열을 그대로 돌려주지 않는다.
export function validateHttpsUrl(value, field, { allowedHosts = null, fragment = null } = {}) {
  if (typeof value !== "string") fail(field, "문자열 URL이어야 합니다");
  if (value.length > 2048) fail(field, "URL 길이 상한을 넘었습니다");
  if (/[\s"'<>\\`]/.test(value) || CONTROL.test(value) || hiddenChar(value)) fail(field, "URL에 허용되지 않는 문자가 있습니다");
  // 원본이 https:// 로 시작해야 한다. new URL은 "https:evil.com"·"https:///evil.com"을 너그럽게 고쳐 파싱하므로 파서에 맡기지 않는다.
  if (!/^https:\/\//i.test(value)) fail(field, "https:// 로 시작하는 URL만 허용합니다");
  const authority = value.slice("https://".length).split(/[/?#]/, 1)[0];
  if (!authority || authority.includes("@")) fail(field, "호스트가 없거나 자격증명이 포함된 URL은 허용하지 않습니다");
  let url;
  try {
    url = new URL(value);
  } catch {
    fail(field, "URL 형식이 아닙니다");
  }
  if (url.protocol !== "https:") fail(field, "https URL만 허용합니다");
  if (url.username || url.password) fail(field, "자격증명이 포함된 URL은 허용하지 않습니다");
  // 포트: 기본 443만 허용. 파서가 기본 포트를 ""로 정규화하므로 :443은 통과하고 8443 같은 임의 포트는 거부한다.
  if (url.port !== "") fail(field, "기본 포트(443) 이외의 포트는 허용하지 않습니다");
  if (!url.hostname) fail(field, "호스트가 없습니다");
  if (allowedHosts && !allowedHosts.includes(url.hostname)) fail(field, "허용되지 않은 호스트입니다");
  if (fragment && !url.hash.startsWith(fragment)) fail(field, `${fragment} 조각이 필요합니다`);
  return url.href;
}

// 변수 검증. 필수값 누락은 필드명만 담아 던진다. 빈 값을 조용히 채우지 않는다.
export function validateVars(type, vars, options = {}) {
  const spec = TYPES[type].schema;
  // 이 유형 밖의 변수 이름은 정의되지 않은 입력으로 거부하지 않는다(호출자 객체 재사용 허용).
  const out = {};
  for (const [name, rule] of Object.entries(spec)) {
    const raw = vars?.[name];
    const missing = raw === undefined || raw === null || raw === "";
    if (missing) {
      const needed = rule.requiredIf && Object.entries(rule.requiredIf).every(([k, val]) => vars?.[k] === val);
      if (rule.required || needed) fail(name, "필수 변수가 없습니다");
      continue;
    }
    if (rule.type === "enum") {
      if (!rule.values.includes(raw)) fail(name, `${rule.values.join(" | ")} 중 하나여야 합니다`);
      out[name] = raw;
    } else if (rule.type === "int") {
      if (!Number.isInteger(raw) || raw < rule.min || raw > rule.max) fail(name, `${rule.min}~${rule.max} 사이 정수여야 합니다`);
      out[name] = raw;
    } else if (rule.type === "code") {
      if (typeof raw !== "string" || !/^[A-Za-z0-9]+$/.test(raw)) fail(name, "영문자와 숫자만 허용합니다");
      out[name] = raw;
    } else if (rule.type === "https") {
      out[name] = validateHttpsUrl(raw, name, { allowedHosts: options.allowedHosts ?? null, fragment: rule.fragment ?? null });
    } else {
      out[name] = validateLine(raw, name, rule.max);
    }
  }
  if (type === "verify") {
    // 한 이메일에 두 방식을 동시에 넣지 않는다.
    const other = out.method === "code" ? ["verifyUrl"] : ["code", "codeLength"];
    for (const k of other) if (vars?.[k] !== undefined && vars?.[k] !== null && vars?.[k] !== "") fail(k, "선택한 method와 맞지 않는 변수입니다");
    if (out.method === "code") {
      for (const k of ["code", "codeLength"]) if (out[k] === undefined) fail(k, "필수 변수가 없습니다");
      if (out.code.length !== out.codeLength) fail("code", "codeLength와 길이가 다릅니다");
    } else {
      if (out.verifyUrl === undefined) fail("verifyUrl", "필수 변수가 없습니다");
    }
  }
  // 번호형 유형도 인증번호형과 같이 codeLength와 실제 길이가 같아야 한다.
  if (CODE_TYPES.includes(type) && out.code.length !== out.codeLength) fail("code", "codeLength와 길이가 다릅니다");
  return out;
}

// premium 그래픽 원본(artSrc) 검증. 허용: cid:<이름>(첨부 이미지) 또는 허용 호스트의 https URL만.
// data:·http:·javascript:·상대경로·공백·따옴표는 모두 거부한다(https 검사가 처리). cid 이름은 짧은 영숫자·._- 로 제한한다.
const ART_CID = /^cid:[A-Za-z0-9][A-Za-z0-9._-]{0,63}$/;
const ART_TYPES = ["verify", "welcome", "beta-invite"];
export function validateArtSrc(value, allowedHosts = null) {
  if (typeof value === "string" && ART_CID.test(value)) return value;
  return validateHttpsUrl(value, "artSrc", { allowedHosts });
}

// 인증번호 길이는 호출자 변수로만 받는다. 여기서 길이 정책을 정하지 않는다(codeLength 검증만).

function resolveBrand(product) {
  const brand = BRANDS[product];
  if (!brand) fail("product", "지원하지 않는 제품입니다");
  return brand;
}

// ---------- 컴포넌트 (HTML) ----------

// 서비스 심벌(CSS 도형 후보). 정식 로고가 확정되면 이 함수 한 곳만 바꾼다. 두 헤더(headerHtml·premiumHeaderHtml)가 함께 쓴다.
function brandMarkHtml(brand, box, dot, radius) {
  return `<td class="rl-symbol-bg" width="${box}" height="${box}" style="width:${box}px;height:${box}px;background-color:${brand.light.strong};border-radius:${radius}px;font-size:0;line-height:0;" align="center" valign="middle">
<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 auto;"><tr><td width="${dot}" height="${dot}" class="rl-symbol-dot" style="width:${dot}px;height:${dot}px;background-color:${brand.light.onStrong};border-radius:4px;font-size:0;line-height:0;">&nbsp;</td></tr></table>
</td>`;
}

function headerHtml(brand, locale) {
  const name = escapeHtml(brand.serviceName[locale]);
  return `
<tr><td class="rl-pad" style="padding:28px 32px 0 32px;">
<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
${brandMarkHtml(brand, 24, 8, 7)}
<td style="padding-left:10px;font-family:${FONT};font-size:15px;line-height:24px;font-weight:700;letter-spacing:-0.15px;color:#191f28;" class="rl-brand-name">${name}</td>
</tr></table>
</td></tr>`;
}

function titleHtml(text) {
  return `<tr><td class="rl-pad" style="padding:28px 32px 0 32px;"><h1 class="rl-title" style="margin:0;font-family:${FONT};font-size:22px;line-height:30px;font-weight:700;letter-spacing:-0.44px;color:#191f28;word-break:keep-all;overflow-wrap:anywhere;">${meaningBreakHtml(text)}</h1></td></tr>`;
}

// premium 그래픽 행 (개선). 이미지는 호출자가 준 artSrc(cid 또는 허용 호스트 https)만 쓴다.
// 장식 이미지라 alt="". 의미는 제목·본문 텍스트가 전달한다.
// 차단 시 빈 색 배너가 남지 않도록 셀 배경·img 높이 속성·고정 높이를 두지 않는다. 높이는 이미지 비율로만 정해진다.
// width(600)는 Outlook 폭 유지용으로 남긴다.
// 그래픽 행은 artSrc가 있는 유형에서만 만든다. 없으면 행 자체가 없다.
function artRowHtml(brand, src) {
  return `<tr><td class="rl-art" style="padding:0;font-size:0;line-height:0;"><img class="rl-art-img" src="${escapeHtml(src)}" width="600" alt="" style="display:block;width:100%;max-width:600px;height:auto;border:0;"></td></tr>`;
}

// premium 서비스명 행: 심벌 20px + 이름 14px/600 (교체 가능한 후보 심벌, CSS 도형).
function premiumHeaderHtml(brand, locale) {
  const name = escapeHtml(brand.serviceName[locale]);
  return `
<tr><td class="rl-pad rl-pad-p rl-pad-head" style="padding:40px 40px 0 40px;">
<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
${brandMarkHtml(brand, 20, 7, 6)}
<td style="padding-left:8px;font-family:${FONT};font-size:14px;line-height:20px;font-weight:600;letter-spacing:-0.1px;color:#191f28;" class="rl-brand-name">${name}</td>
</tr></table>
</td></tr>`;
}

// premium 제목: 30/40 700, 자간 -0.8px (모바일 24/32). 서비스명 행과 16px 간격.
function premiumTitleHtml(text) {
  return `<tr><td class="rl-pad rl-pad-p" style="padding:16px 40px 0 40px;"><h1 class="rl-title rl-title-p" style="margin:0;font-family:${FONT};font-size:30px;line-height:40px;font-weight:700;letter-spacing:-0.8px;color:#191f28;word-break:keep-all;overflow-wrap:anywhere;">${meaningBreakHtml(text, 3)}</h1></td></tr>`;
}

// premium 인증번호 면: 테두리 없는 연한 면, radius 16, 패딩 28px, 숫자 40/48 자간 8px (모바일 34/42, 자간 5px).
// 라벨은 면 안 위쪽 중앙 13px. 코드는 nowrap이다. 7자 넘는 코드(codeLength 최대 10)는 모바일에서 .rl-code-long으로 글자 크기·간격을 줄인다(320px 실측 기준, RESULTS 5차 절).
function premiumCodeHtml(label, code) {
  // 7자 넘으면 긴 코드 크기. 영문 대문자 W 같은 넓은 글자는 7자에서도 320px 면을 넘을 수 있어 모바일에서는 줄바꿈 대비를 둔다.
  const long = code.length > 7 ? " rl-code-long" : "";
  return `<tr><td class="rl-pad rl-pad-p" style="padding:32px 40px 0 40px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td align="center" class="rl-face-p" bgcolor="#f2f4f6" style="background-color:#f2f4f6;border-radius:16px;padding:28px 16px;">
<p class="rl-meta" style="margin:0 0 8px 0;font-family:${FONT};font-size:13px;line-height:18px;font-weight:600;color:#5b6673;">${escapeHtml(label)}</p>
<div class="rl-code rl-code-p${long}" style="font-family:${FONT};font-size:40px;line-height:48px;font-weight:700;letter-spacing:8px;color:#191f28;white-space:nowrap;font-variant-numeric:tabular-nums;">${escapeHtml(code)}</div>
</td></tr></table></td></tr>`;
}

// premium CTA: 높이 54, radius 14. 데스크톱은 좌측 정렬 최소 폭 200px, 모바일은 전폭(.rl-cta-a-p). mso는 VML roundrect 유지.
function premiumCtaHtml(label, url, brand) {
  const href = escapeHtml(url);
  const text = escapeHtml(label);
  return `<tr><td class="rl-pad rl-pad-p" style="padding:32px 40px 0 40px;">
<table role="presentation" cellpadding="0" cellspacing="0" border="0" class="rl-cta-wrap"><tr><td align="left" class="rl-cta rl-cta-p" bgcolor="${brand.light.strong}" style="background-color:${brand.light.strong};border-radius:14px;">
<!--[if mso]><v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" href="${href}" style="height:54px;v-text-anchor:middle;width:240px;" arcsize="26%" stroke="f" fillcolor="${brand.light.strong}"><w:anchorlock/><center style="color:${brand.light.onStrong};font-family:Arial,sans-serif;font-size:16px;font-weight:bold;">${text}</center></v:roundrect><![endif]-->
<!--[if !mso]><!--><a class="rl-cta-a rl-cta-a-p" href="${href}" target="_blank" style="display:inline-block;box-sizing:border-box;min-width:200px;height:54px;line-height:54px;padding:0 32px;text-align:center;font-family:${FONT};font-size:16px;font-weight:700;color:${brand.light.onStrong};text-decoration:none;border-radius:14px;background-color:${brand.light.strong};">${text}</a><!--<![endif]-->
</td></tr></table></td></tr>`;
}

// breakable: 공백 없는 긴 변수(앱 이름)가 들어가는 본문만 어디서든 줄바꿈을 허용한다. 나머지는 기존 출력 그대로다.
function bodyHtml(text, premium = false, breakable = false) {
  const wrap = breakable ? "overflow-wrap:anywhere;" : "";
  if (premium) {
    return `<tr><td class="rl-pad rl-pad-p" style="padding:4px 40px 0 40px;"><p class="rl-body" style="margin:0;font-family:${FONT};font-size:16px;line-height:26px;font-weight:400;color:#4e5968;word-break:keep-all;${wrap}">${meaningBreakHtml(text)}</p></td></tr>`;
  }
  return `<tr><td class="rl-pad" style="padding:12px 32px 0 32px;"><p class="rl-body" style="margin:0;font-family:${FONT};font-size:15px;line-height:24px;font-weight:400;color:#4e5968;word-break:keep-all;${wrap}">${meaningBreakHtml(text)}</p></td></tr>`;
}

function codeHtml(label, code, brand) {
  return `<tr><td class="rl-pad" style="padding:28px 32px 0 32px;">
<p class="rl-meta" style="margin:0 0 8px 0;font-family:${FONT};font-size:13px;line-height:18px;font-weight:600;color:#5b6673;">${escapeHtml(label)}</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td align="center" class="rl-code-box" bgcolor="${brand.light.subtle}" style="background-color:${brand.light.subtle};border-radius:12px;padding:20px 12px;">
<div class="rl-code" style="font-family:${FONT};font-size:32px;line-height:40px;font-weight:700;letter-spacing:6px;color:${brand.light.deep};white-space:nowrap;font-variant-numeric:tabular-nums;">${escapeHtml(code)}</div>
</td></tr></table></td></tr>`;
}

// CTA: table 셀 + bgcolor + <a>. Classic Outlook는 mso 조건부 VML roundrect를 쓴다.
function ctaHtml(label, url, brand) {
  const href = escapeHtml(url);
  const text = escapeHtml(label);
  return `<tr><td class="rl-pad" style="padding:28px 32px 0 32px;">
<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td align="center" class="rl-cta" bgcolor="${brand.light.strong}" style="background-color:${brand.light.strong};border-radius:12px;">
<!--[if mso]><v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" href="${href}" style="height:48px;v-text-anchor:middle;width:240px;" arcsize="25%" stroke="f" fillcolor="${brand.light.strong}"><w:anchorlock/><center style="color:${brand.light.onStrong};font-family:Arial,sans-serif;font-size:16px;font-weight:bold;">${text}</center></v:roundrect><![endif]-->
<!--[if !mso]><!--><a class="rl-cta-a" href="${href}" target="_blank" style="display:inline-block;padding:14px 28px;font-family:${FONT};font-size:16px;line-height:20px;font-weight:700;color:${brand.light.onStrong};text-decoration:none;border-radius:12px;background-color:${brand.light.strong};">${text}</a><!--<![endif]-->
</td></tr></table></td></tr>`;
}

function linkHtml(text, url, premium = false) {
  if (premium) {
    return `<tr><td class="rl-pad rl-pad-p" style="padding:16px 40px 0 40px;"><p class="rl-meta" style="margin:0;font-family:${FONT};font-size:13px;line-height:20px;color:#5b6673;word-break:keep-all;">${escapeHtml(text)}<br><a href="${escapeHtml(url)}" class="rl-link" style="color:#5b6673;word-break:break-all;text-decoration:underline;">${escapeHtml(url)}</a></p></td></tr>`;
  }
  return `<tr><td class="rl-pad" style="padding:16px 32px 0 32px;"><p class="rl-meta" style="margin:0;font-family:${FONT};font-size:13px;line-height:20px;color:#5b6673;word-break:keep-all;">${escapeHtml(text)}<br><a href="${escapeHtml(url)}" class="rl-link" style="color:#5b6673;word-break:break-all;text-decoration:underline;">${escapeHtml(url)}</a></p></td></tr>`;
}

function infoHtml(rows, premium = false) {
  // premium: 좌우 40px(모바일 24px). 위 24px, 아래 24px(다음 안내 행의 위 여백과 같다).
  const pad = premium ? "24px 40px 0 40px" : "24px 32px 0 32px";
  const cls = premium ? "rl-pad rl-pad-p" : "rl-pad";
  const items = rows
    .map(
      // 셋째 값 true: 공백 없는 긴 값(아이디 등)이 표를 넓히지 않게 어디서든 줄바꿈을 허용한다. 없으면 기존 출력 그대로다.
      ([k, v, breakable]) => `<tr><td class="rl-line" style="padding:10px 0;border-top:1px solid #e5e8eb;font-family:${FONT};font-size:13px;line-height:20px;color:#5b6673;width:96px;vertical-align:top;">${escapeHtml(k)}</td><td class="rl-line rl-strong" style="padding:10px 0;border-top:1px solid #e5e8eb;font-family:${FONT};font-size:14px;line-height:20px;font-weight:600;color:#191f28;vertical-align:top;word-break:keep-all;${breakable ? "overflow-wrap:anywhere;" : ""}">${escapeHtml(v)}</td></tr>`,
    )
    .join("");
  return `<tr><td class="${cls}" style="padding:${pad};"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${items}</table></td></tr>`;
}

function noticePremiumHtml(text) {
  return `<tr><td class="rl-pad rl-pad-p" style="padding:24px 40px 0 40px;"><div class="rl-line" style="border-top:1px solid #e5e8eb;padding-top:16px;font-family:${FONT};font-size:13px;line-height:20px;color:#5b6673;word-break:keep-all;">${meaningBreakHtml(text)}</div></td></tr>`;
}

function noticeHtml(text) {
  return `<tr><td class="rl-pad" style="padding:24px 32px 0 32px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td class="rl-inset" style="background-color:#f7f8fa;border-radius:12px;padding:14px 16px;font-family:${FONT};font-size:13px;line-height:20px;color:#4e5968;word-break:keep-all;">${meaningBreakHtml(text)}</td></tr></table></td></tr>`;
}

function metaHtml(text, premium = false) {
  if (premium) {
    return `<tr><td class="rl-pad rl-pad-p" style="padding:12px 40px 0 40px;"><p class="rl-meta" style="margin:0;font-family:${FONT};font-size:12px;line-height:18px;color:#5b6673;word-break:keep-all;">${escapeHtml(text)}</p></td></tr>`;
  }
  return `<tr><td class="rl-pad" style="padding:12px 32px 0 32px;"><p class="rl-meta" style="margin:0;font-family:${FONT};font-size:12px;line-height:18px;color:#5b6673;word-break:keep-all;">${escapeHtml(text)}</p></td></tr>`;
}

// premium 푸터: 카드 밖, 페이지 배경 위 12px 좌측 정렬.
function footerPremiumHtml(serviceName, locale) {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;"><tr><td class="rl-meta rl-foot-p" style="padding:20px 40px 0 40px;font-family:${FONT};font-size:12px;line-height:18px;color:#5b6673;word-break:keep-all;text-align:left;">${escapeHtml(FOOTER[locale](serviceName))}</td></tr></table>`;
}

function footerHtml(serviceName, locale) {
  return `<tr><td class="rl-pad" style="padding:32px 32px 32px 32px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td class="rl-line" style="border-top:1px solid #e5e8eb;padding-top:16px;font-family:${FONT};font-size:12px;line-height:18px;color:#5b6673;word-break:keep-all;"><p class="rl-meta" style="margin:0;">${escapeHtml(FOOTER[locale](serviceName))}</p></td></tr></table></td></tr>`;
}

// 다크 모드 규칙. 밝은 inline 색을 @media (prefers-color-scheme: dark) 안에서 !important로 덮는다.
export function darkCss(brand, premium = false) {
  const d = brand.dark;
  // premium 면·코드는 중립 잉크 계열이다(브랜드 색 면을 쓰지 않는다). 그래픽은 자체 배경이라 그대로 둔다.
  const premiumRules = premium
    ? [`.rl-face-p{background-color:#22262b !important;}`, `.rl-code-p{color:#f2f4f6 !important;}`]
    : [];
  // premium 규칙은 마지막에 둔다. 같은 클래스의 base 규칙(.rl-code 등)보다 뒤에 와야 이긴다(minimal은 premiumRules가 비어 바이트 동일).
  return [
    `.rl-outer,.rl-page{background-color:#0f1114 !important;}`,
    `.rl-card{background-color:#1a1d21 !important;}`,
    `.rl-band-top{border-top-color:${d.strong} !important;}`,
    `.rl-symbol-bg{background-color:${d.strong} !important;}`,
    `.rl-symbol-dot{background-color:${d.onStrong} !important;}`,
    `.rl-brand-name,.rl-title,.rl-strong{color:#f2f4f6 !important;}`,
    `.rl-body{color:#d1d6db !important;}`,
    `.rl-meta,.rl-link{color:#98a2ad !important;}`,
    `.rl-line{border-top-color:#2a2f35 !important;color:#98a2ad !important;}`,
    `.rl-line.rl-strong{color:#f2f4f6 !important;}`,
    `.rl-code-box{background-color:${d.subtle} !important;}`,
    `.rl-code{color:${d.deep} !important;}`,
    `.rl-inset{background-color:#22262b !important;color:#d1d6db !important;}`,
    `.rl-cta{background-color:${d.strong} !important;}`,
    `.rl-cta-a{background-color:${d.strong} !important;color:${d.onStrong} !important;}`,
    ...premiumRules,
  ].join("\n");
}

const RESPONSIVE_CSS = `@media only screen and (max-width:480px){.rl-pad{padding-left:24px !important;padding-right:24px !important;}.rl-title{font-size:20px !important;line-height:28px !important;}.rl-code{font-size:28px !important;letter-spacing:4px !important;}}`;

const PREMIUM_RESPONSIVE_CSS = `@media only screen and (max-width:480px){.rl-title-p{font-size:24px !important;line-height:32px !important;}.rl-pad-head{padding-top:32px !important;}.rl-code-p{font-size:34px !important;line-height:42px !important;letter-spacing:5px !important;}.rl-code-long{font-size:26px !important;line-height:34px !important;letter-spacing:3px !important;}.rl-code-p{white-space:normal !important;word-break:break-all;}.rl-cta-wrap,.rl-cta-p{width:100% !important;}.rl-cta-a-p{display:block !important;width:100% !important;min-width:0 !important;}.rl-foot-p{padding-left:24px !important;padding-right:24px !important;}}`;

function documentHtml({ lang, title, preheader, brand, bodyRows, premium = false, footerRow = "" }) {
  const dark = darkCss(brand, premium);
  const pre = escapeHtml(preheader);
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="x-apple-disable-message-reformatting">
<meta name="color-scheme" content="light dark">
<meta name="supported-color-schemes" content="light dark">
<title>${escapeHtml(title)}</title>
<style>
body,table,td,a{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;}
table,td{mso-table-lspace:0pt;mso-table-rspace:0pt;}
img{border:0;outline:none;text-decoration:none;}
body{margin:0;padding:0;width:100%;}
${RESPONSIVE_CSS}${premium ? "\n" + PREMIUM_RESPONSIVE_CSS : ""}
@media (prefers-color-scheme: dark){
${dark}
}
</style>
</head>
<body class="rl-outer" style="margin:0;padding:0;background-color:#f2f4f6;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;mso-hide:all;">${pre}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" class="rl-page" bgcolor="#f2f4f6" style="background-color:#f2f4f6;">
<tr><td align="center" style="padding:24px 12px;">
<!--[if mso]><table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0"><tr><td><![endif]-->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" class="rl-card rl-band-top" bgcolor="#ffffff" style="width:100%;max-width:600px;background-color:#ffffff;${premium ? "border-top:0;" : `border-top:4px solid ${brand.light.strong};`}border-left:0;border-right:0;border-bottom:0;border-radius:${premium ? "20px" : "16px"};overflow:hidden;">
${bodyRows}
</table>${footerRow}
<!--[if mso]></td></tr></table><![endif]-->
</td></tr>
</table>
</body>
</html>`;
}

// ---------- Plain Text (HTML과 같은 정보를 담는다) ----------
function blocksToText(blocks, serviceName, locale) {
  const lines = [serviceName, ""];
  for (const b of blocks) {
    switch (b.kind) {
      case "title":
        lines.push(b.text, "");
        break;
      case "body":
        lines.push(b.plain ?? b.text, "");
        break;
      case "code":
        lines.push(`${b.label}: ${b.code}`, "");
        break;
      case "info":
        for (const [k, v] of b.rows) lines.push(`${k}: ${v}`);
        lines.push("");
        break;
      case "cta":
        lines.push(`${b.label}: ${b.url}`, "");
        break;
      case "link":
        lines.push(b.text, b.url, "");
        break;
      case "notice":
        lines.push(b.text, "");
        break;
      case "meta":
        lines.push(b.text, "");
        break;
    }
  }
  lines.push(FOOTER[locale](serviceName));
  return lines.join("\n").replace(/\n{3,}/g, "\n\n") + "\n";
}

// ---------- 공개 API ----------
export function renderEmail({ product, type, locale, vars = {}, options = {} }) {
  const brand = resolveBrand(product);
  if (!TYPES[type]) fail("type", "지원하지 않는 유형입니다");
  if (!LOCALES.includes(locale)) fail("locale", "ko 또는 en만 지원합니다");
  // variant 기본값은 minimal이다. minimal 출력은 premium 옵션 도입 전과 바이트 동일해야 한다.
  const variant = options.variant ?? "minimal";
  if (!VARIANTS.includes(variant)) fail("variant", "minimal 또는 premium만 지원합니다");
  const premium = variant === "premium";
  const v = validateVars(type, vars, options);
  const serviceName = brand.serviceName[locale];
  const { subject, preheader, blocks } = composeContent(type, locale, v, serviceName, brand.resetPromise?.[locale]);

  // 제목·preheader는 개행과 제어문자를 거부하고 길이 상한을 둔다.
  const subj = validateLine(subject, "subject", 120);
  const pre = validateLine(preheader, "preheader", 160);

  // artSrc: premium 전용 그래픽 원본. 없으면 그래픽 행을 만들지 않고 메일은 텍스트만으로 완결된다.
  // security-alert·notice·password-reset·connect-code는 그래픽 유형이 아니라서 artSrc를 검증한 뒤 무시한다(단순한 쪽 선택, RESULTS 참고).
  const hasArt = options.artSrc !== undefined && options.artSrc !== null;
  if (hasArt && !premium) fail("artSrc", "premium 변형에서만 쓸 수 있습니다");
  const artSrc = hasArt ? validateArtSrc(options.artSrc, options.allowedHosts ?? null) : null;
  const showArt = artSrc !== null && ART_TYPES.includes(type);

  // premium 전용 색 후보(brand.premium)가 있으면 premium 출력에만 쓴다. minimal은 brand.light/dark를 그대로 쓴다.
  const pbrand = premium && brand.premium ? { ...brand, light: brand.premium.light, dark: brand.premium.dark } : brand;
  const rows = [];
  if (premium) {
    if (showArt) rows.push(artRowHtml(brand, artSrc));
    rows.push(premiumHeaderHtml(pbrand, locale));
  } else {
    rows.push(headerHtml(brand, locale));
  }
  for (const b of blocks) {
    switch (b.kind) {
      case "title":
        rows.push(premium ? premiumTitleHtml(b.text) : titleHtml(b.text));
        break;
      case "body":
        rows.push(bodyHtml(b.text, premium, b.breakable === true));
        break;
      case "code":
        rows.push(premium ? premiumCodeHtml(b.label, b.code) : codeHtml(b.label, b.code, brand));
        break;
      case "info":
        rows.push(infoHtml(b.rows, premium));
        break;
      case "cta":
        rows.push(premium ? premiumCtaHtml(b.label, b.url, pbrand) : ctaHtml(b.label, b.url, brand));
        break;
      case "link":
        rows.push(linkHtml(b.text, b.url, premium));
        break;
      case "notice":
        rows.push(premium ? noticePremiumHtml(b.text) : noticeHtml(b.text));
        break;
      case "meta":
        rows.push(metaHtml(b.text, premium));
        break;
    }
  }
  // 푸터: minimal은 카드 안 마지막 행, premium은 카드 밖(페이지 배경 위)이다.
  if (!premium) rows.push(footerHtml(serviceName, locale));
  // premium 카드 하단 여백(32px). 마지막 행이 카드 가장자리에 붙지 않게 한다.
  else rows.push(`<tr><td style="height:32px;font-size:0;line-height:0;">&nbsp;</td></tr>`);

  const html = documentHtml({
    lang: locale,
    title: subj,
    preheader: pre,
    brand: pbrand,
    bodyRows: rows.join("\n"),
    premium,
    footerRow: premium ? footerPremiumHtml(serviceName, locale) : "",
  });
  const text = blocksToText(blocks, serviceName, locale);
  return { subject: subj, preheader: pre, html, text };
}

export { BRANDS, TYPES, LOCALES };
