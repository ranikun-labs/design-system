const ic=(n,c='')=>`<svg class="i ${c}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const NAMES={A:'Heritage',B:'Modern',C:'Refined Identity'};
const nav=()=>`<header class="nav"><div class="wrap navin"><a class="brand" href="#"><span class="mark">${ic('route','sm')}</span>Dev AI</a><nav class="navlinks" aria-label="주요"><a href="#">사용 가이드</a><a href="#">AI 연결</a><a href="#">개인정보 안내</a></nav><a class="btn sec sm" href="#">베타 신청 안내</a></header>`.replace('</header>','</div></header>');
const foot=()=>`<footer class="foot"><div class="wrap footin"><span>© Dev AI · 무료 Private Beta</span><span>문의와 지원 안내 · 개인정보 안내</span></div></footer>`;
const EX=[['보고서 정리','결론과 핵심부터 정리하기','이 보고서를 결론과 핵심부터 정리해 줘.'],['문서 작성','읽기 쉬운 한국어로 다듬기','이 글을 처음 읽는 사람도 이해할 수 있는 한국어로 다듬어 줘.'],['개발 착수','구현 전에 확인할 것','이 기능을 구현하기 전에 확인할 개발 절차를 알려 줘.']];
const FE=[['search','문서 찾기','Dev AI에 정리된 업무 가이드와 기준 문서를 찾아 안내해요.'],['route','작업 경로','어떤 방식으로 시작할지 확인하고 안내해요.'],['list','절차','진행 순서와 확인 항목을 안내해요.'],['shield','검수 확인','결과가 정해진 형식을 갖췄는지 참고용으로 확인해요.']];
function landing(d){
 const hl=d==='A'||d==='C'?'<em class="nw">더 명확하게.</em>':'<span class="nw">더 명확하게.</span>';
 return `${nav()}
