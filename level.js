/* 전기의 이해 기본 · 내 레벨(XP) — 동래원예고 어른아이
 * 학생에게는 본인 레벨만 보여 줍니다. 반 순위·정답률은 교사용 구글 시트 '레벨' 탭에서 확인합니다.
 * XP: 핵심 20 · 게임 40-오답×5(최소 15) · 학습지 점수×10(만점 +10). 다시 도전하면 더 좋은 기록이 남습니다.
 */
(function(){
  const LV=[[0,'전기 새싹','🌱'],[80,'회로 탐험가','🔦'],[200,'전류 추적자','⚡'],[340,'배선 견습생','🔌'],[500,'릴레이 기사','🧲'],[680,'제어 기술자','🎛️'],[880,'시퀀스 장인','⏱️'],[1100,'스마트팜 엔지니어','🌿'],[1350,'전기 마스터','👑']];
  const COL=['#7bbf6a','#5aa9c9','#e0a526','#d9773a','#7b6fd6','#3b8f6e','#c2508a','#2f7d4f','#b8862b'];
  const MAXS=8,STEPS_=['intro','game1','game2','game3','sheet'];
  const U=()=>{try{return user}catch(e){return null}};
  const S=()=>{try{return CONFIG.SESSION}catch(e){return 0}};
  const get=(k,d)=>{try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch(e){return d}};
  const set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
  const stepXP=(s,o)=>{if(!o||!o.done)return 0;if(s==='intro')return 20;
    if(s==='sheet'){if(o.score==null)return 50;const sc=+o.score||0;return sc*10+(sc>=7?10:0)}
    if(o.mistakes==null)return 30;return Math.max(15,40-5*(+o.mistakes||0))};
  const bkey=()=>'dhh_xpb_'+U().sid;
  function localXP(){
    const u=U();if(!u)return {xp:0,ses:{}};
    const best=get(bkey(),{}),ses={};let xp=0;
    for(let k=1;k<=MAXS;k++){
      const p=get('dhh_e'+k+'_'+u.sid,null);let sx=0;
      STEPS_.forEach(s=>{const id=k+'-'+s;const v=Math.max(stepXP(s,p&&p.steps&&p.steps[s]),best[id]||0);if(v>(best[id]||0))best[id]=v;sx+=v});
      const rv=get('dhh_rv_'+u.sid,{});let rx=0;for(const q in rv)if(q.split('-')[0]==String(k))rx+=rv[q].xp||0;rx=Math.round(Math.min(60,rx));sx+=rx;
      if(sx)ses[k]=sx;xp+=sx;
    }
    set(bkey(),best);return {xp,ses};
  }
  const srvKey=()=>'dhh_xps_'+U().sid;
  function total(){const l=localXP();return {xp:Math.max(l.xp,get(srvKey(),0)||0),ses:l.ses}}
  function lvOf(xp){let i=0;LV.forEach((l,k)=>{if(xp>=l[0])i=k});const nx=LV[i+1];
    return {i,no:i+1,name:LV[i][1],icon:LV[i][2],col:COL[i],xp,floor:LV[i][0],next:nx?nx[0]:null,pct:nx?Math.round((xp-LV[i][0])/(nx[0]-LV[i][0])*100):100}}
  function badge(L,size){const s=size||44,c=L.col;
    return `<svg width="${s}" height="${s}" viewBox="0 0 60 60" aria-hidden="true"><polygon points="30,3 54,16 54,44 30,57 6,44 6,16" fill="${c}" stroke="#2b2620" stroke-width="2.5"/><polygon points="30,9 49,19.5 49,40.5 30,51 11,40.5 11,19.5" fill="#fff" fill-opacity=".22"/><text x="30" y="27" text-anchor="middle" font-size="10" font-weight="900" fill="#fff" font-family="sans-serif">Lv</text><text x="30" y="45" text-anchor="middle" font-size="19" font-weight="900" fill="#fff" font-family="sans-serif">${L.no}</text></svg>`}

  const css=document.createElement('style');
  css.textContent=`#lvchip{display:flex;align-items:center;gap:8px;border:2px solid #2b2620;background:#fff;border-radius:14px;padding:4px 12px 4px 5px;cursor:pointer;font:inherit;box-shadow:0 2px 0 #2b2620}
#lvchip b{font-size:13px;display:block;text-align:left}#lvchip i{display:block;width:96px;height:6px;border-radius:9px;background:#eee6d8;overflow:hidden;margin-top:3px}#lvchip i em{display:block;height:100%;background:var(--lvc,#7bbf6a)}
#lvchip small{font-size:11px;color:#7a6f60;font-weight:700}
.lvcard{display:flex;gap:18px;align-items:center}.lvcard .lvbar{height:12px;border-radius:9px;background:#eee6d8;overflow:hidden;border:1.5px solid #2b2620;margin:6px 0}.lvcard .lvbar em{display:block;height:100%;background:var(--lvc)}
.lvses{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}.lvses span{font-size:12px;font-weight:800;padding:3px 9px;border-radius:99px;border:1.5px solid #2b2620;background:#fff}
.lvtoast{position:fixed;left:50%;top:84px;transform:translate(-50%,-20px);opacity:0;z-index:99;background:#2b2620;color:#fff;font-weight:900;padding:10px 18px;border-radius:14px;transition:.35s;pointer-events:none}
.lvtoast.on{opacity:1;transform:translate(-50%,0)}
.lvup{position:fixed;inset:0;z-index:100;display:flex;align-items:center;justify-content:center;background:rgba(43,38,32,.45)}
.lvup>div{background:#fffaf1;border:3px solid #2b2620;border-radius:22px;padding:28px 34px;text-align:center;box-shadow:0 6px 0 #2b2620;animation:lvpop .5s cubic-bezier(.2,1.6,.4,1)}
.lvup h3{margin:10px 0 4px;font-size:22px}.lvup p{margin:0 0 14px;color:#6b6152}
@keyframes lvpop{from{transform:scale(.6);opacity:0}to{transform:scale(1);opacity:1}}
.lvlist{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:12px;text-align:left}.lvlist div{font-size:12px;font-weight:800;padding:6px 8px;border-radius:10px;border:1.5px solid #d9cfbf;background:#fff}.lvlist div.got{border-color:#2b2620}.lvlist div.lock{opacity:.45}`;
  document.head.appendChild(css);

  function chip(){
    const u=U();let c=document.getElementById('lvchip');
    if(!u){if(c)c.remove();return}
    const L=lvOf(total().xp);
    if(!c){c=document.createElement('button');c.id='lvchip';c.type='button';c.title='내 레벨 보기';c.onclick=showInfo;
      const who=document.getElementById('who');const box=who&&who.parentElement;
      if(box&&box.parentElement)box.parentElement.insertBefore(c,box);else return}
    c.style.setProperty('--lvc',L.col);
    c.innerHTML=`${badge(L,34)}<span><b>${L.name}</b><i><em style="width:${L.pct}%"></em></i><small>${L.xp} XP</small></span>`;
  }
  function card(){
    const u=U();if(!u)return '';
    const T=total(),L=lvOf(T.xp);
    const ses=Object.keys(T.ses).map(k=>`<span>${k}회 ${T.ses[k]} XP</span>`).join('')||(T.xp?`<span>누적 ${T.xp} XP</span>`:'<span>첫 수업을 마치면 XP가 쌓여요</span>');
    return `<section class="box lvcard" style="--lvc:${L.col}">${badge(L,72)}<div style="flex:1;min-width:0">
      <span class="chip">내 레벨</span><h2 style="margin:6px 0 0">${L.icon} Lv.${L.no} ${L.name}</h2>
      <div class="lvbar"><em style="width:${L.pct}%"></em></div>
      <p class="mute" style="margin:0">${L.next!=null?`다음 레벨까지 <b>${L.next-L.xp} XP</b> · 오답 없이 풀면 XP가 더 많아요 · <b>복습 문제</b>로 회차마다 +60 XP 더`:'최고 레벨이에요!'}</p>
      <div class="lvses">${ses}<span style="cursor:pointer;background:#2b2620;color:#fff" onclick="(function(){var b=document.querySelector('.side [data-nav=char]');if(b)b.click()})()">🧑‍🔧 내 캐릭터 꾸미기 →</span></div></div></section>`;
  }
  function showInfo(){
    const T=total(),L=lvOf(T.xp);const d=document.createElement('div');d.className='lvup';
    d.innerHTML=`<div style="max-width:520px">${badge(L,84)}<h3>Lv.${L.no} ${L.name}</h3><p>${L.xp} XP${L.next!=null?` · 다음 레벨까지 ${L.next-L.xp} XP`:''}</p>
      <p class="small" style="text-align:left">핵심 완료 <b>+20</b> · 게임 완료 <b>+40</b> (오답 하나에 −5, 최소 15) · 학습지 <b>점수×10</b>, 만점이면 <b>+10</b><br>이미 끝낸 수업을 다시 해서 오답이 줄면 더 좋은 기록으로 바뀌어요.</p>
      <div class="lvlist">${LV.map((l,i)=>`<div class="${i<=L.i?'got':'lock'}">${l[2]} Lv.${i+1} ${l[1]}<br><span class="mute">${l[0]} XP</span></div>`).join('')}</div>
      <button class="btn" style="margin-top:16px">닫기</button></div>`;
    d.onclick=e=>{if(e.target===d||e.target.tagName==='BUTTON')d.remove()};document.body.appendChild(d);
  }
  function toast(t){const e=document.createElement('div');e.className='lvtoast';e.textContent=t;document.body.appendChild(e);
    requestAnimationFrame(()=>e.classList.add('on'));setTimeout(()=>{e.classList.remove('on');setTimeout(()=>e.remove(),400)},2200)}
  function levelUp(L){const d=document.createElement('div');d.className='lvup';
    d.innerHTML=`<div>${badge(L,96)}<h3>레벨 업! Lv.${L.no}</h3><p>${L.icon} <b>${L.name}</b>이(가) 되었어요</p><button class="btn gr">계속하기</button></div>`;
    d.onclick=e=>{if(e.target===d||e.target.tagName==='BUTTON')d.remove()};document.body.appendChild(d)}

  async function pull(){
    const u=U();if(!u||u.sid==='guest')return;let url='';try{url=CONFIG.SHEET_URL}catch(e){}
    if(!url)return;
    try{const ctl=new AbortController();const t=setTimeout(()=>ctl.abort(),5000);
      const r=await fetch(url+'?g='+u.grade+'&cls='+u.cls+'&n='+u.num,{signal:ctl.signal});clearTimeout(t);
      const j=await r.json();if(j&&j.ok&&typeof j.xp==='number'){const before=total().xp;set(srvKey(),j.xp);if(total().xp!==before)refresh()}}catch(e){}
  }
  function refresh(){chip();const c=document.querySelector('.lvcard');if(c){c.outerHTML=card()}}

  // 기존 페이지 함수에 연결
  const oH=window.setHeader;if(oH)window.setHeader=function(){const r=oH.apply(this,arguments);chip();return r};
  const oV=window.viewHome;if(oV)window.viewHome=function(){const r=oV.apply(this,arguments);try{const pg=document.querySelector('#app .page')||document.querySelector('.page');if(pg&&U()){pg.insertAdjacentHTML('afterbegin',card())}}catch(e){}chip();pull();return r};
  const oF=window.finishStep;if(oF)window.finishStep=function(st,o){
    let a=0,old=0,id='';try{if(U()){a=total().xp;id=S()+'-'+st;old=(get(bkey(),{})[id])||0}}catch(e){}
    const r=oF.apply(this,arguments);
    try{if(U()){
      const p=get('dhh_e'+S()+'_'+U().sid,null);const nw=stepXP(st,p&&p.steps&&p.steps[st]);const gain=Math.max(0,nw-old);
      if(gain){const sv=get(srvKey(),0)||0;if(sv)set(srvKey(),sv+gain)}
      const b=Math.max(total().xp,a+gain);
      if(gain){toast('+'+gain+' XP');const la=lvOf(a),lb=lvOf(b);if(lb.no>la.no)setTimeout(()=>levelUp(lb),700)}else toast('기록 저장 · 최고 기록 유지');chip()}}catch(e){}
    return r};
  function afterGain(a,gain){if(!gain){chip();return}const sv=get(srvKey(),0)||0;if(sv)set(srvKey(),sv+gain);
    const b=Math.max(total().xp,a+gain);toast('+'+gain+' XP');const la=lvOf(a),lb=lvOf(b);if(lb.no>la.no)setTimeout(()=>levelUp(lb),500);chip()}
  window.DHH_LEVEL={total,lvOf,refresh,afterGain};
  if(U()){chip();pull()}
})();
