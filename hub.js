/* 전기의 이해 기본 · 부품 도감 + 내 캐릭터 + 교사용 — 동래원예고 어른아이
 * 각 회차 페이지(electric-basic*.html) 맨 끝에서 level.js 다음에 불러옵니다.
 */
(function(){
const U=()=>{try{return user}catch(e){return null}};
const SES=(()=>{try{return CONFIG.SESSION}catch(e){return 0}})();
const URL_=(()=>{try{return CONFIG.SHEET_URL}catch(e){return ''}})();
const app=document.getElementById('app');
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const get=(k,d)=>{try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch(e){return d}};
const set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const lvNow=()=>{try{return DHH_LEVEL.lvOf(DHH_LEVEL.total().xp)}catch(e){return {no:1,xp:0}}};
const PAGES={1:'electric-basic.html',2:'electric-basic-2.html',3:'electric-basic-3.html',4:'electric-basic-4.html'};

/* ---------------- 스타일 ---------------- */
const css=document.createElement('style');
css.textContent=`
.hubtabs{display:flex;gap:6px;margin:0 0 14px}.hubtabs button{font:inherit;font-weight:800;border:2px solid var(--ink);background:#fff;border-radius:12px;padding:8px 16px;cursor:pointer}.hubtabs button.on{background:var(--ink);color:#fff}
.pgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:12px}
.pitem{background:var(--card);border:1.5px solid var(--line);border-radius:16px;padding:10px;cursor:pointer;text-align:left;font:inherit;color:var(--ink);display:flex;flex-direction:column;gap:4px;position:relative}
.pitem:hover{border-color:var(--ink)}.pitem .pimg{height:120px;display:flex;align-items:center;justify-content:center;background:#f6f0e2;border-radius:12px}.pitem .pimg svg{max-width:92%;max-height:110px}
.pitem b{font-size:15px}.pitem small{color:var(--mute);font-size:12px;line-height:1.4}
.ptag{position:absolute;top:8px;right:8px;font-size:11px;font-weight:800;background:#1d5a38;color:#fff;border-radius:99px;padding:2px 8px}
.pfilter{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 12px}.pfilter button{font:inherit;font-size:13px;font-weight:800;border:1.5px solid var(--line);background:#fff;border-radius:99px;padding:5px 12px;cursor:pointer}.pfilter button.on{border-color:var(--ink);background:#2b2620;color:#fff}
.pdet{position:fixed;inset:0;z-index:90;background:rgba(43,38,32,.45);display:flex;align-items:center;justify-content:center;padding:16px}
.pdet>div{background:#fffaf1;border:3px solid var(--ink);border-radius:22px;max-width:880px;width:100%;max-height:92vh;overflow:auto;display:grid;grid-template-columns:300px 1fr;gap:20px;padding:22px;box-shadow:0 6px 0 var(--ink)}
.pdet .big{background:#f6f0e2;border-radius:16px;display:flex;align-items:center;justify-content:center;padding:10px;min-height:240px}.pdet .big svg{width:100%;max-height:300px}
.pdet h3{margin:0 0 4px;font-size:22px}.pdet dl{margin:10px 0 0;display:grid;grid-template-columns:86px 1fr;gap:8px 10px;font-size:14px}.pdet dt{font-weight:900;color:var(--green)}.pdet dd{margin:0}
.term{display:inline-block;font-weight:800;font-size:12px;border:1.5px solid var(--ink);border-radius:8px;padding:1px 7px;margin:0 4px 4px 0;background:#fff}
@media(max-width:760px){.pdet>div{grid-template-columns:1fr}}
.charwrap{display:grid;grid-template-columns:minmax(280px,380px) 1fr;gap:16px;align-items:start}
.charstage{background:var(--card);border:1.5px solid var(--line);border-radius:20px;padding:12px;position:sticky;top:12px}
.charstage svg{width:100%;display:block;border-radius:14px}
.cgroup{background:var(--card);border:1.5px solid var(--line);border-radius:16px;padding:12px 14px;margin-bottom:10px}
.cgroup h4{margin:0 0 8px;font-size:15px}.copts{display:flex;flex-wrap:wrap;gap:8px}
.copt{font:inherit;font-size:13px;font-weight:800;border:2px solid var(--line);background:#fff;border-radius:12px;padding:6px 10px;cursor:pointer;display:flex;align-items:center;gap:6px;color:var(--ink)}
.copt.on{border-color:var(--ink);box-shadow:0 2px 0 var(--ink)}.copt[disabled]{opacity:.45;cursor:not-allowed}.copt .sw{width:18px;height:18px;border-radius:50%;border:1.5px solid var(--ink)}
.copt em{font-style:normal;font-size:11px;color:#a0522d}
.tbl{width:100%;border-collapse:collapse;font-size:14px;background:#fff;border-radius:12px;overflow:hidden}.tbl th,.tbl td{border-bottom:1px solid #eadfca;padding:7px 8px;text-align:center}.tbl th{background:#e7f3ea;font-size:13px}.tbl td.l{text-align:left}
.acc{font-weight:800;border-radius:8px;padding:1px 6px}.chk li{margin:4px 0}.chk label{display:flex;gap:8px;align-items:flex-start;cursor:pointer}
`;
document.head.appendChild(css);

/* ---------------- 사이드바: 교사용 ---------------- */
(function(){const parts=document.querySelector('.side [data-nav="parts"]');if(!parts||document.querySelector('.side [data-nav="teacher"]'))return;
  const b=document.createElement('button');b.dataset.nav='teacher';
  b.innerHTML='<svg viewBox="0 0 24 24"><path d="M12 3 2 8l10 5 10-5z" fill="none" stroke="#2b2620" stroke-width="2" stroke-linejoin="round"/><path d="M6 10v5c3 3 9 3 12 0v-5M22 8v6" fill="none" stroke="#2b2620" stroke-width="2"/></svg>교사용';
  const ch=document.createElement('button');ch.dataset.nav='char';
  ch.innerHTML='<svg viewBox="0 0 24 24"><circle cx="12" cy="7" r="4" fill="none" stroke="#2b2620" stroke-width="2"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7" fill="none" stroke="#2b2620" stroke-width="2" stroke-linecap="round"/><path d="M8 5q4-4 8 0" stroke="#2b2620" stroke-width="2.5" fill="none"/></svg>내 캐릭터';
  parts.after(ch);ch.after(b);
  document.getElementById('side').addEventListener('click',e=>{if(e.target.closest('[data-nav="teacher"]'))viewTeacher();if(e.target.closest('[data-nav="char"]'))viewChar()});
})();
const nav=n=>document.querySelectorAll('.side [data-nav]').forEach(b=>b.classList.toggle('on',b.dataset.nav===n));
const chipOff=()=>{try{setLessonChip(null)}catch(e){}};

/* =====================================================================
   부품 도감 (우리가 쓰는 부품)
   ===================================================================== */
const CAT={power:'전원',protect:'보호·안전',ctrl:'조작·제어',load:'부하(일하는 부품)',adj:'조절'};
const PD={
 outlet:{cat:'power',farm:0,spec:'단상 220V 60Hz 교류(AC)',how:'플러그를 끝까지 꽂아요. 문어발 연결은 피해요.',check:'콘센트가 뜨겁거나 그을렸으면 사용을 멈추고 선생님께 알려요.'},
 plug220:{cat:'power',farm:1,spec:'3선 코드: L(갈색)·N(파랑)·PE(녹황)',termNote:'L=전압이 있는 선 · N=돌아오는 선 · ⏚(PE)=접지',how:'제어함 쪽에서는 L·N을 누전차단기 입력(위)에, PE는 접지 단자대에 물려요.',check:'피복이 벗겨진 곳, 눌린 곳이 없는지 손으로 훑어 확인해요.'},
 power15:{cat:'power',farm:1,spec:'OUTPUT DC 15V (예: 1A 이상)',termNote:'빨강 + · 검정 −',how:'투야 보드 입력+·입력−에 연결해요. 펌프 −(검정)도 입력−에 함께 물려요.',check:'멀티미터 DC V로 15V 근처가 나오는지 확인해요.'},
 led220:{cat:'load',farm:1,spec:'AC 220V 약 20W · 전원선 갈색(L)·파랑(N)',termNote:'갈색 L = 끊어서 COM1·NO1 · 파랑 N = 그대로',how:'갈색선만 잘라 한쪽은 COM1, 한쪽은 NO1에 물려요. 파랑선은 콘센트에서 바로 성장등으로.',check:'잘린 끝이 단자 밖으로 나오지 않게 끝까지 넣고 조였는지 확인해요. 작업은 플러그를 뽑고!'},
 elb:{cat:'protect',farm:1,spec:'30mA 감도, 0.03초 이내 차단 · 정격 전류 예: 20A',termNote:'위쪽 L·N = 입력(전원 쪽), 아래쪽 L·N = 출력(부하 쪽)',how:'스마트팜 제어함 맨 앞에 달아요. 모든 220V 부품은 이 뒤에 연결해요.',check:'TEST 버튼을 눌러 레버가 내려가면 정상. 한 달에 한 번 확인해요.'},
 fuse:{cat:'protect',farm:0,spec:'정격 1A (유리관/블레이드형)',how:'전원 + 바로 뒤, 지켜 줄 회로 앞에 직렬로 넣어요.',check:'안쪽 가는 선이 끊겼는지 눈으로 보거나 멀티미터 도통(삐–)으로 확인해요.'},
 smps:{cat:'power',farm:1,spec:'입력 AC 220V → 출력 DC 12V, 예: 5A(60W)',termNote:'L·N·⏚ = 220V 입력 · V+·V− = 12V 출력',how:'누전차단기 출력 → L·N, 접지선 → ⏚. 출력 V+·V−에서 12V 부품들의 전원을 나눠요.',check:'출력 전압을 멀티미터 DC V로 재서 12V 근처(11.5~12.5V)인지 확인해요. 필요하면 V.ADJ로 조정.'},
 adapter:{cat:'power',farm:0,spec:'명판 OUTPUT 예: 12V ⎓ 1A',how:'기기 전압과 같고, 최대 전류가 기기 소비 전류보다 큰 것을 골라요.',check:'명판의 OUTPUT(전압·전류)과 극성(가운데 +/−) 표시를 읽어요.'},
 power12:{cat:'power',farm:1,spec:'DC 12V (스마트팜 모형은 SMPS 출력)',termNote:'+ 빨강 · − 검정',how:'부하·릴레이 보드의 +는 +끼리, −는 −끼리 모아요.',check:'+와 −를 부하 없이 바로 대면 합선! 결선 후 전원을 넣기 전에 한 번 더 확인해요.'},
 power5:{cat:'power',farm:0,spec:'DC 5V (USB·제어용)',how:'릴레이 코일, 센서, 마이컴 같은 제어 쪽 전원으로 써요.',check:'5V 릴레이 코일에는 5V만! 12V를 주면 코일이 타요.'},
 battery:{cat:'power',farm:0,spec:'DC 1.5V (AA)',how:'+ 볼록한 쪽, − 평평한 쪽.',check:'12V 기기에는 쓸 수 없어요.'},
 switch:{cat:'ctrl',farm:1,spec:'토글/로커 스위치, 접점 정격 예: 10A 250V',how:'전원 + 쪽(220V는 L선 쪽)에 직렬로 달아요.',check:'켜짐일 때 도통(삐–), 꺼짐일 때 끊김인지 멀티미터로 확인해요.'},
 relay:{cat:'ctrl',farm:1,spec:'코일 DC 5V 또는 12V · 접점 10A 250V',termNote:'A1·A2 = 코일 · COM = 공통 · NO = A접점(평소 열림) · NC = B접점(평소 닫힘)',how:'제어 회로(작은 전기)는 코일에, 부하 회로(큰 전기)는 COM→NO→부하로 연결해요.',check:'코일에 전기를 주면 "딸깍" 소리. COM–NO가 도통으로 바뀌는지 확인해요.'},
 relay2ch:{cat:'ctrl',farm:0,spec:'코일 12V, 채널 2개, 접점 10A',termNote:'VCC·GND = 모듈 전원 · IN1·IN2 = 신호 · COM/NO/NC 1·2 = 출력 접점',how:'모듈 전원과 부하 전원을 나눠 생각해요. 신호가 들어오면 해당 채널 LED가 켜져요.',check:'IN 단자에 신호를 줬을 때 채널 LED와 딸깍 소리를 확인해요.'},
 tuya2ch:{cat:'ctrl',farm:1,spec:'입력 AC/DC 7~32V(우리는 15V) · 와이파이 2.4GHz · 릴레이 2CH 10A 250V',termNote:'입력+·입력− = 보드 전원(보드의 밥) · COM/NO/NC 1·2 = 채널 접점(보드 속 스위치, 스스로 전기 없음)',how:'① 15V 아답터 빨강 → 입력+, 검정 → 입력− ② CH1: 220V 성장등 갈색(L)을 잘라 COM1·NO1, 파랑(N)은 그대로 ③ CH2: 입력+ → COM2 점퍼, NO2 → 펌프 빨강, 펌프 검정 → 입력− ④ 앱(Smart Life) 등록 후 CH1·CH2 확인',check:'앱(또는 보드 위 Manual R1·R2 버튼)으로 딸깍 소리와 성장등·펌프 작동을 확인해요. 입력에는 220V를 절대 넣지 않아요. 와이파이가 5GHz면 연결이 안 돼요. 보드 속 릴레이는 SRD-05VDC(코일 5V, 접점 10A 250VAC).'},
 tuya:{cat:'ctrl',farm:0,spec:'와이파이 모듈 · 신호 출력',how:'모듈 신호를 릴레이 모듈의 IN에 연결하는 방식이에요. 요즘은 릴레이가 같이 붙은 2CH 보드를 많이 써요.',check:'앱에 온라인으로 뜨는지 먼저 확인해요.'},
 lamp:{cat:'load',farm:0,spec:'12V 6W (0.5A, 약 24Ω)',how:'+·− 구분 없이 연결해요.',check:'켜진 뒤에는 뜨거워요. 식은 뒤 만져요.'},
 pump:{cat:'load',farm:1,spec:'370 펌프 DC 12~15V (분무용)',termNote:'+ 빨간 선 · − 검은 선',how:'투야 보드 NO2에서 +(빨강)를 받고 −(검정)는 입력−로. 물 없이 오래 돌리면 고장나요(공회전 금지).',check:'물통에 잠긴 상태에서 앱으로 켜서 물이 올라오는지 확인해요.'},
 growled:{cat:'load',farm:0,spec:'DC 12V 1A (12W) · 빨강+파랑 LED',termNote:'+ / − 극성 있음',how:'투야 보드 NO2에서 +를 받고 −는 12V−로. 극성을 바꾸면 켜지지 않아요.',check:'켜지지 않으면 극성(+/−)부터 확인해요.'},
 led:{cat:'load',farm:0,spec:'빨강 LED 약 2V 20mA',termNote:'긴 다리 = +(애노드), 짧은 다리 = −(캐소드)',how:'반드시 저항과 직렬로 연결해요. 12V에는 470Ω 정도.',check:'거꾸로 꽂으면 안 켜져요(고장은 아님).'},
 heater:{cat:'load',farm:0,spec:'DC 12V 36W (3A)',how:'전류가 크니 굵은 전선(예: 1.5sq 이상)으로 연결해요.',check:'선이 뜨거워지면 즉시 끄고 전선 굵기를 확인해요.'},
 lamp220:{cat:'load',farm:0,spec:'AC 220V 60W',termNote:'L·N·⏚',how:'스위치는 L선 쪽에, 금속 몸체는 접지(⏚)에 연결해요.',check:'전구를 갈 때는 차단기를 내리고 작업해요.'},
 outlet220:{cat:'power',farm:0,spec:'L(갈색)·N(파랑)·PE(녹황)',how:'220V 배선은 선생님 시연으로만 봐요. 학생은 직접 결선하지 않아요.',check:'검전기로 L선 확인은 선생님과 함께.'},
 vres:{cat:'adj',farm:0,spec:'예: 0~1kΩ, 정격 전력 확인',how:'가운데 단자와 바깥 단자 하나를 써서 저항을 바꿔요.',check:'돌릴 때 멀티미터 Ω 값이 부드럽게 바뀌는지 확인해요.'},
 resistor:{cat:'adj',farm:0,spec:'47Ω · 470Ω · 4.7kΩ (1/4W)',how:'색 띠로 값을 읽어요. 노랑-보라-갈색 = 470Ω.',check:'멀티미터 Ω로 재서 표시값과 비슷한지 확인해요.'}
};
let pcat='all',pfarm=false;
function partList(){const lib=window.PART_SVG||{};return Object.keys(PD).filter(k=>lib[k])}
function sessionsOf(k){const r=[];try{const m=window.PART_SES||{};return m[k]||r}catch(e){return r}}
function partsHTML(){
  const ks=partList().filter(k=>(pcat==='all'||PD[k].cat===pcat)&&(!pfarm||PD[k].farm));
  const name=k=>{try{return (PARTS[k]&&PARTS[k].name)||(window.PART_META[k]||{}).name||k}catch(e){return k}};
  return `<div class="pfilter">${[['all','전체']].concat(Object.entries(CAT)).map(([k,v])=>`<button data-pc="${k}" class="${pcat===k?'on':''}">${v}</button>`).join('')}<button data-pf="1" class="${pfarm?'on':''}">🌿 스마트팜에 쓰는 것만</button></div>
  <div class="pgrid">${ks.map(k=>`<button class="pitem" data-part="${k}">${PD[k].farm?'<span class="ptag">스마트팜</span>':''}<span class="pimg">${window.PART_SVG[k]}</span><b>${E(name(k))}</b><small>${E(CAT[PD[k].cat])} · ${E(PD[k].spec)}</small></button>`).join('')}</div>`;
}
function partDetail(k){
  const M=(window.PART_META||{})[k]||{},D=PD[k];
  const terms=(M.terms||[]).filter((t,i,a)=>a.indexOf(t)===i);
  const ses=(M.ses||[]).map(s=>`<a href="${PAGES[s]}" style="font-weight:800">${s}회차</a>`).join(' · ');
  const d=document.createElement('div');d.className='pdet';
  d.innerHTML=`<div><div class="big">${window.PART_SVG[k]}</div><div>
    <span class="chip">${E(CAT[D.cat])}</span>${D.farm?' <span class="chip" style="background:#1d5a38;color:#fff">스마트팜에서 사용</span>':''}
    <h3>${E(M.name||k)}</h3><p style="margin:4px 0 0">${E((M.role||'').replace(/<[^>]+>/g,''))}</p>
    <dl><dt>규격</dt><dd>${E(D.spec)}</dd>
    ${terms.length?`<dt>단자</dt><dd>${terms.map(t=>`<span class="term">${E(t)}</span>`).join('')}${D.termNote?`<br><span class="small">${E(D.termNote)}</span>`:''}</dd>`:(D.termNote?`<dt>단자</dt><dd class="small">${E(D.termNote)}</dd>`:'')}
    <dt>연결·사용</dt><dd>${E(D.how)}</dd><dt>점검</dt><dd>${E(D.check)}</dd>
    <dt>생활 속</dt><dd>${E(M.life||'')}</dd><dt style="color:#b3261e">주의</dt><dd style="color:#7a1f15">${E(M.warn||'')}</dd>
    ${ses?`<dt>배우는 곳</dt><dd>${ses}</dd>`:''}</dl>
    <button class="btn" style="margin-top:16px">닫기</button></div></div>`;
  d.onclick=e=>{if(e.target===d||e.target.tagName==='BUTTON')d.remove()};document.body.appendChild(d);
}

/* =====================================================================
   내 캐릭터 (레벨에 따라 아이템이 열림)
   ===================================================================== */
const SKIN=[['#ffe0c4','밝은'],['#f5c9a0','보통'],['#d9a074','구릿빛'],['#a8714a','짙은']];
const HAIRC=[['#2b2620','검정'],['#6b4226','갈색'],['#c98a3a','노랑'],['#b83b5e','핑크'],['#3d6fb6','파랑']];
const HAIR=[['short','짧은 머리'],['spike','뾰족 머리'],['long','긴 머리'],['bun','올림 머리'],['bob','단발']];
const FACE=[['smile','웃음'],['wink','윙크'],['cool','멋짐'],['wow','놀람']];
// 레벨 아이템 [id, 이름, 필요 레벨]
const ITEMS={
 outfit:{t:'👕 옷',l:[['tee','기본 티셔츠',1],['gym','학교 체육복',1],['vest','형광 안전조끼',2],['jump','작업 점프슈트',4],['farm','스마트팜 작업복',5],['pro','전기기사 정복',6],['gold','황금 번개 슈트',9]]},
 hat:{t:'⛑️ 모자',l:[['none','없음',1],['cap','야구 모자',1],['helmet','노랑 안전모',3],['lamp','헤드랜턴 안전모',5],['straw','농장 밀짚모자',7],['crown','번개 왕관',9]]},
 tool:{t:'🔧 손에 든 것',l:[['none','없음',1],['driver','드라이버',2],['meter','멀티미터',4],['phone','스마트폰(앱 제어)',5],['plier','니퍼',6],['staff','번개 지팡이',8]]},
 ride:{t:'🚲 탈것',l:[['none','없음',1],['kick','킥보드',3],['bike','자전거',4],['scoot','전동 스쿠터',6],['tractor','트랙터',7],['car','전기 스포츠카',8],['hover','번개 호버보드',9]]},
 pet:{t:'🐾 친구',l:[['none','없음',1],['sprout','새싹 화분',1],['bulb','전구 친구',3],['robo','로봇 강아지',5],['drone','미니 드론',7],['dragon','번개 드래곤',9]]},
 bg:{t:'🖼️ 배경',l:[['class','교실',1],['lab','실습실',2],['house','비닐하우스',4],['farm','스마트팜 온실',6],['night','번개 밤하늘',8]]}
};
const ckey=()=>'dhh_char_'+U().sid;
const defChar=()=>{const h=U()?U().sid.length+U().name.charCodeAt(0):0;return {skin:h%4,hc:h%5,hair:HAIR[h%5][0],face:'smile',outfit:'tee',hat:'none',tool:'none',ride:'none',pet:'sprout',bg:'class'}};
function loadChar(){return Object.assign(defChar(),get(ckey(),{}))}
function needLv(cat,id){const it=ITEMS[cat].l.find(x=>x[0]===id);return it?it[2]:99}
function fixChar(c,lv){Object.keys(ITEMS).forEach(cat=>{if(needLv(cat,c[cat])>lv)c[cat]=ITEMS[cat].l[0][0]});return c}

function drawBg(id){
  if(id==='lab')return `<rect width="320" height="360" fill="#e9eef0"/><rect y="250" width="320" height="110" fill="#c9d3d6"/><rect x="20" y="40" width="120" height="80" rx="6" fill="#fff" stroke="#2b2620" stroke-width="2"/><path d="M35 95 55 70 75 88 95 60 125 80" stroke="#3f9a8c" stroke-width="3" fill="none"/><rect x="200" y="60" width="90" height="120" rx="6" fill="#6f7f86" stroke="#2b2620" stroke-width="2"/><circle cx="230" cy="90" r="7" fill="#c9412f"/><circle cx="258" cy="90" r="7" fill="#2f8a55"/><rect x="215" y="115" width="60" height="45" fill="#3a4448"/>`;
  if(id==='house')return `<rect width="320" height="360" fill="#dff1f7"/><path d="M0 120 Q160 20 320 120 V360 H0Z" fill="#f4fbf6" stroke="#9cc6b0" stroke-width="3"/><path d="M80 75v285M160 55v305M240 75v285" stroke="#bcdccb" stroke-width="2"/><rect y="270" width="320" height="90" fill="#9c7a52"/><g fill="#3f9a4f">${[30,90,230,290].map(x=>`<path d="M${x} 270c-8-20-2-34 0-40 2 6 8 20 0 40z"/><path d="M${x} 270c-18-10-22-22-20-28 6 2 16 10 20 28z"/>`).join('')}</g>`;
  if(id==='farm')return `<rect width="320" height="360" fill="#1f3b33"/><path d="M0 110 Q160 10 320 110 V360 H0Z" fill="#2c5446"/><g fill="#d36bff" opacity=".35"><rect x="20" y="70" width="280" height="8" rx="4"/></g><rect x="20" y="66" width="280" height="6" rx="3" fill="#f6a0ff"/><rect y="262" width="320" height="98" fill="#40362a"/><g>${[40,100,220,280].map(x=>`<rect x="${x-18}" y="232" width="36" height="30" fill="#e8e2d2" stroke="#2b2620" stroke-width="2"/><path d="M${x} 232c-6-18 0-30 0-34 2 6 8 18 0 34zM${x} 232c-14-8-18-18-16-24 5 2 13 9 16 24z" fill="#58c26a"/>`).join('')}</g><rect x="250" y="120" width="54" height="70" rx="6" fill="#d9d4c7" stroke="#2b2620" stroke-width="2"/><circle cx="265" cy="140" r="5" fill="#2f8a55"/><circle cx="285" cy="140" r="5" fill="#ffd34d"/><text x="277" y="175" text-anchor="middle" font-size="10" font-weight="900" fill="#2b2620">TUYA</text>`;
  if(id==='night')return `<rect width="320" height="360" fill="#1b1d3a"/>${[[30,40],[80,90],[260,50],[290,120],[150,30],[210,95]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2" fill="#fff"/>`).join('')}<path d="M250 20 228 70h18l-20 52 46-64h-20l20-38z" fill="#ffe066" stroke="#2b2620" stroke-width="2"/><rect y="280" width="320" height="80" fill="#2c2f55"/>`;
  return `<rect width="320" height="360" fill="#f3ecdc"/><rect x="40" y="36" width="240" height="96" rx="6" fill="#2f5d48" stroke="#2b2620" stroke-width="3"/><text x="160" y="80" text-anchor="middle" font-size="17" font-weight="900" fill="#e8f5ec">V = I × R</text><text x="160" y="108" text-anchor="middle" font-size="12" fill="#cfe9d6">전기의 이해 기본</text><rect y="272" width="320" height="88" fill="#d9c49a"/><path d="M0 272h320" stroke="#b49a68" stroke-width="3"/>`;
}
function drawChar(c,lv){
  const sk=SKIN[c.skin][0],hc=HAIRC[c.hc][0],ink='#2b2620';
  const OUT={tee:['#3f8fd6','#3f8fd6','#34465a'],gym:['#1d5a38','#1d5a38','#1d5a38'],vest:['#f4f4f0','#f4f4f0','#34465a'],jump:['#44607a','#44607a','#44607a'],farm:['#6b8f3a','#6b8f3a','#5b4a32'],pro:['#25324a','#25324a','#25324a'],gold:['#e7b928','#e7b928','#b8862b']}[c.outfit]||['#3f8fd6','#3f8fd6','#34465a'];
  let s='';
  // 다리·신발
  s+=`<rect x="134" y="232" width="22" height="52" rx="8" fill="${OUT[2]}" stroke="${ink}" stroke-width="3"/><rect x="164" y="232" width="22" height="52" rx="8" fill="${OUT[2]}" stroke="${ink}" stroke-width="3"/>`;
  s+=`<path d="M128 284h30v12h-34a6 6 0 0 1 4-12z" fill="${c.outfit==='gold'?'#fff1a8':'#fff'}" stroke="${ink}" stroke-width="3"/><path d="M162 284h30a6 6 0 0 1 4 12h-34z" fill="${c.outfit==='gold'?'#fff1a8':'#fff'}" stroke="${ink}" stroke-width="3"/>`;
  // 팔
  s+=`<rect x="100" y="168" width="24" height="64" rx="12" fill="${OUT[1]}" stroke="${ink}" stroke-width="3" transform="rotate(8 112 170)"/><rect x="196" y="168" width="24" height="64" rx="12" fill="${OUT[1]}" stroke="${ink}" stroke-width="3" transform="rotate(-8 208 170)"/>`;
  s+=`<circle cx="104" cy="236" r="11" fill="${sk}" stroke="${ink}" stroke-width="3"/><circle cx="216" cy="236" r="11" fill="${sk}" stroke="${ink}" stroke-width="3"/>`;
  // 몸통
  s+=`<path d="M122 170q38-16 76 0l4 70h-84z" fill="${OUT[0]}" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/>`;
  if(c.outfit==='vest')s+=`<path d="M124 172q8-4 18-6l-4 74h-20zM196 172q-8-4-18-6l4 74h20z" fill="#ff8a1f" stroke="${ink}" stroke-width="2.5"/><path d="M119 210h24M177 210h24" stroke="#e6f0f0" stroke-width="5"/>`;
  if(c.outfit==='jump')s+=`<path d="M160 168v72" stroke="${ink}" stroke-width="2"/><rect x="136" y="186" width="18" height="14" rx="2" fill="#5d7a94" stroke="${ink}" stroke-width="2"/>`;
  if(c.outfit==='farm')s+=`<path d="M136 176h48v64h-48z" fill="#8fb35a" stroke="${ink}" stroke-width="2.5"/><path d="M136 176l-8-8M184 176l8-8" stroke="${ink}" stroke-width="3"/><text x="160" y="214" text-anchor="middle" font-size="16">🌿</text>`;
  if(c.outfit==='pro')s+=`<path d="M150 168l10 16 10-16" fill="#fff" stroke="${ink}" stroke-width="2"/><path d="M160 184l-5 10 5 26 5-26z" fill="#c9412f" stroke="${ink}" stroke-width="2"/><circle cx="182" cy="194" r="6" fill="#ffe066" stroke="${ink}" stroke-width="2"/>`;
  if(c.outfit==='gym')s+=`<path d="M131 176v62M189 176v62" stroke="#fff" stroke-width="3"/><text x="160" y="206" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">동래원예</text>`;
  if(c.outfit==='tee')s+=`<path d="M154 196l-8 16h12l-6 14 16-20h-12l6-10z" fill="#ffe066" stroke="${ink}" stroke-width="1.5"/>`;
  if(c.outfit==='gold')s+=`<path d="M164 180l-14 26h12l-8 24 22-32h-12l10-18z" fill="#fff6c8" stroke="${ink}" stroke-width="2"/><circle cx="140" cy="186" r="3" fill="#fff"/><circle cx="182" cy="222" r="3" fill="#fff"/>`;
  // 머리
  const hb=`<path d="M112 116a48 48 0 0 1 96 0" fill="${hc}" stroke="${ink}" stroke-width="3"/>`;
  if(c.hair==='long')s+=`<path d="M108 112q0 70 14 82h76q14-12 14-82z" fill="${hc}" stroke="${ink}" stroke-width="3"/>`;
  s+=`<rect x="150" y="150" width="20" height="18" fill="${sk}" stroke="${ink}" stroke-width="3"/>`;
  s+=`<circle cx="112" cy="122" r="10" fill="${sk}" stroke="${ink}" stroke-width="3"/><circle cx="208" cy="122" r="10" fill="${sk}" stroke="${ink}" stroke-width="3"/>`;
  s+=`<circle cx="160" cy="118" r="46" fill="${sk}" stroke="${ink}" stroke-width="3"/>`;
  const hair={short:`<path d="M114 112q4-46 46-46t46 46q-20-18-46-16-26-2-46 16z" fill="${hc}" stroke="${ink}" stroke-width="3"/>`,
    spike:`<path d="M114 112l2-30 14 12 6-26 14 18 10-24 10 24 14-18 6 26 14-12 2 30q-22-14-46-14t-46 14z" fill="${hc}" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/>`,
    long:`<path d="M114 114q2-48 46-48t46 48q-12-26-46-26t-46 26z" fill="${hc}" stroke="${ink}" stroke-width="3"/>`,
    bun:`<circle cx="160" cy="62" r="16" fill="${hc}" stroke="${ink}" stroke-width="3"/><path d="M114 110q4-42 46-42t46 42q-22-14-46-14t-46 14z" fill="${hc}" stroke="${ink}" stroke-width="3"/>`,
    bob:`<path d="M110 132q-6-66 50-66t50 66l-14 6q4-30-36-44-40 14-36 44z" fill="${hc}" stroke="${ink}" stroke-width="3"/>`}[c.hair]||hb;
  // 얼굴
  const face={smile:`<circle cx="143" cy="120" r="5" fill="${ink}"/><circle cx="177" cy="120" r="5" fill="${ink}"/><path d="M146 138q14 12 28 0" fill="none" stroke="${ink}" stroke-width="3" stroke-linecap="round"/>`,
    wink:`<circle cx="143" cy="120" r="5" fill="${ink}"/><path d="M170 121q7-6 14 0" fill="none" stroke="${ink}" stroke-width="3" stroke-linecap="round"/><path d="M146 136q14 14 28 0z" fill="#c9412f" stroke="${ink}" stroke-width="2.5"/>`,
    cool:`<rect x="130" y="112" width="26" height="14" rx="5" fill="${ink}"/><rect x="164" y="112" width="26" height="14" rx="5" fill="${ink}"/><path d="M156 118h8" stroke="${ink}" stroke-width="3"/><path d="M150 140q12 6 22-2" fill="none" stroke="${ink}" stroke-width="3" stroke-linecap="round"/>`,
    wow:`<circle cx="143" cy="120" r="6" fill="#fff" stroke="${ink}" stroke-width="2.5"/><circle cx="143" cy="120" r="3" fill="${ink}"/><circle cx="177" cy="120" r="6" fill="#fff" stroke="${ink}" stroke-width="2.5"/><circle cx="177" cy="120" r="3" fill="${ink}"/><ellipse cx="160" cy="142" rx="6" ry="8" fill="${ink}"/>`}[c.face];
  s+=face+`<circle cx="132" cy="134" r="6" fill="#ff8a7a" opacity=".45"/><circle cx="188" cy="134" r="6" fill="#ff8a7a" opacity=".45"/>`;
  // 모자(머리카락 대신/위)
  const hat={cap:`<path d="M114 110q2-44 46-44t46 44z" fill="#c9412f" stroke="${ink}" stroke-width="3"/><path d="M190 108h34q4 8-6 10h-28z" fill="#a8321f" stroke="${ink}" stroke-width="3"/><circle cx="160" cy="68" r="4" fill="${ink}"/>`,
    helmet:`<path d="M108 112q0-52 52-52t52 52z" fill="#ffd21f" stroke="${ink}" stroke-width="3"/><path d="M102 112h116v8h-116z" fill="#f0b800" stroke="${ink}" stroke-width="3"/><path d="M160 62v48" stroke="#f0b800" stroke-width="6"/>`,
    lamp:`<path d="M108 112q0-52 52-52t52 52z" fill="#f4f4f0" stroke="${ink}" stroke-width="3"/><path d="M102 112h116v8h-116z" fill="#d8d8d0" stroke="${ink}" stroke-width="3"/><rect x="146" y="78" width="28" height="20" rx="6" fill="#3a3a3a" stroke="${ink}" stroke-width="2.5"/><circle cx="160" cy="88" r="7" fill="#fff6b0"/><path d="M150 82 108 20h104l-42 62z" fill="#fff6b0" opacity=".35"/>`,
    straw:`<ellipse cx="160" cy="104" rx="76" ry="16" fill="#e9c46a" stroke="${ink}" stroke-width="3"/><path d="M122 104q0-40 38-40t38 40z" fill="#f1d27a" stroke="${ink}" stroke-width="3"/><path d="M122 96h76" stroke="#c9412f" stroke-width="6"/>`,
    crown:`<path d="M124 82l8-30 16 18 12-26 12 26 16-18 8 30z" fill="#ffd21f" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/><circle cx="160" cy="68" r="5" fill="#3f8fd6" stroke="${ink}" stroke-width="2"/><path d="M164 50l-6 10h6l-4 8 10-12h-6l4-6z" fill="#fff" />`}[c.hat];
  s+=!hat?hair:(['cap','helmet','lamp'].includes(c.hat)?(c.hair==='bun'?'':'')+hat:hair+hat);
  // 손에 든 것 (오른손 216,236)
  const tool={driver:`<g transform="rotate(-30 216 236)"><rect x="210" y="196" width="12" height="34" rx="4" fill="#c9412f" stroke="${ink}" stroke-width="2.5"/><rect x="214" y="164" width="4" height="34" fill="#9aa4aa" stroke="${ink}" stroke-width="2"/></g>`,
    meter:`<rect x="214" y="196" width="40" height="56" rx="7" fill="#ffd21f" stroke="${ink}" stroke-width="3"/><rect x="220" y="202" width="28" height="16" rx="2" fill="#cfe9d6" stroke="${ink}" stroke-width="2"/><text x="234" y="214" text-anchor="middle" font-size="10" font-weight="900" fill="${ink}">12.0</text><circle cx="234" cy="234" r="8" fill="#3a3a3a"/><path d="M228 252q-6 20 10 24M244 252q8 14-2 24" stroke="#c9412f" stroke-width="2.5" fill="none"/>`,
    phone:`<rect x="214" y="200" width="28" height="48" rx="6" fill="#2b2620" stroke="${ink}" stroke-width="2"/><rect x="218" y="206" width="20" height="34" rx="2" fill="#7fd1ae"/><text x="228" y="221" text-anchor="middle" font-size="8" font-weight="900" fill="#1d5a38">CH1</text><text x="228" y="234" text-anchor="middle" font-size="8" font-weight="900" fill="#1d5a38">ON</text><path d="M246 196q8-8 16 0M250 202q4-4 8 0" stroke="#2f8a55" stroke-width="2.5" fill="none"/>`,
    plier:`<g transform="rotate(-20 216 236)"><path d="M212 236l-6 30M220 236l6 30" stroke="#c9412f" stroke-width="7" stroke-linecap="round"/><path d="M212 236l8-36M220 236l-8-36" stroke="#9aa4aa" stroke-width="5" stroke-linecap="round"/></g>`,
    staff:`<rect x="213" y="150" width="6" height="130" rx="3" fill="#8a5a2b" stroke="${ink}" stroke-width="2"/><path d="M222 112 200 150h14l-8 28 26-40h-14l10-26z" fill="#ffe066" stroke="${ink}" stroke-width="2.5"/><circle cx="216" cy="150" r="22" fill="url(#cglow)"/>`}[c.tool]||'';
  const pet={sprout:`<path d="M44 300h36l-5 34h-26z" fill="#c4702a" stroke="${ink}" stroke-width="3"/><path d="M62 300c-4-20 0-30 0-34M62 286c-14-2-20-12-20-18 10 0 18 6 20 18zM62 280c12-4 18-14 18-20-10 0-16 8-18 20z" fill="#58c26a" stroke="${ink}" stroke-width="2.5"/>`,
    bulb:`<circle cx="60" cy="290" r="20" fill="#fff6b0" stroke="${ink}" stroke-width="3"/><rect x="51" y="308" width="18" height="14" fill="#9aa4aa" stroke="${ink}" stroke-width="2.5"/><circle cx="53" cy="288" r="3" fill="${ink}"/><circle cx="67" cy="288" r="3" fill="${ink}"/><path d="M54 296q6 5 12 0" stroke="${ink}" stroke-width="2" fill="none"/><circle cx="60" cy="290" r="34" fill="url(#cglow)"/>`,
    robo:`<rect x="34" y="290" width="54" height="30" rx="8" fill="#b8c4cc" stroke="${ink}" stroke-width="3"/><rect x="72" y="270" width="30" height="26" rx="6" fill="#d4dde2" stroke="${ink}" stroke-width="3"/><circle cx="88" cy="282" r="3.5" fill="#3f8fd6"/><path d="M40 320v12M56 320v12M68 320v12M82 320v12" stroke="${ink}" stroke-width="5" stroke-linecap="round"/><path d="M34 296l-10-10" stroke="${ink}" stroke-width="4" stroke-linecap="round"/><path d="M80 270v-10" stroke="${ink}" stroke-width="3"/><circle cx="80" cy="258" r="3" fill="#c9412f"/>`,
    drone:`<g transform="translate(0 -170)"><rect x="40" y="290" width="44" height="14" rx="5" fill="#3a3a3a" stroke="${ink}" stroke-width="2.5"/><path d="M40 296h-12M84 296h12" stroke="${ink}" stroke-width="3"/><ellipse cx="24" cy="290" rx="14" ry="3" fill="#9aa4aa" stroke="${ink}" stroke-width="1.5"/><ellipse cx="100" cy="290" rx="14" ry="3" fill="#9aa4aa" stroke="${ink}" stroke-width="1.5"/><circle cx="62" cy="304" r="5" fill="#7fd1ae" stroke="${ink}" stroke-width="2"/></g>`,
    dragon:`<path d="M30 320q-6-36 26-44 30-8 40 14-14-6-22 4 18 6 16 26z" fill="#7b6fd6" stroke="${ink}" stroke-width="3"/><path d="M50 282l-10-16 16 8zM70 278l2-18 8 14z" fill="#ffd21f" stroke="${ink}" stroke-width="2"/><circle cx="76" cy="294" r="3" fill="${ink}"/><path d="M96 300l14-6-8 10 12-2-12 8" stroke="#ffe066" stroke-width="3" fill="none"/>`}[c.pet]||'';
  // 탈것
  let back='',front='',body=s,tf='';
  const W=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#2b2620"/><circle cx="${x}" cy="${y}" r="${r*.45}" fill="#cfd6da"/>`;
  if(c.ride==='kick'){tf='translate(0 -16)';back=`<path d="M100 318h120" stroke="#3f8fd6" stroke-width="10" stroke-linecap="round"/>${W(104,328,10)}${W(218,328,10)}<path d="M220 318l14-120" stroke="${ink}" stroke-width="6"/><path d="M220 198h30" stroke="${ink}" stroke-width="7" stroke-linecap="round"/>`}
  if(c.ride==='bike'){tf='translate(0 -30)';back=`${W(90,316,30)}${W(236,316,30)}<path d="M90 316l58-50h70l18 50M148 266l18 50 52-50" fill="none" stroke="#2f8a55" stroke-width="7" stroke-linejoin="round"/><path d="M218 266l8-50h22" stroke="${ink}" stroke-width="6" fill="none" stroke-linecap="round"/>`}
  if(c.ride==='scoot'){tf='translate(0 -22)';back=`<path d="M86 314h150q12 0 10-14l-24-104" fill="none" stroke="${ink}" stroke-width="7"/><path d="M80 300h120q20 0 20 18H70q0-18 10-18z" fill="#c9412f" stroke="${ink}" stroke-width="3"/>${W(90,326,16)}${W(232,326,16)}<path d="M216 196h34" stroke="${ink}" stroke-width="8" stroke-linecap="round"/><circle cx="250" cy="222" r="7" fill="#fff6b0" stroke="${ink}" stroke-width="2"/>`}
  if(c.ride==='hover'){tf='translate(0 -34)';back=`<ellipse cx="160" cy="312" rx="96" ry="16" fill="#7b6fd6" stroke="${ink}" stroke-width="3"/><path d="M90 330l-8 18M130 334l-4 18M190 334l4 18M230 330l8 18" stroke="#ffe066" stroke-width="5" stroke-linecap="round"/><path d="M150 308l-8 8h10l-6 8" stroke="#ffe066" stroke-width="3" fill="none"/>`}
  if(c.ride==='tractor'){tf='translate(30 -40) scale(.8)';back=`<rect x="70" y="200" width="110" height="80" rx="6" fill="#b6e3f0" stroke="${ink}" stroke-width="3" opacity=".6"/>`;
    front=`<path d="M60 230h130v50H40v-30z" fill="#2f8a55" stroke="${ink}" stroke-width="3"/><rect x="190" y="248" width="96" height="44" rx="6" fill="#3fa565" stroke="${ink}" stroke-width="3"/><rect x="262" y="226" width="10" height="24" fill="${ink}"/>${W(100,300,40)}${W(258,312,26)}<rect x="196" y="256" width="40" height="12" rx="3" fill="#ffe066" stroke="${ink}" stroke-width="2"/>`}
  if(c.ride==='car'){tf='translate(30 -36) scale(.8)';
    front=`<path d="M20 262q10-40 60-44h120q40 4 90 30l8 30H20z" fill="#e23b3b" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/><path d="M90 226l20-34h80l30 34" fill="#b6e3f0" fill-opacity=".55" stroke="${ink}" stroke-width="3"/><path d="M120 262h60" stroke="#ffe066" stroke-width="5"/><path d="M150 246l-10 14h10l-6 12 16-18h-10l6-8z" fill="#ffe066" stroke="${ink}" stroke-width="1.5"/>${W(76,292,26)}${W(254,292,26)}<rect x="284" y="250" width="16" height="10" rx="3" fill="#fff6b0" stroke="${ink}" stroke-width="2"/>`}
  const defs=`<defs><radialGradient id="cglow"><stop offset="0" stop-color="#fff6b0" stop-opacity=".9"/><stop offset="1" stop-color="#ffe066" stop-opacity="0"/></radialGradient></defs>`;
  const L=lvNow();
  return `<svg viewBox="0 0 320 360" xmlns="http://www.w3.org/2000/svg">${defs}${drawBg(c.bg)}<ellipse cx="160" cy="340" rx="90" ry="10" fill="#000" opacity=".12"/>${back}<g transform="${tf}">${body}${tool}</g>${front}${pet}
   <g><rect x="10" y="10" width="${86+String(L.name||'').length*12}" height="28" rx="14" fill="#fffaf1" stroke="${ink}" stroke-width="2.5"/><text x="24" y="29" font-size="14" font-weight="900" fill="${ink}">Lv.${L.no} ${E(L.name||'')}</text></g></svg>`;
}
function charHTML(){
  const L=lvNow(),c=fixChar(loadChar(),L.no);
  const opts=(key,list,cur,swatch)=>list.map((x,i)=>{const v=typeof cur==='number'?i:x[0];return `<button class="copt ${v===cur?'on':''}" data-k="${key}" data-v="${v}">${swatch?`<span class="sw" style="background:${x[0]}"></span>`:''}${E(x[1])}</button>`}).join('');
  const groups=Object.entries(ITEMS).map(([k,g])=>`<div class="cgroup"><h4>${g.t}</h4><div class="copts">${g.l.map(([id,nm,lv])=>`<button class="copt ${c[k]===id?'on':''}" data-k="${k}" data-v="${id}" ${lv>L.no?'disabled':''}>${lv>L.no?'🔒 ':''}${E(nm)}${lv>1?` <em>Lv.${lv}</em>`:''}</button>`).join('')}</div></div>`).join('');
  const nextItems=[];Object.values(ITEMS).forEach(g=>g.l.forEach(x=>{if(x[2]===L.no+1)nextItems.push(x[1])}));
  return `<div class="charwrap"><div class="charstage" id="cstage">${drawChar(c,L.no)}
    <p class="small" style="margin:10px 4px 0">${nextItems.length?`다음 레벨(Lv.${L.no+1})이 되면 <b>${nextItems.map(E).join(', ')}</b>이(가) 열려요.`:'모든 아이템을 열었어요! 👑'}</p>
    <div class="row" style="margin-top:10px"><button class="btn gr" id="csave">저장하기</button><button class="btn sub" id="cpng">그림 저장</button></div></div>
   <div><div class="cgroup"><h4>🙂 기본 모습</h4><div class="copts">${opts('skin',SKIN,c.skin,1)}</div><div class="copts" style="margin-top:8px">${opts('hair',HAIR,c.hair)}</div><div class="copts" style="margin-top:8px">${opts('hc',HAIRC,c.hc,1)}</div><div class="copts" style="margin-top:8px">${opts('face',FACE,c.face)}</div></div>${groups}</div></div>`;
}
let cur=null;
function bindChar(root){
  const L=lvNow();cur=fixChar(loadChar(),L.no);
  root.querySelectorAll('.copt').forEach(b=>b.onclick=()=>{if(b.disabled)return;const k=b.dataset.k,v=b.dataset.v;cur[k]=(k==='skin'||k==='hc')?+v:v;
    root.querySelectorAll(`.copt[data-k="${k}"]`).forEach(x=>x.classList.toggle('on',x===b));document.getElementById('cstage').firstElementChild.outerHTML=drawChar(cur,L.no)});
  document.getElementById('csave').onclick=()=>{set(ckey(),cur);pushChar(cur);const b=document.getElementById('csave');b.textContent='저장됐어요 ✓';setTimeout(()=>b.textContent='저장하기',1500)};
  document.getElementById('cpng').onclick=()=>{const svg=document.querySelector('#cstage svg').outerHTML;const img=new Image();img.onload=()=>{const cv=document.createElement('canvas');cv.width=640;cv.height=720;cv.getContext('2d').drawImage(img,0,0,640,720);const a=document.createElement('a');a.download='내캐릭터_'+U().name+'.png';a.href=cv.toDataURL('image/png');a.click()};img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)};
}
function pushChar(c){
  const u=U();if(!u||!URL_||u.sid==='guest')return;
  try{report('char',{passed:false,char:JSON.stringify(c)})}catch(e){}
}
async function pullChar(){
  const u=U();if(!u||!URL_||u.sid==='guest')return;if(get(ckey(),null))return;
  try{const r=await fetch(URL_+'?g='+u.grade+'&cls='+u.cls+'&n='+u.num);const j=await r.json();if(j&&j.char){set(ckey(),JSON.parse(j.char))}}catch(e){}
}