<section class="hero"><div class="wrap heroin"><div>
<span class="pill">무료 Private Beta</span>
<h1>AI와 일하는 방법을, ${hl}</h1>
<p class="lead">Dev AI는 평소 쓰는 AI에 업무 지식, 진행 절차, 확인 기준을 연결해요.</p>
<p class="scope">초기 Private Beta는 초대받은 개발자 중심이에요. 연결은 Claude를 먼저 검증하고, 다른 AI는 연결 검증 예정이에요.</p>
<div class="cta"><a class="btn pri" href="#">사용 가이드 보기 ${ic('arrow','sm')}</a><a class="btn sec" href="#">베타 신청 안내</a></div>
<p class="hstat">${ic('clock','sm')}신청 접수 준비 중</p></div>
<figure class="flow" style="margin:0"><span class="ex-tag" style="color:inherit;opacity:.8">예시 그림 · 실제 AI 응답 아님</span><p class="q">“이번 작업을 어떤 순서로 진행하면 좋을까?”</p>
<ol><li><b>1</b>목표와 필요한 자료 확인</li><li><b>2</b>작업 순서와 확인 항목 정리</li><li><b>3</b>완료 기준에 맞춰 결과 점검</li></ol>
<p class="cp">Dev AI가 안내하려는 흐름을 나타낸 그림이에요.</p></figure></div></section>
<section class="sect"><div class="wrap"><h2>실제 업무에서는 이렇게 써요</h2><p class="sub">예시 화면 · 실제 AI 응답 아님</p>
<div class="grid3">${EX.map(e=>`<article class="ex"><span class="kick">${e[0]}</span><h3>${e[1]}</h3><p class="req">“${e[2]}”</p></article>`).join('')}</div></div></section>
<section class="sect alt"><div class="wrap"><h2>Dev AI가 안내하는 일 <span class="badge mute">V0.1 출시 예정</span></h2>
<div class="grid4">${FE.map(f=>`<article class="feat"><span class="ico">${ic(f[0])}</span><div><h3>${f[1]}</h3><p>${f[2]}</p></div></article>`).join('')}</div>
<p class="tsm" style="margin-top:16px">Dev AI는 업무 방법을 확인하고 안내해요. 실제 작업은 연결한 AI가 수행해요.</p></div></section>
<section class="sect"><div class="wrap"><h2>연결은 세 단계예요</h2><p class="sub">지금은 안내만 볼 수 있어요. 연결은 아직 열리지 않았어요.</p>
<div class="steps"><div class="step"><span class="n">1</span><h3>서버 등록</h3><p>Claude 설정에서 Dev AI 서버 주소를 등록해요.</p></div><div class="step"><span class="n">2</span><h3>권한 허용</h3><p>허용 범위를 확인하고 허용해요.</p></div><div class="step"><span class="n">3</span><h3>첫 호출 확인</h3><p>Claude 대화에서 도구가 한 번 호출되면 연결이 끝난 것으로 봐요.</p></div></div></div></section>
<section class="betaband"><div class="wrap betain"><div><h2>무료 Private Beta</h2><p>신청 접수 준비 중이에요. 열리면 이 자리에서 바로 신청할 수 있어요.</p></div><a class="btn pri" href="#">베타 신청 안내 ${ic('arrow','sm')}</a></div></section>${foot()}`;
}
function loginForm(){return `<form class="form" onsubmit="return false" novalidate>
<div class="note warn">${ic('clock')}<span>아직 연결 준비 중이에요. 연결이 열리면 이 화면에서 로그인할 수 있어요.</span></div>
<div class="fld"><label for="e">이메일</label><input class="inp" id="e" type="email" placeholder="name@example.com" autocomplete="email"></div>
<div class="fld"><label for="p">비밀번호</label><input class="inp" id="p" type="password" autocomplete="current-password"><span class="hint">로그인 연결 주소가 아직 정해지지 않아서 지금은 제출할 수 없어요. 임시 계정이나 로그인 정보를 만들지 않아요.</span></div>
<button class="btn pri" disabled style="width:100%">로그인 준비 중</button></form>
<div class="alts"><h2>로그인 전에 할 수 있는 일</h2><a href="#">무료 베타 신청 안내 ${ic('arrow','sm')}</a><a href="#">AI 연결 안내 ${ic('arrow','sm')}</a></div>`}
function login(d){
 const head=`<span class="pill" style="${d==='B'?'padding:0;color:var(--muted)':'background:var(--soft);color:var(--link)'}">계정</span><h1>로그인</h1><p class="intro">계정 가입과 로그인은 공용 계정 서비스에서 처리해요. 이 화면은 그곳으로 가는 입구예요.</p>`;
 let body;
 if(d==='C') body=`<div class="auth"><div class="authL">${head}<p class="intro" style="margin-top:20px">AI 연결 요청을 받았어요. 로그인이 열리면 이어서 연결 허용 화면으로 안내해요.</p></div><div class="authR">${loginForm()}</div></div>`;
 else if(d==='A') body=`<div class="auth card">${head}${loginForm()}</div>`;
 else body=`<div class="auth">${head}${loginForm()}</div>`;
 return `${nav()}<main class="page"><div class="wrap">${body}</div></main>${foot()}`;
}
function consent(d){
 const wrap=d==='A'?'pg card':'pg';
 return `${nav()}<main class="page consent"><div class="wrap"><div class="${wrap}">
