// 공통 이메일 렌더러. 의존성 0 (Node 내장 모듈만 사용). 로그를 출력하지 않는다.
// 출력: renderEmail({ product, type, locale, vars, options }) -> { subject, preheader, html, text }
// 구현: table 레이아웃 + inline CSS, <style>은 head에만 두고 다크 모드 보강(prefers-color-scheme)만 담는다.
// 주의: 오류 메시지에는 필드 이름만 넣고 값(인증번호·토큰·URL)은 절대 넣지 않는다.

import { BRANDS } from "./brands.mjs";
import { TYPES, LOCALES, FOOTER, KICKER, composeContent } from "./content.mjs";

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
  return out;
}

// 인증번호 길이는 호출자 변수로만 받는다. 여기서 길이 정책을 정하지 않는다(codeLength 검증만).

function resolveBrand(product) {
  const brand = BRANDS[product];
  if (!brand) fail("product", "지원하지 않는 제품입니다");
  return brand;
}

// ---------- 컴포넌트 (HTML) ----------

function headerHtml(brand, locale) {
  const name = escapeHtml(brand.serviceName[locale]);
  return `
<tr><td class="rl-pad" style="padding:28px 32px 0 32px;">
<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
<td class="rl-symbol-bg" width="24" height="24" style="width:24px;height:24px;background-color:${brand.light.strong};border-radius:7px;font-size:0;line-height:0;" align="center" valign="middle">
<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 auto;"><tr><td width="8" height="8" class="rl-symbol-dot" style="width:8px;height:8px;background-color:${brand.light.onStrong};border-radius:4px;font-size:0;line-height:0;">&nbsp;</td></tr></table>
</td>
<td style="padding-left:10px;font-family:${FONT};font-size:15px;line-height:24px;font-weight:700;letter-spacing:-0.15px;color:#191f28;" class="rl-brand-name">${name}</td>
</tr></table>
</td></tr>`;
}

function titleHtml(text, premium = false) {
  if (premium) {
    return `<tr><td class="rl-pad" style="padding:24px 32px 0 32px;"><h1 class="rl-title rl-title-p" style="margin:0;font-family:${FONT};font-size:26px;line-height:34px;font-weight:700;letter-spacing:-0.6px;color:#191f28;word-break:keep-all;overflow-wrap:anywhere;">${meaningBreakHtml(text, 3)}</h1></td></tr>`;
  }
  return `<tr><td class="rl-pad" style="padding:28px 32px 0 32px;"><h1 class="rl-title" style="margin:0;font-family:${FONT};font-size:22px;line-height:30px;font-weight:700;letter-spacing:-0.44px;color:#191f28;word-break:keep-all;overflow-wrap:anywhere;">${meaningBreakHtml(text)}</h1></td></tr>`;
}

// Visual Slot (premium 전용, 본문 위 브랜드 면). 이미지 없이 표 셀 배경색·텍스트 글리프만 쓴다.
// 글리프는 장식이라 aria-hidden이다. 같은 의미는 kicker 텍스트(유형명)와 서비스명 텍스트로 별도 전달한다.
// 색 면이 사라져도(이미지·배경 차단) 텍스트만으로 유형과 서비스를 알 수 있다.
const GLYPH = { verify: "✓", welcome: "✦", "beta-invite": "✉", "security-alert": "!", notice: "●" };

