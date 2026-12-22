// 대표 화면 3곳 Before/After 재현 시안 생성기 (1회 실행, 스크래치 전용).
// 산출: 같은 폴더의 index.html, dev-ai-landing.html, finance-home.html, carelog-schedule.html
// 실행: node build.js  (외부 의존 없음. 절대경로 사용 안 함)
// 문구 출처는 각 함수 주석에 적었다. 가상 값(고객명·금액·기록 제목)은 실제 정보가 아니다.

const fs = require('fs');
const path = require('path');
const DIR = __dirname;

// 측정 대상 요소 마크업. ko/en 두 블록을 함께 넣고 html[data-lang]으로 한쪽만 보인다.
function T(p, c, v, ko, en, o = {}) {
  const tag = o.tag || 'span';
  const cls = o.cls ? ' ' + o.cls : '';
  const one = (l, txt) =>
    `<${tag} class="${l} t${cls}" data-m data-p="${p}" data-c="${c}" data-v="${v}" data-l="${l}">${txt}</${tag}>`;
  return one('ko', ko) + one('en', en);
}

// product는 선택 항목. 넘기면 data-product를 넣어 제품 브랜드 토큰이 적용되게 한다(없으면 기존 출력과 같다).
const head = (title, product) => `<!doctype html>
<html lang="ko" data-lang="ko"${product ? ` data-product="${product}"` : ''} data-mode="light" data-density="comfortable">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<link rel="stylesheet" href="../responsive/tokens.css">
<link rel="stylesheet" href="mock.css">
<style>
/* 화면별 Before / After 스타일 (값 출처는 notes의 타이포 절에 명시) */
</style>
<script>
// 언어 전환: 해시(#ko · #en)로 data-lang을 바꾼다. 측정 스크립트도 같은 방식으로 쓴다.
(function () {
  function apply() { document.documentElement.setAttribute('data-lang', location.hash.slice(1) === 'en' ? 'en' : 'ko'); }
  apply(); window.addEventListener('hashchange', apply);
})();
</script>
</head>`;

const intro = (title, lines) => `<header class="intro">
<p class="intro-title">${title}</p>
${lines.map((l) => `<p>${l}</p>`).join('\n')}
<p><a href="#ko">한국어 보기</a> · <a href="#en">English 보기 (시안 번역, 제품 영문 아님 — 화면별 노트 참조)</a> · <a href="index.html">목차</a></p>
</header>`;

const page = (file, { title, product, styleExtra, introLines, beforeHtml, afterHtml, notesHtml, screenClass }) => {
  const html = `${head(title, product)}
<body>
${intro(title, introLines)}
<main class="compare">
<section class="col before" aria-label="Before">
<p class="col-tag">Before · 현재 문구와 현재 스타일 재현 (근사)</p>
<div class="screen ${screenClass} before-screen">
${beforeHtml}
</div>
</section>
<section class="col after" aria-label="After">
<p class="col-tag">After · 콘텐츠 설계 체계 적용 (후보 규칙)</p>
<div class="screen ${screenClass} after-screen">
${afterHtml}
</div>
</section>
</main>
<aside class="notes">
${notesHtml}
</aside>
<style>
${styleExtra}
</style>
</body>
</html>
`;
  fs.writeFileSync(path.join(DIR, file), html);
  return file;
};