<span class="ex-tag">예시 화면 · 요청 앱과 권한은 서버 확인 후 표시돼요</span>
<h1 style="margin-top:8px">연결 허용 요청</h1>
<div class="note warn" style="margin-top:16px">${ic('clock')}<div><strong>현재 상태: 요청 정보를 확인할 수 없어요</strong><br>다음 행동: 연결 안내로 돌아가 AI 연결을 다시 시작해 주세요.</div></div>
<dl class="dl" style="margin-top:24px"><dt>요청 앱</dt><dd><span class="skel" style="display:block;width:160px"></span><span class="tsm" style="font-weight:400">서버 확인 후 표시</span></dd></dl>
<div class="grp"><h2>허용하면 주는 범위</h2><p class="tsm" style="margin-top:6px">요청 권한을 확인할 수 없어 표시하지 않아요. 확인되기 전에는 권한 목록을 만들지 않아요.</p></div>
<div class="grp"><h2>허용해도 주지 않는 범위</h2><ul class="lst"><li>${ic('x','sm')}요청에 없는 권한은 포함되지 않아요.</li><li>${ic('x','sm')}Dev AI 도구는 안내만 돌려줘요. 코드 수정·명령 실행은 연결한 AI가 하고, 이 허용으로 생기지 않아요.</li></ul></div>
<div class="actions"><button class="btn pri" disabled>허용하기 · 준비 중</button><button class="btn out" disabled>거부하기 · 준비 중</button></div>
<p class="tsm" style="margin-top:14px">요청 정보가 확인되기 전에는 허용 버튼이 켜지지 않아요.</p>
<div style="margin-top:12px;display:grid"><a class="lnk" href="#">나중에 해제하는 방법 보기</a><a class="lnk" href="#">취소하고 연결 안내로 돌아가기</a></div>
</div></div></main>${foot()}`;
}
function settings(d){
 const R=(t,p,side)=>`<div class="row"><div><h3>${t}</h3><p>${p}</p></div><div class="side">${side}</div></div>`;
 const g1=R('계정','로그인이 열리면 계정 정보를 여기서 확인해요.','<span class="badge warn">준비 중</span>')+R('베타 신청','신청 접수 준비 중이에요. 열리면 신청 상태를 이 화면에서 볼 수 있어요.','<a class="btn out sm" href="#">신청 안내 보기</a>');
 const g2=R('AI 연결','현재 상태: 연결 준비 중. 서버 주소와 권한 허용이 열리면 설정을 복사해 Claude에 등록해요.','<a class="btn out sm" href="#">AI 연결 안내</a>')+R('연결 해제','연결 해제 방법은 연결이 열릴 때 함께 안내해요.','<button class="btn out sm" disabled>연결 해제 · 준비 중</button>');
 const g3=R('개인정보','수집하는 정보와 보관 기준을 안내해요.','<a class="btn ghost sm" href="#">개인정보 안내 보기</a>');
 const box=d==='A'||d==='C';
 const grp=(t,x)=>box?`<h2 style="margin:24px 0 10px">${t}</h2><div class="setcard">${x}</div>`:`<h2 style="margin:36px 0 4px">${t}</h2><div>${x}</div>`;
 return `${nav()}<main class="page set"><div class="wrap"><div class="setlay"><nav class="sidenav" aria-label="설정"><a href="#" aria-current="page">설정 및 관리</a><a href="#">AI 연결</a><a href="#">개인정보</a></nav>
<div><span class="ex-tag">예시 화면 · 실제 계정 상태 아님</span><h1 style="font-size:32px;letter-spacing:-.035em;font-weight:var(--hw);margin:6px 0 0">설정 및 관리</h1>
${grp('내 계정',g1)}${grp('AI 연결',g2)}${grp('개인정보',g3)}</div></div></div></main>${foot()}`;
}
function components(d){
 const V=[['pri','Primary'],['sec','Secondary'],['out','Outline'],['ghost','Ghost']];
 const S=[['기본',''],['Hover','is-hover'],['Focus','is-focus'],['비활성','is-disabled'],['로딩','load']];
 let mx=`<div class="tbl btnmx"><span></span>${S.map(s=>`<span class="th">${s[0]}</span>`).join('')}`;
 V.forEach(v=>{mx+=`<span class="th">${v[1]}</span>`+S.map(s=>{const dis=s[1]==='is-disabled';const ld=s[1]==='load';return `<span><button class="btn ${v[0]} ${s[1]}" ${dis?'disabled':''} ${ld?'aria-busy="true"':''}>${ld?ic('spin','sm spin')+'확인 중':'버튼'}</button></span>`}).join('')});
 mx+='</div>';
 const inp=`<div class="tbl inmx"><div class="fld"><span class="th">기본</span><label for="i1">이메일</label><input class="inp" id="i1" placeholder="name@example.com"></div>
<div class="fld"><span class="th">Focus</span><label for="i2">이메일</label><input class="inp is-focus" id="i2" value="name@example.com"></div>
<div class="fld"><span class="th">오류</span><label for="i3">이메일</label><input class="inp err" id="i3" value="name@" aria-invalid="true" aria-describedby="m3"><span class="errmsg" id="m3">${ic('alert','sm')}이메일 형식을 확인해 주세요.</span></div>
<div class="fld"><span class="th">비활성</span><label for="i4">이메일</label><input class="inp" id="i4" disabled placeholder="지금은 입력할 수 없어요"></div></div>`;
 const sw=(n,c)=>`<div class="sw"><i style="background:${c}"></i>${n}<br>${c}</div>`;
 const pal={A:[['green','#216247'],['dark','#162e25'],['lime(제한)','#e0f4a5'],['paper','#f6f6f1'],['ink','#172520']],B:[['ink(주)','#16191a'],['soft','#f3f4f4'],['line','#e4e7e8'],['muted','#5c6466'],['강조색 후보(예시)','#—']],C:[['green','#216247'],['dark','#162e25'],['lime(마커만)','#e0f4a5'],['paper','#fbfbf8'],['ink','#18221e']]}[d];
 return `${nav()}<main class="sheet"><div class="wrap">
