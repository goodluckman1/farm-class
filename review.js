/* 전기의 이해 기본 · 복습 문제(추가 XP) — 동래원예고 어른아이
 * 회차마다 15문항. 처음 시도에 맞히면 +4 XP, 틀린 뒤 다시 맞히면 +2 XP (문항마다 한 번만).
 * 회차당 최대 60 XP ≈ 반 레벨. level.js · hub.js 다음에 불러옵니다.
 */
(function(){
const RV_MAX=60,XP1=4,XP2=2;
// [주제, 문제, 정답, 오답1, 오답2, 오답3, 해설]
const BANK={
1:[
['circuit','전구가 켜지려면 회로는 어떤 상태여야 할까요?','끊긴 곳 없이 이어진 닫힌 회로','한 곳이 끊긴 열린 회로','+ 쪽만 이어진 회로','− 쪽만 이어진 회로','전기는 전원 +에서 나와 부하를 지나 −로 돌아오는 고리가 완성되어야 흘러요.'],
['circuit','스위치를 끄면 회로는 어떻게 될까요?','열린 회로가 되어 전류가 멈춘다','합선이 된다','전압이 두 배가 된다','전구만 따로 켜진다','스위치는 회로의 한 곳을 끊었다 이었다 하는 부품이에요.'],
['safety','전원의 +와 −를 부하 없이 바로 이으면?','합선이 되어 큰 전류로 뜨거워지고 위험하다','전구가 더 밝아진다','아무 일도 없다','전압이 0V가 되어 안전하다','부하(저항)가 없으면 전류가 아주 커져요. 이것이 합선이에요.'],
['circuit','직렬로 연결된 전구 2개 중 하나를 빼면?','나머지 전구도 꺼진다','나머지 전구가 더 밝아진다','나머지 전구는 그대로 켜진다','전원이 고장 난다','직렬은 길이 하나라서 한 곳이 끊기면 전체가 멈춰요.'],
['circuit','병렬로 연결된 전구 2개 중 하나를 빼면?','나머지 전구는 계속 켜져 있다','나머지 전구도 꺼진다','합선이 된다','나머지 전구가 깜빡인다','병렬은 길이 여러 갈래라 하나가 끊겨도 다른 길은 살아 있어요.'],
['circuit','같은 전구 2개를 12V에 직렬로 이으면 밝기는?','하나만 이었을 때보다 어둡다','하나만 이었을 때보다 밝다','똑같다','하나는 밝고 하나는 꺼진다','직렬이면 전압을 나눠 가져 각 전구에 6V씩 걸려요.'],
['circuit','집의 전등과 콘센트가 병렬로 연결되는 이유는?','모두 220V를 받고 하나를 꺼도 나머지를 쓸 수 있어서','전기 요금이 줄어서','전선이 짧아져서','전압을 나눠 쓰려고','병렬은 각 기기에 같은 전압이 걸리고 따로 켜고 끌 수 있어요.'],
['fault','불이 안 켜질 때 먼저 확인할 것으로 알맞지 않은 것은?','전구 유리의 색깔','전원이 켜져 있는지','선이 빠지거나 끊긴 곳','퓨즈가 끊어졌는지','고장 찾기는 전원 → 연결 → 보호 장치(퓨즈) → 부하 순서로 확인해요.'],
['fault','퓨즈가 끊어지는 때는?','정해진 전류보다 많이 흐를 때','전압이 낮을 때','스위치를 끌 때','전구가 어두울 때','퓨즈 안의 가는 선이 큰 전류에 녹아 회로를 지켜요.'],
['safety','끊어진 퓨즈는 어떻게 해야 할까요?','원인을 찾은 뒤 같은 용량의 퓨즈로 바꾼다','철사로 이어 쓴다','더 큰 용량으로 바꾼다','퓨즈 없이 연결한다','철사나 큰 용량 퓨즈는 사고 때 끊기지 않아 화재가 날 수 있어요.'],
['acdc','벽 콘센트에서 나오는 전기는?','교류(AC) 220V','직류(DC) 12V','직류(DC) 220V','교류(AC) 12V','우리나라 가정 전기는 220V 교류예요.'],
['acdc','건전지와 12V 전원 장치에서 나오는 전기는?','직류(DC)','교류(AC)','삼상 교류','정전기','직류는 +와 −가 정해져 한 방향으로 흘러요.'],
['acdc','아답터가 하는 일은?','220V 교류를 정해진 직류로 바꾼다','직류를 220V 교류로 바꾼다','전기를 저장한다','전선을 길게 늘려 준다','휴대폰 충전기도 220V AC를 5V DC로 바꾸는 아답터예요.'],
['acdc','아답터 명판의 OUTPUT 12V ⎓ 1A가 뜻하는 것은?','12V 직류를 최대 1A까지 내보낸다','12V 교류를 1시간 동안 내보낸다','1A를 넣으면 12V가 나온다','12개 기기를 연결할 수 있다','OUTPUT은 내보내는 전압과 최대 전류예요.'],
['safety','젖은 손으로 플러그를 만지면 안 되는 이유는?','물이 전기를 잘 통하게 해 감전 위험이 커서','플러그가 녹슬어서','전기 요금이 올라서','플러그가 미끄러워서','물기는 몸의 저항을 낮춰 더 큰 전류가 흐르게 해요.']
],
2:[
['ohm','옴의 법칙을 바르게 나타낸 식은?','V = I × R','V = I ÷ R','I = V × R','R = V × I','전압(V) = 전류(I) × 저항(R). 하나를 모르면 나머지 두 값으로 구해요.'],
['ohm','12V 전원에 저항 24Ω 전구를 연결하면 전류는?','0.5A','2A','12A','288A','I = V ÷ R = 12 ÷ 24 = 0.5A'],
['ohm','같은 전압에서 저항을 크게 하면 전류는?','줄어든다','늘어난다','변하지 않는다','방향이 바뀐다','저항은 전류를 막는 정도예요. 막는 힘이 크면 전류가 작아져요.'],
['ohm','가변저항을 돌려 저항을 줄이면 전구는?','더 밝아진다','더 어두워진다','꺼진다','깜빡인다','저항이 줄면 전류가 늘어 전구가 밝아져요.'],
['ohm','LED(2V)를 12V 전원에 쓸 때 저항이 맡아야 할 전압은?','10V','12V','2V','14V','12V − 2V = 10V를 저항이 나눠 가져요.'],
['ohm','LED에 20mA를 흘리려면 10V를 맡는 저항은 약 얼마?','500Ω (가까운 470Ω 사용)','5Ω','50Ω','5,000Ω','R = 10V ÷ 0.02A = 500Ω, 표준값 470Ω을 써요.'],
['safety','LED를 저항 없이 12V에 바로 연결하면?','큰 전류가 흘러 LED가 탄다','더 오래 쓸 수 있다','빛 색이 바뀐다','아무 변화가 없다','LED는 전류를 스스로 막지 못해 저항이 꼭 필요해요.'],
['series','멀티미터로 전압을 잴 때 연결 방법은?','재려는 부품의 양 끝에 나란히(병렬로) 댄다','회로를 끊고 중간에 끼운다','전원을 끄고 잰다','한쪽 끝에만 댄다','전압은 두 점 사이의 차이라서 양 끝에 대요.'],
['series','멀티미터로 전류를 잴 때 연결 방법은?','회로를 끊고 그 사이에 직렬로 끼운다','부품 양 끝에 병렬로 댄다','전원 +에만 댄다','접지에 댄다','전류는 흐르는 양이라 길 중간에 끼워서 재요.'],
['series','직렬 회로에서 각 부품에 흐르는 전류는?','모두 같다','앞쪽 부품이 더 크다','뒤쪽 부품이 더 크다','0A이다','직렬은 길이 하나라 어디서 재도 전류가 같아요.'],
['series','병렬 회로에서 각 부품에 걸리는 전압은?','전원 전압과 같다','부품 수만큼 나뉜다','0V이다','두 배가 된다','병렬은 각 부품이 전원에 바로 연결된 것과 같아요.'],
['power','전력(W)을 구하는 식은?','P = V × I','P = V ÷ I','P = I ÷ V','P = V + I','전력은 1초 동안 쓰는 전기 에너지예요.'],
['power','12V 1A 성장등의 전력은?','12W','1W','13W','24W','12V × 1A = 12W'],
['power','12V 0.5A 펌프와 12V 1A 성장등을 함께 쓸 때 알맞은 아답터는?','12V 2A','12V 1A','24V 2A','5V 3A','전압은 12V로 같아야 하고 전류는 0.5 + 1 = 1.5A보다 커야 해요.'],
['power','아답터의 전류 용량이 부족하면?','과열되거나 전원이 꺼질 수 있다','전압이 높아진다','더 빨리 충전된다','아무 문제 없다','명판의 최대 전류를 넘으면 아답터가 무리해요.']
],
3:[
['wire','전류가 큰 히터에 가는 전선을 쓰면?','전선이 뜨거워져 화재 위험이 있다','히터가 더 뜨거워진다','전기 요금이 줄어든다','아무 문제 없다','가는 선은 저항이 커서 큰 전류가 흐르면 선 자체가 열을 내요.'],
['wire','전선 굵기를 나타내는 sq(스퀘어)는 무엇을 뜻할까요?','구리선 단면의 넓이(㎟)','전선의 길이(m)','피복의 두께','전선의 무게','숫자가 클수록 굵어서 더 큰 전류를 흘릴 수 있어요.'],
['wire','전선을 이은 뒤 마무리로 알맞은 것은?','절연 테이프나 슬리브로 맨 구리선을 감싼다','그대로 둔다','물로 닦는다','종이로 감싼다','구리선이 드러나면 감전·합선 위험이 있어요.'],
['ac220','220V 배선에서 활선(L)의 색은 보통?','갈색','파랑','녹색·노랑','흰색','L = 갈색, N = 파랑, PE = 녹황 줄무늬예요.'],
['ac220','중성선(N)의 색은 보통?','파랑','갈색','녹색·노랑','빨강','N선은 전기가 돌아오는 선이에요.'],
['ac220','접지선(PE)의 색은?','녹색·노랑 줄무늬','파랑','갈색','검정','접지선은 사고 때 전기를 땅으로 보내는 생명선이에요.'],
['ac220','전등 스위치는 어느 선에 달아야 할까요?','L선(활선)','N선(중성선)','PE선(접지)','어느 선이든 같다','L선을 끊어야 스위치를 껐을 때 전등에 전압이 남지 않아요.'],
['safety','전등을 교체할 때 가장 안전한 방법은?','차단기를 내리고 작업한다','스위치만 끄고 작업한다','젖은 장갑을 낀다','빨리 끝낸다','스위치가 잘못 달렸을 수도 있으니 차단기를 내려요.'],
['protect','누전차단기(ELB)가 하는 일은?','전기가 새면(누전) 빠르게 전기를 끊는다','전압을 높인다','직류로 바꾼다','전기를 저장한다','사람이 감전되기 전에 새는 전류를 감지해 끊어요.'],
['protect','누전차단기의 30mA는 무엇을 뜻할까요?','새는 전류가 30mA 이상이면 끊는다','30A까지 쓸 수 있다','30초 뒤에 끊는다','30V에서 작동한다','30mA는 사람이 위험해지기 전 수준으로 정해진 값이에요.'],
['protect','누전차단기가 잘 작동하는지 확인하는 방법은?','TEST 버튼을 눌러 레버가 내려가는지 본다','전선을 뽑아 본다','물을 뿌려 본다','망치로 두드린다','한 달에 한 번 TEST 버튼으로 확인해요.'],
['protect','배선용 차단기(MCCB)가 주로 막는 사고는?','과부하·합선 같은 과전류','누전만','정전','낙뢰만','너무 많은 전류가 흐르면 끊어서 전선을 지켜요.'],
['protect','금속 몸체 기기에 접지를 하는 이유는?','누전 때 전기를 땅으로 보내 감전을 막으려고','더 밝게 하려고','전기 요금을 줄이려고','소리를 줄이려고','접지가 있으면 누전 전류가 사람 대신 땅으로 흘러요.'],
['safety','멀티탭 하나에 큰 전열기를 여러 개 꽂으면?','과부하로 과열되거나 차단기가 떨어진다','전기가 절약된다','전압이 높아진다','아무 문제 없다','멀티탭 정격(예: 16A, 3,500W)을 넘지 않게 써요.'],
['protect','SMPS의 입력과 출력으로 바른 것은?','입력 AC 220V(L·N·⏚), 출력 DC 12V(V+·V−)','입력 DC 12V, 출력 AC 220V','입력과 출력이 모두 220V','입력 5V, 출력 12V','SMPS는 제어함 안에서 220V를 12V로 바꾸는 전원장치예요.']
],
4:[
['relay','릴레이 코일에 전기가 흐르면?','전자석이 되어 쇳조각을 당겨 접점이 바뀐다','코일이 빛을 낸다','전압이 높아진다','접점이 녹는다','릴레이는 전자석으로 스위치를 움직이는 부품이에요.'],
['contact','릴레이의 COM 단자는?','공통 단자(접점의 가운데)','코일 단자','접지 단자','전원 + 단자','COM은 NO 또는 NC와 이어지는 공통 단자예요.'],
['contact','NO(A접점)는 평소에?','열려 있다가 코일이 동작하면 닫힌다','닫혀 있다가 코일이 동작하면 열린다','항상 닫혀 있다','항상 열려 있다','Normally Open = 평소 열림.'],
['contact','NC(B접점)는 평소에?','닫혀 있다가 코일이 동작하면 열린다','열려 있다가 코일이 동작하면 닫힌다','항상 열려 있다','코일과 연결된다','Normally Closed = 평소 닫힘.'],
['relay','릴레이에서 "딸깍" 소리가 나는 이유는?','쇳조각이 당겨지며 접점이 바뀌어서','전기가 새서','코일이 타서','접점이 녹아서','소리로 릴레이가 동작했는지 알 수 있어요.'],
['safety','5V 릴레이 코일에 12V를 걸면?','코일이 과열되어 탈 수 있다','더 잘 붙는다','아무 변화 없다','NC가 NO로 바뀐다','코일 정격 전압(5V·12V)을 꼭 맞춰요.'],
['ctrl','릴레이를 쓰는 가장 큰 이유는?','작은 제어 전기로 큰 부하 전기를 켜고 끄려고','전압을 높이려고','전기를 저장하려고','전선을 줄이려고','제어 회로(작은 전기)와 부하 회로(큰 전기)를 나눌 수 있어요.'],
['ctrl','릴레이로 펌프를 켤 때 펌프는 어디에 연결할까요?','COM–NO 접점을 거친 부하 회로','코일 A1–A2 사이','제어 스위치와 직렬로 코일 앞','NC와 COM 사이에 코일과 함께','펌프는 접점을 지나는 부하 회로에 넣어요.'],
['contact','평소 꺼져 있다가 신호가 오면 켜져야 하는 펌프에 알맞은 접점은?','NO(A접점)','NC(B접점)','COM','코일','신호가 와야 닫히는 NO를 써요.'],
['contact','비상 정지처럼 평소 연결돼 있다가 누르면 끊어져야 하는 곳에 알맞은 접점은?','NC(B접점)','NO(A접점)','COM','A1','평소 닫혀 있다 동작하면 끊기는 NC를 써요.'],
['ctrl','투야 2CH 보드의 입력(+·−) 단자에 연결하는 것은?','보드를 켜는 15V 아답터','220V 성장등','펌프 빨간선','와이파이 안테나','입력은 보드의 밥이에요. 7~32V만 넣고, 220V는 절대 넣지 않아요.'],
['ctrl','CH2 펌프를 켜려면 COM2에 무엇을 먼저 연결할까요?','입력+ 에서 내린 15V 점퍼선','220V 갈색선','펌프 검정선','아무것도 필요 없다','채널은 스위치일 뿐 전기를 만들지 않아요. COM2에 15V를 넣어 줘야 NO2로 펌프에 가요.'],
['ctrl','투야 앱에 보드가 연결되지 않을 때 확인할 와이파이는?','2.4GHz 와이파이인지','5GHz 와이파이인지','유선 랜인지','블루투스인지','대부분의 투야 보드는 2.4GHz만 지원해요.'],
['relay','릴레이 접점 정격 "10A 250V"의 뜻은?','접점으로 흘릴 수 있는 최대 전류와 전압','코일에 넣는 전압','릴레이의 무게','10번 쓸 수 있다는 뜻','정격을 넘는 부하는 연결하지 않아요.'],
['ctrl','앱에서 CH2를 켰는데 "딸깍" 소리는 나고 펌프가 안 돈다. 먼저 확인할 것은?','COM2 점퍼(입력+)와 NO2·펌프·입력− 배선','와이파이 비밀번호','휴대폰 배터리','보드 LED 색','릴레이는 동작했으니 접점에서 부하까지의 배선, 특히 COM2 점퍼를 확인해요.']
]
};
const U=()=>{try{return user}catch(e){return null}};
const SES=(()=>{try{return CONFIG.SESSION}catch(e){return 1}})();
const app=document.getElementById('app');
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const get=(k,d)=>{try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch(e){return d}};
const set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const rkey=()=>'dhh_rv_'+U().sid;
// 기록 형태: { "1-3": {xp:4, tries:1}, ... }
function store(){return get(rkey(),{})}
function sesXP(s,st){st=st||store();let x=0;for(const k in st)if(k.split('-')[0]==String(s))x+=st[k].xp||0;return Math.min(RV_MAX,x)}
function sesSolved(s,st){st=st||store();return Object.keys(st).filter(k=>k.split('-')[0]==String(s)&&st[k].xp>0).length}
window.DHH_REVIEW={sesXP,max:RV_MAX,sessions:()=>Object.keys(BANK).map(Number)};

const css=document.createElement('style');
css.textContent=`.rvgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px}
.rvc{background:var(--card);border:1.5px solid var(--line);border-radius:18px;padding:14px;display:flex;flex-direction:column;gap:6px}
.rvc.cur{border-color:var(--ink);box-shadow:0 3px 0 var(--ink)}
.rvbar{height:10px;border-radius:9px;background:#eee6d8;overflow:hidden;border:1.5px solid var(--ink)}.rvbar em{display:block;height:100%;background:#f2c94c}
.rvq{background:var(--card);border:1.5px solid var(--line);border-radius:20px;padding:18px;max-width:760px}
.rvq h3{margin:6px 0 12px;font-size:20px}.rvopt{display:block;width:100%;text-align:left;font:inherit;font-weight:700;border:2px solid var(--line);background:#fff;border-radius:12px;padding:11px 14px;margin:8px 0;cursor:pointer;color:var(--ink)}
.rvopt:hover{border-color:var(--ink)}.rvopt.ok{border-color:#2f8a55;background:#e3f4e8}.rvopt.no{border-color:#c9412f;background:#fbe3df}
.rvex{border-radius:12px;padding:10px 14px;margin-top:10px;font-size:14px}.rvex.ok{background:#e3f4e8}.rvex.no{background:#fff1dc}`;
document.head.appendChild(css);

/* 사이드바: 수업 아래 '복습' */
(function(){const les=document.querySelector('.side [data-nav="lessons"]');if(!les||document.querySelector('.side [data-nav="review"]'))return;
  const b=document.createElement('button');b.dataset.nav='review';
  b.innerHTML='<svg viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="3" fill="none" stroke="#2b2620" stroke-width="2"/><path d="M8 9l2 2 4-4M8 16h8" fill="none" stroke="#2b2620" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>복습';
  les.after(b);
  document.getElementById('side').addEventListener('click',e=>{if(e.target.closest('[data-nav="review"]'))viewReview()});})();
const nav=n=>document.querySelectorAll('.side [data-nav]').forEach(b=>b.classList.toggle('on',b.dataset.nav===n));

function viewReview(){
  nav('review');try{setLessonChip(null)}catch(e){}
  if(!U()){try{viewLogin()}catch(e){}return}
  const st=store();
  app.innerHTML=`<div class="page"><section class="box"><span class="chip">복습 문제</span><h2 style="margin:6px 0 0">더 풀고, 더 올라가기</h2>
   <p class="mute" style="margin:4px 0 0">회차마다 15문제예요. <b>처음에 맞히면 +${XP1} XP</b>, 틀린 뒤 다시 맞히면 +${XP2} XP (문제마다 한 번만). 회차당 최대 <b>+${RV_MAX} XP</b> — 약 반 레벨만큼 더 올릴 수 있어요.</p></section>
   <div class="rvgrid">${Object.keys(BANK).map(s=>{const x=sesXP(s,st),n=sesSolved(s,st);return `<div class="rvc ${s==SES?'cur':''}"><span class="chip" style="align-self:flex-start">${s}회차 복습</span>
     <b>${n} / ${BANK[s].length} 문제 해결</b><div class="rvbar"><em style="width:${x/RV_MAX*100}%"></em></div><span class="small mute">+${x} / ${RV_MAX} XP</span>
     <div class="row" style="margin-top:4px"><button class="btn ${n<BANK[s].length?'gr':'sub'}" data-rs="${s}">${n<BANK[s].length?'5문제 풀기':'다시 풀어 보기'}</button></div></div>`}).join('')}</div></div>`;
  app.querySelectorAll('[data-rs]').forEach(b=>b.onclick=()=>startRound(+b.dataset.rs));
}
function pick(s){
  const st=store(),Q=BANK[s].map((q,i)=>({q,i,id:s+'-'+(i+1)}));
  const un=Q.filter(o=>!(st[o.id]&&st[o.id].xp>0)),done=Q.filter(o=>st[o.id]&&st[o.id].xp>0);
  const sh=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(v=>v[1]);
  return sh(un).concat(sh(done)).slice(0,5);
}
function startRound(s){
  const list=pick(s);let k=0,gain=0,okN=0,answered=0;const topics={};
  const before=(()=>{try{return DHH_LEVEL.total().xp}catch(e){return 0}})();
  const show=()=>{
    if(k>=list.length)return finish();
    const o=list[k],q=o.q,opts=[q[2],q[3],q[4],q[5]].map((t,j)=>({t,ok:j===0})).sort(()=>Math.random()-.5);
    const st=store(),was=st[o.id];let tried=false;
    app.innerHTML=`<div class="page"><div class="rvq"><span class="chip">${s}회차 복습 · ${k+1} / ${list.length}</span>${was&&was.xp>0?' <span class="chip" style="background:#eee">이미 맞힌 문제 · XP 없음</span>':''}
      <h3>${E(q[1])}</h3><div id="ops">${opts.map((x,j)=>`<button class="rvopt" data-j="${j}">${E(x.t)}</button>`).join('')}</div><div id="ex"></div>
      <div class="row"><button class="btn sub" id="rq">그만하기</button></div></div></div>`;
    document.getElementById('rq').onclick=()=>finish();
    app.querySelectorAll('.rvopt').forEach(b=>b.onclick=()=>{
      if(tried)return;tried=true;answered++;const x=opts[+b.dataset.j];
      topics[q[0]]=topics[q[0]]||{ok:0,wrong:0};
      app.querySelectorAll('.rvopt').forEach((bb,j)=>{if(opts[j].ok)bb.classList.add('ok')});
      const st2=store(),cur=st2[o.id]||{xp:0,tries:0};let add=0;
      if(x.ok){topics[q[0]].ok++;okN++;if(!(cur.xp>0)){add=cur.tries>0?XP2:XP1;const room=RV_MAX-sesXP(s,st2);add=Math.max(0,Math.min(add,room));cur.xp=add||0.0001}}
      else{b.classList.add('no');topics[q[0]].wrong++}
      cur.tries++;st2[o.id]=cur;set(rkey(),st2);gain+=add;
      document.getElementById('ex').innerHTML=`<div class="rvex ${x.ok?'ok':'no'}"><b>${x.ok?(add?'정답! +'+add+' XP':'정답!'):'아쉬워요.'}</b> ${E(q[6])}${x.ok?'':'<br><span class="small mute">이 문제는 다음 풀이에 다시 나와요. 맞히면 +'+XP2+' XP</span>'}</div>
        <div class="row"><button class="btn" id="nx">${k+1<list.length?'다음 문제 →':'결과 보기'}</button></div>`;
      document.getElementById('nx').onclick=()=>{k++;show()};
    });
  };
  const finish=()=>{
    const x=Math.round(sesXP(s));
    if(gain>0){try{report('review',{passed:true,session:s,reviewXp:x,topics:null})}catch(e){}}
    try{DHH_LEVEL.afterGain(before,Math.round(gain))}catch(e){}
    app.innerHTML=`<div class="page"><div class="rvq"><span class="chip">${s}회차 복습 결과</span><h3>${okN} / ${answered} 정답 · +${Math.round(gain)} XP</h3>
      <p class="mute">${s}회차 복습 XP: <b>${x} / ${RV_MAX}</b></p><div class="row"><button class="btn gr" id="again">5문제 더 풀기</button><button class="btn sub" id="back">복습 목록</button></div></div></div>`;
    document.getElementById('again').onclick=()=>startRound(s);document.getElementById('back').onclick=viewReview;
  };
  show();
}
window.viewReview=viewReview;
})();
