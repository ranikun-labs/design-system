const ic=(n,c='')=>`<svg class="i ${c}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const candbar=(extra='')=>`<div class="candbar" role="note"><b>후보 — 확정 아님</b><span>색·문구·데이터는 예시예요. 로그인·신청·연결은 준비 중이에요.${extra}</span></div>`;
const nav=()=>`<header class="nav"><div class="wrap navin"><a class="brand" href="#"><span class="mark">${ic('route','sm')}</span>Dev AI</a><nav class="navlinks" aria-label="주요"><a href="#">사용 가이드</a><a href="#">AI 연결</a><a href="#">개인정보 안내</a></nav><button class="chip" type="button" disabled aria-describedby="lg-st">로그인<span class="badge warn" id="lg-st">준비 중</span></button><a class="btn sec sm" href="#">신청 안내 보기</a></div></header>`;
const foot=()=>`<footer class="foot"><div class="wrap footin"><span>© Dev AI · 무료 Private Beta</span><span>문의와 지원 안내 · 개인정보 안내</span></div></footer>`;
const EX=[['보고서 정리','결론과 핵심부터 정리하기','이 보고서를 결론과 핵심부터 정리해 줘.'],['문서 작성','읽기 쉬운 한국어로 다듬기','이 글을 처음 읽는 사람도 이해할 수 있는 한국어로 다듬어 줘.'],['개발 착수','구현 전에 확인할 것','이 기능을 구현하기 전에 확인할 개발 절차를 알려 줘.']];
const FE=[['search','문서 찾기','Dev AI에 정리된 업무 가이드와 기준 문서를 찾아 안내해요.'],['route','작업 경로','어떤 방식으로 시작할지 확인하고 안내해요.'],['list','절차','진행 순서와 확인 항목을 안내해요.'],['shield','검수 확인','결과가 정해진 형식을 갖췄는지 참고용으로 확인해요.']];
function heroSection(){return `<section class="hero"><div class="wrap heroin"><div>
<span class="pill">무료 Private Beta</span>
<h1>AI와 일하는 방법을, <em data-zone="Lime 마커 · 랜딩 브랜드 표현 1곳">더 명확하게.</em></h1>
<p class="lead">Dev AI는 평소 쓰는 AI에 업무 지식, 진행 절차, 확인 기준을 연결해요.</p>
<p class="scope">초기 Private Beta는 초대받은 개발자 중심이에요. 연결은 Claude를 먼저 검증하고, 다른 AI는 연결 검증 예정이에요.</p>
<div class="cta"><a class="btn pri" href="#" data-zone="Primary 녹색 · 행동">사용 가이드 보기 ${ic('arrow','sm')}</a><a class="btn out" href="#">베타 신청 안내</a></div>
<p class="hstat">${ic('clock','sm')}신청 접수 준비 중</p></div>
<figure class="flow" style="margin:0"><span class="ex-tag">예시 그림 · 실제 AI 응답 아님</span><p class="q">“이번 작업을 어떤 순서로 진행하면 좋을까?”</p>
<ol><li><b>1</b>목표와 필요한 자료 확인</li><li><b>2</b>작업 순서와 확인 항목 정리</li><li><b>3</b>완료 기준에 맞춰 결과 점검</li></ol>
<p class="cp">Dev AI가 안내하려는 흐름을 나타낸 그림이에요.</p></figure></div></section>`}
function landing(){
 return `${candbar()}${nav()}${heroSection()}
