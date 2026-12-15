import os
OUT=os.path.dirname(os.path.abspath(__file__))
BACK='<button class="iconbtn" aria-label="뒤로"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg></button>'
CHEV='<svg class="chev" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>'
CK='<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>'
PLUS='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14M12 5v14"/></svg>'
CSS='''[hidden]{display:none!important}html,body{margin:0;background:var(--color-bg-page)}.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
textarea.input,input.input{display:block;width:100%;border:0;font-family:inherit}textarea.input{resize:none}input.input::placeholder{color:var(--color-text-tertiary)}
.chips{display:flex;flex-wrap:wrap;gap:var(--space-8)}.check-btn{appearance:none;border:0;background:transparent;text-align:left;font:inherit;color:var(--color-text-strong);padding:var(--space-8) 0;min-height:var(--touch-min);cursor:pointer;width:100%}.check-btn .mark{margin-top:0}
.row-end{display:flex;flex-direction:column;align-items:flex-end;gap:var(--space-4)}'''
DCSS='''.col{display:flex;flex-direction:column;gap:var(--layout-section-gap);min-width:0}.list-row.sel{background:var(--color-brand-subtle);border-radius:var(--radius-control);margin:0 calc(-1 * var(--space-12));padding-left:var(--space-12);padding-right:var(--space-12)}.list-row.sel .t-content-title{color:var(--color-brand-deep)}.list-row.sel + .list-row,.list-row:has(+ .list-row.sel){border-top-color:transparent}.dmain .btn--block{max-width:none}'''
def doc(title,prod,mode,dens,body,desk=False):
    return f'''<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title><link rel="stylesheet" href="../tokens.css"><link rel="stylesheet" href="../ds.css"><style>{CSS}{DCSS if desk else ""}</style></head>
<body class="ds" data-product="{prod}" data-mode="{mode}" data-density="{dens}">{body}</body></html>
'''
def sec(title,inner,meta=None,right=None):
    r = f'<span class="t-meta">{meta}</span>' if meta else (right or '')
    return f'<section class="section"><div class="section-head"><h2 class="t-section-title">{title}</h2>{r}</div>{inner}</section>'
NAVI={"검토":'<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497zM15 5l4 4"/>',"저널":'<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/>',"일정":'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M8 2v4M16 2v4M3 10h18"/>',"고객":'<circle cx="12" cy="7" r="4"/><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/>'}
def tabbar(l,on):
    ic=lambda t:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+NAVI[t]+'</svg>'
    return '<nav class="tabbar" aria-label="주 메뉴">'+''.join(f'<a class="tab{" on" if t==on else ""}"{" aria-current=\"page\"" if t==on else ""}>{ic(t)}{t}</a>' for t in l)+'</nav>'
def check(on,text,note=None):
    m=f'<span class="mark on" aria-hidden="true">{CK}</span>' if on else '<span class="mark off" aria-hidden="true"></span>'
    s='<span class="sr">확인함</span>' if on else '<span class="sr">아직 확인하지 않음</span>'
    n=f'<span class="t-meta" style="display:block">{note}</span>' if note else ''
    return f'<li class="check">{m}<span>{text} {s}{n}</span></li>'

# ---------- Finance start
def fin_start(mode):
    b=f'''<div class="phone"><main class="page" style="padding-top:var(--space-24)">
 <div class="page-header"><p class="t-meta">검토 · 예시 데이터</p><h1 class="t-page-title">무엇을 검토할까요?</h1><p class="t-supporting">판단하려는 상황을 적으면 확인할 것과 아직 모르는 것을 나눠 보여 줘요.</p></div>
<div class="card"><div class="field"><textarea class="input area" aria-label="검토할 질문">가나다전자(예시)의 실적 발표 전에 무엇을 확인하면 좋을까요?</textarea>
  <p class="t-meta">판단은 직접 내려요.</p></div>
  <button class="btn btn--strong btn--block">검토 시작</button></div>
 {sec("작성 중인 검토",f"""<div class="card tight">
  <div class="inline"><span class="status info">제안 · 모의 동작</span><span class="t-meta">어제 저장 (예시)</span></div>
  <div class="stack-4"><p class="t-content-title">이어서 쓸 검토 초안이 1건 있어요</p><p class="t-supporting">“분기 실적 발표 전에 확인할 것” · 서버에 저장된 초안</p></div>
  <div class="actions"><div class="pair"><button class="btn btn--subtle">이어쓰기</button><button class="btn btn--neutral">새로 시작</button></div></div>
  <p class="t-meta">이어쓰기는 승인 전 제안이에요. 새로 시작하면 이 초안이 교체되며, 새 초안이 저장된 뒤에만 바뀌어요. 이어쓰기하면 지금 쓴 질문은 저장된 초안으로 바뀌어요.</p></div>""")}
 {sec("최근 기록",f"""<div class="card flush">
  <a class="list-row"><div class="grow"><span class="t-content-title">비중을 유지하기로 했어요</span><span class="t-meta">판단 기록 · 11월 10일 · 복기 1</span></div>{CHEV}</a>
  <a class="list-row"><div class="grow"><span class="t-content-title">실적 용어 정리</span><span class="t-meta">학습 노트 · 11월 3일</span></div>{CHEV}</a></div>""",right='<button class="btn btn--text btn--small" style="margin-right:-8px">저널 보기</button>')}
 <div class="stack-4" style="padding:0 var(--space-4)"><span class="t-label">수익률을 맞히는 AI가 아니에요</span><p class="t-meta">판단을 대신하지 않고, 투자 권유나 수익 보장도 하지 않아요. 판단과 책임은 내게 있어요.</p></div>
</main>{tabbar(["검토","저널"],"검토")}</div>'''
    return doc("Finance 검토 시작","finance",mode,"comfortable",b)

