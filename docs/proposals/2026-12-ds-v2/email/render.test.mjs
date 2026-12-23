// node --test email/render.test.mjs  (의존성 0, 내장 node:test 사용)
import { test } from "node:test";
import assert from "node:assert/strict";
import { renderEmail, escapeHtml, validateHttpsUrl, validateLine, validateArtSrc, meaningBreakHtml, EmailTemplateError, BRANDS } from "./render.mjs";
import { PRODUCT_IDS } from "./brands.mjs";
import { renderLongCases, LONG_CASE_NAMES } from "./long-cases.mjs";

const CODE = "482913";
const resetVars = { loginId: "sample-user", codeLength: 6, code: CODE, expiresMinutes: 10 };
const connectVars = { appName: "Example AI", codeLength: 6, code: CODE, expiresMinutes: 5 };
const codeVars = { method: "code", codeLength: 6, code: CODE, expiresMinutes: 10, supportContact: "support@example.com" };

test("escaping: 텍스트와 속성 값에서 HTML 특수문자를 이스케이프한다", () => {
  assert.equal(escapeHtml(`<script>"'&`), "&lt;script&gt;&quot;&#39;&amp;");
  const r = renderEmail({ product: "devai", type: "notice", locale: "ko", vars: { title: "<script>alert(1)</script>", body: `a "b" & c's` } });
  assert.ok(!r.html.includes("<script>alert"), "script 태그가 그대로 나오면 안 됨");
  assert.ok(r.html.includes("&lt;script&gt;alert(1)&lt;/script&gt;"));
  assert.ok(r.html.includes("a &quot;b&quot;") && r.html.includes("&amp; c&#39;s"), "속성·텍스트 escaping 유지");
});

test("URL 거부: javascript:, data:, http:, 자격증명, 따옴표, 공백, 제어문자", () => {
  const bad = [
    "javascript:alert(1)",
    "data:text/html,<b>x</b>",
    "http://example.com/x",
    "https://user:pw@example.com/",
    'https://example.com/"onclick=',
    "https://example.com/ a",
    "https://example.com/\u0007",
    "https://example.com/'x",
    "not a url",
  ];
  for (const u of bad) assert.throws(() => validateHttpsUrl(u, "verifyUrl"), EmailTemplateError, u);
});

test("URL 허용: https 정상 URL, 허용 호스트 목록, 토큰 fragment 요구", () => {
  assert.equal(validateHttpsUrl("https://example.com/verify?x=1", "verifyUrl"), "https://example.com/verify?x=1");
  assert.throws(() => validateHttpsUrl("https://evil.example.net/", "verifyUrl", { allowedHosts: ["example.com"] }), EmailTemplateError);
  assert.equal(validateHttpsUrl("https://example.com/invite#t=abc_DEF-1", "inviteUrl", { fragment: "#t=" }).length > 0, true);
  assert.throws(() => validateHttpsUrl("https://example.com/invite", "inviteUrl", { fragment: "#t=" }), EmailTemplateError);
});

test("제목·preheader CRLF injection 거부", () => {
  assert.throws(() => renderEmail({ product: "devai", type: "notice", locale: "ko", vars: { title: "안녕\r\nBcc: a@example.com", body: "본문" } }), EmailTemplateError);
  assert.throws(() => renderEmail({ product: "devai", type: "notice", locale: "ko", vars: { title: "제목", body: "줄\n바꿈" } }), EmailTemplateError);
  assert.throws(() => renderEmail({ product: "devai", type: "notice", locale: "ko", vars: { title: "a\u2028b", body: "본문" } }), EmailTemplateError);
});

test("필수 변수 누락: 명확한 오류, 오류 메시지에 인증번호 값이 없다", () => {
  let err;
  try {
    renderEmail({ product: "carelog", type: "verify", locale: "ko", vars: { method: "code", codeLength: 6, expiresMinutes: 10 } });
  } catch (e) {
    err = e;
  }
  assert.ok(err instanceof EmailTemplateError);
  assert.match(err.message, /code/);
  assert.ok(!err.message.includes(CODE));
  // 코드 값이 들어왔지만 길이가 다르면 값 없이 실패
  try {
    renderEmail({ product: "carelog", type: "verify", locale: "ko", vars: { ...codeVars, code: "12345" } });
    assert.fail("길이 불일치가 통과하면 안 됨");
  } catch (e) {
    assert.ok(e instanceof EmailTemplateError);
    assert.ok(e.message.startsWith("code:"), `오류가 code 필드에서 나야 함: ${e.message}`);
    assert.ok(!e.message.includes("12345"));
  }
});

test("빈 값을 조용히 채우지 않는다 (필수 공백)", () => {
  assert.throws(() => renderEmail({ product: "devai", type: "beta-invite", locale: "ko", vars: { inviteUrl: "https://example.com/i#t=ab", expiresHours: 24, supportContact: "   " } }), EmailTemplateError);
});

test("text에 code와 유효시간이 포함된다, HTML에도 코드가 있다", () => {
  const r = renderEmail({ product: "carelog", type: "verify", locale: "ko", vars: codeVars });
  assert.ok(r.text.includes(CODE));
  assert.ok(r.text.includes("10분"));
  assert.ok(r.html.includes(CODE));
  const en = renderEmail({ product: "finance", type: "verify", locale: "en", vars: codeVars });
  assert.ok(en.text.includes(CODE) && en.text.includes("10 minutes"));
});

test("링크 변형: CTA와 plain text 링크가 같은 https URL을 쓴다", () => {
  const url = "https://example.com/verify?t=abc123";
  const r = renderEmail({ product: "devai", type: "verify", locale: "ko", vars: { method: "link", verifyUrl: url, expiresMinutes: 30 } });
  assert.ok(r.html.includes(`href="${url}"`));
  assert.ok(r.text.includes(url));
  assert.ok(r.html.includes("<!--[if mso]><v:roundrect"), "Outlook VML 포함");
});