<section class="sect"><div class="wrap"><h2>실제 업무에서는 이렇게 써요</h2><p class="sub">예시 화면 · 실제 AI 응답 아님</p>
<div class="grid3">${EX.map(e=>`<article class="ex"><span class="kick">${e[0]}</span><h3>${e[1]}</h3><p class="req">“${e[2]}”</p></article>`).join('')}</div></div></section>
<section class="sect"><div class="wrap"><h2>Dev AI가 안내하는 일 <span class="badge mute">V0.1 출시 예정</span></h2>
<ul class="featlist">${FE.map(f=>`<li><span class="ico">${ic(f[0])}</span><h3>${f[1]}</h3><p>${f[2]}</p></li>`).join('')}</ul>
<p class="tsm" style="margin-top:16px">Dev AI는 업무 방법을 확인하고 안내해요. 실제 작업은 연결한 AI가 수행해요.</p></div></section>
<section class="sect"><div class="wrap"><h2>연결은 세 단계예요</h2><p class="sub">지금은 안내만 볼 수 있어요. 연결은 아직 열리지 않았어요.</p>
<div class="steps"><div class="step"><span class="n">1</span><h3>서버 등록</h3><p>Claude 설정에서 Dev AI 서버 주소를 등록해요.</p></div><div class="step"><span class="n">2</span><h3>권한 허용</h3><p>허용 범위를 확인하고 허용해요.</p></div><div class="step"><span class="n">3</span><h3>첫 호출 확인</h3><p>Claude 대화에서 도구가 한 번 호출되면 연결이 끝난 것으로 봐요.</p></div></div></div></section>
<section class="betaband" data-zone="Deep Green + Lime · 랜딩 브랜드 표현"><div class="wrap betain"><div><h2>무료 Private Beta</h2><p>신청 접수 준비 중이에요. 열리면 이 자리에서 바로 신청할 수 있어요.</p></div><a class="btn pri" href="#">베타 신청 안내 ${ic('arrow','sm')}</a></div></section>${foot()}`;
}
function loginForm(){return `<div class="note warn">${ic('clock')}<span>아직 연결 준비 중이에요. 연결이 열리면 이 화면에서 로그인할 수 있어요.</span></div>
<form class="form" onsubmit="return false" novalidate>
<div class="fld"><label for="e">이메일</label><input class="inp" id="e" type="email" placeholder="name@example.com" autocomplete="email"></div>
<div class="fld"><label for="p">비밀번호</label><input class="inp" id="p" type="password" autocomplete="current-password"><span class="hint">로그인 연결 주소가 아직 정해지지 않아서 지금은 제출할 수 없어요. 임시 계정이나 로그인 정보를 만들지 않아요.</span></div>
<button class="btn pri" disabled style="width:100%" type="button">로그인 준비 중</button></form>
<div class="alts"><h2>로그인 전에 할 수 있는 일</h2><a href="#">무료 베타 신청 안내 ${ic('arrow','sm')}</a><a href="#">AI 연결 안내 ${ic('arrow','sm')}</a></div>`}
function loginMain(){return `<div class="auth" data-zone="제품 내부 · Deep Green·Lime 사용 안 함"><div class="head"><span class="mark">${ic('route')}</span><h1>로그인</h1><p class="intro">계정 가입과 로그인은 공용 계정 서비스에서 처리해요. 이 화면은 그곳으로 가는 입구예요.</p></div>
<p class="note" role="status">${ic('info')}<span>AI 연결 요청을 받았어요. 로그인이 열리면 이어서 연결 허용 화면으로 안내해요.</span></p>${loginForm()}</div>`}
function login(){return `${candbar()}${nav()}<main class="page login"><div class="wrap">${loginMain()}</div></main>${foot()}`}
function consent(){
 return `${candbar(' 앱 이름·권한은 서버 확인 후 표시돼요.')}${nav()}<main class="page consent"><div class="wrap"><div class="pg cons">