// ---------------- 1. Dev AI 랜딩 (/) ----------------
// 출처: oh-my-ai-fe 저장소 src/pages/beta/BetaLandingPage.tsx (현재 문구·구조)
// EN은 제품에 없다. 측정용 시안 번역이며 제품 영문 문구가 아니다.
function landing() {
  const P = 'landing';
  const before = `
<div class="pill">${T(P, 'pill', 'before', '무료 Private Beta · 개발자 대상', 'Free Private Beta · for developers')}</div>
<h1 class="hero-h1">${T(P, 'h1', 'before', 'AI를 더 쉽게.<br><span class="acc">더 깊게.</span>', 'Make AI easier.<br><span class="acc">Go deeper.</span>')}</h1>
<div class="lead">${T(P, 'lead', 'before', '프로젝트 맥락을 매번 설명하지 않아도, AI가 업무를 이해하고 일관된 방식으로 작업하도록 돕습니다.', 'Without explaining your project context every time, AI understands your work and works in a consistent way.')}</div>
<div class="ctas">${T(P, 'cta-primary', 'before', '무료 베타 신청', 'Apply for the free beta', { tag: 'a', cls: 'btn btn-p' })}${T(P, 'cta-second', 'before', 'Local Harness 시작하기', 'Start with Local Harness', { tag: 'a', cls: 'btn btn-s' })}</div>
<div class="card card-a"><div class="note-label">${T(P, 'card1-label', 'before', '현재 제공', 'Available now')}</div>
<div class="card-body">${T(P, 'card1-body', 'before', 'Local Harness: 내 컴퓨터에 설치해 Claude Code·Codex 작업에 붙여 써요.', 'Local Harness: install it on your computer and use it with Claude Code and Codex work.')}</div>
<div class="status">${T(P, 'card1-status', 'before', '지금 사용 가능', 'Available now', { cls: 'status-ok' })}</div></div>
<div class="card card-b"><div class="note-label">${T(P, 'card2-label', 'before', '준비 중', 'Preparing')}</div>
<div class="card-body">${T(P, 'card2-body', 'before', 'Remote MCP: 설치 없이 문서 찾기 도구를 연결하는 기능이에요.', 'Remote MCP: a feature to connect a document-search tool without installing anything.')}</div>
<div class="status">${T(P, 'card2-status', 'before', 'Private Beta(초대제) · 준비 중', 'Private Beta (invite only) · Preparing', { cls: 'status-wait' })}</div></div>
<div class="dyn-box"><div class="dyn-label">${T(P, 'dyn-label', 'before', '내 프로젝트 이름(입력값)', 'My project name (input)')}</div>
${T(P, 'dyn-id', 'before', 'haru-clinic-intake-workflow-v2-experimental-branch-2026-12-final', 'haru-clinic-intake-workflow-v2-experimental-branch-2026-12-final', { cls: 'dyn-val' })}
${T(P, 'dyn-ko', 'before', 'AI 업무 흐름 정리 프로젝트 가상 이름 아주 긴 테스트 문자열 입력값', 'Sample long Korean project name test string input value', { cls: 'dyn-val' })}</div>`;

  const after = `
<div class="pill">${T(P, 'pill', 'after', '무료 Private Beta · 개발자 대상', 'Free Private Beta · for developers')}</div>
<h1 class="hero-h1">${T(P, 'h1', 'after', 'AI를 더 쉽게.<br><span class="acc">더 깊게.</span>', 'Make AI easier.<br><span class="acc">Go deeper.</span>')}</h1>
<div class="lead">${T(P, 'lead', 'after', '프로젝트 맥락을 파일로 정리해 두면, <span class="ku">AI 작업마다</span> 같은 설명을 반복하지 않아도 됩니다. 지금은 Local Harness를 제공합니다.', 'Keep your project context in files, and you no longer repeat the same explanation for each AI task. Local Harness is available now.')}</div>
<div class="ctas">${T(P, 'cta-primary', 'after', '무료 베타 신청', 'Apply for the free beta', { tag: 'a', cls: 'btn btn-p' })}${T(P, 'cta-second', 'after', 'Local Harness 시작하기', 'Start with Local Harness', { tag: 'a', cls: 'btn btn-s' })}</div>
<div class="card card-a"><div class="note-label">${T(P, 'card1-label', 'after', '현재 제공', 'Available now')}</div>
<div class="card-body">${T(P, 'card1-body', 'after', 'Local Harness: 내 컴퓨터에 설치해 Claude Code·Codex 작업에 붙여 써요.', 'Local Harness: install it on your computer and use it with Claude Code and Codex work.')}</div>
<div class="status">${T(P, 'card1-status', 'after', '지금 사용 가능', 'Available now', { cls: 'status-ok' })}</div></div>
<div class="card card-b"><div class="note-label">${T(P, 'card2-label', 'after', '준비 중', 'Preparing')}</div>
<div class="card-body">${T(P, 'card2-body', 'after', 'Remote MCP: 설치 없이 문서 찾기 도구를 연결하는 기능이에요.', 'Remote MCP: a feature to connect a document-search tool without installing anything.')}</div>
<div class="status">${T(P, 'card2-status', 'after', 'Private Beta(초대제) · 준비 중', 'Private Beta (invite only) · Preparing', { cls: 'status-wait' })}</div></div>
<div class="dyn-box"><div class="dyn-label">${T(P, 'dyn-label', 'after', '내 프로젝트 이름(입력값)', 'My project name (input)')}</div>
${T(P, 'dyn-id', 'after', 'haru-clinic-intake-workflow-v2-experimental-branch-2026-12-final', 'haru-clinic-intake-workflow-v2-experimental-branch-2026-12-final', { cls: 'dyn-val' })}
${T(P, 'dyn-ko', 'after', 'AI 업무 흐름 정리 프로젝트 가상 이름 아주 긴 테스트 문자열 입력값', 'Sample long Korean project name test string input value', { cls: 'dyn-val' })}</div>`;

  const styleExtra = `
/* Before: 현재 beta-landing 값 근사 (데스크톱 60px, 720px 이하 38px / 줄바꿈은 wrap-anywhere 재현) */
.before .hero-h1 { font-size: 38px; line-height: 1.2; font-weight: 800; letter-spacing: -0.02em; overflow-wrap: anywhere; margin: 8px 0 12px; }
@media (min-width: 721px) { .before .hero-h1 { font-size: 60px; line-height: 1.1; } }
.before .lead { font-size: 17px; line-height: 28px; overflow-wrap: anywhere; }
.before .btn { height: 48px; padding: 0 20px; font-size: 16px; font-weight: 600; border-radius: 10px; overflow-wrap: anywhere; }
.before .dyn-val { overflow-wrap: anywhere; font-size: 14px; line-height: 20px; }
/* After: 후보 규칙. Hero는 24px 폴백 + clamp 후보, 본문 keep-all, 버튼은 높이 자동(최소 48px) */
.after .hero-h1 { font-size: 24px; font-size: clamp(1.5rem, 1.1rem + 2vw, 2.25rem); line-height: 1.25; font-weight: 800; letter-spacing: -0.02em; word-break: keep-all; overflow-wrap: break-word; text-wrap: balance; margin: 8px 0 12px; }
.after .lead { font-size: 16px; line-height: 26px; word-break: keep-all; overflow-wrap: break-word; text-wrap: pretty; }
.after .card-body, .after .note-label, .after .status { word-break: keep-all; overflow-wrap: break-word; text-wrap: pretty; }
.after .btn { min-height: 48px; height: auto; padding: 12px 20px; font-size: 15px; line-height: 22px; font-weight: 600; border-radius: 10px; word-break: keep-all; overflow-wrap: break-word; text-wrap: balance; text-align: center; }
.after .dyn-val { overflow-wrap: anywhere; font-size: 13px; line-height: 19px; }
/* 공통 장치 (Before/After 같은 구조) */
.pill { margin-bottom: 8px; }
.pill .t { font-size: 12px; line-height: 18px; font-weight: 700; padding: 2px 10px; border-radius: 999px; background: var(--color-surface-control); color: var(--color-text-strong); }
.acc { color: var(--color-brand-deep); }
.lead { color: var(--color-text-secondary); }
.ctas { display: flex; flex-direction: column; gap: 8px; margin: 16px 0; }
.ctas .btn { width: 100%; }
/* 2차 렌더: --color-brand-strong 대신 기존 neutral 토큰 쌍(text-strong 배경, surface-card 글자). 근거: oh-my-ai-fe beta-landing.css 주 버튼은 제품 강조색 + 흰 글자 */
.btn-p { background: var(--color-text-strong); color: var(--color-surface-card); }
.btn-s { background: var(--color-surface-control); color: var(--color-text-strong); }
.card { border: 1px solid var(--color-line-border); border-radius: var(--radius-inset); padding: 12px 14px; margin-top: 8px; background: var(--color-surface-inset); }
.note-label { font-size: 12px; line-height: 18px; font-weight: 700; color: var(--color-text-secondary); }
.card-body { font-size: 14px; line-height: 21px; color: var(--color-text-body); margin-top: 4px; }
.status { margin-top: 6px; font-size: 12px; line-height: 18px; font-weight: 700; }
.status .t { display: inline-block; }
.status-ok { color: var(--color-status-success-fg); }
.status-wait { color: var(--color-status-info-fg); }
.dyn-box { margin-top: 12px; border-top: 1px solid var(--color-line-divider); padding-top: 12px; }
.dyn-label { font-size: 12px; line-height: 18px; color: var(--color-text-tertiary); }
`;

  const notes = `
<div class="note">
<h2>Dev AI 랜딩 (/) — Before / After 시안 노트</h2>
<p><span class="tag">근거</span> 현재 문구: <code>src/pages/beta/BetaLandingPage.tsx</code>, 스타일: <code>beta-landing.css</code>(데스크톱 h1 60px, 720px 이하 38px 고정). 이 시안은 값을 근사 재현한다. 실제 화면과 같지 않다.</p>
<h3>사용자 목적과 메시지 전략</h3>
<ul>
<li>목적: 개발자가 "지금 무엇을 바로 쓸 수 있고, 무엇이 준비 중인지"를 첫 화면에서 구분한다.</li>
<li>메시지 순서: 문제(맥락 반복) → 현재 제공 → 준비 중 → 베타 신청. 가짜 연결 성공 표시와 기능 과장은 넣지 않는다.</li>
</ul>
<h3>기존 문구의 문제와 개선 이유</h3>
<ul>
<li>lead "AI가 업무를 이해하고 일관된 방식으로 작업하도록 돕습니다": 동작 주장이 추상적이다. After는 "파일로 정리해 두면"이라는 실제 행동으로 바꿨다. <b>[확인 필요]</b> 이 설명이 Local Harness의 실제 동작과 맞는지 Owner 확인이 필요하다(추정 문구).</li>
<li>h1 "AI를 더 쉽게. 더 깊게.": 브랜드 헤드라인이라 문구는 바꾸지 않았다. 바꿀지는 Owner 결정이다.</li>
<li>CTA "무료 베타 신청": 가입·신청 흐름 계약이므로 라벨 그대로 둔다.</li>
</ul>
<h3>타이포·굵기·강조·위치·간격</h3>
<ul>
<li>Before h1: 38px(모바일)·60px(721px 이상), 굵기 800, 줄간 1.1~1.2.</li>
<li>After h1: 24px 폴백, <code>clamp(1.5rem, 1.1rem + 2vw, 2.25rem)</code> → 320에서 24px, 약 920px 이상 36px 후보. 본문 role은 Hero fluid 후보(RESULTS 후보 규칙 절 참조). <b>clamp 지원은 UNKNOWN 이었으나 Chromium에서는 동작한다(측정 확인).</b> 다른 엔진은 NOT_RUN.</li>
<li>강조는 "더 깊게." 한 곳(색)만 쓴다. 굵기 강조는 추가하지 않는다.</li>
<li>CTA: Before 48px 고정 높이, After 최소 48px·높이 자동. 주 CTA는 solid 1개, 보조는 ghost(회색 면) 1개.</li>
</ul>
<h3>모바일·웹 배치 차이</h3>
<ul>
<li>모바일(360·390): 카드 2개는 세로로 쌓고, CTA는 전폭.</li>
<li>웹(1024 이상): 시안 비교 레이아웃은 2열이다. 실제 랜딩은 Hero 옆에 aside가 놓인다(시안은 세로 배치로 단순화).</li>
</ul>
<h3>고립·잘림·말줄임 대응</h3>
<ul>
<li>고립 글자: 카피를 먼저 고치고, CSS는 <code>text-wrap: balance</code>(제목)·<code>pretty</code>(본문)를 보조로 쓴다.</li>
<li>잘림·말줄임: 시스템 문구에는 말줄임을 쓰지 않는다. 긴 식별자(dyn-id)만 <code>overflow-wrap: anywhere</code>.</li>
</ul>
<h3>KO·EN·긴 동적 문자열</h3>
<ul>
<li>EN 문구는 <b>측정용 시안 번역</b>이다. 제품에는 영문 랜딩이 없다(oh-my-ai-fe에 i18n 키 없음). EN 결과는 "길이·줄 수 예측"에만 쓴다.</li>
<li>dyn-id: 가상의 긴 영문 식별자. dyn-ko: 가상의 긴 한국어 입력값. 실제 사용자 이름이 아니다.</li>
</ul>
<h3>변경하지 않은 것</h3>
<ul>
<li>가짜 신청 성공 표시, 지원하지 않는 기능 홍보, 파란색 신규 브랜드색은 넣지 않았다. 색은 토큰 근사다.</li>
<li>인증·가입·연결 계약 문구와 흐름은 그대로다(CTA 라벨, 상태 표현 "지금 사용 가능"·"준비 중" 유지).</li>
</ul>
</div>`;

  page('dev-ai-landing.html', {
    title: 'Dev AI 랜딩 (/) Before / After 재현 시안',
    styleExtra,
    screenClass: 'landing-screen',
    introLines: [
      '대표 화면 1: Dev AI 랜딩 Hero. 사용자 목적은 "현재 제공과 준비 중을 구분해 바로 판단하기"다.',
      '재현 시안이다. 실제 제품 화면이 아니며, 측정은 Chromium 한 엔진에서만 했다.',
    ],
    beforeHtml: before,
    afterHtml: after,
    notesHtml: notes,
  });
}

