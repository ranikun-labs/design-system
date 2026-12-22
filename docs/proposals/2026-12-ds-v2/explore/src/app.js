const P=new URLSearchParams(location.search);
const st={d:P.get('d')||'C',s:P.get('s')||'landing',w:+(P.get('w')||1280),cmp:P.get('cmp')==='1',theme:P.get('theme')||'light',fit:P.get('fit')!=='0'};
function seg(id,opts,cur){return `<div class="seg" role="group" aria-label="${id}">${opts.map(o=>`<button data-k="${id}" data-v="${o[0]}" aria-pressed="${String(cur)===String(o[0])}">${o[1]}</button>`).join('')}</div>`}
function frameHTML(d,s){
 if(s==='ba') return `<div class="frame" data-d="C" data-theme="${st.theme}" data-screen="ba" style="width:${st.w}px">${beforeAfter()}</div>`;
 return `<div class="frame" data-d="${d}" data-theme="${st.theme}" data-screen="${s}" style="width:${st.w}px">${SCREENS[s][1](d)}</div>`}
function render(){
 const sopts=Object.entries(SCREENS).map(([k,v])=>[k,v[0]]).concat([['ba','Before/After']]);
 document.getElementById('tool').innerHTML=`<span class="t">Dev AI 디자인 방향 탐색</span>
 <label>방향</label>${seg('d',[['A','A Heritage'],['B','B Modern'],['C','C Refined']],st.d)}
 <label>화면</label>${seg('s',sopts,st.s)}
 <label>폭</label>${seg('w',[[390,'모바일 390'],[1280,'데스크톱 1280']],st.w)}
 <label>보기</label>${seg('cmp',[[false,'하나씩'],[true,'나란히 A|B|C']],st.cmp)}
 <label>테마</label>${seg('theme',[['light','라이트'],['dark','다크(선택)']],st.theme)}`;
 const stage=document.getElementById('stage');
 const dirs=(st.cmp&&st.s!=='ba')?['A','B','C']:[st.s==='ba'?'C':st.d];
 stage.className='stage'+(dirs.length===1?' single':'');
 stage.innerHTML=dirs.map(d=>`<div class="col" data-col="${d}"><p class="cap">${st.s==='ba'?'Before / After':d+' '+NAMES[d]} <small>${SCREENS[st.s]?SCREENS[st.s][0]:''} · ${st.w}px · 예시 — 확정 아님${d==='C'&&st.s!=='ba'?' · 추천 후보(결정 아님)':''}</small></p>${frameHTML(d,st.s)}</div>`).join('');
 if(st.fit){const avail=stage.clientWidth-40-(dirs.length-1)*20;const z=Math.min(1,avail/(dirs.length*st.w));stage.querySelectorAll('.col').forEach(c=>c.style.zoom=z)}
 document.querySelectorAll('.seg button').forEach(b=>b.onclick=()=>{let v=b.dataset.v;const k=b.dataset.k;st[k]=k==='w'?+v:k==='cmp'?v==='true':v;history.replaceState(null,'','?'+new URLSearchParams({d:st.d,s:st.s,w:st.w,cmp:st.cmp?1:0,theme:st.theme}));render()});
}
window.addEventListener('resize',()=>{if(st.fit)render()});
render();