<span class="ex-tag">예시 화면 · 요청 앱과 권한은 서버 확인 후 표시돼요</span>
<h1 style="margin-top:8px">연결 허용 요청</h1>
<div class="note warn" style="margin-top:16px">${ic('clock')}<div><strong>현재 상태: 요청 정보를 확인할 수 없어요</strong><br>다음 행동: 연결 안내로 돌아가 AI 연결을 다시 시작해 주세요.</div></div>
<div class="consgrid" data-zone="제품 내부 · Deep Green·Lime 사용 안 함"><div>
<div class="sect2" style="border-top:1px solid var(--ink)"><h2>요청한 앱</h2><span class="skel skelrow" style="width:180px"></span><p class="tsm" style="margin-top:8px">서버 확인 후 표시</p></div>
<div class="sect2"><h2>허용하면 주는 범위</h2><p class="tsm">요청 권한을 확인할 수 없어 표시하지 않아요. 확인되기 전에는 권한 목록을 만들지 않아요.</p></div>
<div class="sect2"><h2>허용해도 주지 않는 범위</h2><div><div class="permrow">${ic('x','sm')}<span>요청에 없는 권한은 포함되지 않아요.</span></div><div class="permrow">${ic('x','sm')}<span>Dev AI 도구는 안내만 돌려줘요. 코드 수정·명령 실행은 연결한 AI가 하고, 이 허용으로 생기지 않아요.</span></div></div></div>
<div class="sect2"><h2>서버가 확인한 뒤의 자리 배치</h2><p class="tsm" style="margin-bottom:10px">아래는 자리표시예요. 실제 값은 서버가 보낸 것만 채워요.</p><div class="ph">‹서버가 보낸 앱 이름›</div><div class="permrow">${ic('lock','sm')}<span class="ph" style="flex:1">‹서버가 보낸 권한 설명 1›</span></div><div class="permrow">${ic('lock','sm')}<span class="ph" style="flex:1">‹서버가 보낸 권한 설명 2›</span></div></div>
</div>
<aside class="decide" aria-label="결정"><h2>연결을 허용할까요?</h2><p class="tsm">요청 정보가 확인되기 전에는 허용 버튼이 켜지지 않아요.</p>
<button class="btn pri" disabled type="button">허용하기 · 준비 중</button><button class="btn out" disabled type="button">거부하기 · 준비 중</button>
<div style="margin-top:10px;display:grid"><a class="lnk" href="#">나중에 해제하는 방법 보기</a><a class="lnk" href="#">취소하고 연결 안내로 돌아가기</a></div></aside></div>
</div></div></main>${foot()}`;
}
function settings(){
 const R=(t,p,side)=>`<div class="row"><div><h3>${t}</h3><p>${p}</p></div><div class="side">${side}</div></div>`;
 const g1=R('계정','로그인이 열리면 계정 정보를 여기서 확인해요.','')+R('베타 신청','신청 접수 준비 중이에요. 열리면 신청 상태를 이 화면에서 볼 수 있어요.','<a class="btn out sm" href="#">신청 안내 보기</a>');
 const g2=R('AI 연결','현재 상태: 연결 준비 중. 서버 주소와 권한 허용이 열리면 설정을 복사해 Claude에 등록해요.','<a class="btn out sm" href="#">AI 연결 안내</a>')+R('연결 해제','연결 해제 방법은 연결이 열릴 때 함께 안내해요.','<button class="btn out sm" disabled type="button">연결 해제 · 준비 중</button>');
 const g3=R('개인정보','수집하는 정보와 보관 기준을 안내해요.','<a class="btn ghost sm" href="#">개인정보 안내 보기</a>');
 return `${candbar()}${nav()}<main class="page set"><div class="wrap"><div class="setlay"><nav class="sidenav" aria-label="설정"><a href="#" aria-current="page">설정 및 관리</a><a href="#">AI 연결</a><a href="#">개인정보</a></nav>
<div data-zone="제품 내부 · Deep Green·Lime 사용 안 함"><span class="ex-tag">예시 화면 · 실제 계정 상태 아님</span><h1 style="font-size:32px;letter-spacing:-.035em;font-weight:var(--hw);margin:6px 0 0">설정 및 관리</h1>
<p class="note warn" style="margin-top:16px">${ic('clock')}<span>계정·신청·연결은 모두 준비 중이에요. 같은 상태는 한 번만 알려요.</span></p>
<h2>내 계정</h2><div class="rowgrp">${g1}</div><h2>AI 연결</h2><div class="rowgrp">${g2}</div><h2>개인정보</h2><div class="rowgrp">${g3}</div></div></div></div></main>${foot()}`;
}
function components(){
 const V=[['pri','Primary'],['sec','Secondary'],['out','Outline'],['ghost','Ghost']];
 const S=[['기본',''],['Hover','is-hover'],['Focus','is-focus'],['비활성','is-disabled'],['로딩','load']];
 let mx=`<div class="tbl btnmx"><span></span>${S.map(s=>`<span class="th">${s[0]}</span>`).join('')}`;
 V.forEach(v=>{mx+=`<span class="th">${v[1]}</span>`+S.map(s=>{const dis=s[1]==='is-disabled';const ld=s[1]==='load';return `<span><button type="button" class="btn ${v[0]} ${s[1]}" ${dis?'disabled':''} ${ld?'aria-busy="true"':''}>${ld?ic('spin','sm spin')+'확인 중':'버튼'}</button></span>`}).join('')});
 mx+='</div>';
 const inp=`<div class="tbl inmx"><div class="fld"><span class="th">기본</span><label for="i1">이메일</label><input class="inp" id="i1" placeholder="name@example.com"></div>