// ---------------- 2. Finance 검토 홈 (/app) ----------------
// 출처: finance-harness-fe 저장소 src/pages/HomePage.tsx, src/i18n/messages/ko.ts·en.ts app.home.*
// 법적·정책 문구(description, policyNotice, 예시 질문 문구)는 원문 그대로 둔다("변경 불가").
function finance() {
  const P = 'finance';
  const LEGAL = {
    desc: ['사겠다/팔겠다는 답을 드리지 않습니다. 확인해야 할 것, 근거 있는 사실, 아직 모르는 것을 정리해 드립니다.', 'I won’t tell you to buy or sell. I’ll organize what to check, evidence-based facts, and what is still unknown.'],
    policy: ['검토는 매수·매도 추천이나 수익률 예측을 제공하지 않습니다. 확인하지 못한 내용은 모르는 것으로 남깁니다.', 'A review does not provide buy/sell recommendations or return predictions. Anything not verified remains unknown.'],
  };
  const EX = {
    etf: ['보유 중인 반도체 ETF를 지금 추가 매수해도 될까?', 'Should I add to my semiconductor ETF position now?'],
    earn: ['이번 분기 실적 전망에서 먼저 확인할 것은 무엇일까?', 'What should I check first in this quarter’s earnings outlook?'],
    loss: ['손실 중인 종목을 계속 보유할 때 어떤 근거를 확인해야 할까?', 'What evidence should I check before holding a losing position?'],
  };
  // 2차 렌더: 의미 단위 묶음 span은 After 열에만 넣는다. Before 열과 법적 문구 원문은 그대로.
  const KU = { etf: '추가 매수해도 될까?', earn: '무엇일까?', loss: '확인해야 할까?' };
  // After 열만: 금액 숫자(₩ 뒤 숫자·쉼표·원)를 .amt로 감싼다(overflow-wrap:anywhere). 보이는 글자는 같다.
  // After 열만: 금액 숫자 덩어리는 한 줄에 들어갈 때 끊지 않는다(.amt: overflow-wrap:anywhere → 한 줄에 안 들어갈 때만 줄 안에서 끊김).
  // 괄호 구절(테스트 값)은 nowrap(.nw)으로 묶어 마지막 줄 한 단어 고립을 막는다. 문구는 그대로다.
  const amtWrap = (v, s) => (v === 'after'
    ? s.replace(/₩[\d,]+(?:원)?/, (m) => `<span class="amt">${m}</span>`).replace(/\((테스트 값|test value)\)/, (m) => `<span class="nw">${m}</span>`)
    : s);
  const exKo = (v, k) => (v === 'after' ? EX[k][0].replace(KU[k], `<span class="ku">${KU[k]}</span>`) : EX[k][0]);
  const policyKo = (v) => (v === 'after' ? LEGAL.policy[0].replace('모르는 것으로', '<span class="ku">모르는 것으로</span>') : LEGAL.policy[0]);
  const block = (v, h1, cta, examplesCls, dynCls) => `
<div class="eyebrow">${T(P, 'eyebrow', v, '검토', 'Review')}</div>
<h1 class="fh1">${T(P, 'h1', v, h1[0], h1[1])}</h1>
<div class="desc">${T(P, 'desc', v, LEGAL.desc[0], LEGAL.desc[1], { cls: 'legal' })}</div>
<div class="qlabel">${T(P, 'label', v, '내가 한 질문', 'My question')}</div>
<div class="qbox"><div class="qph">${T(P, 'placeholder', v, '예) 보유 중인 반도체 ETF를 지금 추가 매수해도 될까?', 'e.g. Should I add to my semiconductor ETF position now?')}</div></div>
<div class="helper">${T(P, 'helper', v, '질문을 그대로 남기면 확인 항목과 근거를 나눠 정리합니다.', 'Keep your question intact while the review separates checks from evidence.')}</div>
<div class="cta-wrap">${T(P, 'cta', v, '검토 시작 →', 'Start review →', { tag: 'div', cls: 'cta' })}</div>
<div class="ex-head">${T(P, 'ex-head', v, '이런 질문으로 시작해 보세요', 'Try a question like this')}</div>
<div class="${examplesCls}">
<div class="ex">${T(P, 'ex-etf', v, `<span class="ex-s">${exKo(v, 'etf')}</span>`, `<span class="ex-s">${EX.etf[1]}</span>`, { tag: 'div', cls: 'ex-t' })}</div>
<div class="ex">${T(P, 'ex-earn', v, `<span class="ex-s">${exKo(v, 'earn')}</span>`, `<span class="ex-s">${EX.earn[1]}</span>`, { tag: 'div', cls: 'ex-t' })}</div>
<div class="ex">${T(P, 'ex-loss', v, `<span class="ex-s">${exKo(v, 'loss')}</span>`, `<span class="ex-s">${EX.loss[1]}</span>`, { tag: 'div', cls: 'ex-t' })}</div>
</div>
<div class="policy">${T(P, 'policy', v, policyKo(v), LEGAL.policy[1], { cls: 'legal' })}</div>
<div class="recent-h">${T(P, 'recent-head', v, '최근 기록', 'Recent records')}</div>
<div class="rec">
<div class="rec-title">${T(P, 'dyn-record', v, '가상 기록: 보유 중인 가상 반도체 펀드 SAMPLE-SEMI-2026-REBAL-ARCHIVE-VERSION-02 평가 변동 확인 질문', 'Sample record: review of the value change of the sample semiconductor fund SAMPLE-SEMI-2026-REBAL-ARCHIVE-VERSION-02', { cls: 'dyn-val' })}</div>
<div class="rec-amt">${T(P, 'dyn-amount', v, amtWrap(v, '가상 금액 ₩1,234,567,890,123,456원 (테스트 값)'), amtWrap(v, 'Sample amount ₩1,234,567,890,123,456 (test value)'), { cls: 'dyn-val' })}</div>
</div>`;

  const before = block(
    'before',
    ['지금 판단하려는 것을 검토해 보세요', 'Review what you are deciding now'],
    'cta',
    'examples',
    'dyn',
  );
  const after = block(
    'after',
    ['지금 판단하려는 것, 먼저 검토해 보세요', 'Start by reviewing what you are deciding now'],
    'cta',
    'examples',
    'dyn',
  );

  const styleExtra = `
/* Before: HomePage.tsx 클래스 값 재현 (h1 text-3xl 30px/1.25 800, 줄바꿈 [overflow-wrap:anywhere], 설명 14px/24px) */
.before .fh1 { font-size: 30px; line-height: 1.25; font-weight: 800; letter-spacing: -0.025em; overflow-wrap: anywhere; margin: 6px 0 10px; }
.before .desc { font-size: 14px; line-height: 24px; overflow-wrap: anywhere; }
.before .examples .ex-t { font-size: 14px; line-height: 20px; min-height: 44px; padding: 12px 16px; overflow-wrap: anywhere; }
.before .cta { min-height: 48px; font-size: 16px; font-weight: 700; overflow-wrap: anywhere; }
.before .dyn-val { overflow-wrap: anywhere; font-size: 14px; line-height: 20px; }
.before .policy { font-size: 14px; line-height: 21px; overflow-wrap: anywhere; }
/* After: 후보 규칙. h1 page-title 24/32 700, 본문 keep-all, 식별자만 anywhere. 법적 문구는 그대로 */
.after .fh1 { font-size: 24px; line-height: 32px; font-weight: 700; letter-spacing: -0.48px; word-break: keep-all; overflow-wrap: break-word; text-wrap: balance; margin: 6px 0 10px; }
.after .desc { font-size: 14px; line-height: 22px; word-break: keep-all; overflow-wrap: break-word; text-wrap: pretty; }
.after .examples .ex-t { font-size: 14px; line-height: 21px; min-height: 44px; padding: 12px 16px; word-break: keep-all; overflow-wrap: break-word; text-wrap: pretty; }
.after .cta { min-height: 48px; height: auto; font-size: 15px; font-weight: 700; line-height: 22px; word-break: keep-all; overflow-wrap: break-word; text-wrap: balance; }
.after .dyn-val { overflow-wrap: anywhere; font-size: 13px; line-height: 19px; }
.after .policy { font-size: 13px; line-height: 20px; word-break: keep-all; overflow-wrap: break-word; text-wrap: pretty; }
.after .helper .t, .after .desc .t, .after .cta .t { word-break: keep-all; overflow-wrap: break-word; text-wrap: pretty; }
/* 5차: 예시 placeholder도 어절 단위 줄바꿈("될 / 까?" 분리 방지). 문구 불변 */
.after .qph .t { word-break: keep-all; overflow-wrap: break-word; text-wrap: pretty; }
/* 3차: 금액은 별도 줄, 숫자 자간 고정(tabular). 문구 불변. (4차에서 쉼표 뒤 줄바꿈 기회는 제거했다) */
.after .rec-amt .t { display: block; overflow-wrap: break-word; word-break: normal; font-variant-numeric: tabular-nums; font-size: 13px; line-height: 19px; }
/* 4차: 금액은 한 줄에 들어가면 끊지 않는다. 320×200%처럼 들어갈 줄이 없을 때만 줄 안에서 끊긴다(media query 대신 실효 폭 기준). 괄호 구절은 nowrap */
.after .rec-amt .amt { overflow-wrap: anywhere; }
.after .rec-amt .nw { white-space: nowrap; }
/* 3차: 320~389 구간 제목 22/30 = page-title compact 값(responsive-content-layout §3.2). Owner 확인 필요 */
@media (max-width: 389px) { .after .fh1 { font-size: 22px; line-height: 30px; } }
/* 공통 장치 */
.eyebrow .t { font-size: 12px; line-height: 18px; font-weight: 700; color: var(--color-brand-deep); letter-spacing: 0.04em; }
.fh1 { color: var(--color-text-strong); }
.desc { color: var(--color-text-secondary); margin-top: 6px; }
.qlabel .t { font-size: 15px; font-weight: 700; color: var(--color-text-strong); margin-top: 16px; }
.qbox { margin-top: 6px; border: 1px solid var(--color-line-control); border-radius: var(--radius-control); background: var(--color-surface-card); min-height: 64px; padding: 12px; }
.qph .t { font-size: 14px; line-height: 21px; color: var(--color-text-tertiary); }
.helper .t { font-size: 13px; line-height: 19px; color: var(--color-text-secondary); margin-top: 6px; }
.cta-wrap { margin-top: 12px; }
.cta { display: flex; align-items: center; justify-content: center; background: var(--color-brand-strong); color: var(--color-brand-on-strong); border-radius: var(--radius-control); padding: 12px 16px; box-sizing: border-box; text-align: center; }
.ex-head .t { font-size: 15px; font-weight: 700; color: var(--color-text-strong); margin-top: 20px; }
.examples { display: flex; flex-direction: column; gap: 8px; margin-top: 8px; }
.examples .ex-t { border: 1px solid var(--color-line-divider); border-radius: var(--radius-control); background: var(--color-surface-card); color: var(--color-text-strong); display: flex; align-items: center; }
/* 5차: .ex-t는 flex 유지(세로 가운데). 문구 전체를 .ex-s 한 span으로 감싸 flex 자식을 1개로 만든다. 의미 묶음 .ku는 그 span 안에만 둔다. */
.examples .ex-s { display: block; min-width: 0; }
.policy { margin-top: 16px; padding: 12px; border-radius: var(--radius-control); background: var(--color-surface-inset); color: var(--color-text-secondary); }
.recent-h .t { font-size: 15px; font-weight: 700; color: var(--color-text-strong); margin-top: 20px; }
.rec { margin-top: 8px; border: 1px solid var(--color-line-border); border-radius: var(--radius-inset); padding: 12px; }
.rec-title .t { font-size: 14px; font-weight: 600; color: var(--color-text-strong); }
.rec-amt .t { font-size: 13px; color: var(--color-text-secondary); margin-top: 6px; }
.legal { }
`;

  const notes = `
<div class="note">
<h2>Finance 검토 홈 (/app) — Before / After 시안 노트</h2>
<p><span class="tag">변경 불가 표시</span> 설명 문구(desc), 정책 고지(policy), 예시 질문 3개의 문구는 <b>원문 그대로</b>다. 법적·정책 문구 변경 불가. 이 시안은 화면 배치와 타이포만 바꾼다.</p>
<p><span class="tag">근거</span> <code>src/pages/HomePage.tsx</code>, <code>src/i18n/messages/ko.ts</code>·<code>en.ts</code>의 <code>app.home.*</code>. 색은 토큰 근사다. 실제 금융 정보가 아니고 모든 금액·종목·기록은 가상 값이다.</p>
<h3>사용자 목적과 메시지 전략</h3>
<ul>
<li>목적: 판단 전 확인할 것을 질문 하나로 정리한다. 추천이나 예측을 얻는 화면이 아니다.</li>
<li>메시지 순서: 무엇을 할 수 있는지(h1) → 어떻게 정리하는지(설명, 정책 원문 유지) → 질문 입력 → 예시 → 최근 기록.</li>
</ul>
<h3>기존 문구의 문제와 개선 이유</h3>
<ul>
<li>h1 "지금 판단하려는 것을 검토해 보세요": 30px 굵은 2줄 제목이 320에서 마지막 줄이 짧아지기 쉽다. After는 "먼저"를 넣어 줄 길이를 고른다. <b>카피 변경은 Owner 결정 후보</b>(정책 검토 대상 화면이라 최종 문구는 법무·정책 검토가 필요하다).</li>
<li>desc·policy: 정책 원문이다. 줄 수는 바뀌지만 문장은 바꾸지 않는다.</li>
<li>CTA "검토 시작 →": 라벨 유지. 높이만 고정에서 최소 높이로 바꿨다.</li>
</ul>
<h3>타이포·굵기·강조·위치·간격</h3>
<ul>
<li>Before h1: 30px, 굵기 800, 줄간 1.25, 자간 -0.025em (현재 <code>text-3xl font-extrabold</code>).</li>
<li>After h1: page-title 24/32, 굵기 700, 줄바꿈 keep-all + break-word + balance. 토큰 role은 <code>tokens.css</code>의 <code>--type-page-title-*</code>를 쓴다.</li>
<li>강조: 제목은 굵기 하나. CTA는 solid 1개. 예시 질문은 면(outline) 버튼으로 주 행동보다 약하게 둔다.</li>
<li>간격: 제목→설명 6~10px, 설명→질문 라벨 16px, 예시 블록 위 20px.</li>
</ul>
<h3>모바일·웹 배치 차이</h3>
<ul>
<li>모바일: 질문 입력, 예시 3개, CTA가 세로 한 줄. 예시 버튼 최소 44px.</li>
<li>웹(1024 이상): 시안 비교 레이아웃은 2열이다. 실제 화면은 입력·예시·기록이 한 열에 있다(시안은 단순화).</li>
</ul>
<h3>고립·잘림·말줄임 대응</h3>
<ul>
<li>말줄임 없음: 예시 질문과 기록 제목은 줄을 늘린다(시스템 문구 말줄임 금지).</li>
<li>긴 식별자(기록 제목의 펀드 코드)만 <code>overflow-wrap: anywhere</code>.</li>
<li>고립: 카피를 먼저 고치고, <code>text-wrap: balance</code>는 제목에만 쓴다.</li>
</ul>
<h3>KO·EN·긴 동적 문자열</h3>
<ul>
<li>EN은 <code>en.ts</code> 원문을 썼다(시안 번역이 아니다). h1 EN "Start by reviewing..."만 시안 후보 문구다.</li>
<li>긴 동적 값: 가상의 긴 기록 제목(펀드 코드 포함)과 가상의 긴 금액 라벨. 실제 정보가 아니다.</li>
</ul>
</div>`;

  page('finance-home.html', {
    title: 'Finance 검토 홈 (/app) Before / After 재현 시안',
    product: 'finance',
    styleExtra,
    screenClass: 'finance-screen',
    introLines: [
      '대표 화면 2: Finance 검토 홈. 법적·정책 문구는 원문 그대로 유지한다(변경 불가).',
      '재현 시안이다. 실제 제품 화면이 아니며, 측정은 Chromium 한 엔진에서만 했다.',
    ],
    beforeHtml: before,
    afterHtml: after,
    notesHtml: notes,
  });
}

