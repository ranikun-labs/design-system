# Builds the three Finance journal-detail candidates from ONE shared synthetic data set,
# so the comparison differs only in composition, typography, spacing and emphasis.
# Preview-only helper (not a token converter). Run: python3 -I build_candidates.py <mode>
import sys, html
MODE = sys.argv[1] if len(sys.argv) > 1 else "light"
E = html.escape

D = dict(
    kind="판단 기록", target="가나다전자 (예시)", decision="비중을 유지하기로 했어요", decision_short="비중 유지",
    feeling="불안", saved="2026년 11월 10일 (화) 14:10", saved_short="11월 10일 14:10", age="14일 전",
    reason="실적 발표 전이라 새로 사지 않고 지금 비중을 유지하기로 했어요. 매출은 늘었지만 이익률이 낮아진 이유를 아직 몰라요. 발표에서 비용 설명을 듣고 다시 판단할게요.",
    questions=["이익률 하락이 일회성인지 어떻게 확인하지?", "비용 증가가 다음 분기에도 이어질까?"],
    ctx_question="가나다전자(예시)의 실적 발표 전에 무엇을 확인하면 좋을까요?",
    checks=[("최근 3개 분기 매출 추이", True), ("사업 부문별 비중 변화", True), ("발표 일정과 시장 기대치의 출처", False)],
    fact=("매출이 3개 분기 연속 늘었어요.", "사업보고서 요약 (예시)", "2026.09.30"),
    retro=dict(date="11월 20일", missed="이익률 하락을 늦게 확인했어요. 발표 전에 부문별 이익률을 먼저 봤어야 했어요.",
               rule="실적 발표 전에는 이익률 추이부터 확인한다"),
)
I = {
 "back": '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>',
 "chev": '<svg class="chev" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>',
 "check": '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
 "edit": '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497zM15 5l4 4"/></svg>',
 "hide": '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>',
 "info": '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>',
 "plus": '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14M12 5v14"/></svg>',
}

def page(title, body, extra_css=""):
    return f"""<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{E(title)}</title><link rel="stylesheet" href="../tokens.css"><link rel="stylesheet" href="../ds.css"><style>html,body{{margin:0;background:var(--color-bg-page)}}{extra_css}</style></head>
<body class="ds" data-product="finance" data-mode="{MODE}" data-density="comfortable">{body}</body></html>"""

def checks_html(mark_on_cls="mark on", mark_off_cls="mark off"):
    out = []
    for label, done in D["checks"]:
        if done:
            out.append(f'<li class="check"><span class="{mark_on_cls}" aria-hidden="true">{I["check"]}</span><span>{E(label)} <span class="sr">확인함</span></span></li>')
        else:
            out.append(f'<li class="check"><span class="{mark_off_cls}" aria-hidden="true"></span><span>{E(label)}<span class="t-meta" style="display:block">아직 확인하지 않았어요</span></span></li>')
    return "".join(out)