/* ---------------- 부품 도감 화면 ---------------- */
window.viewParts=function(){
  nav('parts');chipOff();
  app.innerHTML=`<div class="page"><section class="box" style="margin-bottom:12px"><h2 style="margin:0">부품 도감</h2><p class="mute" style="margin:4px 0 0">우리 수업과 스마트팜 모형에 쓰는 부품이에요. 카드를 누르면 규격·단자·연결 방법·점검 방법을 볼 수 있어요.</p></section>${partsHTML()}</div>`;
  app.querySelectorAll('[data-pc]').forEach(b=>b.onclick=()=>{pcat=b.dataset.pc;viewParts()});
  app.querySelectorAll('[data-pf]').forEach(b=>b.onclick=()=>{pfarm=!pfarm;viewParts()});
  app.querySelectorAll('[data-part]').forEach(b=>b.onclick=()=>partDetail(b.dataset.part));
};
/* ---------------- 내 캐릭터 화면 ---------------- */
function viewChar(){
  nav('char');chipOff();
  if(!U()){try{viewLogin()}catch(e){}return}
  const L=lvNow();
  app.innerHTML=`<div class="page"><section class="box" style="margin-bottom:12px"><h2 style="margin:0">내 캐릭터</h2><p class="mute" style="margin:4px 0 0">수업을 마치고 레벨이 오르면 옷·모자·도구·탈것이 하나씩 열려요. 지금은 <b>Lv.${L.no} ${E(L.name||'')}</b> (${L.xp} XP)</p></section>${charHTML()}</div>`;
  bindChar(app);
}
window.viewChar=viewChar;