// ---------------- 3. Carelog 일정 (/app/schedule) ----------------
// 출처: carelog-fe 저장소 src/pages/SchedulePage.tsx, src/components/schedule/AgendaRow.tsx,
//       src/i18n/messages/ko.ts·en.ts schedule.*
// 고객명·일정 제목·메모는 가상 값이다.
function carelog() {
  const P = 'schedule';
  const row = (v, isAfter) => `
<div class="cue">${T(P, 'overdue-cue', v, '정리 필요한 일정 3개', '3 event(s) need attention', { cls: 'cue-t' })}</div>
<div class="head-row">
<div class="ttl-wrap"><div class="head-title">
${T(P, 'h1', v, '일정', 'Schedule', { tag: 'h1', cls: 'sh1' })}
</div></div>
<div class="add-btn">${T(P, 'add-event', v, isAfter ? '일정 추가' : '+ 일정', isAfter ? 'Add event' : '+ Event', { tag: 'div', cls: 'addb' })}</div>
</div>
<div class="desc">${T(P, 'desc', v, '예정된 일정과 기록을 시간순으로 확인합니다.', 'Review planned and recorded events in chronological order.')}</div>
<article class="agenda">
<div class="agenda-top">
<div class="agenda-title">${T(P, 'row-title-dyn', v, '2026년 12월 가상 상담 — 장기 목표 점검과 다음 주 계획 조율 자료 정리(긴 제목 테스트)', 'Sample consultation, Dec 2026: long-term goal review and next-week plan alignment notes (long title test)', { tag: 'h3', cls: 'rt' })}</div>
<div class="badge">${T(P, 'badge', v, '정리 필요', 'Needs attention', { cls: 'badge-t' })}</div>
</div>
<div class="cust">${T(P, 'customer-dyn', v, '가상고객 긴이름테스트 김나영 님', 'Sample Customer Long-Name Test Kim Na-young', { tag: 'div', cls: 'cust-t' })}</div>
<div class="meta">${T(P, 'meta', v, '오전 9:30 · 예정 시각 지남', '9:30 AM · Past scheduled time', { cls: 'meta-t' })}</div>
<div class="memo">${T(P, 'memo', v, '가상 메모입니다. 다음 방문 전 확인할 항목을 적어 둡니다. 가상 메모입니다. 다음 방문 전 확인할 항목을 적어 둡니다.', 'Sample note. Items to check before the next visit are written here. Sample note. Items to check before the next visit.', { cls: 'memo-t' })}</div>
</article>
<div class="empty">
<div class="empty-t">${T(P, 'empty-title', v, '먼저 고객을 추가해 주세요', 'Add a customer first')}</div>
<div class="empty-d">${T(P, 'empty-desc', v, '첫 고객을 추가하면 일정을 시작할 수 있습니다.', 'Add your first customer to start planning events.')}</div>
<div class="empty-a">${T(P, 'empty-cta', v, '첫 고객 추가', 'Add first customer', { tag: 'div', cls: 'empty-btn' })}</div>
</div>`;

  const before = row('before', false);
  const after = row('after', true);

  const styleExtra = `
/* Before: SchedulePage/AgendaRow 클래스 값 재현 (h1 text-2xl 700, 일정 제목 text-sm truncate, 메모 line-clamp-2) */
.before .sh1 { font-size: 24px; line-height: 32px; font-weight: 700; margin: 0; overflow-wrap: anywhere; }
.before .rt { font-size: 14px; line-height: 20px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; margin: 0; }
.before .cust-t { font-size: 14px; line-height: 20px; font-weight: 600; overflow-wrap: anywhere; }
.before .meta-t { font-size: 12px; line-height: 18px; }
.before .memo-t { font-size: 14px; line-height: 21px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.before .desc .t { font-size: 14px; line-height: 21px; }
.before .add-btn .addb { height: 44px; padding: 0 14px; font-size: 14px; font-weight: 600; }
.before .cue-t { font-size: 13px; line-height: 18px; }
/* After: 후보 규칙. 제목 page-title 24/32, 일정 제목은 줄바꿈(말줄임 없음), 고객명 dynamic anywhere, 메모는 전체 표시 */
.after .sh1 { font-size: 24px; line-height: 32px; font-weight: 700; margin: 0; word-break: keep-all; overflow-wrap: break-word; text-wrap: balance; }
.after .rt { font-size: 16px; line-height: 24px; font-weight: 600; margin: 0; word-break: keep-all; overflow-wrap: break-word; text-wrap: pretty; }
.after .cust-t { font-size: 14px; line-height: 20px; font-weight: 600; overflow-wrap: anywhere; }
.after .meta-t { font-size: 13px; line-height: 19px; word-break: keep-all; }
.after .memo-t { font-size: 14px; line-height: 22px; word-break: keep-all; overflow-wrap: break-word; text-wrap: pretty; }
.after .desc .t { font-size: 14px; line-height: 22px; word-break: keep-all; overflow-wrap: break-word; text-wrap: pretty; }
.after .add-btn .addb { min-height: 44px; height: auto; padding: 10px 14px; font-size: 14px; font-weight: 600; line-height: 20px; word-break: keep-all; }
.after .cue-t { font-size: 13px; line-height: 19px; word-break: keep-all; }
.after .empty-d, .after .empty-t { word-break: keep-all; overflow-wrap: break-word; text-wrap: pretty; }
/* 2차 렌더: 일정 제목은 최소 14em을 유지하고, 폭이 부족하면 상태 배지가 제목 아래로 내려간다 (R6 글자 단위 깨짐 방지) */
.after .agenda-top { flex-wrap: wrap; }
.after .agenda-title { flex: 1 1 14em; }
.after .badge { margin-top: 2px; }
@media (min-width: 390px) { .after .empty-btn { white-space: nowrap; } }
/* 공통 장치 */
.cue { margin-bottom: 8px; }
.cue-t { display: inline-block; padding: 2px 8px; border-radius: 999px; background: var(--color-status-warning-bg); color: var(--color-status-warning-fg); font-weight: 600; }
/* 5차 2차: 두 열 모두 제품 primary #007974를 쓴다(carelog-a 토큰 후보색은 파란 기운). Before는 현재 제품 재현. */
.addb { background: #007974 !important; color: #ffffff !important; }
.head-row { display: flex; align-items: flex-start; gap: 12px; justify-content: space-between; }
.ttl-wrap { min-width: 0; flex: 1 1 auto; }
.add-btn { flex: 0 0 auto; }
.addb { display: inline-flex; align-items: center; justify-content: center; border-radius: var(--radius-control); background: var(--color-brand-strong); color: var(--color-brand-on-strong); box-sizing: border-box; }
.desc { margin: 4px 0 12px; color: var(--color-text-secondary); }
.agenda { border: 1px solid var(--color-line-border); border-radius: var(--radius-inset); padding: 12px; background: var(--color-surface-card); }
.agenda-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; min-width: 0; }
.agenda-title { min-width: 0; flex: 1 1 auto; }
.badge { flex: 0 0 auto; }
.badge-t { display: inline-block; padding: 0 8px; border-radius: 999px; background: var(--color-status-danger-bg); color: var(--color-status-danger-fg); font-size: 12px; line-height: 20px; font-weight: 600; }
.cust { margin-top: 6px; }
.meta { margin-top: 4px; color: var(--color-text-tertiary); }
.memo { margin-top: 6px; color: var(--color-text-secondary); }
.empty { margin-top: 16px; border: 1px dashed var(--color-line-divider); border-radius: var(--radius-inset); padding: 16px; }
.empty-t { font-size: 16px; line-height: 24px; font-weight: 600; color: var(--color-text-strong); }
.empty-d { font-size: 14px; line-height: 21px; color: var(--color-text-secondary); margin-top: 4px; }
.empty-a { margin-top: 12px; }
.empty-btn { display: inline-flex; align-items: center; min-height: 44px; padding: 0 14px; border-radius: var(--radius-control); background: var(--color-surface-control); color: var(--color-text-strong); font-size: 14px; font-weight: 600; }
`;

  const notes = `
<div class="note">
<h2>Carelog 일정 (/app/schedule) — Before / After 시안 노트</h2>
<p><span class="tag">근거</span> <code>src/pages/SchedulePage.tsx</code>(h1 text-2xl bold), <code>src/components/schedule/AgendaRow.tsx</code>(일정 제목 <code>truncate</code>, 메모 <code>line-clamp-2</code>), <code>schedule.*</code> 키. 고객명·일정 제목·메모는 <b>가상 값</b>이다. 실제 환자·고객 정보가 아니다. 제품 목적은 범용 고객 CRM이다(의료·치료 문구 아님).</p>
<h3>사용자 목적과 메시지 전략</h3>
<ul>
<li>목적: 오늘 무엇을 정리해야 하는지 먼저 알고, 일정 하나를 열어 본다.</li>
<li>메시지 순서: 정리 필요 개수(상태) → 제목 → 일정 목록 → 추가 행동. 상태는 색만으로 나타내지 않고 문구로 쓴다.</li>
</ul>
<h3>기존 문구의 문제와 개선 이유</h3>
<ul>
<li>"+ 일정": 기호와 줄임말이다. 행동이 한눈에 안 들린다. After는 "일정 추가"(동사형, 8자 이내 CTA 규칙).</li>
<li>일정 제목 <code>truncate</code>: 긴 제목이 끝에서 잘려 정보가 사라진다. 사용자가 입력한 값이지만 목록의 "정보" 자체라서, After는 줄을 늘려 전체를 보여준다. 상세 화면 링크는 유지.</li>
<li>메모 <code>line-clamp-2</code>: 두 줄 뒤가 사라진다. After는 전체 표시(메모는 목록 보조 값 예외 범위 밖이라 말줄임 대신 줄 수 증가를 택했다). <b>장문 메모 처리 정책은 Owner 결정 필요</b>(목록에서 몇 줄까지 보일지).</li>
<li>제목 "일정"·"정리 필요 일정 3개": 문구는 유지. 상태 표현 방식만 정리.</li>
</ul>
<h3>타이포·굵기·강조·위치·간격</h3>
<ul>
<li>Before 제목 24px/32 700, 일정 제목 14px 600 1줄 말줄임, 메모 14px 2줄 제한.</li>
<li>After 제목 page-title 24/32 700 keep-all·balance. 일정 제목 16/24 600(content-title)·줄 수 제한 없이 줄바꿈. 메모 14/22 본문.</li>
<li>강조: 정리 필요 배지는 한 곳(상태 색 + 문구). 행 안에서 굵기 강조는 제목 하나.</li>
<li>간격: 제목→설명 4px, 설명→목록 12px, 행 내부 6~8px.</li>
</ul>
<h3>모바일·웹 배치 차이</h3>
<ul>
<li>모바일(320~430): 제목과 "+ 일정"(버튼)이 한 줄, 시간·상태는 고객명 아래 한 줄.</li>
<li>웹(1024 이상): 실제 화면은 행 오른쪽에 시간을 둔다. 시안 비교 레이아웃은 2열이며, 행 배치는 세로로 단순화했다.</li>
</ul>
<h3>고립·잘림·말줄임 대응</h3>
<ul>
<li>고립: 제목은 <code>text-wrap: balance</code>, 본문은 <code>pretty</code>. 한두 글자 줄은 측정으로 확인한다.</li>
<li>잘림: Before의 <code>truncate</code>는 측정에서 잘림·말줄임으로 잡힌다(Before 기준 결과). After에서는 말줄임을 쓰지 않는다.</li>
<li>긴 고객명은 식별자가 아니라 사용자 입력이므로 <code>overflow-wrap: anywhere</code>.</li>
</ul>
<h3>KO·EN·긴 동적 문자열</h3>
<ul>
<li>EN은 <code>en.ts</code> 원문을 썼다. "Add event"(After) 외 EN 문구는 원문이다.</li>
<li>긴 동적 값: 가상의 긴 일정 제목·고객명·메모. 제품 데이터가 아니다.</li>
</ul>
</div>`;

  page('carelog-schedule.html', {
    title: 'Carelog 일정 (/app/schedule) Before / After 재현 시안',
    product: 'carelog-a',
    styleExtra,
    screenClass: 'carelog-screen',
    introLines: [
      '대표 화면 3: Carelog 일정. 고객 데이터는 모두 가상 값이다.',
      '재현 시안이다. 실제 제품 화면이 아니며, 측정은 Chromium 한 엔진에서만 했다.',
    ],
    beforeHtml: before,
    afterHtml: after,
    notesHtml: notes,
  });
}