test("console 호출 0건 (spy)", async () => {
  const calls = [];
  const methods = ["log", "info", "warn", "error", "debug", "trace"];
  const orig = {};
  for (const m of methods) {
    orig[m] = console[m];
    console[m] = (...a) => calls.push([m, a]);
  }
  try {
    for (const p of PRODUCT_IDS) renderEmail({ product: p, type: "verify", locale: "ko", vars: codeVars });
    assert.throws(() => renderEmail({ product: "devai", type: "verify", locale: "ko", vars: { ...codeVars, code: "" } }));
  } finally {
    for (const m of methods) console[m] = orig[m];
  }
  assert.equal(calls.length, 0);
});

test("15개 이상 조합 렌더 성공: 제품 3 × 유형 8 변형 × ko/en", () => {
  const vars = {
    "verify-code": { type: "verify", vars: codeVars },
    "verify-link": { type: "verify", vars: { method: "link", verifyUrl: "https://example.com/v?x=1", expiresMinutes: 10 } },
    welcome: { type: "welcome", vars: { displayName: "테스터" } },
    "beta-invite": { type: "beta-invite", vars: { inviteUrl: "https://example.com/i#t=abc", expiresHours: 72, supportContact: "support@example.com" } },
    "security-alert": { type: "security-alert", vars: { eventTime: "2026-12-21 09:00", deviceName: "Example Browser on Linux", locationText: "서울" } },
    notice: { type: "notice", vars: { title: "예약이 내일 오전 9시예요", body: "잊지 않도록 미리 확인해 보세요.", ctaLabel: "확인하기", ctaUrl: "https://example.com/n" } },
    "password-reset": { type: "password-reset", vars: resetVars },
    "connect-code": { type: "connect-code", vars: connectVars },
  };
  let n = 0;
  for (const p of PRODUCT_IDS)
    for (const [, spec] of Object.entries(vars))
      for (const locale of ["ko", "en"]) {
        const r = renderEmail({ product: p, type: spec.type ?? "x", locale, vars: spec.vars ?? spec });
        assert.ok(r.html.startsWith("<!doctype html>") && r.text.length > 0 && r.subject && r.preheader);
        n += 1;
      }
  assert.equal(n, 48);
});

test("다크 모드 CSS는 head 스타일에만 있고 본문 style 블록은 없다", () => {
  const r = renderEmail({ product: "carelog", type: "verify", locale: "ko", vars: codeVars });
  const headEnd = r.html.indexOf("</head>");
  assert.ok(r.html.indexOf("prefers-color-scheme: dark") < headEnd);
  assert.equal((r.html.match(/<style/g) || []).length, 1);
  assert.ok(!/<script/i.test(r.html));
});

test("알 수 없는 제품·유형·언어는 거부", () => {
  assert.throws(() => renderEmail({ product: "unknown", type: "notice", locale: "ko", vars: {} }), EmailTemplateError);
  assert.throws(() => renderEmail({ product: "devai", type: "nope", locale: "ko", vars: {} }), EmailTemplateError);
  assert.throws(() => renderEmail({ product: "devai", type: "notice", locale: "jp", vars: {} }), EmailTemplateError);
});

test("의미 단위 줄바꿈: 문장 끝 두 단어를 nowrap으로 묶고 escaping을 유지한다", () => {
  const h = meaningBreakHtml("인증번호는 다른 사람에게 알려주지 마세요.");
  assert.ok(h.includes('<span style="white-space:nowrap;">알려주지 마세요.</span>'));
  assert.equal(meaningBreakHtml("<b>x</b> y z"), '&lt;b&gt;x&lt;/b&gt; <span style="white-space:nowrap;">y z</span>');
  const two = meaningBreakHtml("짧은 문장.");
  assert.equal(two, "짧은 문장.");
});

test("URL 정규화: 검증 URL = 출력 URL (스킴·호스트 대소문자는 파싱 결과로 통일된다)", () => {
  assert.equal(validateHttpsUrl("HTTPS://EXAMPLE.com/a?x=1", "verifyUrl"), "https://example.com/a?x=1");
  const r = renderEmail({ product: "devai", type: "verify", locale: "ko", vars: { method: "link", verifyUrl: "HTTPS://Example.com/verify?t=abc", expiresMinutes: 30 } });
  assert.ok(!r.html.includes("HTTPS://") && !r.html.includes("Example.com"), "원본 대소문자가 출력되면 안 됨");
  assert.ok(r.html.includes('href="https://example.com/verify?t=abc"'));
  assert.ok(r.text.includes("https://example.com/verify?t=abc"));
});

test("URL 거부: https: 뒤 슬래시 누락·3슬래시·자격증명 위치 변형은 원본 문자열 그대로 통과하지 못한다", () => {
  for (const u of ["https:evil.com", "https:///evil.com", "https:/evil.com", "https://@evil.com", "https://?x=1", "https://#t=1"]) {
    assert.throws(() => validateHttpsUrl(u, "verifyUrl"), EmailTemplateError, u);
    assert.throws(() => renderEmail({ product: "devai", type: "verify", locale: "ko", vars: { method: "link", verifyUrl: u, expiresMinutes: 30 } }), EmailTemplateError, u);
  }
});