# ---------------- Candidate A: current Foundation, refined ----------------
A_CSS = """
.a-badge{display:inline-flex;font-size:12px;line-height:16px;font-weight:600;padding:3px 8px;border-radius:var(--radius-badge);background:var(--color-surface-control);color:var(--color-text-secondary)}
.a-badge.brand{background:var(--color-brand-subtle);color:var(--color-brand-deep)}
.a-badge.outline{background:transparent;box-shadow:inset 0 0 0 1px var(--color-line-border)}
.a-eyebrow{font-size:13px;line-height:18px;color:var(--color-text-tertiary);font-weight:500}
.a-display{font-size:28px;line-height:36px;font-weight:700;letter-spacing:-0.02em;color:var(--color-text-strong)}
.a-sechead{font-size:18px;line-height:26px;font-weight:700;color:var(--color-text-strong);padding:0 4px}
.a-section{display:flex;flex-direction:column;gap:12px}
.a-card{background:var(--color-surface-card);border-radius:var(--radius-card);padding:20px;display:flex;flex-direction:column;gap:16px}
.a-kv .r{display:grid;grid-template-columns:120px minmax(0,1fr);gap:12px;padding:12px 0;align-items:baseline}
.a-kv .r+.r{border-top:1px solid var(--color-line-divider)}
.a-kv .k{font-size:14px;color:var(--color-text-tertiary)}
.a-kv .v{font-size:15px;color:var(--color-text-strong)}
.a-notice{display:flex;gap:10px;padding:12px 14px;border-radius:var(--radius-inset);background:var(--color-status-info-bg);box-shadow:inset 0 0 0 1px var(--color-line-border);font-size:14px;line-height:20px;color:var(--color-text-secondary)}
.a-notice .ico{color:var(--color-status-info-fg)}
.a-page{padding:8px 16px 48px;display:flex;flex-direction:column;gap:32px}
.a-check{display:flex;gap:12px;align-items:flex-start}
.a-box{width:22px;height:22px;border-radius:6px;flex:none;display:flex;align-items:center;justify-content:center;box-shadow:inset 0 0 0 1.5px var(--color-line-control);margin-top:1px}
.a-box.on{background:var(--color-brand-strong);box-shadow:none;color:var(--color-brand-on-strong)}
"""
def cand_a():
    q = "".join(f'<li>{E(x)}</li>' for x in D["questions"])
    checks = []
    for label, done in D["checks"]:
        box = f'<span class="a-box on">{I["check"]}</span>' if done else '<span class="a-box"></span>'
        sub = '' if done else '<span class="a-eyebrow" style="display:block">아직 확인하지 않았어요</span>'
        checks.append(f'<li class="a-check">{box}<span>{E(label)}{sub}</span></li>')
    f = D["fact"]
    body = f"""<div class="phone">
<header class="appbar"><button class="iconbtn" aria-label="뒤로">{I['back']}</button><span class="appbar-title" style="font-size:20px;font-weight:700">판단 기록</span>
<button class="iconbtn" aria-label="수정">{I['edit']}</button><button class="iconbtn" aria-label="숨기기 (삭제)">{I['hide']}</button></header>
<main class="a-page">
 <div class="a-card"><span class="a-eyebrow">{E(D['kind'])} · {E(D['saved_short'])}</span><h1 class="a-display">{E(D['decision'])}</h1>
  <div class="inline"><span class="a-badge brand">{E(D['kind'])}</span><span class="a-badge outline">예시 데이터</span></div></div>
 <section class="a-section"><h2 class="a-sechead">내가 적은 이유</h2><div class="a-card"><p>{E(D['reason'])}</p>
  <div class="a-kv"><div class="r"><span class="k">대상</span><span class="v">{E(D['target'])}</span></div><div class="r"><span class="k">그때 마음</span><span class="v">{E(D['feeling'])}</span></div><div class="r"><span class="k">기록 시점</span><span class="v">{E(D['saved'])}</span></div></div></div></section>
 <section class="a-section"><h2 class="a-sechead">다음에 확인할 질문</h2><div class="a-card"><ul class="qlist">{q}</ul><button class="btn btn--subtle btn--block">{I['plus']}질문 추가</button></div></section>
 <section class="a-section"><h2 class="a-sechead">당시 검토 맥락</h2><div class="a-card">
  <div class="a-kv"><div class="r"><span class="k">그때 한 질문</span><span class="v">{E(D['ctx_question'])}</span></div></div>
  <ul class="stack-12">{''.join(checks)}</ul>
  <div class="stack-4"><span class="a-eyebrow">내가 남긴 사실</span><p class="t-strong">{E(f[0])}</p><span class="a-eyebrow">출처 {E(f[1])} · 기준일 {E(f[2])}</span></div>
  <div class="a-notice"><span class="ico">{I['info']}</span><p>저장한 시점 그대로예요. 이후 검토 결과가 바뀌어도 이 맥락은 바뀌지 않아요.</p></div></div></section>
 <section class="a-section"><h2 class="a-sechead">복기</h2><div class="a-card">
  <div class="stack-4"><span class="t-content-title">{E(D['retro']['date'])} 복기</span><p class="t-supporting">놓친 점: {E(D['retro']['missed'])}</p><p class="t-supporting">다음 판단 규칙: {E(D['retro']['rule'])}</p></div>
  <button class="btn btn--strong btn--block">복기하기</button><p class="a-eyebrow">복기는 원래 기록을 고치지 않고 새 기록으로 남아요.</p></div></section>
</main></div>"""
    return page("후보 A · 기존 Foundation 정제", body, A_CSS)