// ---------------- 목차 ----------------
function index() {
  const html = `${head('Responsive Content 대표 화면 Before/After 시안 v2 (목차)')}
<body>
${intro('대표 화면 Before / After 재현 시안 v2 (목차)', [
    '이 폴더는 대표 화면 3곳의 현재 문구·스타일과 콘텐츠 설계 적용 후보를 나란히 보여 주는 검증용 재현 시안이다.',
    '실제 제품 화면이 아니다. 제품 코드·정본·Foundation을 바꾸지 않았다. 자동 렌더 측정은 시각 품질 PASS가 아니다(RESULTS.md 한계 절).',
  ])}
<main class="notes">
<div class="note">
<h2>화면 목록</h2>
<ul>
<li><a href="dev-ai-landing.html#ko">dev-ai-landing.html</a>: Dev AI 랜딩 (/) Hero. EN은 시안 번역(측정용).</li>
<li><a href="finance-home.html#ko">finance-home.html</a>: Finance 검토 홈 (/app). 법적·정책 문구 원문 유지.</li>
<li><a href="carelog-schedule.html#ko">carelog-schedule.html</a>: Carelog 일정 (/app/schedule). 가상 고객·일정 값.</li>
</ul>
<h2>화면 형태 시안 (설명 없음, 재현 시안)</h2>
<ul>
<li><a href="screens/dev-ai-landing.html">screens/dev-ai-landing.html</a>: Dev AI 랜딩 화면 형태. 비교 열·노트 없음.</li>
<li><a href="screens/finance-home.html">screens/finance-home.html</a>: Finance 검토 홈 화면 형태.</li>
<li><a href="screens/carelog-schedule.html">screens/carelog-schedule.html</a>: Carelog 일정 화면 형태.</li>
</ul>
<h2>측정 결과</h2>
<ul>
<li><a href="RESULTS.md">RESULTS.md</a>: 요약 표, 케이스 목록, 후보 규칙, 한계.</li>
<li><a href="results.json">results.json</a>: 요소 단위 원자료. <a href="summary.json">summary.json</a>: 집계.</li>
<li><a href="shots/">shots/</a>: 360·1440 대표 스크린샷(deviceScaleFactor 1, 용량 작게).</li>
<li><a href="shots-r5/">shots-r5/</a>: 5차 비교 시안 7개 폭 + 화면 형태 시안 스크린샷.</li>
</ul>
<h2>재사용과 생성</h2>
<ul>
<li>tokens.css, PretendardVariable.woff2: 사본 없이 ../responsive/ 의 원본을 상대경로로 참조한다.</li>
<li>측정: measure-v2.js (responsive/measure.js 로직을 복제해 3화면·KO/EN으로 확장). 생성: build.js.</li>
</ul>
</div>
</main>
</body>
</html>
`;
  fs.writeFileSync(path.join(DIR, 'index.html'), html);
}