<div class="fld"><span class="th">Focus</span><label for="i2">이메일</label><input class="inp is-focus" id="i2" value="name@example.com"></div>
<div class="fld"><span class="th">오류</span><label for="i3">이메일</label><input class="inp err" id="i3" value="name@" aria-invalid="true" aria-describedby="m3"><span class="errmsg" id="m3">${ic('alert','sm')}이메일 형식을 확인해 주세요.</span></div>
<div class="fld"><span class="th">비활성</span><label for="i4">이메일</label><input class="inp" id="i4" disabled placeholder="지금은 입력할 수 없어요"></div></div>`;
 const sw=(n,c,u)=>`<div class="sw"><i style="background:${c}"></i>${n}<small>${c} · ${u}</small></div>`;
 return `${candbar()}${nav()}<main class="sheet"><div class="wrap">
<h2 style="margin-top:0">색 팔레트 <span class="cand">후보 — 확정 아님</span></h2>
<div class="swp">${sw('Primary','#216247','행동·링크·포커스')}${sw('Deep Green','#162E25','랜딩 밴드만')}${sw('Lime','#E0F4A5','랜딩 마커·밴드 CTA만')}${sw('Paper','#FBFBF8','바탕')}${sw('Ink','#18221E','글자')}${sw('Muted','#56635D','보조 글자')}</div>
<h2>브랜드 녹색 ≠ Semantic Success <span class="cand">Success는 예시</span></h2>
<div class="vs"><div><b>브랜드 Primary #216247</b><p class="tsm">행동(버튼)·링크·포커스에만 써요. 상태를 말하지 않아요.</p><div class="row2"><button class="btn pri sm" type="button">허용하기</button><a class="lnk" href="#">안내 보기</a></div></div>
<div><b>Success 예시 #0A6B3B · 배경 #E5F4EC</b><p class="tsm">완료·정상 상태에만 써요. 항상 체크 아이콘 + 문구, 배경은 연한 면, 버튼 채움에는 쓰지 않아요.</p><div class="row2"><span class="badge ok">${ic('check','sm')}사용 가능</span><span class="note ok" style="padding:8px 12px">${ic('check','sm')}확인했어요</span></div></div></div>
<h2>Deep Green · Lime 허용 위치</h2>
<div class="rule"><b>허용 — 랜딩 브랜드 표현</b><span>Lime: 첫 화면 제목 마커 1곳, Deep Green 밴드 위 CTA. Deep Green: 하단 Private Beta 밴드 1곳.</span></div>
<div class="rule"><b>금지 — 제품 내부 기능</b><span class="no">로그인·동의·설정·상태·컴포넌트: Deep Green·Lime을 쓰지 않아요. Primary 녹색만 행동·링크·포커스에.</span></div>
<div class="rule"><b>다크 모드</b><span>Lime은 제목 마커 대신 글자색으로, Deep Green 밴드는 한 단계 밝은 녹색 면 + 테두리로.</span></div>
<h2>Button · 변형 × 상태</h2>${mx}
<h2>Input · 상태</h2>${inp}
<h2>Card · 구분선 한 겹</h2><div class="stgrid"><div class="sheetcard"><h3 style="font-size:17px;margin-bottom:4px">연결 안내</h3><p class="tsm">서버 주소와 권한 허용이 열리면 설정을 복사해 Claude에 등록해요.</p><div style="margin-top:14px"><a class="btn out sm" href="#">안내 보기</a></div></div><div class="sheetcard"><h3 style="font-size:17px;margin-bottom:4px">개인정보 안내</h3><p class="tsm">수집하는 정보와 보관 기준을 쉬운 말로 안내해요.</p><div style="margin-top:14px"><a class="lnk" href="#">자세히 보기 ${ic('arrow','sm')}</a></div></div></div>
<h2>Badge · 아이콘 + 문구</h2><div class="badges"><span class="badge ok">${ic('check','sm')}사용 가능</span><span class="badge warn">${ic('clock','sm')}준비 중</span><span class="badge mute">${ic('info','sm')}확인 안 됨</span><span class="badge err">${ic('alert','sm')}오류</span><span class="badge info">${ic('info','sm')}안내</span><span class="badge mute">V0.1 출시 예정</span></div>
</div></main>${foot()}`;
}
function states(){
 const box=(t,x)=>`<div class="stbox"><h3>${t}</h3>${x}</div>`;
 return `${candbar()}${nav()}<main class="sheet"><div class="wrap"><h2 style="margin-top:0">주요 상태 표현 · 예시 — 실제 결과 아님</h2><div class="stgrid">