# ---------- Finance result
def fin_result(mode):
    b=f'''<div class="phone"><header class="appbar">{BACK}<span class="spacer"></span><button class="btn btn--text">다시 검토하기</button></header>
<main class="page">
 <div class="page-header"><p class="t-meta">검토 결과 · 2026. 11. 24. 14:05 생성 (예시) · 예시 데이터</p><h1 class="t-page-title">검토 결과</h1></div>
 {sec("원래 질문",'<div class="card"><p class="t-content-title">가나다전자(예시)의 실적 발표 전에 무엇을 확인하면 좋을까요?</p></div>')}
 {sec("확인할 것",f"""<div class="card"><ul class="stack">{check(True,"최근 3개 분기 매출 추이를 직접 확인했어요")}{check(True,"사업 부문별 비중 변화를 확인했어요")}{check(False,"발표 일정과 시장 기대치의 출처를 확인했어요","아직 확인하지 않았어요")}</ul></div>
 <p class="t-meta" style="padding:0 4px">바꾸려면 검토 시작에서 다시 확인해요.</p>""",meta="검토 시점의 내 확인 상태")}
 {sec("확인된 사실",f"""<div class="card"><div class="stack-4"><p class="t-body t-strong">매출이 3개 분기 연속 늘었어요.</p><span class="t-meta">출처 사업보고서 요약 (예시) · 기준일 2026. 09. 30.</span></div><div class="divider"></div>
  <div class="stack-4"><p class="t-body t-strong">영업이익률이 직전 분기보다 낮아졌어요.</p><span class="t-meta">출처 분기 실적 요약 (예시) · 기준일 2026. 09. 30.</span></div></div>""",meta="출처·기준일 있음")}
 {sec("해석",f"""<div class="card tight"><div><span class="status info">사실이 아니라 해석이에요</span></div><p class="t-body">매출은 늘었지만 이익률이 낮아져, 발표에서 비용 설명이 중요할 수 있어요.</p><span class="t-meta">근거로 삼은 사실 · 매출 3개 분기 증가</span></div>""")}
 {sec("아직 모르는 것",f"""<div class="card"><ul class="qlist"><li>다음 분기 가이던스가 어떻게 나올지</li><li>이익률 하락이 일회성인지 지속되는지</li></ul>
  <div class="inset"><span class="t-label">AI는 판단을 대신하지 않아요</span><p class="t-supporting">위 내용은 확인을 돕는 정리예요. 결정과 책임은 내게 있어요.</p></div></div>""")}
 {sec("기록으로 이어가기",f"""<div class="card tight"><button class="check-btn" role="checkbox" aria-checked="false"><span class="check"><span class="mark off" aria-hidden="true"></span><span>이 검토 내용도 함께 남기기</span></span></button>
  <p class="t-meta">질문과 확인 상태는 항상, 확인된 사실은 내가 고른 것만 기록에 붙어요. 검토 전체는 저장되지 않아요.</p>
  <button class="btn btn--subtle btn--block">학습 노트로 남기기</button></div>""")}
</main>
<div class="footer-action"><button class="btn btn--strong btn--block">판단 기록 남기기</button></div></div>'''
    return doc("Finance 검토 결과","finance",mode,"comfortable",b)

# ---------- Care list
def row(name,meta,sts,rail):
    return f'<a class="list-row rail {rail}"><div class="grow"><span class="t-content-title">{name}</span><span class="t-meta">{meta}</span></div><div class="row-end">{sts}</div>{CHEV}</a>'