/* =====================================================================
   교사용
   ===================================================================== */
const PREP={
 1:{t:'1회차 · 전기의 길, 회로',prep:['12V 전원(또는 12V 아답터)과 전구 2개','토글 스위치, 1A 퓨즈, 악어 클립 점퍼선','고장 회로 시연용: 끊어진 퓨즈·느슨한 선'],safe:['합선(+·− 직결) 시 바로 전원을 끄게 지도','젖은 손으로 콘센트·아답터 만지지 않기'],check:['직렬과 병렬에서 한 전구를 빼면 어떻게 되는지 말할 수 있는가','아답터 명판의 OUTPUT을 읽을 수 있는가']},
 2:{t:'2회차 · 옴의 법칙',prep:['멀티미터(전압·저항·전류 모드 확인)','가변저항, 빨간 LED, 저항 47Ω·470Ω·4.7kΩ','명판 읽기용 아답터 실물 3~4개'],safe:['멀티미터 전류 모드로 전압을 재지 않기(퓨즈 손상)','LED는 반드시 저항과 함께'],check:['V=I×R로 LED 저항(470Ω)을 고를 수 있는가','전력 W=V×A로 아답터 용량을 판단하는가']},
 3:{t:'3회차 · 220V 배선과 보호',prep:['전선 샘플(0.75sq·1.5sq·2.5sq)','누전차단기(ELB) 실물, TEST 버튼 시연','SMPS 12V와 접지 단자대'],safe:['220V 결선은 교사 시연만, 학생 직접 결선 금지','작업 전 차단기 OFF 확인, 검전기 사용'],check:['L·N·PE 색과 역할을 구분하는가','스위치가 L선 쪽에 있어야 하는 이유를 말하는가']},
 4:{t:'4회차 · 릴레이와 투야',prep:['5V·12V 릴레이, 370 펌프(물통), 220V LED 성장등','투야 2CH 와이파이 릴레이 보드 + 15V 아답터','교실 와이파이 2.4GHz 확인, Smart Life 앱 사전 등록'],safe:['220V 성장등 결선은 플러그를 뽑고 작업, 잘린 갈색선 끝 노출 금지','입력에는 15V만 — 220V를 입력에 넣지 않기','펌프 공회전(물 없이 작동) 금지'],check:['입력(보드 전원)과 채널(접점)의 차이를 말할 수 있는가','CH1은 갈색(L)을 끊어 COM1·NO1에 물렸는가','COM2에 입력+ 점퍼를 연결한 이유를 설명하는가']}
};
const pinKey='dhh_tpin';
function pct(v){if(v===''||v==null)return '<span class="mute">-</span>';const p=Math.round(v*100);const c=p>=85?'#cfe9d6':p>=70?'#fff3df':'#f4c7c0';return `<span class="acc" style="background:${c}">${p}%</span>`}
async function viewTeacher(){
  nav('teacher');chipOff();
  const P=PREP[SES]||PREP[1];const last=get('dhh_last_gc',{g:1,c:1});
  const pin=(()=>{try{return sessionStorage.getItem(pinKey)||''}catch(e){return ''}})();
  const ck=get('dhh_tchk_'+SES,{});
  const list=(arr,key)=>`<ul class="chk" style="list-style:none;padding:0;margin:6px 0 0">${arr.map((x,i)=>`<li><label><input type="checkbox" data-ck="${key}${i}" ${ck[key+i]?'checked':''}> <span>${E(x)}</span></label></li>`).join('')}</ul>`;
  app.innerHTML=`<div class="page">
   <section class="box"><span class="chip">교사용</span><h2 style="margin:6px 0 0">${E(P.t)} · 수업 확인사항</h2>
    <div class="lessons" style="grid-template-columns:repeat(auto-fit,minmax(240px,1fr));margin-top:10px">
     <div class="cgroup" style="margin:0"><h4>🧰 준비물</h4>${list(P.prep,'p')}</div>
     <div class="cgroup" style="margin:0"><h4>⚠️ 안전 확인</h4>${list(P.safe,'s')}</div>
     <div class="cgroup" style="margin:0"><h4>✅ 이해 확인 질문</h4>${list(P.check,'c')}</div></div>
    <p class="small mute" style="margin:8px 0 0">체크 표시는 이 기기에만 저장돼요. 수업 링크: <b>${location.href.split('?')[0]}</b></p></section>
   <section class="box"><h2 style="margin:0">반별 순위·정답률</h2><p class="mute" style="margin:4px 0 10px">학생 화면에는 본인 레벨만 보여요. 순위는 이곳과 구글 시트 '레벨' 탭에서만 확인합니다.</p>
    <form id="tf" class="row" style="gap:8px;align-items:end;flex-wrap:wrap">
     <label>학년 <select id="tg">${[1,2,3].map(g=>`<option ${g==last.g?'selected':''}>${g}</option>`).join('')}</select></label>
     <label>반 <select id="tc">${Array.from({length:12},(_,i)=>i+1).map(c=>`<option ${c==last.c?'selected':''}>${c}</option>`).join('')}</select></label>
     <label>교사 비밀번호 <input id="tp" type="password" inputmode="numeric" value="${E(pin)}" style="width:120px"></label>
     <button class="btn">불러오기</button></form><div id="tout" style="margin-top:12px"></div></section></div>`;
  app.querySelectorAll('[data-ck]').forEach(x=>x.onchange=()=>{const o=get('dhh_tchk_'+SES,{});o[x.dataset.ck]=x.checked;set('dhh_tchk_'+SES,o)});
  const load=async e=>{if(e)e.preventDefault();const g=tg.value,c=tc.value,p=tp.value.trim();const out=document.getElementById('tout');
    if(!p){out.innerHTML='<p class="mute">비밀번호를 입력하세요.</p>';return}
    if(!URL_){out.innerHTML='<p class="mute">시트 주소가 설정되지 않았어요.</p>';return}
    out.innerHTML='<p class="mute">불러오는 중…</p>';
    try{const r=await fetch(URL_+'?t='+encodeURIComponent(p)+'&g='+g+'&cls='+c);const j=await r.json();
      if(!j.ok){out.innerHTML=`<p style="color:#b3261e;font-weight:800">${j.error==='pin'?'비밀번호가 맞지 않아요.':'불러오지 못했어요: '+E(j.error)}</p>`;return}
      try{sessionStorage.setItem(pinKey,p)}catch(er){}
      out.innerHTML=classTable(j);
    }catch(er){out.innerHTML='<p style="color:#b3261e">연결에 실패했어요. 잠시 후 다시 눌러 주세요.</p>'}};
  document.getElementById('tf').onsubmit=load;const tg=document.getElementById('tg'),tc=document.getElementById('tc'),tp=document.getElementById('tp');
  if(pin)load();
}
function classTable(j){
  const st=j.students||[];if(!st.length)return '<p class="mute">아직 이 반의 기록이 없어요.</p>';
  const ses=Array.from(new Set(st.flatMap(s=>Object.keys(s.sesAcc||{})))).sort((a,b)=>a-b);
  const avg=a=>{const v=a.filter(x=>x!==''&&x!=null);return v.length?v.reduce((p,q)=>p+q,0)/v.length:''};
  const top=(j.topics||[]).slice().sort((a,b)=>a.acc-b.acc);
  return `<div class="row" style="gap:10px;flex-wrap:wrap;margin-bottom:10px"><span class="chip">학생 ${st.length}명</span><span class="chip">평균 XP ${Math.round(avg(st.map(s=>s.xp))||0)}</span><span class="chip">평균 정답률 ${avg(st.map(s=>s.acc))===''?'-':Math.round(avg(st.map(s=>s.acc))*100)+'%'}</span></div>
  ${top.length?`<div class="cgroup"><h4>📉 이 반이 어려워한 주제 (정답률 낮은 순)</h4><div class="copts">${top.slice(0,6).map(t=>`<span class="copt" style="cursor:default">${E(t.label)} ${pct(t.acc)}</span>`).join('')}</div></div>`:''}
  <div style="overflow:auto"><table class="tbl"><thead><tr><th>순위</th><th>번호</th><th>이름</th><th>레벨</th><th>XP</th><th>전체 정답률</th>${ses.map(s=>`<th>${s}회</th>`).join('')}<th>복습 XP</th><th>완료 단계</th></tr></thead><tbody>
  ${st.map(s=>`<tr><td><b>${s.rank}</b></td><td>${s.n}</td><td class="l">${E(s.name)}</td><td class="l">${E(s.level)}</td><td>${s.xp}</td><td>${pct(s.acc)}</td>${ses.map(k=>`<td>${pct((s.sesAcc||{})[k])}</td>`).join('')}<td>${s.rv||0}</td><td>${s.done}</td></tr>`).join('')}</tbody></table></div>`;
}