test("fragment 토큰 검사는 파싱된 hash로 한다 (#t=가 본문 조각 안에 섞이면 거부)", () => {
  assert.throws(() => validateHttpsUrl("https://example.com/invite?a=1#z#t=abc", "inviteUrl", { fragment: "#t=" }), EmailTemplateError);
  assert.equal(validateHttpsUrl("https://example.com/invite#t=abc", "inviteUrl", { fragment: "#t=" }), "https://example.com/invite#t=abc");
});

test("교차 출력: HTML CTA href, mso VML href, 대체 링크 텍스트, text 파트가 같은 값이다", () => {
  // 입력은 대소문자가 섞인 원본이다. 출력은 모두 검증된 정규화 값(url.href)이어야 한다.
  const raw = "HTTPS://Example.com/verify?t=abc123&x=1";
  const url = "https://example.com/verify?t=abc123&x=1";
  const esc = "https://example.com/verify?t=abc123&amp;x=1";
  const r = renderEmail({ product: "devai", type: "verify", locale: "ko", vars: { method: "link", verifyUrl: raw, expiresMinutes: 30 } });
  assert.ok(r.html.includes(`<!--[if mso]><v:roundrect`) && r.html.includes(`href="${esc}"`), "mso VML href 확인");
  assert.ok(r.html.includes(`<a class="rl-cta-a" href="${esc}"`), "CTA href 확인");
  assert.ok(r.html.includes(`<a href="${esc}" class="rl-link"`), "대체 링크 href 확인");
  assert.ok(r.html.includes(`<br><a href="${esc}" class="rl-link" style="color:#5b6673;word-break:break-all;text-decoration:underline;">${esc}</a>`), "대체 링크 텍스트 확인");
  assert.ok(r.text.includes(url), "text 파트 확인");
  // 출력된 URL 어디에도 검증 전 원본 값이 섞이지 않는다
  assert.equal(r.html.includes(raw) || r.text.includes(raw), false, "검증 전 원본 값이 출력되면 안 됨");
});

test("비가시·방향 제어 문자: 제목·본문·URL에서 거부하고 오류 메시지에 값을 넣지 않는다", () => {
  const chars = ["\u200B", "\u200E", "\u200F", "\u202A", "\u202E", "\u2060", "\u2064", "\u2066", "\u2069", "\uFEFF"];
  for (const ch of chars) {
    for (const [field, value] of [["title", `안녕${ch}세요`], ["title", `${ch}안녕`], ["body", `본문${ch}입니다`]]) {
      const vars = { title: "제목", body: "본문", ...{ [field]: value } };
      let err;
      try {
        renderEmail({ product: "devai", type: "notice", locale: "ko", vars });
      } catch (e) {
        err = e;
      }
      assert.ok(err instanceof EmailTemplateError, `${field}에 U+${ch.codePointAt(0).toString(16)} 허용됨`);
      assert.ok(!err.message.includes(ch), "오류 메시지에 제어 문자 값이 있으면 안 됨");
    }
    assert.throws(() => validateHttpsUrl(`https://example.com/a${ch}b`, "verifyUrl"), EmailTemplateError);
    assert.throws(() => validateLine(`값${ch}`, "title", 80), EmailTemplateError);
  }
});

test("비가시 문자 거부는 preheader·subject 경로에도 적용된다 (본문 변수에서 preheader로 흘러감)", () => {
  // notice는 preheader = body 앞 120자 안의 문장, subject = title이므로 두 변수 모두 같은 검사를 거친다.
  assert.throws(() => renderEmail({ product: "finance", type: "notice", locale: "en", vars: { title: "Hi\u202Ethere", body: "본문" } }), EmailTemplateError);
  assert.throws(() => renderEmail({ product: "finance", type: "notice", locale: "en", vars: { title: "제목", body: "Body\u2067text" } }), EmailTemplateError);
});

test("긴 값 측정 케이스는 한 정의(long-cases.mjs)에서 만들고 서비스명을 원래대로 되돌린다", () => {
  const saved = BRANDS.carelog.serviceName.ko;
  const out = renderLongCases();
  assert.deepEqual(Object.keys(out).sort(), [...LONG_CASE_NAMES].sort());
  assert.ok(out["carelog-long-security-ko"].includes("케어로그 통합 임상 기록 관리 플랫폼 프리미엄"));
  assert.ok(out["carelog-long-code-ko"].includes("AB12CD34"));
  assert.equal(BRANDS.carelog.serviceName.ko, saved, "호출 뒤 서비스명이 원래 값이어야 함");
  assert.equal(renderLongCases()["carelog-long-code-ko"], out["carelog-long-code-ko"], "같은 입력이면 같은 바이트");
});

// premium variant. 기본값(minimal)과 계약은 같고, 시각 층만 다르다.
test("variant 기본값은 minimal이고 명시한 minimal과 출력이 같다", () => {
  const base = { product: "finance", type: "verify", locale: "ko", vars: codeVars };
  const a = renderEmail(base);
  const b = renderEmail({ ...base, options: { variant: "minimal" } });
  assert.equal(a.html, b.html);
  assert.equal(a.text, b.text);
});

test("premium: 알 수 없는 variant는 거부한다", () => {
  assert.throws(() => renderEmail({ product: "devai", type: "notice", locale: "ko", vars: { title: "제목", body: "본문" }, options: { variant: "fancy" } }), EmailTemplateError);
});

test("premium: 제목·본문·plain text는 minimal과 같고 HTML 시각 층만 다르다", () => {
  for (const product of PRODUCT_IDS) for (const locale of ["ko", "en"]) {
    const base = { product, type: "verify", locale, vars: codeVars };
    const min = renderEmail(base);
    const pre = renderEmail({ ...base, options: { variant: "premium" } });
    assert.equal(pre.subject, min.subject);
    assert.equal(pre.preheader, min.preheader);
    assert.equal(pre.text, min.text, "Plain Text는 같은 정보를 담는다");
    assert.notEqual(pre.html, min.html);
    assert.ok(pre.html.includes(`>${CODE}<`) || pre.html.includes(CODE), "인증번호는 텍스트로 남는다");
    assert.ok(pre.html.includes("rl-face-p"), "premium 인증번호 면 포함");
    assert.ok(!pre.html.includes("rl-slot-"), "Visual Slot(색 띠·글리프)은 제거됨");
  }
});