def care_list(mode):
    rows=row("예시 고객 A","11월 25일 (수) 14:00 · 최근 연락 11월 12일",'<span class="status info">예정</span>',"rail-planned")+\
     row("예시 고객 B","11월 22일 (일) 10:00 · 예정 시각 지남",'<span class="status warning">정리 필요</span>',"rail-overdue")+\
     row("예시 고객 C","11월 28일 (토) 09:30 · 최근 연락 11월 18일",'<span class="status info">예정 · 준비됨</span>',"rail-planned")+\
     row("예시 고객 D","다음 일정 없음 · 최근 연락 10월 30일",'<span class="status plain">기록됨</span>',"rail-done")+\
     row("예시 고객 E","12월 2일 (수) 16:00 · 최근 연락 11월 20일",'<span class="status info">예정</span>',"rail-planned")
    b=f'''<div class="phone"><main class="page" style="padding-top:var(--space-24)">
 <div class="page-header"><p class="t-meta">고객 · 예시 데이터</p><div class="between"><h1 class="t-page-title">고객 목록</h1><button class="btn btn--subtle btn--small" style="flex:none">고객 추가</button></div></div>
 <div class="stack-12"><input class="input" type="search" placeholder="고객 이름 검색" aria-label="고객 이름 검색">
  <div class="chips"><button class="btn btn--subtle btn--small" aria-pressed="true">전체 12</button><button class="btn btn--neutral btn--small" aria-pressed="false">예정 있음 8</button><button class="btn btn--neutral btn--small" aria-pressed="false">정리 필요 2</button></div>
  <p><span class="anno">검색·필터·정렬은 계약 미정 제안</span></p></div>
 {sec("고객",f'<div class="card flush">{rows}</div>',right='<span class="inline"><span class="t-meta">다음 일정 순</span><span class="anno">정렬 방식은 제안</span></span>')}
</main>{tabbar(["일정","고객"],"고객")}</div>'''
    return doc("Carelog 고객 목록","carelog-b",mode,"compact",b)

# ---------- Care customer
def next_sched():
    return '''<div class="card tight"><div class="between"><p class="t-content-title">정기 상담 (예시)</p><div class="inline" style="flex:none"><span class="status info">예정 · 준비됨</span></div></div>
  <div class="kv"><div class="kv-row"><span class="k">일시</span><span class="v">11월 25일 (수) 14:00</span></div></div><span class="t-meta">이후 예정 1건</span></div>'''
MEMO='<div class="card"><p class="t-reading">다음 방문 때 서류 확인. 연락은 오후가 편하다고 했어요. (예시)</p></div>'
def tl_rows():
    return '''<a class="list-row rail rail-done"><div class="grow"><span class="t-content-title">정기 상담 (예시)</span><span class="t-meta">11월 12일 (목) 14:00</span></div><span class="status plain">기록됨</span></a>
<a class="list-row rail rail-done"><div class="grow"><span class="t-content-title">전화 연락 (예시)</span><span class="t-meta">11월 3일 (화) 11:00</span></div><span class="status plain">기록됨</span></a>
<a class="list-row rail rail-done"><div class="grow"><span class="t-content-title">방문 상담 (예시)</span><span class="t-meta">원래 예정 10월 20일</span></div><span class="status">취소됨</span></a>'''
EDITB='<button class="btn btn--text btn--small" style="margin-right:-8px">수정</button>'
MOREB='<button class="btn btn--text btn--small" style="margin-right:-8px">더보기</button>'
def care_customer(mode,prod="carelog-b"):
    b=f'''<div class="phone"><header class="appbar">{BACK}<span class="spacer"></span><button class="btn btn--text">고객 정보 수정</button></header>
<main class="page">
 <div class="page-header"><p class="t-meta">고객 · 예시 워크스페이스 · 예시 데이터</p><h1 class="t-page-title">예시 고객 A</h1>
  <div class="inline" style="align-items:center"><button class="btn btn--neutral btn--small">AI에게 물어보기</button><span class="anno">현행 FE 항목 유지 · 계약 확인 필요</span></div></div>
 {sec("다음 일정",next_sched())}
 {sec("고객 메모",MEMO,right=EDITB)}
 {sec("방문 타임라인",f'<div class="card flush">{tl_rows()}</div>',right=MOREB)}
</main><div class="footer-action"><button class="btn btn--strong btn--block">일정 추가</button></div></div>'''
    return doc("Carelog 고객 상세",prod,mode,"compact",b)

