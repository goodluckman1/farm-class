/* 농업기계 3회차 · 기계 사전, 할 일 연결, 무리 나누기, 구매 상담소 (그림은 pics.js) */
(function(){
const $e=(t,p,k)=>{const e=document.createElement(t);Object.assign(e,p||{});(k||[]).forEach(x=>e.append(x));return e;};
const mix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const see=n=>{const r=n.getBoundingClientRect();if(r.top<0||r.bottom>innerHeight)n.scrollIntoView({block:'nearest'});};
const KIND=window.KIND3={power:['농업동력원','다른 기계에 힘을 줘요'],till:['경운·정지용','땅을 갈고 고르게 해요'],plant:['파종·이식용','씨를 뿌리고 모를 심어요'],water:['관개·배수용','물을 대거나 빼요'],spray:['방제용','병과 벌레를 막는 약을 뿌려요'],crop:['수확용','다 자란 작물을 거둬요'],fly:['무인비행장치','사람 없이 날며 약도 뿌려요'],heavy:['농업용 중장비','무거운 것을 들거나 땅을 파요']};
const M=window.M3={
 combine:{n:'콤바인',k:'crop',c:'앞에 벼를 가르는 뾰족한 판이 있고, 낟알을 내보내는 긴 관이 있어요.',d:'벼를 베면서 바로 낟알을 떨어요. 가을걷이에 써요.'},
 tiller:{n:'동력 경운기',k:'power',c:'바퀴가 두 개이고, 뒤로 길게 뻗은 손잡이를 잡고 몰아요.',d:'작은 논밭을 갈고, 짐수레를 달아 짐을 날라요.'},
 drone:{n:'드론',k:'fly',c:'날개가 여러 개이고, 배에 약통이 달려 있어요.',d:'하늘을 날며 약을 뿌리고 작물을 살펴요. 무인멀티콥터라고도 해요.'},
 planter:{n:'이앙기',k:'plant',c:'뒤쪽에 비스듬한 판이 있고, 그 위에 어린 모를 실어요.',d:'모판에서 키운 모를 논에 옮겨 심어요.'},
 pump:{n:'양수기',k:'water',c:'굵은 파란 관이 아래 도랑물에서 위쪽 논으로 이어져 있어요.',d:'낮은 곳의 물을 높은 곳으로 끌어 올려요.'},
 tractor:{n:'트랙터',k:'power',c:'뒷바퀴가 아주 크고, 운전실이 있어요. 뒤에 작업기를 다는 곳이 있어요.',d:'여러 작업기를 달고 끌어 넓은 논밭을 갈아요.'},
 ss:{n:'스피드 스프레이어',k:'spray',c:'긴 약통 뒤에 둥글고 큰 송풍기가 달려 있어요.',d:'센 바람으로 과일나무에 약을 뿌려요. 줄여서 SS라고 해요.'},
 manager:{n:'관리기',k:'power',c:'경운기보다 작고, 손잡이가 위로 서 있어요.',d:'하우스와 밭에서 이랑을 만들고 비닐을 덮어요.'},
 fork:{n:'지게차',k:'heavy',c:'앞에 포크 두 개가 나와 있어요. 1·2회차에서 배웠어요!',d:'팔레트에 실은 무거운 짐을 들어 옮겨요.'},
 spreader:{n:'산파기',k:'plant',c:'트랙터 뒤에 깔때기 모양 통을 달았어요. 통을 보세요.',d:'작고 가벼운 씨를 흩어 뿌려요.'}};
const IDS=Object.keys(M);

/* 1. 기계 사전 */
window.Dict3=function(sel,seen,save){
 const root=document.querySelector(sel);seen=(seen||[]).slice();let cur=null;
 const g=$e('div',{className:'mgrid'}),v=$e('div',{className:'card mview',hidden:true});v.setAttribute('role','status');root.replaceChildren(g,v);
 function draw(){g.replaceChildren(...IDS.map(id=>{const b=$e('button',{type:'button',innerHTML:Pic3[id]+`<b>${seen.includes(id)?'✔ '+M[id].n:'무엇일까?'}</b>`,onclick(){cur=id;draw();show();}});b.setAttribute('aria-pressed',cur===id);if(seen.includes(id))b.classList.add('ok');return b;}));}
 function show(){const m=M[cur],on=seen.includes(cur);v.hidden=false;
  v.innerHTML=`<div class="mpic">${Pic3[cur]}</div><div><h3>${on?m.n:'이 기계는 무엇일까?'}</h3><p><b class="lb">모양 단서</b> ${m.c}</p>${on?`<p><b class="lb">하는 일</b> ${m.d}</p><p><b class="lb">무리</b> ${KIND[m.k][0]}${cur==='drone'?' (약을 뿌리는 방제에도 써요)':''}</p>`:''}</div>`;
  if(!on)v.lastChild.append($e('button',{type:'button',className:'btn y',textContent:'이름과 하는 일 보기',onclick(){seen.push(cur);save(seen.slice());draw();show();}}));
  v.scrollIntoView({block:'nearest'});}
 draw();};

/* 2. 할 일 연결 */
const JOB=[
 ['tractor','“논이 아주 넓어요. 쟁기를 달고 끌어서 갈아 줄 힘센 기계가 필요해요.”',['pump','drone','planter']],
 ['planter','“모판의 모가 다 자랐어요. 이제 논에 심어야 해요.”',['combine','spreader','manager']],
 ['ss','“사과나무가 많아요. 나무 위까지 약이 닿게 바람으로 불어 주세요.”',['pump','fork','planter']],
 ['pump','“논에 물이 없어요. 냇물은 논보다 낮은 곳에 있어요.”',['combine','tiller','ss']],
 ['combine','“벼가 누렇게 익었어요. 베면서 낟알까지 떨면 좋겠어요.”',['planter','manager','tractor']],
 ['manager','“하우스가 좁아요. 이랑을 만들고 비닐을 덮어야 해요.”',['combine','fork','ss']],
 ['fork','“비료 포대를 가득 쌓은 팔레트를 트럭에 올려야 해요.”',['drone','pump','spreader']],
 ['spreader','“작은 목초 씨를 넓은 땅에 골고루 흩어 뿌리고 싶어요.”',['planter','combine','fork']],
 ['drone','“논에 들어가지 않고 하늘에서 약을 뿌리고 싶어요.”',['ss','tiller','pump']],
 ['tiller','“작은 밭을 갈고, 짐수레를 달아 고구마도 날라야 해요.”',['planter','drone','pump']]];
window.Jobs3=function(sel,ok,save){
 const root=document.querySelector(sel);ok=(ok||[]).slice();
 function show(){const i=JOB.findIndex((_,k)=>!ok.includes(k));
  if(i<0){root.replaceChildren($e('div',{className:'card endc',innerHTML:'<b>✔ 농부 10명의 일을 모두 해결했어요!</b>'}),$e('button',{type:'button',className:'btn w',style:'margin-top:10px',textContent:'다시 해 보기',onclick(){ok=[];show();}}));return;}
  const [a,q,w]=JOB[i],say=$e('div'),card=$e('div',{className:'card'});say.setAttribute('role','status');
  const ops=mix([a,...w]).map(id=>{const b=$e('button',{type:'button',innerHTML:Pic3[id]+`<b>${M[id].n}</b>`});b.dataset.id=id;b.onclick=()=>{
    if(id===a){ops.forEach(o=>o.disabled=true);b.classList.add('ok');ok.push(i);save(ok.slice());
     say.replaceChildren($e('div',{className:'say ok',textContent:`맞았어요! ${M[a].n}: ${M[a].d}`}),$e('button',{type:'button',className:'btn',style:'margin-top:10px',textContent:ok.length===JOB.length?'결과 보기':'다음 농부',onclick(){show();root.scrollIntoView({block:'nearest'});}}));}
    else{b.disabled=true;b.classList.add('no');say.replaceChildren($e('div',{className:'say no',textContent:`${M[id].n}의 일이 아니에요. ${M[id].n}: ${M[id].d}`}));}
    see(say);};return b;});
  card.append($e('p',{className:'cnt',textContent:`농부의 부탁 ${ok.length+1} / ${JOB.length}`}),$e('h3',{textContent:q}),$e('div',{className:'mgrid four'},ops),say);root.replaceChildren(card);}
 show();};

/* 3. 무리 나누기 */
const ADD=[['쟁기','till','땅을 깊이 갈아엎는 날이에요. 트랙터나 경운기가 끌어요.'],['로터베이터','till','칼날이 돌면서 흙을 잘게 부수어요.'],['스프링클러','water','물을 빙글빙글 뿌려 줘요. 살수기라고도 해요.'],['동력 분무기','spray','약을 안개처럼 뿜어요.'],['바인더','crop','벼를 베어서 단으로 묶어요.'],['굴착기','heavy','버킷으로 땅을 파요.']];
const SORT=[...IDS.map(id=>({n:M[id].n,k:M[id].k,d:M[id].d,p:id})),...ADD.map(([n,k,d])=>({n,k,d}))];
const ORD=[5,10,3,6,12,0,8,4,11,1,13,2,14,7,15,9];
window.NSORT3=SORT.length;
window.Sort3=function(sel,ok,save){
 const root=document.querySelector(sel);ok=(ok||[]).slice();
 function show(msg){const i=ORD.find(k=>!ok.includes(k)),it=SORT[i],end=i===undefined;
  const top=$e('div',{className:'card sorti',innerHTML:end?`<div><h3>✔ 16가지를 모두 나눴어요!</h3><p>아래 표가 교과서 9쪽의 분류예요. 학습지 미션3과 견줘 보세요.</p></div>`:`${it.p?`<div class="mpic s">${Pic3[it.p]}</div>`:''}<div><p class="cnt">${ok.length+1} / ${SORT.length}</p><h3>${it.n}</h3><p>${it.d}</p><p><b>교과서 분류표에서는 어느 무리일까요? 아래 상자를 눌러요.</b></p></div>`});
  const say=$e('div',{className:'say '+(msg?msg[0]:''),textContent:msg?msg[1]:'',hidden:!msg});say.setAttribute('role','status');
  const box=$e('div',{className:'bins'},Object.entries(KIND).map(([k,[t,d]])=>$e('button',{type:'button',disabled:end,innerHTML:`<b>${t}</b><small>${d}</small><span>${ok.filter(x=>SORT[x].k===k).map(x=>`<i>${SORT[x].n}</i>`).join('')}</span>`,onclick(){
    if(it.k===k){ok.push(i);save(ok.slice());show(['ok',`맞았어요! ${it.n} → ${t}`]);}
    else{say.hidden=false;const near=it.n==='드론'&&k==='spray'?'맞는 말이에요! 드론은 방제에도 써요. 다만 교과서 분류표에는 드론 자리가 따로 있어요. 하늘을 나는 기계의 무리를 찾아 눌러요.':it.k==='power'&&k==='till'?`맞는 말이에요! ${it.n}로 땅도 갈아요. 다만 교과서 분류표에서는 작업기에 힘을 주는 기계로 나눠요. 그 무리를 찾아 눌러요.`:'';say.className=near?'say':'say no';say.textContent=near||`다시 생각해요. ${it.n}: ${it.d}`;}}})));
  root.replaceChildren(top,say,box);if(end)root.append($e('button',{type:'button',className:'btn w',style:'margin-top:10px',textContent:'다시 해 보기',onclick(){ok=[];show();}}));}
 show();};

/* 4. 구매 상담소. 사는 값은 연습용, 빌리는 값은 농기계 임대사업소 자료 (학습지 뒷면 표와 같아요) */
const PR=window.PR3={'트랙터':[4500,111000],'이앙기':[2500,94000],'콤바인':[8000,179000],'관리기':[300,13000],'휴립피복기':[200,9000],'경운기':[500,23000],'스피드 스프레이어':[3000,68400]};
const WHO=window.WHO3=[
 {n:'광천씨',w:'벼농사',t:'논 1ha(약 3,000평), 쓸 수 있는 돈 3,000만 원',s:'귀농 첫해예요. 다 사야 하나요?',m:[['트랙터',5],['콤바인',1]],h:['논 1ha에 큰 기계를 모두 사면 돈이 모자라지 않을까요?','한 해에 하루만 쓰는 기계는 나머지 날에 어디에 둘까요?','모내기 철에는 모두가 빌리려고 해요. 언제 예약해야 할까요?']},
 {n:'하나씨',w:'딸기 하우스',t:'하우스 0.3ha, 쓸 수 있는 돈 500만 원',s:'좁아서 큰 기계는 못 들어와요.',m:[['관리기',30],['휴립피복기',3]],h:['하우스 안에서 돌릴 수 있는 크기인가요?','휴립피복기는 관리기에 달아 써요. 어느 것이 먼저 필요할까요?','둘 다 사면 쓸 수 있는 돈 안에 들어올까요?']},
 {n:'민수씨',w:'사과 과수원',t:'과수원 2ha, 쓸 수 있는 돈 3,000만 원',s:'약은 때를 놓치면 큰일 나요.',m:[['스피드 스프레이어',15],['경운기',40]],h:['이웃도 같은 날 약을 쳐야 한다면 빌릴 수 있을까요?','돈은 더 들어도 사는 쪽이 나은 까닭이 있을까요?','둘 다 사면 쓸 수 있는 돈 안에 들어올까요?']},
 {n:'영희씨',w:'감자·고구마 밭',t:'밭 0.5ha, 쓸 수 있는 돈 500만 원',s:'땅 갈기가 제일 힘들어요.',m:[['트랙터',4],['관리기',25]],h:['밭 0.5ha에 트랙터를 사는 것은 알맞을까요?','관리기는 두 값이 비슷해요. 수리비와 보관할 곳까지 생각하면 어떨까요?','땅을 가는 날과 이랑을 만드는 날은 언제일까요?']}];
window.Shop3=function(sel,st,save){
 const root=document.querySelector(sel);let who=(st&&st.who)??null,ok=((st&&st.ok)||[]).slice(),ever=!!(st&&st.end);
 const won=n=>n.toLocaleString('ko-KR');
 function show(){
  const tabs=$e('div',{className:'mgrid who'},WHO.map((c,i)=>{const b=$e('button',{type:'button',innerHTML:`<b>${c.n}</b><small>${c.w}</small>`,onclick(){who=i;ok=[];save({who,ok:[],end:ever});show();}});b.setAttribute('aria-pressed',who===i);return b;}));
  root.replaceChildren($e('p',{style:'margin:0 0 8px',innerHTML:'<b>① 학습지에서 고른 의뢰인을 눌러요.</b>'}),tabs);
  if(who===null)return;const c=WHO[who];
  root.append($e('div',{className:'card',style:'margin-top:12px',innerHTML:`<h3>${c.n} <small>${c.w}</small></h3><p>${c.t}</p><p class="qt">“${c.s}”</p>`}),
   $e('p',{style:'margin:18px 0 8px',innerHTML:'<b>② 10년 동안 빌리는 값을 계산해서 넣어 봐요.</b>'}),
   $e('div',{className:'calc'},c.m.map(([m,d],i)=>calc(m,d,i))));
  if(ok.length===c.m.length)root.append($e('div',{className:'card think',innerHTML:`<h3>③ 추천서를 쓰기 전에 생각해요</h3><ul>${c.h.map(x=>`<li>${x}</li>`).join('')}</ul><p>정답은 하나가 아니에요. 위에서 계산한 <b>숫자</b>와 <b>까닭</b>을 학습지 최종 추천서에 써요.</p>`}));
 }
 function calc(m,d,i){const [p,r]=PR[m],T=r*d*10/10000,box=$e('div',{className:'card'}),out=$e('div');out.setAttribute('role','status');
  box.append($e('h3',{textContent:`기계 ${i+1}. ${m}`}),$e('p',{innerHTML:`사는 값 <b>${won(p)}만 원</b> · 하루 빌리는 값 <b>${won(r)}원</b> · 1년에 <b>${d}일</b>`}));
  const res=()=>{const mx=Math.max(p,T);out.innerHTML=`<div class="say ok">맞았어요! ${won(r)} × ${d} × 10 = ${won(r*d*10)}원, 곧 ${won(T)}만 원이에요.</div><div class="bars"><span>사기</span><i style="width:${Math.max(2,p/mx*100)}%"></i><b>${won(p)}만</b><span>10년 빌리기</span><i class="b" style="width:${Math.max(2,T/mx*100)}%"></i><b>${won(T)}만</b></div><p>돈만 보면 <b>${T>p?'사는':'빌리는'} 쪽</b>이 적게 들어요.</p>`;
   const lab=$e('p',{className:'dayl'}),rg=$e('input',{type:'range',min:1,max:60,value:d});rg.setAttribute('aria-label',m+' 1년에 쓰는 날');
   const f=()=>{const v=+rg.value,t=r*v*10/10000;lab.innerHTML=`1년에 <b>${v}일</b> 쓰면 10년 빌리는 값은 <b>${won(Math.round(t))}만 원</b> → ${t>p?'사는':'빌리는'} 쪽이 적게 들어요.`;};rg.oninput=f;f();out.append($e('p',{className:'cap',textContent:'날을 바꿔 보면 어떻게 될까요? 막대를 움직여 보세요.'}),rg,lab);};
  if(ok.includes(i))res();else{let n=0;const inp=$e('input',{type:'text',inputMode:'numeric',autocomplete:'off',className:'numin'});inp.setAttribute('aria-label',m+' 10년 동안 빌리는 값, 만 원');
   const go=()=>{const v=+inp.value.replace(/[^0-9.]/g,'');if(!v){out.innerHTML='<div class="say">숫자를 넣어 주세요.</div>';return;}
    if(v===T||v===T*10000){ok.push(i);if(ok.length===WHO[who].m.length)ever=true;save({who,ok:ok.slice(),end:ever});show();}
    else{n++;out.innerHTML=`<div class="say no">${v===r*d*10/10000/10?'1년 값이에요. 10년이니까 10을 더 곱해요.':n>1?`이렇게 해요. ${won(r)} × ${d} = ${won(r*d)}원, 여기에 10을 곱하고 0 네 개를 떼면 만 원이 돼요.`:'다시 계산해요. 하루 빌리는 값 × 1년에 쓰는 날 × 10이에요. 계산기를 써도 돼요.'}</div>`;}};
   inp.onkeydown=e=>{if(e.key==='Enter')go();};
   box.append($e('p',{className:'fm',innerHTML:`${won(r)} × ${d} × 10 =`}),$e('div',{className:'inrow'},[inp,$e('span',{textContent:'만 원'}),$e('button',{type:'button',className:'btn y',textContent:'확인',onclick:go})]));}
  box.append(out);return box;}
 show();};
})();