${box('로딩',`<div class="stack" style="--gap:10px"><p style="display:flex;gap:8px;align-items:center;font-weight:600">${ic('spin','spin')}확인 중이에요. 잠시만 기다려 주세요.</p><span class="skel skelrow" style="width:80%"></span><span class="skel skelrow" style="width:55%"></span></div>`)}
${box('오류',`<div class="note err" role="alert">${ic('alert')}<div><strong>요청을 처리하지 못했어요</strong><br>연결 안내에서 다시 시작해 주세요.</div></div><div style="margin-top:12px"><a class="btn out sm" href="#">연결 안내로 돌아가기</a></div>`)}
${box('빈 상태',`<div style="text-align:center;padding:12px 0"><span style="color:var(--muted)">${ic('inbox')}</span><p style="font-weight:700;margin-top:6px">연결된 AI가 아직 없어요</p><p class="tsm">연결이 열리면 여기에 보여요.</p><div style="margin-top:12px"><a class="btn out sm" href="#">AI 연결 안내</a></div></div>`)}
${box('성공 안내 (예시 문구)',`<div class="note ok">${ic('check')}<span>예시 문구예요. 복사한 내용은 실제 연결을 뜻하지 않아요.</span></div>`)}
${box('대기',`<div class="note warn">${ic('clock')}<div><strong>서버가 깨어나는 중이에요</strong><br>약 몇 분 걸릴 수 있어요. 잠시 뒤 다시 시도해 주세요.</div></div>`)}
${box('안내(중립)',`<div class="note">${ic('info')}<span>실제 연결 상태는 아직 확인할 수 없어요. 이 화면은 방법만 보여줘요.</span></div>`)}
</div></div></main>${foot()}`;
}
/* ---------- Theme 비교: 마크업 1벌 ---------- */
function kit(){return `
<div><p class="kcap">Button — Primary / Secondary / Outline × 기본·Hover·Focus·비활성</p>
${['pri:Primary','sec:Secondary','out:Outline'].map(v=>{const [c,n]=v.split(':');return `<div class="kgrid" style="margin-bottom:8px"><button type="button" class="kbtn ${c}">${n}</button><button type="button" class="kbtn ${c} is-hover">Hover</button><button type="button" class="kbtn ${c} is-focus">Focus</button><button type="button" class="kbtn ${c}" disabled>비활성</button></div>`}).join('')}
<div class="kgrid"><button type="button" class="kbtn pri" aria-busy="true">${ic('spin','sm spin')}로딩</button></div></div>
<div><p class="kcap">Input — 기본 · Focus · 오류 · 비활성</p><div style="display:grid;gap:10px">
<div class="kfld"><label>이메일</label><input class="kinp" placeholder="name@example.com" aria-label="이메일 기본"></div>
<div class="kfld"><label>이메일</label><input class="kinp is-focus" value="name@example.com" aria-label="이메일 포커스"></div>
<div class="kfld"><label>이메일</label><input class="kinp err" value="name@" aria-invalid="true" aria-label="이메일 오류"><span class="kerr">${ic('alert','sm')}이메일 형식을 확인해 주세요.</span></div>
<div class="kfld"><label>이메일</label><input class="kinp" disabled placeholder="입력할 수 없어요" aria-label="이메일 비활성"></div></div></div>
<div><p class="kcap">Card</p><div class="kcard"><b>연결 안내</b><p>서버 주소와 권한 허용이 열리면 설정을 복사해 등록해요.</p><div><button type="button" class="kbtn out">안내 보기</button></div></div></div>
<div><p class="kcap">Badge</p><div class="kbadges"><span class="kbdg">중립</span><span class="kbdg brand">브랜드 면</span><span class="kbdg ok">${ic('check','sm')}완료</span><span class="kbdg warn">${ic('clock','sm')}대기</span><span class="kbdg err">${ic('alert','sm')}오류</span></div></div>`}
const TH=[['devai','Dev AI','C 후보'],['finance','Finance','현행'],['carelog','Carelog','현행']];
function themeCompare(){
 const FS='ranikun-labs/finance-harness-fe@8dd9d01:src/styles/globals.css',CS='ranikun-labs/carelog-fe@7bd2bac:src/styles/globals.css',OS='omai-bplus origin/dev@53c744c';
 const rows=[
 ['Primary(라이트)','#216247','후보 — ds-explore C안 (정본 아님)','#1D64D8',FS+':79','#007974',CS+':72'],
 ['Primary(다크)','#7FD3A8','후보 (정본 아님)','#4F95FF',FS+':151','#3CB7AB',CS+':201'],
 ['on-primary(라/다)','#FFF / #0B1D14','후보','#FFF / #0B1220',FS+':80,152','#FFF / #0B1220',CS+':73,202'],
 ['brand-deep(라/다)','#216247 / #8FD7B0','후보 (역할 이름만 맞춤)','#174FB0 / #9CC2FF',FS+':51,119','#00605C / #8FE0D6',CS+':46,164'],
 ['컨트롤 높이','44 (최소 터치)','후보','48 Comfortable',FS+':22','44 Compact',CS+':28'],
 ['반경 control / card / badge','12 / 12 / pill','후보','10 / 16 / 6',FS+':164-167','10 / 16 / 6',CS+':235-238'],
 ['입력 외곽선(라/다)','#7C8A83 / #6C7B73','후보','#78838F / #7F8995',FS+':98,159','#78838F / #7F8995',CS+':84,209'],
 ['본문 크기','15 (시안)','후보','15 (type-body)',FS+':260-262','14 (--type-body-size)',CS+':103'],
 ['Success(라/다)','#0A6B3B / #7FD3A8 (예시)','브랜드 녹색과 별도 값','#0A6B3B / #5FD08F',FS+':56,123','#0A6B3B / #5FD08F',CS+':51,168']];
 const tab=`<div class="srctbl"><div class="srcrow hd"><div>항목</div><div>Dev AI (후보)</div><div>Finance (현행)</div><div>Carelog (현행)</div></div>${rows.map(r=>`<div class="srcrow"><div>${r[0]}</div><div><code>${r[1]}</code><small>${r[2]}</small></div><div><code>${r[3]}</code><small>${r[4]}</small></div><div><code>${r[5]}</code><small>${r[6]}</small></div></div>`).join('')}</div>`;
 return `${candbar(' Finance·Carelog 값은 저장소 현행 값(읽기 전용), Dev AI만 후보예요.')}${nav()}<main class="tc"><div class="wrap">