# ---------- Care event
def care_event(mode):
    b=f'''<div class="phone"><header class="appbar">{BACK}<span class="spacer"></span></header>
<main class="page">
 <div class="page-header"><p class="t-meta">일정 · 예시 데이터</p><h1 class="t-page-title">정기 상담 (예시)</h1></div>
 <div class="card tight"><div class="inline"><span class="status warning">정리 필요</span><span class="status info">예정</span></div>
  <p class="t-body">예정 시각이 지났어요. 원래 예정 시각은 그대로 남아요. 상태는 아직 예정이에요.</p><p class="t-supporting">실제로 진행했다면 기록 완료로 정리해 주세요.</p></div>
 {sec("일정 정보",'''<div class="card"><div class="kv"><div class="kv-row"><span class="k">예정 시각</span><span class="v">11월 22일 (일) 10:00</span></div><div class="kv-row"><span class="k">고객</span><span class="v">예시 고객 B</span></div><div class="kv-row"><span class="k">장소·방식</span><span class="v">정하지 않음 (예시)</span></div><div class="kv-row"><span class="k">실제 시각</span><span class="v">기록 완료 때 확인해요</span></div></div>
  <div class="divider"></div><div class="kv kv-stack"><div class="kv-row"><div class="between"><span class="k">메모</span><button class="btn btn--text btn--small" style="margin-right:-8px">메모 수정</button></div><span class="v">서류 확인 필요. 다음 방문 일정 재조율.</span></div></div></div>''')}
 {sec("일정 정리",'''<div class="card tight"><div class="actions"><div class="pair"><button class="btn btn--neutral">준비 표시</button><button class="btn btn--neutral">시간 수정</button></div></div>
  <div><button class="btn btn--danger-text" style="margin-left:-8px">취소 처리</button></div></div>''')}
 {sec("저장 실패 예시",'''<div class="card tight"><div class="inline"><span class="status danger">저장 실패</span></div><p class="t-content-title">메모를 저장하지 못했어요</p>
  <p class="t-supporting">입력은 그대로 있어요. 연결을 확인하고 다시 시도해 주세요.</p><div><button class="btn btn--neutral btn--small">다시 시도</button></div></div>''',right='<span class="anno">저장 실패 UX는 제안</span>')}
</main><div class="footer-action"><button class="btn btn--strong btn--block">기록 완료</button></div></div>'''
    return doc("Carelog 일정 상세","carelog-b",mode,"compact",b)

# ---------- Desktop
def sidenav(brand,items,on):
    return f'<nav class="sidenav" aria-label="주 메뉴"><div class="brandmark">{brand}</div>'+''.join(f'<a class="navitem{" on" if i==on else ""}"{" aria-current=\"page\"" if i==on else ""}>{i}</a>' for i in items)+'</nav>'
def jrow(t,m,sel=False):
    return f'<a class="list-row{" sel" if sel else ""}"><div class="grow"><span class="t-content-title">{t}</span><span class="t-meta">{m}</span></div>{CHEV}</a>'