<h2>색 · 예시 — 확정 아님</h2><div class="swatches">${pal.map(p=>p[1]==='#—'?`<div class="sw"><i style="background:repeating-linear-gradient(45deg,#fff,#fff 6px,#eee 6px,#eee 12px)"></i>${p[0]}<br>미정 · Owner 결정</div>`:sw(p[0],p[1])).join('')}</div>
<h2>Button · 변형 × 상태</h2>${mx}
<h2>Input · 상태</h2>${inp}
<h2>Card</h2><div class="stgrid"><div class="sheetcard"><h3 style="font-size:17px;margin-bottom:4px">연결 안내</h3><p class="tsm">서버 주소와 권한 허용이 열리면 설정을 복사해 Claude에 등록해요.</p><div style="margin-top:14px"><a class="btn out sm" href="#">안내 보기</a></div></div><div class="sheetcard"><h3 style="font-size:17px;margin-bottom:4px">개인정보 안내</h3><p class="tsm">수집하는 정보와 보관 기준을 쉬운 말로 안내해요.</p><div style="margin-top:14px"><a class="lnk" href="#">자세히 보기 ${ic('arrow','sm')}</a></div></div></div>
<h2>Badge</h2><div class="badges"><span class="badge ok">사용 가능</span><span class="badge warn">준비 중</span><span class="badge mute">확인 안 됨</span><span class="badge err">오류</span><span class="badge">V0.1 출시 예정</span></div>
</div></main>${foot()}`;
}
function states(d){
 const box=(t,x)=>`<div class="stbox"><h3>${t}</h3>${x}</div>`;
 return `${nav()}<main class="sheet"><div class="wrap"><h2>주요 상태 표현 · 예시 — 실제 결과 아님</h2><div class="stgrid">
${box('로딩',`<div class="stack" style="--gap:10px"><p style="display:flex;gap:8px;align-items:center;font-weight:600">${ic('spin','spin')}확인 중이에요. 잠시만 기다려 주세요.</p><span class="skel" style="display:block;width:80%"></span><span class="skel" style="display:block;width:55%"></span></div>`)}
${box('오류',`<div class="note err">${ic('alert')}<div><strong>요청을 처리하지 못했어요</strong><br>연결 안내에서 다시 시작해 주세요.</div></div><div style="margin-top:12px"><a class="btn out sm" href="#">연결 안내로 돌아가기</a></div>`)}
${box('빈 상태',`<div style="text-align:center;padding:12px 0"><span style="color:var(--muted)">${ic('inbox')}</span><p style="font-weight:700;margin-top:6px">연결된 AI가 아직 없어요</p><p class="tsm">연결이 열리면 여기에 보여요.</p><div style="margin-top:12px"><a class="btn out sm" href="#">AI 연결 안내</a></div></div>`)}
${box('성공 안내',`<div class="note ok">${ic('check')}<span>예시 문구예요. 복사한 내용은 실제 연결을 뜻하지 않아요.</span></div>`)}
${box('대기',`<div class="note warn">${ic('clock')}<div><strong>서버가 깨어나는 중이에요</strong><br>약 몇 분 걸릴 수 있어요. 잠시 뒤 다시 시도해 주세요.</div></div>`)}
${box('안내(중립)',`<div class="note">${ic('info')}<span>실제 연결 상태는 아직 확인할 수 없어요. 이 화면은 방법만 보여줘요.</span></div>`)}
</div></div></main>${foot()}`;
}
const SCREENS={landing:['랜딩',landing],login:['로그인',login],consent:['AI 연결 및 동의',consent],settings:['설정 및 관리',settings],components:['컴포넌트',components],states:['상태 표현',states]};
/* ---------- Before / After (방향 무관, C 토큰 사용) ---------- */
function beforeAfter(){
 const rows=[['AI 연결','연결 준비 중','warn'],['계정','로그인 준비 중','warn'],['개인정보 안내','확인 안 됨','mute'],['베타 신청','접수 준비 중','warn']];
 return `<div class="ba"><style>