<h1 style="font-size:30px;letter-spacing:-.03em;font-weight:var(--hw);margin:0">Theme 비교 — 같은 마크업, 다른 변수</h1>
<p class="tsm" style="margin-top:8px;max-width:48em">아래 세 상자는 <b>HTML 1벌</b>(공통 컴포넌트)을 그대로 쓰고, 상자마다 CSS 변수(<code>--t-pri</code>, <code>--t-h</code>, <code>--t-rctl</code> …)만 달라요. Finance의 파랑은 현행 저장소 값을 그대로 보여주는 것이고 Dev AI에는 쓰지 않아요. Hover 색은 Primary를 14% 어둡게(다크는 밝게) 섞은 시안 계산값이에요(저장소 값 아님).</p>
<div class="tcgrid">${TH.map(t=>`<section class="tbox" data-th="${t[0]}" aria-label="${t[1]} Theme"><div><h3>${t[1]}</h3><span class="tsub">${t[2]}</span></div>${kit()}</section>`).join('')}</div>
<h2 style="font-size:22px;margin:40px 0 0">값 출처 — 저장소@SHA:경로:줄</h2>
<p class="tsm">Carelog Teal 실제 값 #007974(Light) · #3CB7AB(Dark). 재선정하지 않았어요. 현행 Dev AI 전역 파랑 #3182F6은 ${OS}:src/styles/globals.css:21 (Before/After 화면에서 다뤄요).</p>${tab}
</div></main>${foot()}`;
}
/* ---------- Before / After ---------- */
function reproNav(){return `<div class="rnav"><a class="logo" href="#">Dev AI</a><a class="rl" href="#">사용 가이드</a><a class="rl" href="#">AI 연결</a><button class="rl dis" type="button" disabled>로그인 <span class="rst">준비 중</span></button><a class="rbtn p nav-apply" href="#">신청 안내 보기</a></div>`}
function reproLanding(){return `<div class="repro" role="group" aria-label="현행 랜딩 재현 (origin/dev 53c744c)">${reproNav()}<div class="wrapb"><section class="hero0"><div class="tx"><span class="pill0">무료 Private Beta</span><h1 class="t">AI와 일하는 방법을, 더 명확하게.</h1><p class="lead0">Dev AI는 평소 쓰는 AI에 업무 지식, 진행 절차, 확인 기준을 연결해요.</p><p class="scope0">초기 Private Beta는 초대받은 개발자 중심이에요. 연결은 Claude를 먼저 검증하고, 다른 AI는 연결 검증 예정이에요.</p><p class="note0">Dev AI는 업무 방법을 확인하고 안내하며, 실제 작업은 연결한 AI가 수행한다.</p><div class="ctas"><a class="rbtn p" href="#">사용 가이드 보기</a><a class="rbtn s" href="#">베타 신청 안내</a></div><p class="stl"><span class="dot"></span><span>신청 접수 준비 중</span></p></div>
<figure class="flow0" style="margin:0"><p class="tag0">예시 그림 · 실제 AI 응답 아님</p><p class="q">“이번 작업을 어떤 순서로 진행하면 좋을까?”</p><ol><li>목표와 필요한 자료 확인</li><li>작업 순서와 확인 항목 정리</li><li>완료 기준에 맞춰 결과 점검</li></ol><p class="cap0">Dev AI가 안내하려는 흐름을 나타낸 그림이에요.</p></figure></section></div>
<section class="band0"><h2 class="h2">실제 업무에서는 이렇게 써요</h2><p class="tag0">예시 화면 · 실제 AI 응답 아님</p><div class="g3">${EX.map(e=>`<article class="card0"><p class="kick0">${e[0]}</p><h3 class="h3">${e[1]}</h3><p class="quote0">“${e[2]}”</p></article>`).join('')}</div></section>
<div class="wrapb"><section class="sec0"><h2 class="h2">핵심 기능 4가지 <span class="badge0">V0.1 출시 예정</span></h2><ul class="feat4">${FE.map((f,i)=>`<li><p class="num0">0${i+1}</p><h3 class="h3">${f[1]}</h3><p>${f[2]}</p></li>`).join('')}</ul></section></div>
<section class="dark0"><h2 class="h2">Private Beta는 개발자 중심이에요</h2><p class="lead0">무료로 소수의 외부 개발자와 함께 연결 기능을 검증하는 단계예요.</p><div class="ctas"><a class="rbtn lime" href="#">베타 신청 안내</a></div></section></div>`}
function reproLogin(){return `<div class="repro" role="group" aria-label="현행 로그인 재현 (origin/dev 53c744c)">${reproNav()}<div class="page0"><section class="panel"><span class="pill0">계정</span><h1 class="pt">로그인</h1><p class="lead0">계정 가입과 로그인은 공용 계정 서비스에서 처리해요. 이 화면은 그곳으로 가는 입구예요.</p><p class="note0">AI 연결 요청을 받았어요. 로그인이 열리면 이어서 연결 허용 화면으로 안내해요.</p><form onsubmit="return false"><div class="fld0"><label for="r-e">이메일</label><input class="in0" id="r-e" type="email"></div><div class="fld0"><label for="r-p">비밀번호</label><input class="in0" id="r-p" type="password"></div><button class="rbtn p btn0dis" disabled type="button">로그인 준비 중</button></form></section></div></div>`}
function rail(kind){
 const rows=[['치료 계획 점검','예정 · D-4','info','clock','var(--info)'],['기록 정리 필요','정리 필요','warn','alert','var(--warn)'],['지난 상담 요약','변경 없음','','info','var(--muted)']];
 if(kind==='cur') return `<div class="rail">${rows.map(r=>`<div class="rcard rl3" style="--rc:${r[2]==='info'?'var(--info)':r[2]==='warn'?'var(--warn)':'var(--rn)'}"><div><h4>${r[0]}</h4><p>시간순 목록의 한 항목</p></div><span class="st" style="--rc2:var(--muted)">${r[1]}</span></div>`).join('')}</div>`;
 return `<div class="rail">${rows.map(r=>`<div class="rcard"><div><h4>${r[0]}</h4><p>시간순 목록의 한 항목</p></div><span class="st" style="--rc2:${r[4]}">${ic(r[3],'sm')}${r[1]}</span></div>`).join('')}</div>`;
}
function beforeAfter(){
 return `${candbar(' Before는 origin/dev 53c744c의 실제 구조·스타일을 재현한 것이에요.')}${nav()}<main class="ba"><div class="wrap">