def fin_journal_desk():
    left=f'''<div class="card"><input class="input" type="search" placeholder="저널 검색" aria-label="저널 검색"><div class="chips"><button class="btn btn--subtle btn--small" aria-pressed="true">전체</button><button class="btn btn--neutral btn--small" aria-pressed="false">판단 기록</button><button class="btn btn--neutral btn--small" aria-pressed="false">학습 노트</button></div>
 <div>{jrow("비중을 유지하기로 했어요","판단 기록 · 11월 10일 · 복기 1",True)}{jrow("실적 용어 정리","학습 노트 · 11월 3일")}{jrow("분기 보고서 읽기","학습 노트 · 10월 21일")}{jrow("신규 매수를 보류했어요","판단 기록 · 10월 8일")}</div></div>'''
    right=f'''<div class="col">
 <div class="page-header"><div class="head-row"><p class="t-meta">판단 기록 · 2026년 11월 10일 (화) 14:10</p><div class="inline" style="flex:none"><button class="btn btn--text-neutral">수정</button><button class="btn btn--text-neutral">숨기기</button></div></div><h2 class="t-page-title">비중을 유지하기로 했어요</h2>
  <p class="t-supporting">가나다전자 (예시) · 그때 마음은 불안</p></div>
 <div class="card"><div class="stack"><span class="t-label">내가 쓴 이유</span><p class="t-reading">실적 발표 전이라 새로 사지 않고 지금 비중을 유지하기로 했어요. 매출은 늘었지만 이익률이 낮아진 이유를 아직 몰라요. 발표에서 비용 설명을 듣고 다시 판단할게요.</p></div><div class="divider"></div>
  <div class="stack"><div class="between"><span class="t-label">다음에 확인할 질문</span><button class="btn btn--text btn--small" style="margin-right:-8px">{PLUS}추가</button></div><ul class="qlist"><li>이익률 하락이 일회성인지 어떻게 확인하지?</li><li>비용 증가가 다음 분기에도 이어질까?</li></ul></div></div>
 {sec("복기",f"""<div class="card"><ol class="timeline"><li class="tl-item"><span class="tl-node now" aria-hidden="true"></span><div class="tl-body"><p class="t-meta">11월 20일 · 새로 남긴 복기</p><p class="t-body">이익률 하락을 늦게 확인했어요. 발표 전에 부문별 이익률을 먼저 봤어야 했어요.</p><div class="inset"><span class="t-label">다음 판단 규칙</span><p class="t-content-title">실적 발표 전에는 이익률 추이부터 확인한다</p></div></div></li>
  <li class="tl-item"><span class="tl-node" aria-hidden="true"></span><div class="tl-body"><p class="t-meta">11월 10일 (화) 14:10 · 원래 기록 (그대로 보존)</p></div></li></ol></div>
  <p class="t-meta" style="padding:0 4px">복기는 원래 기록을 고치지 않고 새 기록으로 쌓여요. 학습 노트에서도 복기할 수 있어요.</p>""",meta="1건")}
 {sec("당시 검토 맥락",f"""<div class="card"><div class="stack-4"><span class="t-label">그때 한 질문</span><p class="t-body">가나다전자(예시)의 실적 발표 전에 무엇을 확인하면 좋을까요?</p></div>
  <div class="stack"><span class="t-label">확인한 항목 · 3개 중 2개</span><ul class="stack">{check(True,"최근 3개 분기 매출 추이")}{check(True,"사업 부문별 비중 변화")}{check(False,"발표 일정과 시장 기대치의 출처","아직 확인하지 않았어요")}</ul></div>
  <div class="stack-4"><span class="t-label">내가 남긴 사실</span><p class="t-body t-strong">매출이 3개 분기 연속 늘었어요.</p><span class="t-meta">출처 사업보고서 요약 (예시) · 기준일 2026. 09. 30.</span></div>
  <p class="t-meta">저장한 시점 그대로예요. 이후 검토 결과가 바뀌어도 바뀌지 않아요.</p></div>""",meta="11월 10일 (화) 14:10 저장")}
 <div><button class="btn btn--subtle">복기하기</button></div></div>'''
    b=f'''<div class="desktop">{sidenav("Finance",["검토","저널"],"저널")}<main class="dmain">
 <p><span class="anno">비규범 참고 시안 · rc1 규칙 이전 구성이에요. Finance 전체 디자인에서 다시 만들어요.</span></p>
 <div class="page-header"><p class="t-meta">검토 저널 · 예시 데이터</p><h1 class="t-section-title">저널</h1></div>
 <div class="split" style="grid-template-columns:360px minmax(0,720px)">{left}{right}</div></main></div>'''
    return doc("Finance 저널 데스크톱","finance","light","comfortable",b,True)

def care_customer_desk():
    aside=f'''<div class="col" style="gap:var(--layout-section-gap)">{sec("행동",'<div class="card tight"><button class="btn btn--subtle btn--block">일정 추가</button><button class="btn btn--neutral btn--block">AI에게 물어보기</button><p><span class="anno">현행 FE 항목 유지 · 계약 확인 필요</span></p></div>')}
 {sec("같은 고객의 최근 기록",'''<div class="card flush"><a class="list-row"><div class="grow"><span class="t-content-title">정기 상담 (예시)</span><span class="t-meta">11월 12일 (목) 14:00</span></div><span class="status plain">기록됨</span></a><a class="list-row"><div class="grow"><span class="t-content-title">전화 연락 (예시)</span><span class="t-meta">11월 3일 (화) 11:00</span></div><span class="status plain">기록됨</span></a></div>''')}</div>'''
    main=f'''<div class="col">{sec("다음 일정",next_sched())}{sec("고객 메모",MEMO,right=EDITB)}{sec("방문 타임라인",f'<div class="card flush">{tl_rows()}</div>',right=MOREB)}</div>'''
    b=f'''<div class="desktop">{sidenav("Carelog",["일정","고객"],"고객")}<main class="dmain">
 <p><span class="anno">비규범 참고 시안 · rc1 규칙 이전 구성이에요. Finance 전체 디자인에서 다시 만들어요.</span></p>
 <div class="page-header"><div class="head-row"><div class="stack-4"><p class="t-meta">고객 · 예시 워크스페이스 · 예시 데이터</p><h1 class="t-page-title">예시 고객 A</h1></div><button class="btn btn--text">고객 정보 수정</button></div></div>
 <div class="split main-aside">{main}{aside}</div></main></div>'''
    return doc("Carelog 고객 상세 데스크톱","carelog-b","light","compact",b,True)