# ---------------- Candidate B: observed Toss-like information hierarchy ----------------
B_CSS = """
.b-page{padding:8px 12px 48px;display:flex;flex-direction:column;gap:40px}
.b-head{padding:4px 8px 0;display:flex;flex-direction:column;gap:6px}
.b-card{background:var(--color-surface-card);border-radius:var(--radius-card);padding:20px;display:flex;flex-direction:column;gap:16px}
.b-section{display:flex;flex-direction:column;gap:12px}
.b-section>h2{padding:0 8px}
.b-inset{background:var(--color-surface-inset);border-radius:var(--radius-inset);padding:14px 16px;font-size:13px;line-height:19px;color:var(--color-text-secondary)}
.b-inset li{padding-left:10px;text-indent:-10px}
.b-inset li::before{content:"- "}
.b-rule{color:var(--color-brand-deep);font-weight:700}
"""
def cand_b():
    q = "".join(f'<li>{E(x)}</li>' for x in D["questions"])
    f = D["fact"]; done = sum(1 for _, d in D["checks"] if d)
    body = f"""<div class="phone">
<header class="appbar"><button class="iconbtn" aria-label="뒤로">{I['back']}</button><span class="spacer"></span></header>
<main class="b-page">
 <div class="b-head"><div class="between" style="align-items:flex-start"><h1 class="t-page-title">{E(D['target'])}</h1><button class="btn btn--neutral btn--small">수정</button></div>
  <p class="t-meta">{E(D['kind'])} · {E(D['saved'])} · 예시 데이터</p></div>
 <div class="b-card">
  <div class="inline"><span class="t-content-title">{E(D['decision_short'])}</span><span class="t-supporting">그때 마음은 {E(D['feeling'])}</span></div>
  <p class="t-body">{E(D['reason'])}</p>
  <div class="actions"><button class="btn btn--subtle btn--block">복기하기</button>
   <div class="pair"><button class="btn btn--neutral">질문 추가</button><button class="btn btn--neutral">숨기기</button></div></div>
 </div>
 <section class="b-section"><h2 class="t-section-title">다음에 확인할 질문</h2><div class="b-card"><ul class="qlist">{q}</ul></div></section>
 <section class="b-section"><h2 class="t-section-title">당시 검토 맥락</h2><div class="b-card">
  <div class="kv"><div class="kv-row"><span class="k">저장한 때</span><span class="v">{E(D['saved_short'])}</span></div>
   <div class="kv-row"><span class="k">확인한 항목</span><span class="v">{len(D['checks'])}개 중 {done}개</span></div>
   <div class="kv-row"><span class="k">남긴 사실</span><span class="v">1개</span></div></div>
  <div class="divider"></div>
  <div class="stack-4"><span class="t-meta">그때 한 질문</span><p class="t-body">{E(D['ctx_question'])}</p></div>
  <ul class="stack-12">{checks_html()}</ul>
  <div class="stack-4"><span class="t-meta">내가 남긴 사실</span><p class="t-body t-strong">{E(f[0])}</p><span class="t-meta">출처 {E(f[1])} · 기준일 {E(f[2])}</span></div>
  <ul class="b-inset"><li>저장한 시점 그대로예요.</li><li>이후 검토 결과가 바뀌어도 바뀌지 않아요.</li><li>저장하지 않은 해석과 모르는 것은 남지 않아요.</li></ul>
 </div></section>
 <section class="b-section"><h2 class="t-section-title">복기 기록</h2><div class="b-card">
  <div class="inline"><span class="t-content-title">{E(D['retro']['date'])} 복기</span><span class="t-meta">원래 기록은 그대로예요</span></div>
  <p class="t-body">{E(D['retro']['missed'])}</p>
  <div class="divider"></div>
  <div class="between" style="align-items:baseline"><span class="t-supporting">다음 판단 규칙</span></div>
  <p class="b-rule">{E(D['retro']['rule'])}</p>
 </div></section>
</main></div>"""
    return page("후보 B · 관찰한 정보 계층 중심", body, B_CSS)