.ba{padding:32px;font-family:var(--font);color:#18221e;background:#fbfbf8}
.ba h2{font-size:22px;margin:32px 0 6px}.ba h2:first-child{margin-top:0}.ba .why{color:#56635d;font-size:14px;margin-bottom:12px}
.ba .pair{display:grid;grid-template-columns:1fr 1fr;gap:20px}
@container (max-width:700px){.ba .pair{grid-template-columns:1fr}.ba{padding:20px}}
.ba .col2{border-radius:14px;padding:18px;background:#fff;border:1px solid #e3e7e1}
.ba .lab{font-size:12px;font-weight:700;letter-spacing:.04em;display:inline-block;margin-bottom:10px;padding:2px 8px;border-radius:6px}
.ba .bf .lab{background:#fdecea;color:#b42318}.ba .af .lab{background:#e4f2ea;color:#1b6b42}
/* Before 스타일 */
.bf .rc{border:2px solid #222;border-left:3px solid #1b6b42;box-shadow:0 4px 14px rgba(0,0,0,.18);padding:12px 14px;margin-bottom:10px;border-radius:6px;background:#fff;display:flex;justify-content:space-between;gap:8px;align-items:center;font-weight:800}
.bf .rc.w{border-left-color:#c77700}
.bf .bd{font-size:12px;font-weight:800;padding:2px 8px;border-radius:4px;background:#1b6b42;color:#fff;white-space:nowrap}.bf .bd.w{background:#c77700}
.bf .zt{width:100%;border-collapse:collapse;font-size:13px}.bf .zt th{background:#222;color:#fff;text-transform:uppercase;padding:6px;text-align:left;font-size:11px}.bf .zt td{padding:6px;border:1px solid #bbb}.bf .zt tr:nth-child(even){background:#eee}
.bf .nest{border:2px solid #333;padding:10px;border-radius:8px;box-shadow:0 3px 8px rgba(0,0,0,.2)}.bf .nest .nest{margin-top:8px;box-shadow:0 2px 6px rgba(0,0,0,.2)}
.bf .hv{font-weight:900;font-size:20px;color:#216247}.bf .hv span{background:#e0f4a5;padding:0 4px}.bf .hv2{font-weight:900;color:#b42318}
/* After 스타일 */
.af .rl{padding:14px 0;border-top:1px solid #e3e7e1}.af .rl:first-of-type{border-top:0}.af .rl h3{font-size:16px;margin:0}.af .rl p{margin:2px 0 0;color:#56635d;font-size:14px;display:flex;gap:6px;align-items:center}
.af .rl p.wt{color:#8a4b00}
.af .tl{list-style:none;margin:0;padding:0 0 0 18px;border-left:2px solid #d4dccf}.af .tl li{padding:0 0 16px 14px;position:relative}.af .tl li::before{content:"";position:absolute;left:-24px;top:7px;width:10px;height:10px;border-radius:50%;background:#216247}.af .tl li.n::before{background:#fff;border:2px solid #7c8a83}
.af .tl b{display:block}.af .tl span{color:#56635d;font-size:14px}
</style>
<h2>① 카드 왼쪽 3px Status Rail</h2><p class="why">상태가 선 색에만 있으면 색을 못 보는 사람은 구분하기 어렵고, 모든 행에 반복되면 장식이 돼요. 상태는 문구와 필요한 아이콘으로 말해요.</p>
<div class="pair"><div class="col2 bf"><span class="lab">BEFORE · Carelog 시안 방식</span>${rows.slice(0,2).map(r=>`<div class="rc ${r[2]==='warn'?'w':''}"><span>${r[0]}</span><span class="bd ${r[2]==='warn'?'w':''}">${r[1]}</span></div>`).join('')}</div>
<div class="col2 af"><span class="lab">AFTER · 레일 제거, 문구+아이콘</span>${rows.slice(0,2).map(r=>`<div class="rl"><h3>${r[0]}</h3><p class="wt">${ic('clock','sm')}${r[1]}. 열리면 이 화면에서 알려드려요.</p></div>`).join('')}</div></div>
<h2>② 반복 상태 배지</h2><p class="why">모든 행에 같은 배지가 붙으면 정보가 되지 않아요. 같은 상태는 묶어서 한 번만 말하고, 다른 것만 표시해요.</p>
<div class="pair"><div class="col2 bf"><span class="lab">BEFORE</span>${rows.map(r=>`<div class="rc ${r[2]==='warn'?'w':''}" style="font-weight:700"><span>${r[0]}</span><span class="bd ${r[2]==='warn'?'w':''}">${r[1]}</span></div>`).join('')}</div>
<div class="col2 af"><span class="lab">AFTER · 묶어서 한 번</span><p style="display:flex;gap:6px;font-weight:600;color:#8a4b00;margin:0 0 6px">${ic('clock','sm')}아래 3가지는 아직 준비 중이에요</p><div class="rl"><h3>AI 연결</h3></div><div class="rl"><h3>계정</h3></div><div class="rl"><h3>베타 신청</h3></div><div class="rl"><h3>개인정보 안내</h3><p>지금 볼 수 있어요</p></div></div></div>
<h2>③ 과도한 테두리·그림자·카드 중첩</h2><p class="why">카드 안의 카드와 진한 테두리는 시선을 나눠요. 구분선 한 겹과 여백으로 묶어요.</p>
<div class="pair"><div class="col2 bf"><span class="lab">BEFORE</span><div class="nest"><b>AI 연결</b><div class="nest">서버 주소<div class="nest">준비 중</div></div></div></div>
<div class="col2 af"><span class="lab">AFTER · 구분선 + 여백</span><div class="rl"><h3>AI 연결</h3><p>서버 주소</p><p class="wt">${ic('clock','sm')}준비 중</p></div></div></div>
<h2>④ 기계적인 관리자 표 스타일</h2><p class="why">대문자 머리글·지브라·격자 테두리는 읽는 흐름을 끊어요. 제목과 설명을 나란히 두는 목록이 모바일에서도 읽혀요. (고밀도 표가 필요한 제품은 별도 밀도 규칙)</p>
<div class="pair"><div class="col2 bf"><span class="lab">BEFORE</span><table class="zt"><tr><th>NAME</th><th>STATUS</th><th>ACTION</th></tr><tr><td>Claude 웹</td><td>준비 중</td><td>안내</td></tr><tr><td>Codex</td><td>확인 안 됨</td><td>안내</td></tr></table></div>
<div class="col2 af"><span class="lab">AFTER · 읽는 목록</span><div class="rl"><h3>Claude 웹</h3><p>이 Beta에서는 아직 검증하지 않았어요.</p></div><div class="rl"><h3>Codex</h3><p>연결이 되는지 아직 확인하지 않았어요.</p></div></div></div>
<h2>⑤ 의미 없는 아이콘 · ⑥ 과한 굵기·강조색</h2><p class="why">제목마다 붙은 장식 아이콘과 전부 굵은 글씨·강조색은 위계를 없애요. 아이콘은 상태·행동을 돕는 곳에만, 강조는 한 문장에 하나만 써요.</p>
<div class="pair"><div class="col2 bf"><span class="lab">BEFORE</span><p class="hv">★ <span>AI와 일하는</span> <span style="background:#c5ecd2">방법을</span>, 더 명확하게! ★</p><p class="hv2">⚠ 지금은 안내만 볼 수 있어요 ⚠</p></div>
<div class="col2 af"><span class="lab">AFTER · 위계 1개</span><p style="font-size:22px;font-weight:700;letter-spacing:-.03em;margin:0">AI와 일하는 방법을, <span style="background:linear-gradient(transparent 62%,#e0f4a5 62% 94%,transparent 94%)">더 명확하게.</span></p><p style="color:#56635d;margin:8px 0 0">지금은 안내만 볼 수 있어요.</p></div></div>
<h2>⑦ 예외 — 타임라인에서는 레일 허용</h2><p class="why">순서와 시간이 의미인 정보는 세로선이 정보예요. 장식 레일과 달리 단계 순서를 이어줘요. (예시 — 실제 연결 기록 아님)</p>
<div class="pair"><div class="col2 af"><span class="lab">허용 예시</span><ul class="tl"><li><b>서버 등록</b><span>설정을 저장한 상태예요. 아직 호출이 확인되지 않았어요.</span></li><li class="n"><b>첫 호출 성공</b><span>실제 응답을 받은 뒤에만 표시해요.</span></li></ul></div>
<div class="col2 af"><span class="lab">원칙 후보 · 미확정</span><p style="margin:0;font-size:15px">기본 카드에는 레일을 쓰지 않아요. 순서·시간을 잇는 타임라인만 예외 후보예요. 최종 규칙은 Owner가 정해요.</p></div></div></div>`;
}