<h2>① Dev AI 랜딩 — 현행 → 목표 C</h2><p class="why">해결할 문제: 파랑이던 전역 색을 녹색 정체성으로 바꾸되, 카드·그림자·진한 면이 겹친 현행 랜딩을 여백과 구분선 중심으로 정리해요. 현행 랜딩은 이미 녹색 후보(product-tokens.css)를 쓰지만 전역 Primary는 파랑 #3182F6이에요(globals.css:21).</p>
<span class="lab b">BEFORE · 현행 (origin/dev 53c744c) — 라이트만 지원</span><div class="stagebox"><div class="sbhd">src/pages/beta/BetaLandingPage.tsx + src/styles/beta-landing.css 재현</div>${reproLanding()}</div>
<span class="lab a">AFTER · 목표 C 후보 — 확정 아님</span><div class="stagebox">${heroSection()}</div>
<p class="tsm" style="margin-top:8px">바뀐 점: ① 제목 위계 1개(마커 1곳) ② 진한 흐름 카드 → 얇은 테두리 ③ 카드 3장·4열 → 구분선 목록 ④ 버튼 알약 + 그림자 → 직사각 둥근 모서리, 그림자 없음 ⑤ 상태는 아이콘 + 문구.</p>
<h2>② 로그인 — 현행 → 목표 C</h2><p class="why">64px 제목과 긴 안내를 한 칸 중앙 열로 줄이고 입력·행동만 남겨요.</p>
<span class="lab b">BEFORE · 현행</span><div class="stagebox">${reproLogin()}</div>
<span class="lab a">AFTER · 목표 C</span><div class="stagebox"><div class="page login" style="padding:48px 0 56px"><div class="wrap">${loginMain()}</div></div></div>
<h2>③ Carelog Status Rail — 제품 계약 변경 후보</h2><p class="why">Carelog에서 3px 왼쪽 레일은 시간축 제품의 <b>허용된 계약</b>이에요(carelog-fe@7bd2bac globals.css:122-126 <code>--status-rail-width:3px</code>). 아래는 폐기 주장이 아니라, 계약을 바꾼다면 어떤 대체가 가능한지 보여주는 <b>제품 계약 변경 후보</b>예요. 결정은 Carelog 쪽 Owner 몫이에요.</p>
<div class="cmpcols"><div><span class="lab n">현행 — 허용 계약</span><h3>왼쪽 3px 레일</h3><p class="tsm" style="margin-bottom:10px">색은 레일에만 있어서, 색을 못 보면 상태가 문구에만 남아요.</p>${rail('cur')}</div>
<div><span class="lab n">대체 표현 후보</span><h3>아이콘 + 문구</h3><p class="tsm" style="margin-bottom:10px">레일 없이 상태 아이콘과 문구가 같은 줄에 있어 색 없이도 읽혀요.</p>${rail('alt')}</div>
<div><span class="lab n">타임라인 예외</span><h3>순서가 의미일 때만 세로선</h3><p class="tsm" style="margin-bottom:10px">선이 시간 순서를 잇는 정보이므로 예외로 둘 수 있어요(예시 · 실제 기록 아님).</p><ul class="tlist"><li><b>상담 시작</b><span>3월 4일 · 완료한 단계예요.</span></li><li><b>계획 점검</b><span>예정 · D-4</span></li><li class="n"><b>종결 검토</b><span>아직 날짜가 없어요.</span></li></ul></div></div>
</div></main>${foot()}`;
}
const SCREENS={landing:['랜딩',landing],login:['로그인',login],consent:['AI 연결·동의',consent],settings:['설정·관리',settings],components:['컴포넌트',components],states:['상태',states],theme:['Theme 비교',themeCompare],ba:['Before/After',beforeAfter]};