# ---------- Delta files
RETRO_ONE=sec("복기",'''<div class="card"><button class="btn btn--subtle btn--block">복기하기</button><ol class="timeline"><li class="tl-item"><span class="tl-node now" aria-hidden="true"></span><div class="tl-body"><p class="t-meta">11월 20일 · 새로 남긴 복기</p><p class="t-body">이익률 하락을 늦게 확인했어요. 발표 전에 부문별 이익률을 먼저 봤어야 했어요.</p><div class="inset"><span class="t-label">다음 판단 규칙</span><p class="t-content-title">실적 발표 전에는 이익률 추이부터 확인한다</p></div></div></li>
  <li class="tl-item"><span class="tl-node" aria-hidden="true"></span><div class="tl-body"><p class="t-meta">11월 10일 (화) 14:10 · 원래 기록 (그대로 보존)</p></div></li></ol></div>
  <p class="t-meta" style="padding:0 4px">복기는 원래 기록을 고치지 않고 새 기록으로 쌓여요.</p>''',meta="1건")
RETRO_EMPTY=sec("복기",'''<div class="card"><div class="stack-4"><p class="t-content-title">아직 복기하지 않았어요</p><p class="t-supporting">지금 다시 보면 무엇이 달라졌는지 한 문장만 남겨도 돼요. 원래 기록은 그대로 두고, 오늘 날짜의 새 기록으로 쌓여요.</p></div><button class="btn btn--subtle btn--block">복기하기</button></div>''',meta="아직 없음")
def fin_journal_d(mode,empty=False):
    retro=RETRO_EMPTY if empty else RETRO_ONE
    b=f"""<div class="phone"><header class="appbar">{BACK}<span class="spacer"></span><button class="btn btn--text-neutral">수정</button><button class="btn btn--text-neutral">숨기기</button></header>
<main class="page">
 <div class="page-header"><p class="t-meta">판단 기록 · 2026년 11월 10일 (화) 14:10</p><h1 class="t-page-title">비중을 유지하기로 했어요</h1>
  <p class="t-supporting">가나다전자 (예시) · 그때 마음은 불안 · <span class="t-meta">예시 데이터</span></p></div>
 <div class="card"><div class="stack"><span class="t-label">내가 쓴 이유</span><p class="t-reading">실적 발표 전이라 새로 사지 않고 지금 비중을 유지하기로 했어요. 매출은 늘었지만 이익률이 낮아진 이유를 아직 몰라요. 발표에서 비용 설명을 듣고 다시 판단할게요.</p></div><div class="divider"></div>
  <div class="stack"><div class="between"><span class="t-label">다음에 확인할 질문</span><button class="btn btn--text btn--small" style="margin-right:-8px">{PLUS}추가</button></div><ul class="qlist"><li>이익률 하락이 일회성인지 어떻게 확인하지?</li><li>비용 증가가 다음 분기에도 이어질까?</li></ul></div></div>
 {retro}
 {sec("당시 검토 맥락",f'''<div class="card"><div class="kv"><div class="kv-row"><span class="k">저장한 때</span><span class="v">11월 10일 (화) 14:10</span></div></div>
  <div class="stack-4"><span class="t-label">그때 한 질문</span><p class="t-body">가나다전자(예시)의 실적 발표 전에 무엇을 확인하면 좋을까요?</p></div>
  <div class="stack"><span class="t-label">확인한 항목 · 3개 중 2개</span><ul class="stack">{check(True,"최근 3개 분기 매출 추이")}{check(True,"사업 부문별 비중 변화")}{check(False,"발표 일정과 시장 기대치의 출처","아직 확인하지 않았어요")}</ul></div>
  <div class="stack-4"><span class="t-label">내가 남긴 사실</span><p class="t-body t-strong">매출이 3개 분기 연속 늘었어요.</p><span class="t-meta">출처 사업보고서 요약 (예시) · 기준일 2026. 09. 30.</span></div>
  <div class="inset"><p class="t-meta">저장한 시점 그대로예요. 이후 검토 결과가 바뀌어도 바뀌지 않아요.</p></div></div>''')}
</main></div>"""
    return doc("Finance 저널 상세 (Delta)","finance",mode,"comfortable",b)