// Visual Slot(색 띠·원형 글리프)은 Owner 불승인으로 제거했다. 그래픽 없이도 서비스명·제목 텍스트가 남는다.
test("premium: 그래픽이 없어도 서비스명과 제목이 텍스트로 남고 글리프 장식은 없다", () => {
  const r = renderEmail({ product: "carelog", type: "welcome", locale: "ko", vars: { displayName: "테스터" }, options: { variant: "premium" } });
  assert.ok(!/aria-hidden="true">✦</.test(r.html), "글리프 장식 제거");
  assert.ok(r.html.includes("Carelog"));
  assert.ok(r.html.includes("<h1"), "제목은 h1 텍스트");
});

// 계약 좁힘(개선): 이전 "premium에 img 0개"는 "artSrc가 없으면 img 0개"로 좁힌다. 이유: Owner가 그래픽 행을 승인한 범위다.
test("premium: artSrc가 없으면 이미지·외부 자원·script가 없고, style 블록은 하나", () => {
  for (const type of ["verify", "welcome", "beta-invite"]) {
    const vars = type === "verify" ? codeVars : type === "welcome" ? { displayName: "테스터" } : { inviteUrl: "https://example.com/i#t=abc", expiresHours: 72, supportContact: "support@example.com" };
    const r = renderEmail({ product: "devai", type, locale: "ko", vars, options: { variant: "premium" } });
    assert.ok(!/<img/i.test(r.html) && !/<script/i.test(r.html) && !/url\(/i.test(r.html) && !/@import/i.test(r.html));
    assert.equal((r.html.match(/<style/g) || []).length, 1);
    assert.ok(!/<link\b/i.test(r.html));
  }
});

test("premium: 필수값·URL 계약은 minimal과 같이 적용된다", () => {
  assert.throws(() => renderEmail({ product: "devai", type: "verify", locale: "ko", vars: { ...codeVars, code: "12345" }, options: { variant: "premium" } }), EmailTemplateError);
  assert.throws(() => renderEmail({ product: "devai", type: "verify", locale: "ko", vars: { method: "link", verifyUrl: "javascript:alert(1)", expiresMinutes: 30 }, options: { variant: "premium" } }), EmailTemplateError);
});

test("premium: 다크 규칙은 head에만 있고 premium 규칙이 포함된다", () => {
  const r = renderEmail({ product: "finance", type: "verify", locale: "ko", vars: codeVars, options: { variant: "premium" } });
  const headEnd = r.html.indexOf("</head>");
  assert.ok(r.html.indexOf(".rl-face-p") < headEnd && r.html.indexOf(".rl-face-p") > 0);
});

// 인증번호 면은 단색(bgcolor 포함)이다. 그라디언트는 쓰지 않는다(이전 Visual Slot 계약은 제거됨).
test("premium: 인증번호 면은 단색 bgcolor를 가지고 그라디언트를 쓰지 않는다", () => {
  for (const product of PRODUCT_IDS) {
    const r = renderEmail({ product, type: "verify", locale: "ko", vars: codeVars, options: { variant: "premium" } });
    const face = r.html.match(/<td [^>]*class="rl-face-p"[^>]*>/)[0];
    assert.match(face, /bgcolor="#[0-9a-f]{6}"/i, "bgcolor 필요");
    assert.ok(!/linear-gradient/.test(r.html), "premium 본문에 그라디언트 없음");
  }
});

test("premium: 상단 4px 브랜드 띠를 없애고 minimal은 유지한다", () => {
  const base = { product: "finance", type: "welcome", locale: "ko", vars: { displayName: "홍길동" } };
  assert.ok(renderEmail(base).html.includes("border-top:4px solid #1d64d8"));
  const pre = renderEmail({ ...base, options: { variant: "premium" } }).html;
  assert.ok(!pre.includes("border-top:4px solid"), "premium 카드에 4px 띠가 남으면 안 됨");
  assert.ok(pre.includes("border-top:0;"));
});

test("premium 제목: 끝 3어절을 nowrap으로 묶어 '오신 / 것을 환영해요' 분리를 막는다", () => {
  const r = renderEmail({ product: "finance", type: "welcome", locale: "ko", vars: { displayName: "홍길동" }, options: { variant: "premium" } });
  assert.ok(r.html.includes('<span style="white-space:nowrap;">오신 것을 환영해요</span>'));
  const min = renderEmail({ product: "finance", type: "welcome", locale: "ko", vars: { displayName: "홍길동" } });
  assert.ok(!min.html.includes("오신 것을 환영해요</span>"), "minimal 제목 묶음은 기존 2어절 규칙을 유지");
});

// 숨은 문자 범위 확장 (후속). Default_Ignorable_Code_Point + 누락된 U+FFF9–FFFB를 거부한다.
test("숨은 문자 확장: U+061C·U+00AD·U+034F·U+3164·U+180E·U+FFF9–FFFB·태그 문자(U+E0001)를 거부한다", () => {
  const chars = ["\u061C", "\u00AD", "\u034F", "\u115F", "\u3164", "\u180E", "\uFFF9", "\uFFFB", "\u{E0001}", "\u{E0041}"];
  for (const ch of chars) {
    const cp = ch.codePointAt(0).toString(16).toUpperCase();
    for (const [field, value] of [["title", `안녕${ch}세요`], ["body", `본문${ch}입니다`]]) {
      let err;
      try {
        renderEmail({ product: "devai", type: "notice", locale: "ko", vars: { title: "제목", body: "본문", [field]: value } });
      } catch (e) {
        err = e;
      }
      assert.ok(err instanceof EmailTemplateError, `${field}에 U+${cp} 허용됨`);
      assert.ok(!err.message.includes(ch), "오류 메시지에 문자 값이 있으면 안 됨");
    }
    assert.throws(() => validateHttpsUrl(`https://example.com/a${ch}b`, "verifyUrl"), EmailTemplateError, `URL에 U+${cp} 허용됨`);
  }
});

test("숨은 문자 확장: 정상 한국어·영어 문구와 문장부호는 거부하지 않는다", () => {
  const ok = renderEmail({ product: "finance", type: "notice", locale: "ko", vars: { title: "예약이 내일 오전 9시예요", body: "잊지 않도록 미리 확인해 보세요. 궁금한 점은 support@example.com 으로 알려 주세요." } });
  assert.ok(ok.html.includes("예약이"));
  const en = renderEmail({ product: "finance", type: "notice", locale: "en", vars: { title: "Your visit is tomorrow (9 AM)", body: "Please review the details, then reply if anything looks wrong." } });
  assert.ok(en.text.includes("Please review"));
});

// 포트 제한 (후속). 기본 443만 허용한다. URL 파서가 :443을 정규화하므로 :443은 통과하고 그 밖의 포트는 거부한다.
test("포트 제한: 443 이외의 명시 포트는 거부하고 기본 포트는 정규화해 허용한다", () => {
  for (const u of ["https://a.com:8443/x", "https://a.com:80/x", "https://a.com:444/", "https://a.com:0/"]) {
    assert.throws(() => validateHttpsUrl(u, "verifyUrl"), EmailTemplateError, u);
    assert.throws(() => renderEmail({ product: "devai", type: "verify", locale: "ko", vars: { method: "link", verifyUrl: u, expiresMinutes: 30 } }), EmailTemplateError, u);
  }
  assert.equal(validateHttpsUrl("https://a.com:443/x", "verifyUrl"), "https://a.com/x");
  assert.equal(validateHttpsUrl("https://a.com/x", "verifyUrl"), "https://a.com/x");
});

test("긴 이름 회귀: 공백 없는 40자 displayName 제목은 overflow-wrap:anywhere로 줄바꿈 가능하다 (minimal·premium)", () => {
  const out = renderLongCases();
  const name = "MaximilianusBartholomewFerdinandusQ1234567".slice(0, 40);
  assert.equal(name.length, 40);
  for (const key of ["carelog-long-welcome-en-minimal", "carelog-long-welcome-en-premium"]) {
    assert.ok(out[key].includes(name), `${key}: 긴 이름이 그대로 렌더돼야 함`);
    const h1 = out[key].match(/<h1 [^>]*>/)[0];
    assert.match(h1, /overflow-wrap:anywhere/, `${key}: 제목 h1에 overflow-wrap:anywhere 필요`);
  }
});

test("긴 토큰: 꼬리 2어절에 20자 넘는 단어가 있으면 nowrap으로 묶지 않아 제목이 줄바꿈될 수 있다", () => {
  // nowrap span 안의 글자는 overflow-wrap으로도 깨지지 않으므로, 긴 단어를 묶으면 넘침이 그대로 남는다.
  const long = "MaximilianusBartholomewFerdinandus";
  assert.equal(meaningBreakHtml(`Welcome to Carelog, ${long}`), `Welcome to Carelog, ${long}`);
  assert.ok(meaningBreakHtml("인증번호는 다른 사람에게 알려주지 마세요.").includes('<span style="white-space:nowrap;">알려주지 마세요.</span>'), "일반 단어는 기존대로 묶는다");
});

// Variation Selector 정책 (후속). VS16(U+FE00–FE0F, 이모지 표시 선택자)은 허용하고,
// U+E0100–E01EF(VS17–256)는 숨은 데이터를 실을 수 있어 계속 거부한다.
test("Variation Selector: 이모지 표시 선택자 U+FE0F가 든 displayName은 통과하고, U+E0101은 거부한다", () => {
  const r = renderEmail({ product: "carelog", type: "welcome", locale: "ko", vars: { displayName: "지은\u2764\uFE0F" } });
  assert.ok(r.html.includes("지은\u2764\uFE0F"), "❤️ 이모지가 그대로 렌더돼야 함");
  assert.ok(r.text.includes("지은\u2764\uFE0F"));
  assert.throws(() => renderEmail({ product: "carelog", type: "welcome", locale: "ko", vars: { displayName: "지은\u{E0101}" } }), EmailTemplateError);
  assert.throws(() => validateLine("값\u{E0101}", "title", 80), EmailTemplateError);
});

// 선택자 운반 방지 (MINOR). 단일 선택자만 허용한다. 연속 선택자와 글자 없이 앞에 오는 선택자는
// 문자당 여러 비트를 실을 수 있어 거부한다.
test("선택자: 연속 선택자는 validateLine·URL·렌더 모두 거부한다", () => {
  const run = "\uFE00\uFE01\uFE0E\uFE0F".repeat(20);
  assert.throws(() => validateLine(`Jieun${run}`, "displayName", 400), EmailTemplateError);
  assert.throws(() => validateHttpsUrl(`https://a.com/x\uFE00\uFE01`, "verifyUrl"), EmailTemplateError);
  assert.throws(() => renderEmail({ product: "carelog", type: "welcome", locale: "ko", vars: { displayName: `지은${run}` } }), EmailTemplateError);
});

test("선택자: 글자 없이 맨 앞이나 공백 뒤에 오는 선택자는 거부한다", () => {
  assert.throws(() => renderEmail({ product: "carelog", type: "welcome", locale: "ko", vars: { displayName: "\uFE0F지은" } }), EmailTemplateError);
  assert.throws(() => renderEmail({ product: "carelog", type: "welcome", locale: "ko", vars: { displayName: "지은 \uFE0F" } }), EmailTemplateError);
});

test("선택자: 단일 선택자가 글자·기호 뒤에 붙은 정상 이모지 4종은 통과한다", () => {
  for (const name of ["지은\u2764\uFE0F", "\u{1F1F0}\u{1F1F7}", "1\uFE0F\u20E3", "\u263A\uFE0E"]) {
    const r = renderEmail({ product: "carelog", type: "welcome", locale: "ko", vars: { displayName: name } });
    assert.ok(r.html.includes(name), `${name} 가 그대로 렌더돼야 함`);
  }
});

// ---------- premium 그래픽 원본 artSrc (개선) ----------
// 허용: cid:<이름> 또는 허용 호스트의 https URL. 그 밖은 모두 거부한다. 오류 메시지에는 값을 넣지 않는다.
const ART_OK_OPTS = { variant: "premium", artSrc: "cid:devai-verify" };
test("artSrc 허용: cid 이름과 허용 호스트의 https URL", () => {
  assert.equal(validateArtSrc("cid:devai-verify"), "cid:devai-verify");
  assert.equal(validateArtSrc("cid:a.b_c-1"), "cid:a.b_c-1");
  assert.equal(validateArtSrc("https://img.example.com/a.png", ["img.example.com"]), "https://img.example.com/a.png");
  const r = renderEmail({ product: "devai", type: "verify", locale: "ko", vars: codeVars, options: { variant: "premium", artSrc: "https://example.com/a.png", allowedHosts: ["example.com"] } });
  assert.ok(r.html.includes('src="https://example.com/a.png"'));
});

test("artSrc 거부: data·http·javascript·상대경로·공백·따옴표·선행 공백·허용 호스트 밖·잘못된 cid", () => {
  const bad = [
    "data:image/png;base64,AAAA", "javascript:alert(1)", "http://example.com/a.png", "relative.png", "../a.png", "/a.png",
    " https://example.com/a.png", "https://example.com/a.png ", 'https://example.com/a".png', "https://example.com/a'.png",
    'cid:a"onerror="x', "cid:", "cid:../x", "cid:a b", "cid:" + "a".repeat(65), "https://evil.example.net/a.png", "", 42,
  ];
  for (const a of bad) {
    assert.throws(() => renderEmail({ product: "devai", type: "verify", locale: "ko", vars: codeVars, options: { variant: "premium", artSrc: a, allowedHosts: ["example.com"] } }), EmailTemplateError, String(a));
  }
});

test("artSrc 거부 메시지에 값(URL·cid 내용)을 넣지 않는다", () => {
  try {
    renderEmail({ product: "devai", type: "verify", locale: "ko", vars: codeVars, options: { variant: "premium", artSrc: "data:image/png;base64,SECRETVALUE" } });
    assert.fail("통과하면 안 됨");
  } catch (e) {
    assert.ok(e instanceof EmailTemplateError);
    assert.ok(!e.message.includes("SECRETVALUE"));
  }
});

test("artSrc가 없으면 <img>가 0개이고 코드·CTA·문구가 텍스트로 있다", () => {
  const cases = [
    { type: "verify", vars: { method: "link", verifyUrl: "https://example.com/v", expiresMinutes: 30 }, text: "이메일 인증하기" },
    { type: "verify", vars: codeVars, text: CODE },
    { type: "welcome", vars: { displayName: "홍길동", ctaUrl: "https://example.com/start" }, text: "홍길동" },
    { type: "beta-invite", vars: { inviteUrl: "https://example.com/i#t=abc", expiresHours: 72, supportContact: "support@example.com" }, text: "https://example.com/i#t=abc" },
  ];
  for (const c of cases) {
    const r = renderEmail({ product: "carelog", type: c.type, locale: "ko", vars: c.vars, options: { variant: "premium" } });
    assert.equal((r.html.match(/<img/gi) || []).length, 0, c.type);
    assert.ok(r.html.includes(c.text), `${c.type} 본문 텍스트 존재`);
  }
});

test("artSrc가 있으면 그래픽 한 개이고 alt가 비어 있으며 인증번호·CTA는 텍스트로 남는다", () => {
  const verifyLink = renderEmail({ product: "devai", type: "verify", locale: "ko", vars: { method: "link", verifyUrl: "https://example.com/v", expiresMinutes: 30 }, options: ART_OK_OPTS });
  assert.equal((verifyLink.html.match(/<img/g) || []).length, 1);
  assert.match(verifyLink.html, /<img class="rl-art-img" src="cid:devai-verify" width="600" alt=""/);
  assert.ok(verifyLink.html.includes("이메일 인증하기") && verifyLink.html.includes("https://example.com/v"));
  const verifyCode = renderEmail({ product: "devai", type: "verify", locale: "ko", vars: codeVars, options: ART_OK_OPTS });
  assert.ok(verifyCode.html.includes(`>${CODE}<`), "인증번호는 텍스트 셀");
  assert.ok(verifyCode.text.includes(CODE));
});


test("artSrc는 minimal에서 거부한다", () => {
  assert.throws(() => renderEmail({ product: "devai", type: "verify", locale: "ko", vars: codeVars, options: { artSrc: "cid:devai-verify" } }), EmailTemplateError);
  assert.throws(() => renderEmail({ product: "devai", type: "verify", locale: "ko", vars: codeVars, options: { variant: "minimal", artSrc: "cid:devai-verify" } }), EmailTemplateError);
});

test("artSrc는 security-alert·notice에서 검증한 뒤 무시한다 (그래픽 유형 아님)", () => {
  const r = renderEmail({ product: "devai", type: "notice", locale: "ko", vars: { title: "제목", body: "본문" }, options: { variant: "premium", artSrc: "cid:devai-notice" } });
  assert.equal((r.html.match(/<img/g) || []).length, 0);
  assert.throws(() => renderEmail({ product: "devai", type: "notice", locale: "ko", vars: { title: "제목", body: "본문" }, options: { variant: "premium", artSrc: "javascript:x" } }), EmailTemplateError);
});

test("premium 그래픽 행: 외부 스크립트·이벤트 속성이 없다", () => {
  const r = renderEmail({ product: "finance", type: "beta-invite", locale: "ko", vars: { inviteUrl: "https://example.com/i#t=abc", expiresHours: 72, supportContact: "support@example.com" }, options: ART_OK_OPTS });
  assert.ok(!/<script/i.test(r.html) && !/\son[a-z]+=/i.test(r.html));
});

// 긴 인증번호 경계(5차): 7자까지는 기본 크기, 8자부터 .rl-code-long. 모바일에서 넘치면 줄바꿈 대비(.rl-code-p white-space normal).
test("premium 긴 코드 경계: 7자는 기본 크기, 8자부터 rl-code-long이고 모바일 줄바꿈 대비가 있다", () => {
  const render = (code) => renderEmail({ product: "finance", type: "verify", locale: "ko", vars: { method: "code", codeLength: code.length, code, expiresMinutes: 10 }, options: { variant: "premium" } }).html;
  assert.ok(!/class="rl-code rl-code-p rl-code-long"/.test(render("ABCDEFG")), "7자는 기본 크기");
  assert.ok(/class="rl-code rl-code-p rl-code-long"/.test(render("ABCDEFGH")), "8자부터 긴 코드 클래스");
  assert.ok(/\.rl-code-p\{white-space:normal !important;word-break:break-all;\}/.test(render("482913")), "모바일 줄바꿈 대비 규칙");
});

test("다크 모드: 정보 행의 값(rl-line + rl-strong)은 라벨 색이 아니라 강조 색을 쓴다", () => {
  const r = renderEmail({ product: "devai", type: "verify", locale: "ko", vars: codeVars });
  assert.ok(r.html.includes('class="rl-line rl-strong"'), "값 칸에 두 클래스가 붙어야 함");
  const dark = r.html.slice(r.html.indexOf("prefers-color-scheme: dark"));
  const iLine = dark.indexOf(".rl-line{border-top-color:");
  const iStrong = dark.indexOf(".rl-line.rl-strong{color:#f2f4f6 !important;}");
  assert.ok(iLine >= 0 && iStrong > iLine, "강조 규칙이 rl-line 규칙 뒤에 있어야 이긴다");
});

// 실제 발송 전 보완: 이미지 차단 시 빈 색 배너가 남지 않도록 셀 배경·고정 높이를 두지 않는다.
test("차단 시 붕괴: 그래픽 셀은 bgcolor·배경색·고정 높이가 없고 img는 height 속성이 없다", () => {
  for (const product of PRODUCT_IDS) {
    const r = renderEmail({ product, type: "welcome", locale: "ko", vars: { displayName: "테스터" }, options: { variant: "premium", artSrc: `cid:${product}-welcome` } });
    const cell = r.html.match(/<td class="rl-art"[^>]*>/)?.[0];
    assert.ok(cell, "rl-art 셀 존재");
    assert.doesNotMatch(cell, /bgcolor=|background/i, `${product} 셀에 배경색이 없어야 한다`);
    const img = r.html.match(/<img class="rl-art-img"[^>]*>/)?.[0];
    assert.ok(img, "rl-art-img 존재");
    assert.doesNotMatch(img, /\sheight="/, `${product} img에 height 속성이 없어야 한다`);
    assert.doesNotMatch(img, /height:\s*\d+px/, `${product} img에 고정 px 높이가 없어야 한다`);
    assert.match(img, /\swidth="600"/, "Outlook용 width는 유지");
    assert.match(img, /\salt=""/, "장식 이미지는 alt 빈 값");
  }
});

// 실제 발송 전 보완: 베타 초대 본문의 '아래 …' 지시가 실제 버튼·Plain Text 링크와 맞아야 한다.
test("베타 초대: HTML은 '아래 버튼'(ko)·'Use the button below'(en)을 쓰고, 버튼 라벨과 일치한다", () => {
  // 문장 꼬리는 nowrap span으로 감싸므로 태그를 걷어낸 본문으로 비교한다.
  const flat = (h) => h.replace(/<[^>]+>/g, "");
  const ko = renderEmail({ product: "finance", type: "beta-invite", locale: "ko", vars: { inviteUrl: "https://example.com/i#t=abc", expiresHours: 72, supportContact: "support@example.com" } });
  assert.ok(flat(ko.html).includes("아래 버튼을 눌러 가입을 이어서 진행해 주세요."), "ko 버튼 문구");
  assert.ok(!flat(ko.html).includes("아래 링크에서"), "ko HTML에 링크 문구 없음");
  assert.ok(flat(ko.html).includes("가입 이어가기"), "ko 버튼 라벨");
  const en = renderEmail({ product: "finance", type: "beta-invite", locale: "en", vars: { inviteUrl: "https://example.com/i#t=abc", expiresHours: 72, supportContact: "support@example.com" } });
  assert.ok(flat(en.html).includes("Use the button below to continue signing up."), "en 버튼 문구");
  assert.ok(!flat(en.html).includes("Use the link below"), "en HTML에 링크 문구 없음");
  assert.ok(flat(en.html).includes("Continue signing up"), "en 버튼 라벨");
});

test("베타 초대: Plain Text(버튼 없음)는 '아래 링크'를 쓰고 바로 아래 링크 주소를 준다", () => {
  const vars = { inviteUrl: "https://example.com/i#t=abc", expiresHours: 72, supportContact: "support@example.com" };
  const ko = renderEmail({ product: "finance", type: "beta-invite", locale: "ko", vars });
  assert.ok(ko.text.includes("아래 링크에서 가입을 이어서 진행해 주세요."), "ko text");
  assert.ok(ko.text.includes("https://example.com/i#t=abc"), "ko 링크 주소");
  assert.ok(!ko.text.includes("버튼"), "ko text에 버튼 표현 없음");
  const en = renderEmail({ product: "finance", type: "beta-invite", locale: "en", vars });
  assert.ok(en.text.includes("Use the link below to continue signing up."), "en text");
  assert.ok(!en.text.includes("button"), "en text에 button 표현 없음");
});

const CODE_TYPES = [["password-reset", resetVars, "loginId"], ["connect-code", connectVars, "appName"]];

test("재설정·연결 확인: 코드·아이디·앱 이름은 본문에만 있고 제목·미리보기에는 없다", () => {
  for (const [type, vars, nameField] of CODE_TYPES)
    for (const product of PRODUCT_IDS)
      for (const locale of ["ko", "en"])
        for (const variant of ["minimal", "premium"]) {
          const r = renderEmail({ product, type, locale, vars, options: { variant } });
          for (const secret of [CODE, vars[nameField]]) {
            assert.ok(!r.subject.includes(secret) && !r.preheader.includes(secret), `${type} 제목·미리보기`);
            assert.ok(r.html.includes(secret) && r.text.includes(secret), `${type} HTML·글자 본문`);
          }
          assert.ok(r.text.includes(String(vars.expiresMinutes)));
        }
});

test("재설정·연결 확인: 링크와 버튼이 없고, 링크 변수를 넘겨도 출력에 나오지 않는다", () => {
  for (const [type, vars] of CODE_TYPES)
    for (const variant of ["minimal", "premium"]) {
      const r = renderEmail({ product: "devai", type, locale: "ko", vars: { ...vars, verifyUrl: "https://example.com/x", actionUrl: "https://example.com/x" }, options: { variant } });
      assert.ok(!r.html.includes("<a ") && !r.html.includes("https://") && !r.text.includes("https://"));
    }
});

test("재설정·연결 확인: 필수값 누락·길이 불일치·줄바꿈을 거부하고 오류에 값을 넣지 않는다", () => {
  for (const [type, vars, nameField] of CODE_TYPES) {
    const bad = [
      ...Object.keys(vars).map((k) => ({ ...vars, [k]: undefined })),
      { ...vars, code: CODE.slice(1) },
      { ...vars, code: "48 913" },
      { ...vars, expiresMinutes: 0 },
      { ...vars, [nameField]: "a\r\nBcc: x" },
    ];
    for (const v of bad)
      assert.throws(() => renderEmail({ product: "devai", type, locale: "ko", vars: v }), (e) => e instanceof EmailTemplateError && !e.message.includes(CODE) && !e.message.includes(CODE.slice(1)));
  }
});

test("재설정·연결 확인: 앱 이름·아이디의 HTML은 이스케이프한다", () => {
  for (const [type, vars, nameField] of CODE_TYPES) {
    const r = renderEmail({ product: "devai", type, locale: "ko", vars: { ...vars, [nameField]: "<img src=x>" }, options: { variant: "premium" } });
    assert.ok(!r.html.includes("<img") && r.html.includes("&lt;img src=x&gt;"));
  }
});

test("재설정·연결 확인: 그래픽 유형이 아니라서 artSrc를 검증한 뒤 무시한다", () => {
  for (const [type, vars] of CODE_TYPES) {
    const r = renderEmail({ product: "devai", type, locale: "ko", vars, options: { variant: "premium", artSrc: "cid:devai-verify" } });
    assert.ok(!r.html.includes("<img"));
    assert.throws(() => renderEmail({ product: "devai", type, locale: "ko", vars, options: { variant: "premium", artSrc: "javascript:x" } }), EmailTemplateError);
  }
});

// 새 유형을 만들지 않은 두 메일. 실제 발송 문구가 기존 notice 유형의 입력 상한 안에서 빠짐없이 나오는지 본다.
test("비밀번호 변경 알림·Google 로그인 안내는 기존 notice로 전달된다", () => {
  const mails = [
    { title: "비밀번호가 바뀌었어요", body: "2026-12-23 10:00(한국 시간)에 비밀번호가 바뀌었어요. 모든 기기에서 로그아웃되고 연결한 AI도 끊었어요. 이미 열려 있던 화면은 최대 30분 동안 보일 수 있어요. 직접 바꾸지 않았다면 바로 비밀번호를 다시 재설정하고 고객 지원에 알려 주세요." },
    { title: "로그인 방법 안내", body: "이 이메일은 Google로 가입했어요. 비밀번호 없이 \"Google로 계속\"을 눌러 로그인하세요. 직접 요청하지 않았다면 이 메일을 무시하세요." },
  ];
  for (const vars of mails) {
    const r = renderEmail({ product: "devai", type: "notice", locale: "ko", vars, options: { variant: "premium" } });
    assert.equal(r.subject, vars.title);
    assert.ok(r.text.includes(vars.body));
  }
});
