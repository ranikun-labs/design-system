const P=new URLSearchParams(location.search);
const st={s:P.get('s')||'landing',w:+(P.get('w')||1280),theme:P.get('theme')||'light',anno:P.get('anno')==='1',fit:P.get('fit')!=='0'};
function seg(id,opts,cur){return `<div class="seg" role="group" aria-label="${id}">${opts.map(o=>`<button type="button" data-k="${id}" data-v="${o[0]}" aria-pressed="${String(cur)===String(o[0])}">${o[1]}</button>`).join('')}</div>`}
const fr=(s,w,theme)=>`<div class="frame ${st.anno?'anno-on':''}" data-d="C" data-theme="${theme}" data-screen="${s}" style="width:${w}px">${SCREENS[s][1]()}</div>`;
function render(){
 const sopts=Object.entries(SCREENS).map(([k,v])=>[k,v[0]]).concat([['mobile','모바일 모아보기'],['dark','다크 모아보기']]);
 document.getElementById('tool').innerHTML=`<span class="t">Dev AI C안 상세 시안</span><label>화면</label>${seg('s',sopts,st.s)}<label>폭</label>${seg('w',[[390,'390'],[1280,'1280']],st.w)}<label>테마</label>${seg('theme',[['light','라이트'],['dark','다크']],st.theme)}<label>색 위치 주석</label>${seg('anno',[[false,'끔'],[true,'켬']],st.anno)}`;
 const stage=document.getElementById('stage');let html;
 if(st.s==='mobile'){html=`<div class="mallrow">${['landing','login','consent','settings'].map(s=>`<div class="col"><p class="cap">${SCREENS[s][0]} <small>390px · 후보 — 확정 아님</small></p>${fr(s,390,st.theme)}</div>`).join('')}</div>`;stage.className='stage'}
 else if(st.s==='dark'){html=`<div><p class="cap">랜딩 · 1280 다크 <small>후보 — 확정 아님</small></p>${fr('landing',1280,'dark')}<div class="mallrow" style="margin-top:20px">${['login','consent','components','states'].map(s=>`<div class="col"><p class="cap">${SCREENS[s][0]} 390 다크</p>${fr(s,390,'dark')}</div>`).join('')}</div></div>`;stage.className='stage'}
 else{html=`<div class="col" data-col="C"><p class="cap">${SCREENS[st.s][0]} <small>${st.w}px · ${st.theme==='dark'?'다크':'라이트'} · 후보 — 확정 아님</small></p>${fr(st.s,st.w,st.theme)}</div>`;stage.className='stage single'}
 stage.innerHTML=html;
 if(st.fit&&!['mobile','dark'].includes(st.s)){const z=Math.min(1,(stage.clientWidth-40)/st.w);stage.querySelectorAll('.col').forEach(c=>c.style.zoom=z)}
 document.querySelectorAll('.seg button').forEach(b=>b.onclick=()=>{const k=b.dataset.k,v=b.dataset.v;st[k]=k==='w'?+v:k==='anno'?v==='true':v;history.replaceState(null,'','?'+new URLSearchParams({s:st.s,w:st.w,theme:st.theme,anno:st.anno?1:0,fit:st.fit?1:0}));render()});
}
window.addEventListener('resize',()=>{if(st.fit)render()});
render();