FACTS=[("매출이 3개 분기 연속 늘었어요.","사업보고서 요약 (예시)"),("영업이익률이 직전 분기보다 낮아졌어요.","분기 실적 요약 (예시)")]
FACTS6=[("매출이 3개 분기 연속 늘었어요.","사업보고서 요약 (예시)"),("영업이익률이 직전 분기보다 낮아졌어요.","분기 실적 요약 (예시)"),("부문별 비중이 한 분기 사이 달라졌어요.","부문별 실적 표 (예시)"),("재고 자산이 직전 분기보다 늘었어요.","재무제표 주석 (예시)"),("연구개발비가 3개 분기 연속 늘었어요.","사업보고서 요약 (예시)"),("배당을 이전 수준으로 유지했어요.","배당 공시 (예시)")]
TICK='<svg class="tick" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>'
def factrow(n,claim,src,pressed,cls="select-chip"):
    return f"""<div class="between" style="align-items:flex-start"><div class="stack-4" style="min-width:0"><p class="t-body t-strong" id="fact-{n}-text">{claim}</p><span class="t-meta">출처 {src} · 기준일 2026. 09. 30.</span></div>
  <button class="{cls}" type="button" aria-pressed="{pressed}" data-testid="chip-{n}" id="chip-{n}" aria-labelledby="chip-{n}-label fact-{n}-text">{TICK}<span id="chip-{n}-label">함께 남기기</span></button></div>"""
RSCRIPT="""<script>
(function(){
var chips=[].slice.call(document.querySelectorAll('.select-chip'));
var ctx=document.getElementById('ctx'),sum=document.getElementById('ctx-summary'),why=document.getElementById('ctx-off-reason');
var L3='해석과 모르는 것, 검토 전체는 기록에 남지 않아요. 판단 기록 작성 화면에서 다시 확인하고 고칠 수 있어요.';
function p(t,id){return '<p class="t-meta"'+(id?' id="'+id+'"':'')+'>'+t+'</p>'}
function claim(c){return document.getElementById(c.id.replace('chip-','fact-')+'-text').textContent}
function render(){
 var on=ctx.getAttribute('aria-checked')==='true';
 chips.forEach(function(c){if(on){c.removeAttribute('aria-disabled');c.removeAttribute('aria-describedby')}else{c.setAttribute('aria-disabled','true');c.setAttribute('aria-describedby','ctx-off-reason')}});
 why.hidden=on;
 if(!on){sum.innerHTML=p('검토 맥락 없이 내가 쓴 판단 이유만 남아요.')+p(L3);return}
 var sel=chips.filter(function(c){return c.getAttribute('aria-pressed')==='true'}).map(claim);
 var f=sel.length?'사실 '+sel.length+'개를 판단 기록에 함께 남겨요: '+sel.join(' / '):'함께 남길 사실을 고르지 않았어요.';
 sum.innerHTML=p('원래 질문, 체크리스트 문구와 버전, 확인 상태(3개 중 2개), 기록 시점은 항상 함께 남아요.')+p(f,'fact-line')+p(L3);
}
chips.forEach(function(c){c.addEventListener('click',function(){if(c.getAttribute('aria-disabled')==='true')return;c.setAttribute('aria-pressed',c.getAttribute('aria-pressed')==='true'?'false':'true');render()})});
ctx.addEventListener('click',function(){ctx.setAttribute('aria-checked',ctx.getAttribute('aria-checked')==='true'?'false':'true');render()});
render();
})();
</script>"""
def fin_result_d(mode,facts=FACTS,cls="select-chip",pressed=(1,),title="Finance 검토 결과 (Delta)"):
    rows='<div class="divider"></div>'.join(factrow(i+1,c,sr,"true" if (i+1) in pressed else "false",cls) for i,(c,sr) in enumerate(facts))
    b=f"""<div class="phone"><header class="appbar">{BACK}<span class="spacer"></span><button class="btn btn--text">다시 검토하기</button></header>
<main class="page">
 <div class="page-header"><p class="t-meta">검토 결과 · 2026년 11월 24일 (화) 14:05 생성 (예시) · 예시 데이터</p><h1 class="t-page-title">가나다전자(예시)의 실적 발표 전에 무엇을 확인하면 좋을까요?</h1></div>
 {sec("확인할 것",f'''<div class="card"><ul class="stack">{check(True,"최근 3개 분기 매출 추이를 직접 확인했어요")}{check(True,"사업 부문별 비중 변화를 확인했어요")}{check(False,"발표 일정과 시장 기대치의 출처를 확인했어요","아직 확인하지 않았어요")}</ul></div>
 <p class="t-meta" style="padding:0 4px">바꾸려면 검토 시작에서 다시 확인해요. 바꾸면 이 결과는 다시 검토해야 해요.</p>''',meta="검토 시점의 내 확인 상태")}
 {sec("확인된 사실",f'''<div class="card">{rows}</div><p class="t-meta" id="ctx-off-reason" hidden>검토 맥락을 판단 기록에 함께 남겨야 사실을 고를 수 있어요.</p>''',meta="출처·기준일 있음")}
 {sec("해석",'<div class="card tight"><div><span class="status info">사실이 아니라 해석이에요</span></div><p class="t-body">매출은 늘었지만 이익률이 낮아져, 발표에서 비용 설명이 중요할 수 있어요.</p><span class="t-meta">근거로 삼은 사실 · 매출 3개 분기 증가</span></div>')}
 {sec("아직 모르는 것",'''<div class="card"><ul class="qlist"><li>다음 분기 가이던스가 어떻게 나올지</li><li>이익률 하락이 일회성인지 지속되는지</li></ul>
  <div class="inset"><span class="t-label">AI는 판단을 대신하지 않아요</span><p class="t-supporting">위 내용은 확인을 돕는 정리예요. 결정과 책임은 내게 있어요.</p></div></div>''')}
 {sec("판단 기록으로 남기기",f'''<div class="card tight"><button class="checkbox" role="checkbox" aria-checked="true" id="ctx" data-testid="ctx"><span class="box" aria-hidden="true">{CK}</span><span>검토 맥락도 판단 기록에 함께 남기기</span></button>
  <div class="inset" id="ctx-summary" data-testid="ctx-summary" aria-live="polite"></div></div>''')}
 {sec("학습 노트",'''<div class="card tight"><p class="t-supporting">이 검토에서 본 내용으로 학습 노트 초안을 만들어요. 고친 뒤 남길 수 있고, 검토 맥락은 붙지 않아요.</p>
  <button class="btn btn--subtle btn--block">학습 노트로 남기기</button></div>''')}
</main>
<div class="footer-action"><button class="btn btn--strong btn--block">판단 기록 남기기</button></div></div>{RSCRIPT}"""
    return doc(title,"finance",mode,"comfortable",b)