# ---------------- Candidate C: Architect recommendation (Ranikun Labs) ----------------
C_CSS = ".sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}"
def cand_c():
    q = "".join(f'<li>{E(x)}</li>' for x in D["questions"])
    f = D["fact"]
    body = f"""<div class="phone">
<header class="appbar"><button class="iconbtn" aria-label="뒤로">{I['back']}</button><span class="spacer"></span>
 <button class="btn btn--text-neutral">수정</button><button class="btn btn--text-neutral">숨기기</button></header>
<main class="page">
 <div class="page-header"><p class="t-meta">{E(D['kind'])} · {E(D['saved'])}</p><h1 class="t-page-title">{E(D['decision'])}</h1>
  <p class="t-supporting">{E(D['target'])} · 그때 마음은 {E(D['feeling'])} · <span class="t-meta">예시 데이터</span></p></div>
 <div class="card">
  <div class="stack"><span class="t-label">내가 쓴 이유</span><p class="t-reading">{E(D['reason'])}</p></div>
  <div class="divider"></div>
  <div class="stack"><div class="between"><span class="t-label">다음에 확인할 질문</span><button class="btn btn--text btn--small" style="margin-right:-8px">{I['plus']}추가</button></div><ul class="qlist">{q}</ul></div>
 </div>
 <section class="section"><div class="section-head"><h2 class="t-section-title">복기</h2><span class="t-meta">1건</span></div>
  <div class="card"><ol class="timeline">
   <li class="tl-item"><span class="tl-node now" aria-hidden="true"></span><div class="tl-body"><p class="t-meta">{E(D['retro']['date'])} · 새로 남긴 복기</p>
    <p class="t-body">{E(D['retro']['missed'])}</p>
    <div class="inset"><span class="t-label">다음 판단 규칙</span><p class="t-content-title">{E(D['retro']['rule'])}</p></div></div></li>
   <li class="tl-item"><span class="tl-node" aria-hidden="true"></span><div class="tl-body"><p class="t-meta">{E(D['saved_short'])} · 원래 기록 (그대로 보존)</p></div></li>
  </ol></div>
  <p class="t-meta" style="padding:0 4px">복기는 원래 기록을 고치지 않고 새 기록으로 쌓여요.</p></section>
 <section class="section"><div class="section-head"><h2 class="t-section-title">당시 검토 맥락</h2><span class="t-meta">{E(D['saved_short'])} 저장</span></div>
  <div class="card">
   <div class="stack-4"><span class="t-label">그때 한 질문</span><p class="t-body">{E(D['ctx_question'])}</p></div>
   <div class="stack"><span class="t-label">확인한 항목 · 3개 중 2개</span><ul class="stack">{checks_html()}</ul></div>
   <div class="stack-4"><span class="t-label">내가 남긴 사실</span><p class="t-body t-strong">{E(f[0])}</p><span class="t-meta">출처 {E(f[1])} · 기준일 {E(f[2])}</span></div>
   <p class="t-meta">저장한 시점 그대로예요. 이후 검토 결과가 바뀌어도 바뀌지 않아요.</p>
  </div></section>
</main>
<div class="footer-action"><button class="btn btn--strong btn--block">복기하기</button></div>
</div>"""
    return page("후보 C · Ranikun Labs 추천안", body, C_CSS)

suffix = "" if MODE == "light" else "-dark"
for name, fn in (("A", cand_a), ("B", cand_b), ("C", cand_c)):
    html_out = fn().replace('<span class="sr">', '<span class="sr" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">')
    open(f"journal-{name}{suffix}.html", "w", encoding="utf-8").write(html_out)
print("built", MODE)