export function visualSlotHtml(brand, type, locale) {
  const kicker = escapeHtml(KICKER[type][locale]);
  const glyph = escapeHtml(GLYPH[type]);
  // 면은 bgcolor(단색 strong)가 기준이다. 그라디언트는 background-image로만 덧입히므로 빠져도 단색과 같다.
  // 유형명은 면 바깥의 텍스트다(배경이 차단돼도 보인다). 면 안에는 장식 오브젝트와 옅은 겹침 원만 둔다.
  return `<tr><td class="rl-pad" style="padding:24px 32px 0 32px;">
<p class="rl-kicker" style="margin:0 0 10px 0;font-family:${FONT};font-size:13px;line-height:18px;font-weight:700;color:${brand.light.deep};">${kicker}</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td class="rl-slot-face" bgcolor="${brand.light.strong}" style="background-color:${brand.light.strong};background-image:linear-gradient(135deg,${brand.light.strong} 0%,${brand.light.deep} 100%);border-radius:20px;padding:16px 24px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
<td width="44" height="44" class="rl-slot-obj" align="center" valign="middle" bgcolor="${brand.light.onStrong}" style="width:44px;height:44px;background-color:${brand.light.onStrong};border-radius:22px;font-family:${FONT};font-size:20px;line-height:44px;font-weight:700;color:${brand.light.strong};text-align:center;" aria-hidden="true">${glyph}</td>
<td>&nbsp;</td>
<td width="72" align="right" valign="middle" style="width:72px;" aria-hidden="true"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
<td width="30" height="30" class="rl-slot-decor" bgcolor="${brand.light.subtle}" style="width:30px;height:30px;background-color:${brand.light.subtle};border-radius:15px;font-size:0;line-height:0;">&nbsp;</td>
<td width="12">&nbsp;</td>
<td width="14" height="14" class="rl-slot-decor" bgcolor="${brand.light.subtle}" style="width:14px;height:14px;background-color:${brand.light.subtle};border-radius:7px;font-size:0;line-height:0;">&nbsp;</td>
</tr></table></td>
</tr></table>
</td></tr></table></td></tr>`;
}

