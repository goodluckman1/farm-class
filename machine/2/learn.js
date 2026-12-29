/* 2회차 · 먼저 배우기: 페달 세 개와 레버 세 개를 눌러 보며 익혀요. 마치면 연습과 문제가 열려요.
 * Learn2('#learnBox', 이미 마쳤는지, 마쳤을 때 부를 함수) */
window.Learn2 = function(sel, was, finish){
  const box = document.querySelector(sel), q = s => box.querySelector(s), all = s => [...box.querySelectorAll(s)];
  const photo = (x, y, w, h, alt, inner) => `<div class="lp" style="aspect-ratio:${w}/${h}"><svg viewBox="${x} ${y} ${w} ${h}" role="img" aria-label="${alt}"><image href="../../forklift/images/cab.jpg" width="1400" height="1050"/></svg>${inner || ''}</div>`;
  /* 페달 자리: 운전석 사진(1400×1050) 위의 x, y, 너비, 높이 */
  const V = [430, 530, 500, 225], PED = {
    inch: { r: [466, 566, 114, 86], n: '인칭페달', foot: '왼발', t: '<b>맨 왼쪽</b>에 있는 작은 네모 페달이에요. <b>왼발</b>로 밟아요. 짐을 들 때 쓰고, <b>출발할 때는 밟지 않아요.</b>' },
    brake: { r: [650, 566, 114, 86], n: '브레이크 페달', foot: '오른발', t: '<b>가운데</b>에 있는 작은 네모 페달이에요. <b>오른발</b>로 밟아요. 밟으면 멈추고, 떼면 움직일 수 있어요.' },
    accel: { r: [774, 546, 126, 200], n: '가속 페달(엑셀)', foot: '오른발', t: '<b>맨 오른쪽</b>에 있는 <b>길쭉한</b> 페달이에요. <b>오른발</b>로 밟아요. 밟으면 엔진 힘이 세져서 빨라져요.' } };
  const pedals = name => photo(...V, '우리 학교 지게차의 페달 세 개', Object.entries(PED).map(([k, p]) => `<button type="button" data-k="${k}" aria-label="${name ? p.n : ['왼쪽', '가운데', '오른쪽'][['inch', 'brake', 'accel'].indexOf(k)] + ' 페달'}" style="left:${(p.r[0] - V[0]) / V[2] * 100}%;top:${(p.r[1] - V[1]) / V[3] * 100}%;width:${p.r[2] / V[2] * 100}%;height:${p.r[3] / V[3] * 100}%"></button>`).join(''));
  const two = (a, b, c) => `<div class="acts" style="margin-top:12px">${[a, b, c].filter(Boolean).map(([k, t]) => `<button type="button" class="btn w" data-k="${k}">${t}</button>`).join('')}</div>`;
  const ASK = [['멈춰야 해요. 어느 페달을 밟을까요?', 'brake', '오른발로 가운데 작은 네모 페달, 브레이크를 밟아요.'], ['조금 더 빠르게 가고 싶어요. 어느 페달을 밟을까요?', 'accel', '오른발을 옮겨 길쭉한 가속 페달을 밟아요.'],
    ['차는 세워 둔 채 짐을 들 거예요. 왼발로 밟는 페달은 무엇일까요?', 'inch', '왼발로 맨 왼쪽 인칭페달을 밟아요.'], ['앞에 사람이 나타났어요! 어느 페달을 밟을까요?', 'brake', '바로 브레이크예요. 생각하지 않아도 발이 가게 연습해요.']];
  const mini = FarmDraw.mini.replace(/ id="g[mc]"/g, '');
  const fig = o => { q('.fig').innerHTML = FarmDraw.truck(o); };
  let ask = 0;
  const STEP = [
    { t: '페달 세 개', d: '사진에서 페달 세 개를 하나씩 눌러 보세요.', need: ['inch', 'brake', 'accel'], html: () => pedals(true),
      on: k => `<span class="foot">${PED[k].foot}</span> <b>${PED[k].n}</b><br><span style="font-weight:500">${PED[k].t}</span>`,
      end: '브레이크는 <b>작은 네모</b>, 가속 페달은 <b>길쭉한 모양</b>이에요. 둘 다 <b>오른발 하나</b>로 옮겨 가며 밟아요. 그래야 두 페달을 함께 밟는 실수를 하지 않아요.' },
    { t: '페달 찾아 밟기', d: '', need: ['a0', 'a1', 'a2', 'a3'], html: () => `<p class="lq">${ASK[0][0]}</p>` + pedals(false), start(){ ask = 0; },
      on(k){ const a = ASK[ask]; if (!a) return ''; if (k !== a[1]) return { no: 1, t: `거기는 ${PED[k].n}이에요. 다시 찾아보세요.` }; const r = { key: 'a' + ask, t: '맞아요! ' + a[2] }; ask++; q('.lq').textContent = ASK[ask] ? ASK[ask][0] : '네 문제를 모두 맞혔어요!'; return r; } },
    { t: '전후진 레버', d: '핸들 왼쪽 뒤에 있어요. F, N, R을 하나씩 눌러 보세요.', need: ['F', 'N', 'R'],
      html: () => photo(180, 130, 460, 210, '핸들 왼쪽 뒤에 있는 전후진 레버', '<i class="ring" style="left:1%;top:31%;width:34%;height:44%"></i>') + `<div class="fig"><svg viewBox="0 0 520 150" role="img" aria-label="앞뒤로 움직이는 지게차"><rect y="126" width="520" height="24" fill="#c9c3b0"/><text x="12" y="22" font-size="16" font-weight="800" fill="#4a5057">← 앞</text><text x="508" y="22" font-size="16" font-weight="800" fill="#4a5057" text-anchor="end">뒤 →</text><g class="mv"><g transform="translate(270 110)">${mini}</g></g></svg></div>` + two(['F', 'F 앞 (FRONT)'], ['N', 'N 중립'], ['R', 'R 뒤 (REAR)']),
      on(k){ q('.mv').style.transform = `translateX(${{ F: -140, N: 0, R: 140 }[k]}px)`; return { F: '<b>F는 앞(FRONT)</b>이에요. 앞으로 가는 것을 <b>전진</b>이라고 해요. 브레이크에서 발을 떼면 앞으로 가요.', N: '<b>N은 중립</b>이에요. 바퀴로 힘이 가지 않아서 가지 않아요. 시동을 걸 때와 세워 둘 때 N에 놓아요.', R: '<b>R은 뒤(REAR)</b>예요. 뒤로 가는 것을 <b>후진</b>이라고 해요. 꼭 뒤를 돌아본 다음에 가요.' }[k]; },
      end: '레버를 바꿀 때는 꼭 <b>브레이크를 밟아 완전히 멈춘 다음</b>에 바꿔요.' },
    { t: '리프트 레버', d: '오른손 옆 레버 두 개 가운데 안쪽 것이에요. 포크를 올리고 내려요.', need: ['L+', 'L-'], html: () => photo(1000, 780, 400, 230, '오른손 옆에 있는 리프트 레버', '<i class="ring" style="left:27%;top:14%;width:28%;height:62%"></i>') + '<div class="fig"></div>' + two(['L-', '앞으로 밀기'], ['L+', '뒤로 당기기']), start(){ fig({ lift: .3 }); },
      on(k){ const u = k === 'L+'; fig({ lift: u ? 1 : 0, arrow: u ? 'up' : 'down' }); return u ? '뒤로 <b>당기면</b> 포크가 <b>올라가요.</b>' : '앞으로 <b>밀면</b> 포크가 <b>내려가요.</b>'; } },
    { t: '틸트 레버', d: '리프트 레버의 바깥쪽에 있어요. 마스트(포크가 달린 기둥)를 기울여요.', need: ['T+', 'T-'], html: () => photo(1000, 780, 400, 230, '오른손 옆 바깥쪽에 있는 틸트 레버', '<i class="ring" style="left:60%;top:30%;width:28%;height:62%"></i>') + '<div class="fig"></div>' + two(['T-', '앞으로 밀기'], ['T+', '뒤로 당기기']), start(){ fig({ lift: .15 }); },
      on(k){ const u = k === 'T+'; fig({ lift: .15, tilt: u ? 7 : -7, arrow: u ? 'back' : 'fwd' }); return u ? '뒤로 <b>당기면</b> 마스트가 <b>뒤로 기울어요.</b> 짐이 앞으로 떨어지지 않게 해요.' : '앞으로 <b>밀면</b> 마스트가 <b>앞으로 기울어요.</b>'; },
      end: '두 레버는 손잡이 그림이 달라요. 리프트는 <b>위아래</b>, 틸트는 <b>기울기</b> 그림이에요.' },
    { t: '출발과 정지 순서', d: '이제 배운 것을 이어 봐요. 천천히 읽어 보세요.', need: [], html: () => '<ol class="steps go">' + ['<b>오른발</b>로 브레이크를 밟고 있어요.', '앞에 사람이 없는지 봐요.', '전후진 레버를 <b>F 앞(FRONT)</b>에 놓아요.', '<b>오른발</b>을 브레이크에서 천천히 떼요. 가속 페달을 밟지 않아도 천천히 나가요.', '더 빨리 가려면 <b>오른발</b>을 가속 페달로 옮겨 살짝 밟아요.', '멈출 때는 <b>오른발</b>을 다시 브레이크로 옮겨 밟아요.'].map(t => `<li><span>${t}</span></li>`).join('') + '</ol><p class="say">출발할 때 인칭페달은 밟지 않아요. 왼발은 바닥에 편하게 둬요.</p>' }];
  const got = STEP.map(() => new Set()); let i = 0, over = !!was;
  const full = n => STEP[n].need.every(k => got[n].has(k));
  function foot(){ const s = STEP[i], ok = over || full(i), last = i === STEP.length - 1;
    q('.lend').innerHTML = s.end && full(i) ? `<div class="safe" style="margin-top:12px">${s.end}</div>` : '';
    q('.lnav').innerHTML = `${i ? '<button type="button" class="btn w" data-go="-1">이전</button>' : ''}<button type="button" class="btn y" data-go="1" ${ok ? '' : 'disabled'}>${last ? '다 배웠어요. 운전석 연습 시작' : ok ? '다음: ' + STEP[i + 1].t : `${s.need.filter(k => !got[i].has(k)).length}개 더 눌러 보세요`}</button>`;
    all('[data-go]').forEach(b => b.onclick = () => { if (b.dataset.go === '1' && last) { over = true; finish(); return; } i += +b.dataset.go; draw(); box.scrollIntoView({ block: 'start' }); }); }
  function draw(){ const s = STEP[i];
    box.innerHTML = `<div class="now"><small>먼저 배우기 ${i + 1}/${STEP.length}</small><b>${s.t}</b>${s.d ? `<p>${s.d}</p>` : ''}</div><div class="card learn">${s.html()}<div role="status"></div><div class="lend"></div><div class="acts lnav" style="margin-top:14px"></div></div>`;
    if (s.start) s.start();
    all('[data-k]').forEach(b => { if (i !== 1 && got[i].has(b.dataset.k)) b.classList.add('seen');
      b.onclick = () => { let r = s.on(b.dataset.k); if (!r) return; if (typeof r === 'string') r = { key: b.dataset.k, t: r };
        if (r.key) got[i].add(r.key); all('[data-k]').forEach(x => x.classList.toggle('on', x === b)); if (i !== 1) b.classList.add('seen');
        q('[role=status]').innerHTML = `<div class="say ${r.no ? 'no' : 'ok'}">${r.t}</div>`; foot(); }; });
    foot(); }
  draw();
};