// ---------------- 4. 화면 형태 시안 (설명 없음, 화면 전용 CSS) ----------------
// 색·모서리·면: 제품 소스(devai/finance/carelog CSS)와 현재 제품 캡처 기준 값. 와이어프레임용 공용 CSS를 쓰지 않는다.
// 문구: 현재 제품 캡처 문구. 비교 열·노트·dyn-* 긴 문자열 없음.
const ICON = {
  cal: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
  people: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18.5 20a6.5 6.5 0 0 0-3-5.5"/></svg>',
  person: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
  check: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.5 2.5L16 9.5"/></svg>',
  list: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="3"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>',
};

const SCREEN_CSS = `
*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; font-family: var(--font-sans); font-size: 15px; line-height: 24px; color: #191f28; background: #f2f4f6; }
a { color: inherit; text-decoration: none; }
.app { display: flex; min-height: 812px; }
.col { flex: 1; min-width: 0; display: flex; flex-direction: column; }
.topbar { display: flex; align-items: center; justify-content: space-between; min-height: 56px; padding: 0 20px; background: #fff; border-bottom: 1px solid #eceef1; }
.brand { font-size: 16px; line-height: 24px; font-weight: 700; color: #191f28; }
.main { flex: 1; padding: 24px 20px 32px; min-width: 0; }
.inner { min-width: 0; }
.tabbar { display: flex; margin-top: auto; background: #fff; border-top: 1px solid #eceef1; padding: 6px 0 10px; }
.tabbar a { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 2px; font-size: 12px; line-height: 16px; color: #5f6b7a; padding: 4px 0; }
.tabbar a[aria-current] { color: var(--tab-on); font-weight: 700; }
.tabbar a[aria-current] .ic { background: var(--tab-face); border-radius: 12px; padding: 4px 16px; }
.rail { display: none; }
.pill { display: inline-block; padding: 4px 12px; border-radius: 999px; font-size: 12px; line-height: 18px; font-weight: 700; }
.eyebrow { font-size: 12px; line-height: 18px; font-weight: 700; color: #1d64d8; }
h1.h1 { margin: 10px 0 0; font-size: 26px; line-height: 34px; font-weight: 800; letter-spacing: -0.02em; word-break: keep-all; overflow-wrap: break-word; text-wrap: balance; }
.lead { margin: 12px 0 0; font-size: 15px; line-height: 24px; color: #4e5968; word-break: keep-all; overflow-wrap: break-word; text-wrap: pretty; }
.h2 { margin: 0; font-size: 18px; line-height: 26px; font-weight: 700; word-break: keep-all; text-wrap: balance; }
.h3 { margin: 0; font-size: 16px; line-height: 24px; font-weight: 700; word-break: keep-all; text-wrap: pretty; }
.body { margin: 6px 0 0; font-size: 14px; line-height: 22px; color: #4e5968; word-break: keep-all; overflow-wrap: break-word; text-wrap: pretty; }
.meta { font-size: 13px; line-height: 19px; color: #5f6b7a; }
.card { background: #fff; border-radius: 20px; padding: 20px; }
.btn { display: flex; align-items: center; justify-content: center; min-height: 50px; padding: 12px 20px; border-radius: 999px; font-size: 15px; line-height: 22px; font-weight: 700; text-align: center; word-break: keep-all; overflow-wrap: break-word; width: 100%; }
.btn-auto, .btn-inline, .btn-center, .empty .btn { display: inline-flex; width: auto; min-width: 136px; }
.btn-auto { align-self: flex-start; }
.btn-r { align-self: flex-end; }
.btn-center { align-self: center; }
.btn-brand-g { background: #216247; color: #fff; }
.btn-white { background: #fff; color: #172520; border: 1px solid #d5dbe2; }
.btn-blue { background: #1d64d8; color: #fff; border-radius: 16px; }
.btn-teal { background: #007974; color: #fff; border-radius: 16px; }
.btn-soft-teal { background: #d9f1ef; color: #00605c; }
.btn-face { background: #f2f4f6; color: #191f28; }
.ctas { display: flex; flex-direction: column; gap: 10px; margin-top: 24px; }
.ctas .btn { width: 100%; }
.card-dark { margin-top: 28px; padding: 24px 20px; border-radius: 24px; background: #162e25; color: #f6f6f1; }
.q-dark { margin: 10px 0 0; font-size: 18px; line-height: 27px; font-weight: 700; word-break: keep-all; text-wrap: balance; }
.step { display: flex; align-items: center; gap: 12px; margin-top: 16px; padding-top: 16px; border-top: 1px solid rgba(246,246,241,0.16); font-size: 15px; line-height: 22px; word-break: keep-all; }
.num { flex: 0 0 auto; width: 30px; height: 30px; border-radius: 999px; background: #e0f4a5; color: #162e25; font-weight: 800; display: flex; align-items: center; justify-content: center; font-size: 14px; }
.uses { display: grid; grid-template-columns: 1fr; gap: 12px; margin-top: 16px; }
.uses .card { padding: 18px 20px; }
.uses .card .tag { font-size: 12px; line-height: 18px; font-weight: 700; color: #216247; }
.field-card { margin-top: 20px; display: flex; flex-direction: column; align-items: stretch; }
.field-label { font-size: 15px; line-height: 22px; font-weight: 700; }
.textbox { margin-top: 10px; min-height: 120px; padding: 14px 16px; border: 1px solid #d5dbe2; border-radius: 14px; font-size: 15px; line-height: 24px; color: #5f6b7a; word-break: keep-all; text-wrap: pretty; }
.helper { margin-top: 8px; font-size: 13px; line-height: 19px; color: #4e5968; word-break: keep-all; }
.qlist { margin-top: 24px; }
.qlist .row { padding: 16px 0; border-top: 1px solid #e5e8eb; font-size: 15px; line-height: 22px; word-break: keep-all; }
.qlist .row:last-child { border-bottom: 1px solid #e5e8eb; }
.policy { margin-top: 20px; padding: 16px; border-radius: 16px; background: #eef1f4; font-size: 13px; line-height: 20px; color: #4e5968; word-break: keep-all; text-wrap: pretty; }
.rec { margin-top: 12px; }
.rec .card { padding: 18px 20px; }
.week { display: flex; gap: 6px; margin-top: 20px; }
.week span { flex: 1; text-align: center; font-size: 12px; line-height: 18px; color: #5f6b7a; padding: 8px 0; border-radius: 14px; border: 1px solid transparent; }
.week b { display: block; font-size: 17px; line-height: 24px; color: #191f28; }
.week .on { background: #d9f1ef; border-color: #007974; color: #00605c; }
.week .on b { color: #00605c; }
.empty { margin-top: 20px; padding: 32px 20px; text-align: center; }
.empty .btn { min-width: 160px; margin: 18px auto 0; }
.head-row { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; }
.head-row .btn { width: auto; min-height: 40px; padding: 8px 16px; font-size: 14px; flex: 0 0 auto; }
.badge-warn { display: inline-block; padding: 2px 10px; border-radius: 999px; background: #ffe9e6; color: #b42318; font-size: 12px; line-height: 18px; font-weight: 700; }
.cue { display: inline-block; margin-top: 16px; padding: 4px 12px; border-radius: 999px; background: #fff4d6; color: #8a5a00; font-size: 13px; line-height: 19px; font-weight: 700; }
.agenda { margin-top: 16px; }
.agenda .row { padding: 18px 0; border-top: 1px solid #e5e8eb; }
.agenda .row:last-child { border-bottom: 1px solid #e5e8eb; }
.meta-row { display: flex; justify-content: space-between; gap: 8px; align-items: center; }
.rail-nav { display: none; }
@media (min-width: 1024px) {
  .app { min-height: 900px; }
  .topbar { padding: 0 48px; }
  .rail { display: flex; flex-direction: column; width: 232px; padding: 32px 16px; background: #fff; border-right: 1px solid #eceef1; }
  .rail a { display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 12px; font-size: 15px; line-height: 22px; color: #4e5968; }
  .rail a[aria-current] { background: var(--tab-face); color: var(--tab-on); font-weight: 700; }
  .tabbar { display: none; }
  .main { padding: 56px 48px 96px; }
  .inner { max-width: 720px; margin: 0 auto; }
  h1.h1 { font-size: 34px; line-height: 42px; }
  .uses { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .btn { width: auto; min-width: 150px; align-self: flex-start; }
  .btn-full { width: 100%; }
  .btn-r { display: inline-flex; width: auto; min-width: 150px; align-self: flex-end; }
  .ctas .btn { width: auto; }
  .ctas { flex-direction: row; flex-wrap: wrap; }
  .hero { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); gap: 48px; align-items: center; }
  .hero h1.h1 { font-size: 52px; line-height: 60px; }
  .landing-main { padding: 64px 48px 96px; }
  .wide { max-width: 1120px; margin: 0 auto; }
}
`;