def care_customer_d(mode):
    kb='''<div class="card key-block"><div><span class="status info">예정 · 준비됨</span></div><p class="t-content-title">정기 상담 (예시)</p><p class="t-key-value">11월 25일 (수) 14:00</p><span class="t-meta">이후 예정 1건</span><button class="btn btn--subtle btn--block">일정 추가</button></div>'''
    b=f"""<div class="phone"><header class="appbar">{BACK}<span class="spacer"></span><button class="btn btn--text">고객 정보 수정</button></header>
<main class="page">
 <div class="page-header"><p class="t-meta">고객 · 예시 워크스페이스 · 예시 데이터</p><h1 class="t-page-title">예시 고객 A</h1>
  <div class="inline" style="align-items:center"><button class="btn btn--neutral btn--small">AI에게 물어보기</button><span class="anno">현행 FE 항목 유지 · 계약 확인 필요</span></div></div>
 {sec("다음 일정",kb)}
 {sec("고객 메모",'<div class="card"><p class="t-body">다음 방문 때 서류 확인. 연락은 오후가 편하다고 했어요. (예시)</p></div>',right=EDITB)}
 {sec("방문 타임라인",f'<div class="card flush">{tl_rows()}</div>',right=MOREB)}
</main></div>"""
    return doc("Carelog 고객 상세 (Delta)","carelog-b",mode,"compact",b)

W=lambda n,s: open(os.path.join(OUT,n),'w').write(s)
for m in ('light','dark'):
    W(f'fin-start-{m}.html',fin_start(m));W(f'fin-result-{m}.html',fin_result(m));W(f'care-list-{m}.html',care_list(m))
    W(f'care-customer-{m}.html',care_customer(m));W(f'care-event-{m}.html',care_event(m))
W('care-customer-carelogA-light.html',care_customer('light','carelog-a'))
W('fin-journal-desktop-light.html',fin_journal_desk());W('care-customer-desktop-light.html',care_customer_desk())
for m in ('light','dark'):
    W(f'fin-journal-d-{m}.html',fin_journal_d(m));W(f'fin-result-d-{m}.html',fin_result_d(m));W(f'care-customer-d-{m}.html',care_customer_d(m))
for m in ('light','dark'):
    W(f'fin-journal-d-empty-{m}.html',fin_journal_d(m,True))
W('fin-result-d6-light.html',fin_result_d('light',FACTS6,"select-chip",(1,3),"Finance 검토 결과 6개 사실"))
W('fin-result-d6q-light.html',fin_result_d('light',FACTS6,"select-chip select-chip--quiet",(1,3),"Finance 검토 결과 6개 사실 (quiet)"))