/* =====================================================================
   전체 강의 목록 · 체험 모드(기록 안 됨)
   ===================================================================== */
const isGuest=()=>{const u=U();return !!(u&&u.sid==='guest')};
window.DHH_isGuest=isGuest;
const LIST='electric.html';
(function(){const side=document.querySelector('.side');const home=side&&side.querySelector('[data-nav="home"]');if(!home||side.querySelector('[data-nav="list"]'))return;
  const b=document.createElement('button');b.dataset.nav='list';
  b.innerHTML='<svg viewBox="0 0 24 24"><path d="M4 5h16M4 12h16M4 19h16" stroke="#2b2620" stroke-width="2.4" stroke-linecap="round"/><circle cx="4" cy="5" r="1" fill="#2b2620"/></svg>강의목록';
  home.before(b);b.onclick=e=>{e.stopPropagation();location.href=LIST}})();
// 체험 모드에서는 기록을 보내지 않음
['report','flush','pullServer'].forEach(fn=>{const o=window[fn];if(typeof o==='function')window[fn]=function(){if(isGuest())return fn==='pullServer'?Promise.resolve():undefined;return o.apply(this,arguments)}});
const oUS=window.updateSync;if(oUS)window.updateSync=function(){const r=oUS.apply(this,arguments);if(isGuest()){const el=document.getElementById('sync');if(el){el.textContent='체험 모드 · 기록 안 됨';el.className='chip warn'}}return r};
function enterGuest(){
  const prevU=get('dhh_user',null),prevGC=get('dhh_last_gc',null);
  ['dhh_e'+SES+'_guest','dhh_xpb_guest','dhh_xps_guest','dhh_rv_guest'].forEach(k=>{try{localStorage.removeItem(k)}catch(e){}});
  try{loginAs({grade:0,cls:0,num:0,sid:'guest',name:'체험',label:'🧪 체험 모드'})}catch(e){}
  set('dhh_user',prevU);if(prevGC)set('dhh_last_gc',prevGC);
  try{setHeader();updateSync()}catch(e){}
  try{viewHome()}catch(e){}
}
window.DHH_enterGuest=enterGuest;
const oVH=window.viewHome;if(oVH)window.viewHome=function(){const r=oVH.apply(this,arguments);
  if(isGuest()){app.querySelectorAll('.lcard').forEach(b=>{b.disabled=false;b.classList.remove('lock');const bd=b.querySelector('.badge');if(bd&&/🔒/.test(bd.textContent))bd.textContent='체험'});
    const pg=app.querySelector('.page');if(pg&&!pg.querySelector('.guestbar'))pg.insertAdjacentHTML('afterbegin',`<section class="box guestbar" style="background:#fff4d6;border-color:#e0b64a"><b>🧪 체험 모드</b> — 모든 수업이 열려 있고, 기록은 저장되지 않아요. <a href="#" id="gout" style="font-weight:800">체험 끝내기</a></section>`);
    const go=document.getElementById('gout');if(go)go.onclick=e=>{e.preventDefault();user=null;prog=null;try{setHeader()}catch(er){}viewLogin()}}
  return r};
function augmentLogin(){
  if(U())return;const pg=app.querySelector('.page');if(!pg||pg.querySelector('.loginx'))return;
  const first=pg.querySelector('section.box');if(!first)return;
  const host=first.firstElementChild||first;
  host.insertAdjacentHTML('beforeend',`<div class="row loginx" style="margin-top:12px"><a class="btn sub" href="${LIST}" style="text-decoration:none">📚 전체 강의 목록</a><button class="btn sub" type="button" id="gbtn">🧪 체험용으로 둘러보기</button></div><p class="small mute loginx" style="margin:6px 0 0">체험용은 모든 수업이 열리고 기록이 저장되지 않아요.</p>`);
  document.getElementById('gbtn').onclick=enterGuest;
}
const oVLg=window.viewLogin;if(oVLg)window.viewLogin=function(){const r=oVLg.apply(this,arguments);augmentLogin();return r};
if(new URLSearchParams(location.search).get('guest')==='1'&&!U())enterGuest();else augmentLogin();
/* 부품 도감용 메타(회차·단자) */
window.PART_META=window.PART_META||{};
if(U())pullChar();
const oL=window.loginAs;if(oL)window.loginAs=function(){const r=oL.apply(this,arguments);pullChar();return r};
})();