const screenPage = (file, { title, product, bodyHtml, vars }) => {
  const html = `<!doctype html>
<html lang="ko" data-lang="ko"${product ? ` data-product="${product}"` : ''} data-mode="light" data-density="comfortable">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<link rel="stylesheet" href="../../responsive/tokens.css">
<style>:root { ${vars} }</style>
<style>${SCREEN_CSS}</style>
</head>
<body>
${bodyHtml}
</body>
</html>
`;
  fs.mkdirSync(path.join(DIR, 'screens'), { recursive: true });
  fs.writeFileSync(path.join(DIR, 'screens', file), html);
};

function screens() {
  // Dev AI: 제품 팔레트(paper #f6f6f1, ink #172520, green #216247, dark #162e25, lime #e0f4a5). 현재 문구.
  screenPage('dev-ai-landing.html', {
    title: 'Dev AI 랜딩 재현 시안 (화면 형태, 설명 없음, 현재 제품 문구 기준)',
    vars: '--tab-on: #216247; --tab-face: #e3efe8;',
    bodyHtml: `<div class="app" style="flex-direction:column;background:#f6f6f1">
<header class="topbar" style="background:#f6f6f1;border-bottom:0"><span class="brand" style="color:#172520">Dev AI</span><span class="meta">준비 중</span></header>
<main class="main landing-main"><div class="wide">
<section class="hero">
<div>
<span class="pill" style="background:#e3efe8;color:#216247">무료 Open Beta</span>
<h1 class="h1" style="color:#172520">AI와 일하는 방법을,<br>더 명확하게.</h1>
<p class="lead" style="color:#4a5a52">Dev AI는 평소 쓰는 AI에 업무 지식, 진행 절차, 확인 기준을 연결해요.</p>
<p class="body" style="color:#172520;font-weight:600">Open Beta는 운영자 승인 없이 이메일 인증 후 이용하는 방식이에요. 가입·로그인은 열리는 대로 안내드릴게요. 연결은 Claude를 먼저 검증하고, 다른 AI는 연결 검증 예정이에요.</p>
<p class="body" style="color:#5f6b7a">Dev AI는 업무 방법을 확인하고 안내하며, 실제 작업은 연결한 AI가 수행한다.</p>
<div class="ctas">
<a class="btn btn-brand-g" href="#">사용 가이드 보기</a>
<a class="btn btn-white" href="#">베타 신청 안내</a>
</div>
<p class="body" style="margin:12px 0 0;color:#8a4b12;font-weight:700">신청 접수 준비 중</p>
</div>
<div class="card-dark" style="background:#162e25">
<span class="pill" style="background:#f6f6f1;color:#162e25">예시 그림 · 실제 AI 응답 아님</span>
<p class="q-dark">“이번 작업을 어떤 순서로 진행하면 좋을까?”</p>
<div class="step"><span class="num">1</span>목표와 필요한 자료 확인</div>
<div class="step"><span class="num">2</span>작업 순서와 확인 항목 정리</div>
<div class="step"><span class="num">3</span>완료 기준에 맞춰 결과 점검</div>
</div>
</section>
<section style="margin-top:44px">
<h2 class="h2" style="color:#172520">실제 업무에서는 이렇게 써요</h2>
<p class="meta" style="margin-top:4px">예시 화면 · 실제 AI 응답 아님</p>
<div class="uses">
<div class="card"><span class="tag">보고서 정리</span><h3 class="h3" style="margin-top:6px;color:#172520">결론과 핵심부터 정리하기</h3><p class="body">“이 보고서를 결론과 핵심부터 정리해 줘.”</p></div>
<div class="card"><span class="tag">문서 작성</span><h3 class="h3" style="margin-top:6px;color:#172520">읽기 쉬운 한국어로 다듬기</h3><p class="body">“이 글을 처음 읽는 사람도 이해할 수 있는 한국어로 다듬어 줘.”</p></div>
<div class="card"><span class="tag">개발 착수</span><h3 class="h3" style="margin-top:6px;color:#172520">구현 전에 확인할 것</h3><p class="body">“이 기능을 구현하기 전에 확인할 개발 절차를 알려 줘.”</p></div>
</div>
</section>
<section style="margin-top:44px">
<h2 class="h2" style="color:#172520">Open Beta는 개발자 중심이에요</h2>
<p class="body" style="margin-top:8px">무료로 외부 개발자와 함께 연결 기능을 검증하는 단계예요. 신청 접수가 열리면 안내드릴게요. 가입·로그인 기능도 열리는 대로 안내드릴게요.</p>
<div class="ctas"><a class="btn btn-brand-g btn-auto" href="#">베타 신청 안내</a></div>
</section>
</div></main>
</div>`,
  });

  // Finance: 제품 팔레트(page #f2f4f6, card #fff, primary #1d64d8, 정책 면 연한 회색). 현재 문구.
  const financeMain = `
<h1 class="h1" style="margin-top:0">어떤 판단을 검토할까요?</h1>
<p class="lead">예시를 통해 투자 판단 전에 확인할 항목과 근거를 어떤 순서로 살펴보는지 알아보세요.</p>
<div class="card field-card">
<p class="body" style="margin-top:0">현재 검토 결과는 입력한 질문에 대한 실제 분석이 아닌 화면 흐름 예시입니다.</p>
<div class="field-label" style="margin-top:14px">내가 한 질문</div>
<div class="textbox">예) 보유 중인 반도체 ETF를 지금 추가 매수해도 될까?</div>
<p class="helper">입력한 질문은 예시 결과 상단에 표시돼요.</p>
<div class="btn btn-blue btn-r" style="margin-top:16px">예시 검토 시작</div>
<p class="policy">검토는 매수·매도 추천이나 수익률 예측을 제공하지 않습니다. 확인하지 못한 내용은 모르는 것으로 남깁니다.</p>
</div>
<section class="qlist">
<h2 class="h2" style="margin-bottom:6px">이런 질문으로 시작해 보세요</h2>
<div class="row">보유 중인 반도체 ETF를 지금 추가 매수해도 될까?</div>
<div class="row">이번 분기 실적 전망에서 먼저 확인할 것은 무엇일까?</div>
<div class="row">손실 중인 종목을 계속 보유할 때 어떤 근거를 확인해야 할까?</div>
</section>
<section style="margin-top:28px">
<h2 class="h2">최근 기록</h2>
<div class="rec"><div class="card"><p class="h3">가상 기록: 반도체 펀드 평가 변동 확인</p><p class="meta" style="margin-top:4px">샘플 데이터</p></div></div>
<div class="btn btn-white btn-auto" style="margin-top:16px">전체 기록 보기</div>
</section>`;
  screenPage('finance-home.html', {
    title: 'Finance 검토 홈 재현 시안 (화면 형태, 설명 없음, 현재 제품 문구 기준)',
    product: 'finance',
    vars: '--tab-on: #1d64d8; --tab-face: #e8f0fd;',
    bodyHtml: `<div class="app">
<nav class="rail" aria-label="주요 메뉴"><a href="#" aria-current="page"><span class="ic">${ICON.check}</span>검토</a><a href="#"><span class="ic">${ICON.list}</span>저널</a></nav>
<div class="col">
<header class="topbar"><span class="brand">AI 투자 체크리스트</span><span class="meta">로그인</span></header>
<main class="main"><div class="inner">${financeMain}</div></main>
<nav class="tabbar" aria-label="하단 메뉴"><a href="#" aria-current="page"><span class="ic">${ICON.check}</span>검토</a><a href="#"><span class="ic">${ICON.list}</span>저널</a></nav>
</div>
</div>`,
  });

  // Carelog: 제품 primary #007974(라이트), subtle #d9f1ef. 빈 상태. 주 행동은 "첫 고객 추가" 하나.
  const carelogMain = `
<div class="head-row">
<div><h1 class="h1" style="margin-top:0">일정</h1><p class="lead" style="margin-top:6px">예정된 일정과 기록을 시간순으로 확인해요.</p></div>
<a class="btn btn-soft-teal" href="#">+ 일정</a>
</div>
<div class="week">
<span>월<b>10</b></span><span class="on">화<b>11</b></span><span>수<b>12</b></span><span>목<b>13</b></span><span>금<b>14</b></span><span>토<b>15</b></span><span>일<b>16</b></span>
</div>
<div class="card empty">
<p class="h3">먼저 고객을 추가해 주세요</p>
<p class="body">첫 고객을 추가하면 일정을 시작할 수 있어요.</p>
<a class="btn btn-teal" href="#">첫 고객 추가</a>
</div>`;
  screenPage('carelog-schedule.html', {
    title: 'Carelog 일정 재현 시안 (화면 형태, 설명 없음, 현재 제품 빈 상태 기준)',
    product: 'carelog-a',
    vars: '--tab-on: #007974; --tab-face: #d9f1ef;',
    bodyHtml: `<div class="app">
<nav class="rail" aria-label="주요 메뉴"><a href="#" aria-current="page"><span class="ic">${ICON.cal}</span>일정</a><a href="#"><span class="ic">${ICON.people}</span>고객</a><a href="#"><span class="ic">${ICON.person}</span>계정</a></nav>
<div class="col">
<header class="topbar"><span class="brand">Carelog</span></header>
<main class="main"><div class="inner">${carelogMain}</div></main>
<nav class="tabbar" aria-label="하단 메뉴"><a href="#" aria-current="page"><span class="ic">${ICON.cal}</span>일정</a><a href="#"><span class="ic">${ICON.people}</span>고객</a><a href="#"><span class="ic">${ICON.person}</span>계정</a></nav>
</div>
</div>`,
  });
}

landing();
finance();
carelog();
screens();
index();
console.log('built: index.html dev-ai-landing.html finance-home.html carelog-schedule.html');