function bodyHtml(text) {
  return `<tr><td class="rl-pad" style="padding:12px 32px 0 32px;"><p class="rl-body" style="margin:0;font-family:${FONT};font-size:15px;line-height:24px;font-weight:400;color:#4e5968;word-break:keep-all;">${meaningBreakHtml(text)}</p></td></tr>`;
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

function linkHtml(text, url) {
  return `<tr><td class="rl-pad" style="padding:16px 32px 0 32px;"><p class="rl-meta" style="margin:0;font-family:${FONT};font-size:13px;line-height:20px;color:#5b6673;word-break:keep-all;">${escapeHtml(text)}<br><a href="${escapeHtml(url)}" class="rl-link" style="color:#5b6673;word-break:break-all;text-decoration:underline;">${escapeHtml(url)}</a></p></td></tr>`;
}

function infoHtml(rows) {
  const items = rows
    .map(
      ([k, v]) => `<tr><td class="rl-line" style="padding:10px 0;border-top:1px solid #e5e8eb;font-family:${FONT};font-size:13px;line-height:20px;color:#5b6673;width:96px;vertical-align:top;">${escapeHtml(k)}</td><td class="rl-line rl-strong" style="padding:10px 0;border-top:1px solid #e5e8eb;font-family:${FONT};font-size:14px;line-height:20px;font-weight:600;color:#191f28;vertical-align:top;word-break:keep-all;">${escapeHtml(v)}</td></tr>`,
    )
    .join("");
  return `<tr><td class="rl-pad" style="padding:24px 32px 0 32px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${items}</table></td></tr>`;
}

function noticeHtml(text) {
  return `<tr><td class="rl-pad" style="padding:24px 32px 0 32px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td class="rl-inset" style="background-color:#f7f8fa;border-radius:12px;padding:14px 16px;font-family:${FONT};font-size:13px;line-height:20px;color:#4e5968;word-break:keep-all;">${meaningBreakHtml(text)}</td></tr></table></td></tr>`;
}

function metaHtml(text) {
  return `<tr><td class="rl-pad" style="padding:12px 32px 0 32px;"><p class="rl-meta" style="margin:0;font-family:${FONT};font-size:12px;line-height:18px;color:#5b6673;word-break:keep-all;">${escapeHtml(text)}</p></td></tr>`;
}

function footerHtml(serviceName, locale) {
  return `<tr><td class="rl-pad" style="padding:32px 32px 32px 32px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td class="rl-line" style="border-top:1px solid #e5e8eb;padding-top:16px;font-family:${FONT};font-size:12px;line-height:18px;color:#5b6673;word-break:keep-all;"><p class="rl-meta" style="margin:0;">${escapeHtml(FOOTER[locale](serviceName))}</p></td></tr></table></td></tr>`;
}

// 다크 모드 규칙. 밝은 inline 색을 @media (prefers-color-scheme: dark) 안에서 !important로 덮는다.
export function darkCss(brand, premium = false) {
  const d = brand.dark;
  const premiumRules = premium
    ? [
        `.rl-slot-face{background-color:${d.strong} !important;background-image:none !important;}`,
        `.rl-slot-obj{background-color:${d.onStrong} !important;color:${d.strong} !important;}`,
        `.rl-slot-decor{background-color:${d.subtle} !important;}`,
        `.rl-kicker{color:${d.deep} !important;}`,
      ]
    : [];
  return [
    ...premiumRules,
    `.rl-outer,.rl-page{background-color:#0f1114 !important;}`,
    `.rl-card{background-color:#1a1d21 !important;}`,
    `.rl-band-top{border-top-color:${d.strong} !important;}`,
    `.rl-symbol-bg{background-color:${d.strong} !important;}`,
    `.rl-symbol-dot{background-color:${d.onStrong} !important;}`,
    `.rl-brand-name,.rl-title,.rl-strong{color:#f2f4f6 !important;}`,
    `.rl-body{color:#d1d6db !important;}`,
    `.rl-meta,.rl-link{color:#98a2ad !important;}`,
    `.rl-line{border-top-color:#2a2f35 !important;color:#98a2ad !important;}`,
    `.rl-code-box{background-color:${d.subtle} !important;}`,
    `.rl-code{color:${d.deep} !important;}`,
    `.rl-inset{background-color:#22262b !important;color:#d1d6db !important;}`,
    `.rl-cta{background-color:${d.strong} !important;}`,
    `.rl-cta-a{background-color:${d.strong} !important;color:${d.onStrong} !important;}`,
  ].join("\n");
}

const RESPONSIVE_CSS = `@media only screen and (max-width:480px){.rl-pad{padding-left:24px !important;padding-right:24px !important;}.rl-title{font-size:20px !important;line-height:28px !important;}.rl-code{font-size:28px !important;letter-spacing:4px !important;}}`;

const PREMIUM_RESPONSIVE_CSS = `@media only screen and (max-width:480px){.rl-title-p{font-size:22px !important;line-height:30px !important;}}`;

function documentHtml({ lang, title, preheader, brand, bodyRows, premium = false }) {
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
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" class="rl-card rl-band-top" bgcolor="#ffffff" style="width:100%;max-width:600px;background-color:#ffffff;${premium ? "border-top:0;" : `border-top:4px solid ${brand.light.strong};`}border-left:0;border-right:0;border-bottom:0;border-radius:16px;overflow:hidden;">
${bodyRows}
</table>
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
        lines.push(b.text, "");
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
  const { subject, preheader, blocks } = composeContent(type, locale, v, serviceName);

  // 제목·preheader는 개행과 제어문자를 거부하고 길이 상한을 둔다.
  const subj = validateLine(subject, "subject", 120);
  const pre = validateLine(preheader, "preheader", 160);

  const rows = [headerHtml(brand, locale)];
  if (premium) rows.push(visualSlotHtml(brand, type, locale));
  for (const b of blocks) {
    switch (b.kind) {
      case "title":
        rows.push(titleHtml(b.text, premium));
        break;
      case "body":
        rows.push(bodyHtml(b.text));
        break;
      case "code":
        rows.push(codeHtml(b.label, b.code, brand));
        break;
      case "info":
        rows.push(infoHtml(b.rows));
        break;
      case "cta":
        rows.push(ctaHtml(b.label, b.url, brand));
        break;
      case "link":
        rows.push(linkHtml(b.text, b.url));
        break;
      case "notice":
        rows.push(noticeHtml(b.text));
        break;
      case "meta":
        rows.push(metaHtml(b.text));
        break;
    }
  }
  rows.push(footerHtml(serviceName, locale));

  const html = documentHtml({
    lang: locale,
    title: subj,
    preheader: pre,
    brand,
    bodyRows: rows.join("\n"),
    premium,
  });
  const text = blocksToText(blocks, serviceName, locale);
  return { subject: subj, preheader: pre, html, text };
}

export { BRANDS, TYPES, LOCALES };
