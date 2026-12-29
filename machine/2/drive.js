/* 2회차 · 페달 실험(#pedalBox), 앞뒤로 운전하기(#driveBox), 레버 빨리 고르기(#drillBox) */
const Act2 = (() => {
  const el = (t, p, k) => { const e = document.createElement(t); Object.assign(e, p || {}); (k || []).forEach(x => e.append(x)); return e; }, q = (r, s) => r.querySelector(s);
  const seg = (name, arr, val, on) => `<div class="seg" role="group" aria-label="${name}"><span>${name}</span><div>${arr.map(([v, t]) => `<button type="button" data-${on}="${v}" aria-pressed="${v === val}">${t}</button>`).join('')}</div></div>`;

  /* ===== 페달 실험: 바퀴로 가는 힘과 포크를 올리는 힘 ===== */
  function pedal(sel, saved, finish){
    const P = { inch: 0, gas: 0, lift: 0 }, got = new Set(saved || []); let on = -1;
    const JOBS = [
      { t: '짐 앞으로 아주 조금씩 다가가기', tip: '짐을 들 준비예요. 바퀴로 가는 힘을 조금만 남겨 보세요.', ok: () => P.inch === 1 && !P.lift, say: '좋아요! 인칭페달을 <b>살짝</b> 밟으면 바퀴로 가는 힘이 줄어 몇 cm씩 다가갈 수 있어요. 가속 페달을 함께 밟으며 속도를 맞춰도 돼요. 이제 포크가 팔레트에 들어갔어요.' },
      { t: '차는 세워 둔 채 짐을 빠르게 들기', tip: '바퀴로 가는 힘은 끊고, 엔진은 빨리 돌리고, 리프트 레버를 당겨요.', ok: () => P.inch === 2 && P.gas && P.lift, say: '찾았어요! <b>이것이 인칭페달의 가장 큰 역할이에요.</b> 인칭페달을 <b>끝까지</b> 밟으면 바퀴로 가는 힘이 끊기고 브레이크도 걸려요. 그래서 가속 페달을 밟아도 차는 나가지 않고, 엔진 힘이 포크로 가서 짐을 빠르게 들어요. 짐을 들 때마다 레버를 중립에 놓지 않아도 돼요.' },
      { t: '짐을 들었어요. 인칭페달에서 발을 떼고 달리기', tip: '리프트 레버를 놓고, 왼발은 페달에서 떼요.', ok: () => P.inch === 0 && P.gas && !P.lift, say: '맞아요! 달릴 때는 인칭페달에서 발을 떼요. 엔진이 빠르게 돌 때 갑자기 떼면 바퀴가 헛돌거나 짐이 흔들리니 천천히 떼요. 계속 밟고 있으면 변속기 기름이 뜨거워지고 부품이 닳아요.' }];
    const box = document.querySelector(sel);
    function draw(say){
      const w = [100, 30, 0][P.inch] * (P.gas ? 1 : .45), f = P.lift ? (P.gas ? 100 : 40) : 0, n = JOBS.findIndex((_, i) => !got.has(i));
      const now = P.inch === 2 ? '바퀴로 가는 힘이 끊기고 브레이크도 걸려서 멈춰 있어요.' + (P.gas ? ' 엔진 힘은 짐을 드는 데 쓸 수 있어요.' : '') : P.inch ? (P.gas ? '힘이 조금만 가서 천천히 움직여요.' : '아주 조금씩 앞으로 가요.') : (P.gas ? '빠르게 앞으로 가요.' : '천천히 앞으로 가요.');
      const dots = P.inch === 2 ? '' : `<path d="M330 198H${330 - w * 1.2}" stroke="#e8590c" stroke-width="7"/><path d="M${332 - w * 1.2} 188l-16 10 16 10z" fill="#e8590c"/>`;
      box.innerHTML = `<ol class="steps jobs">${JOBS.map((j, i) => `<li class="${got.has(i) ? 'ok' : i === n ? 'cur' : ''}">${j.t}</li>`).join('')}</ol>
        <div class="cab" style="margin-top:12px"><div><div class="view" style="margin:0">${FarmDraw.truck({ lift: P.lift ? (P.gas ? .85 : .35) : n === 0 || n === 1 ? 0 : .15, load: n === 0 ? 'ahead' : 'on', arrow: P.lift && n ? 'up' : '', label: now }).replace('</svg>', dots + '</svg>')}</div>
          <div class="meter"><span>바퀴로 가는 힘</span><i><b style="width:${w}%"></b></i></div><div class="meter"><span>짐을 드는 힘</span><i><b class="f" style="width:${f}%"></b></i></div>
          <p class="cap">레버는 F 앞(FRONT)에 있어요. 힘의 크기는 이해를 돕기 위해 그린 것이에요.</p></div>
        <div class="card panel"><h3>${n < 0 ? '세 가지를 모두 찾았어요!' : '이렇게 해 보세요: ' + JOBS[n].t}</h3><p class="role">${n < 0 ? '발을 여러 깊이로 바꿔 보며 차이를 더 살펴보세요.' : JOBS[n].tip}</p>
          ${seg('인칭페달', [[0, '떼기'], [1, '살짝 밟기'], [2, '끝까지 밟기']], P.inch, 'i')}${seg('가속 페달', [[0, '떼기'], [1, '밟기']], P.gas, 'g')}${seg('리프트 레버', [[0, '놓기'], [1, '당기기']], P.lift, 'l')}
          <div class="say">${now}</div>${n < 0 ? '' : '<button type="button" class="btn y wide" data-chk>이게 답이에요</button>'}<div role="status">${say || ''}</div></div></div>
        ${n < 0 ? `<table class="cmp" style="margin-top:14px"><thead><tr><th></th><th>인칭페달</th><th>브레이크 페달</th></tr></thead><tbody><tr><th>하는 일</th><td>바퀴로 <b>가는 힘</b>을 끊어서 엔진 힘을 <b>짐 드는 데</b> 쓰게 해요. 끝까지 밟으면 브레이크도 함께 걸려요</td><td><b>바퀴를 잡아서</b> 멈춰 세워요</td></tr><tr><th>쓰는 때</th><td>차를 세워 둔 채 짐을 빠르게 들 때, 짐 앞에 바짝 다가갈 때</td><td>멈출 때, 레버를 바꿀 때, 위험할 때</td></tr><tr><th>조심</th><td>브레이크 대신 쓰지 않아요. 발을 올려 두지 않아요. 엔진이 빨리 돌 때 갑자기 떼지 않아요</td><td>세워 둘 때는 주차브레이크도 걸어요</td></tr></tbody></table><p class="cap">인칭페달도 브레이크가 함께 걸리지만, 달리다가 멈출 때는 브레이크 페달을 써요. 인칭페달로 자꾸 멈추면 변속기 안쪽 부품(클러치)이 닳아요.</p>` : ''}`;
      const bind = (a, k) => box.querySelectorAll(`[data-${a}]`).forEach(b => b.onclick = () => { P[k] = +b.dataset[a]; draw(); const z = q(box, `[data-${a}="${P[k]}"]`); if (z) z.focus({ preventScroll: true }); });
      bind('i', 'inch'); bind('g', 'gas'); bind('l', 'lift');
      const c = q(box, '[data-chk]'); if (c) c.onclick = () => { const j = JOBS[n];
        if (!j.ok()) return draw(`<div class="say no">지금은 “${now}”${P.lift ? ' 포크도 올라가고 있어요.' : ''} 바라는 모습과 비교해 보세요.</div>`);
        got.add(n); finish([...got]); draw(`<div class="say ok">${j.say}</div>`); };
    }
    draw();
  }

  /* ===== 앞뒤로 운전하기 =====
   * x: 앞바퀴 자리. 그림의 왼쪽이 앞. 포크 끝 = x-92, 뒷바퀴 = x+70
   * 목표: d 1 전진 / -1 후진, z 멈출 구역, inch 인칭페달을 꼭 써야 함, lift 포크 높이, n 중립 */
  const N = { n: true }, R = (a, b) => a + Math.random() * (b - a);
  const GAMES = [
    { t: '앞으로 가서 멈추기', x: 400, g: () => [{ d: 1, z: [120, 190] }, N] },
    { t: '뒤로 와서 멈추기', x: 130, g: () => [{ d: -1, z: [410, 485] }, N] },
    { t: '앞으로 갔다가 뒤로 오기', x: 390, g: () => [{ d: 1, z: [100, 155] }, { d: -1, z: [430, 485] }, N] },
    { t: '인칭페달로 좁은 칸에 딱 멈추기', x: 390, g: () => { const a = R(70, 150); return [{ d: 1, z: [a, a + 24], inch: true }, { d: -1, z: [430, 485] }, N]; } },
    { t: '포크를 팔레트에 넣고 들기', x: 390, pal: true, g: () => [{ d: 1, z: [22, 44], inch: true }, { lift: 2 }, { d: -1, z: [400, 470] }, { lift: 1 }, N] },
    { t: '안내 없이 두 번 왕복하기', x: 390, quiet: true, g: () => { const a = R(60, 100), b = R(120, 170); return [{ d: 1, z: [a, a + 36], inch: true }, { d: -1, z: [440, 486] }, { d: 1, z: [b, b + 36] }, { d: -1, z: [430, 480] }, N]; } }];
  let D = null;
  function drive(sel, saved, finish){
    const box = document.querySelector(sel), stars = Object.assign({}, saved); let raf = 0, last = 0;
    box.innerHTML = `<div class="tabs dt"></div><div class="now" aria-live="polite"></div>
      <div class="view" style="margin:0 0 12px"><svg viewBox="0 0 520 150" role="img" aria-label="옆에서 본 지게차 운전 연습장"><rect y="126" width="520" height="24" fill="#c9c3b0"/><rect class="zone" y="126" height="24" fill="#f6b900" stroke="#1f2328" stroke-width="2"/>
        <path d="M2 126l5-22 5 22zM508 126l5-22 5 22z" fill="#e8590c"/><g class="load"></g><g class="tk"><g transform="translate(0 110)">${FarmDraw.mini}</g><path class="ref" d="M0 122l-7 12h14z" fill="#e8590c" stroke="#fff" stroke-width="1.5"/></g>
        <text x="12" y="20" font-size="14" font-weight="800" fill="#4a5057">← 앞</text><text x="508" y="20" font-size="14" font-weight="800" fill="#4a5057" text-anchor="end">뒤 →</text><text class="st" x="260" y="20" font-size="14" font-weight="800" fill="#e8590c" text-anchor="middle"></text></svg></div>
      <div class="ctl"></div>`;
    const tabs = q(box, '.dt'), now = q(box, '.now'), ctl = q(box, '.ctl'), tk = q(box, '.tk'), mast = q(tk, '#gc');
    ['gm', 'gc'].forEach(i => { const e = q(tk, '#' + i); if (e) e.removeAttribute('id'); });
    const left = () => GAMES.findIndex((_, i) => !stars[i]);
    function start(m){ D = { m, x: GAMES[m].x, v: 0, gear: 0, brake: true, inch: 0, gas: false, look: 0, lift: 1, goals: GAMES[m].g(), i: 0, inched: false, slip: 0, msg: null, end: false, load: 0, hint: false, still: true }; view(); }
    const goal = () => D.goals[D.i], ref = d => d > 0 ? D.x - 92 : D.x + 70;
    const say = (t, c) => { D.msg = { t, c: c || '' }; }, no = t => { D.slip++; say(t, 'no'); };
    function nextGoal(t){ if (D.inch === 2) D.brake = true; D.inch = 0; D.i++; D.inched = false; D.hint = false; say(t, 'ok'); if (D.i >= D.goals.length) { D.end = true; const s = D.slip === 0 ? 3 : D.slip < 3 ? 2 : 1; stars[D.m] = Math.max(stars[D.m] || 0, s); D.star = s; finish(stars); } }
    /* 인칭페달은 출발할 때는 없고, 짐(노란 칸) 앞에 다가갔을 때와 짐을 들 때만 나와요 */
    const useInch = () => { const g = goal(); return !!g && (g.lift === 2 || !!g.inch && D.gear === g.d && Math.abs(ref(g.d) - (g.z[0] + g.z[1]) / 2) < 110); };
    /* 지금 할 일 안내: [글, 다음에 누를 단추] */
    function guide(){ const g = goal(), stop = Math.abs(D.v) < .5;
      if (g.n) return !D.brake ? ['브레이크를 밟아요.', 'brake'] : ['마무리해요. 전후진 레버를 중립(N)에 놓아요.', 'gear:0'];
      if (g.lift) return D.lift < g.lift ? ['멈춘 채로 리프트 레버를 당겨 팔레트를 들어요.', 'lift:1'] : ['움직이기 좋은 높이로 포크를 낮춰요.', 'lift:-1'];
      const gd = g.d > 0 ? ['앞', 'F 앞(FRONT)'] : ['뒤', 'R 뒤(REAR)'];
      if (D.gear !== g.d) return !D.brake ? ['브레이크를 밟아 완전히 멈춰요.', 'brake'] : D.look !== g.d ? [`먼저 ${gd[0]}을 살펴봐요.`.replace('뒤을', '뒤를'), 'look:' + g.d] : [`레버를 ${gd[1]}에 놓아요.`, 'gear:' + g.d];
      if (D.brake) return inZone(g) && g.inch && !D.inched ? ['조금 물러났다가 인칭페달을 쓰면서 다시 와 봐요.', ''] : past(g) ? ['지나쳤어요. 멈춘 채로 반대쪽을 살피고 레버를 바꿔 돌아가요.', ''] : D.inch === 2 ? ['인칭페달이 끝까지 밟혀 있어요. 먼저 인칭페달에서 발을 떼요.', 'inch:0'] : ['브레이크에서 발을 떼요. 천천히 움직여요.', 'brake'];
      if (D.inch === 2) return ['인칭페달을 끝까지 밟고 있어서 가지 않아요. 인칭페달에서 발을 떼요.', 'inch:0'];
      if (g.inch && Math.abs(ref(g.d) - (g.z[0] + g.z[1]) / 2) < 95) return D.inch ? ['화살표가 노란 칸에 들어오면 브레이크를 밟아요.', inZone(g) ? 'brake' : ''] : ['인칭페달을 살짝 밟아 조금씩 다가가요.', 'inch:1'];
      return stop ? ['천천히 움직이기 시작해요.', ''] : ['아래 화살표가 노란 칸에 들어오면 브레이크를 밟아요.', inZone(g) ? 'brake' : '']; }
    /* 움직이는 동안에는 단추를 새로 그리지 않고 안내 글과 테두리만 바꿔요 */
    function tip(){ if (!D || D.end) return; const p = q(ctl, '.ip'); if (p) { p.hidden = !useInch(); if (p.hidden) D.inch = 0; } if ( GAMES[D.m].quiet && !D.hint) return; const [t, k] = guide(), b = q(now, 'b'); if (b && b.textContent !== t) b.textContent = t; ctl.querySelectorAll('[data-k]').forEach(e => e.classList.toggle('next', e.dataset.k === k)); }
    const inZone = g => { const r = ref(g.d); return r >= g.z[0] && r <= g.z[1]; }, past = g => g.d > 0 ? ref(1) < g.z[0] : ref(-1) > g.z[1];
    function stopped(){ const g = goal(); if (!g || !g.d || !D.brake) return;
      if (inZone(g)) { if (g.inch && !D.inched) return say('노란 칸에 멈췄어요! 그런데 인칭페달을 쓰지 않았어요. 조금 물러났다가 인칭페달로 다가와 보세요.');
        if (D.goals[D.i + 1].lift === 2) D.load = 1; return nextGoal(g.d > 0 ? '좋아요! 노란 칸에 딱 멈췄어요.' : '좋아요! 뒤를 보면서 잘 돌아왔어요.'); }
      if (past(g)) no('노란 칸을 지나쳤어요. 멈춘 다음 반대로 조금 돌아와요.'); }
    function step(dt){ if (!D || D.end) return false; const run = D.gear && !D.brake, want = run ? D.gear * (D.gas ? 95 : 32) * [1, .35, 0][D.inch] : 0, rate = D.brake ? 260 : D.inch === 2 ? 130 : run ? 70 : 22, before = Math.abs(D.v);
      D.v += Math.max(-rate * dt, Math.min(rate * dt, want - D.v)); D.x -= D.v * dt;
      if (D.inch === 1 && Math.abs(D.v) > 1 && goal().d === Math.sign(D.v) && Math.abs(ref(goal().d) - (goal().z[0] + goal().z[1]) / 2) < 110) D.inched = true;
      if (D.x < 100 || D.x > 428) { const s = D.slip + 1, m = D.m; start(m); D.slip = s; say('고깔에 닿았어요! 처음 자리에서 다시 해요. 가까워지면 미리 속도를 줄여요.', 'no'); view(); return false; }
      if (GAMES[D.m].pal && D.lift !== 1 && !D.load && D.x < 200) D.x = 200;
      const st = Math.abs(D.v) < .5; if (st && before >= .5) { D.v = 0; stopped(); view(); } D.still = st; return !st || run && D.inch < 2; }
    function paint(){ if (!D) return; tk.setAttribute('transform', `translate(${D.x.toFixed(1)} 0)`); const h = [0, -14, -42][D.lift]; mast.style.transform = `translateY(${h}px)`;
      const g = goal(), z = q(box, '.zone'), rf = q(box, '.ref'); z.style.display = rf.style.display = g && g.d ? '' : 'none'; if (g && g.d) { z.setAttribute('x', g.z[0]); z.setAttribute('width', g.z[1] - g.z[0]); rf.setAttribute('transform', `translate(${g.d > 0 ? -92 : 70} 0)`); }
      const L = q(box, '.load'); if (GAMES[D.m].pal) { const hx = D.load ? D.x - 92 : 16, up = D.load ? h + 14 : 0; L.innerHTML = `<rect x="22" y="104" width="60" height="22" fill="none" stroke="#4a5057" stroke-width="4"/><g transform="translate(${hx.toFixed(1)} ${up})"><path d="M0 88h66v5H0zM0 99h66v5H0z" fill="#2f8f5b"/><path d="M2 93h6v6H2zM58 93h6v6h-6z" fill="#2f8f5b"/>${FarmDraw.box(14, 52, 40, 36)}</g>`; } else L.innerHTML = '';
      const sp = Math.abs(D.v); q(box, '.st').textContent = sp < .5 ? '멈춤' : (D.v > 0 ? '앞으로 ' : '뒤로 ') + (sp < 16 ? '아주 천천히' : sp < 45 ? '천천히' : '빠르게'); }
    function loop(t){ const dt = Math.min(.05, (t - last) / 1000 || 0); last = t; const go = step(dt); paint(); tip(); raf = go ? requestAnimationFrame(loop) : 0; }
    const kick = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); } };
    const act = {
      look(d){ D.look = +d; say(+d > 0 ? '앞에 사람이 없어요. 전진해도 돼요.' : '고개를 돌려 뒤를 봤어요. 사람이 없어요.'); },
      gear(v){ v = +v; if (v === D.gear) return; if (Math.abs(D.v) > .5) return no('아직 움직이고 있어요. 완전히 멈춘 뒤에 레버를 바꿔요.'); if (!D.brake) return no('브레이크를 밟은 채로 레버를 바꿔요. 바꾸자마자 움직일 수 있어요.');
        if (v && D.look !== v) return no(v > 0 ? '출발하기 전에 앞을 먼저 살펴봐요.' : '후진하기 전에 뒤를 먼저 돌아봐요.'); D.gear = v; D.look = 0; if (!v && goal().n) return nextGoal('중립에 놓고 마쳤어요!'); say(v ? (v > 0 ? 'F 앞(FRONT)에 놓았어요.' : 'R 뒤(REAR)에 놓았어요.') : '중립(N)이에요. 바퀴로 힘이 가지 않아요.'); },
      brake(){ D.brake = !D.brake; D.msg = null; if (D.brake && Math.abs(D.v) < .5) stopped(); if (!D.brake && !D.gear) say('브레이크에서 발을 뗐지만 중립(N)이라 가지 않아요. 레버가 F나 R에 있어야 움직여요.'); },
      inch(v){ if (!+v && !D.inch) return say('인칭페달은 이미 밟지 않고 있어요.' + (D.brake ? ' 브레이크는 “브레이크” 칸의 단추로 떼요.' : '')); D.inch = +v; say(['인칭페달에서 발을 뗐어요. 바퀴로 힘이 모두 가요.', '인칭페달을 살짝 밟았어요. 바퀴로 가는 힘이 줄었어요.', '인칭페달을 끝까지 밟았어요. 바퀴로 가는 힘이 끊기고 브레이크도 걸려요.'][D.inch]); },
      lift(d){ const g = goal(); if (Math.abs(D.v) > .5) return no('움직이는 동안에는 포크를 움직이지 않아요.'); if (!D.brake && D.inch < 2) return no('지게차가 움직이지 않게 브레이크를 밟거나 인칭페달을 끝까지 밟아요.');
        if (!g.lift) return say('포크는 지금 높이가 알맞아요.'); if ((g.lift > D.lift) !== (+d > 0)) return no(+d > 0 ? '당기면 더 올라가요. 지금은 내려야 해요.' : '밀면 내려가요. 지금은 들어야 해요.'); D.lift = g.lift; nextGoal(+d > 0 ? '포크를 올려서 팔레트를 들었어요.' : '움직이기 좋은 높이로 내렸어요.'); }
    };
    function view(){ const all = left() < 0, G = GAMES[D.m], f = document.activeElement && document.activeElement.dataset && document.activeElement.dataset.k;
      tabs.innerHTML = GAMES.map((g, i) => `<button type="button" data-m="${i}" aria-pressed="${i === D.m}">${stars[i] ? '★'.repeat(stars[i]) + ' ' : i + 1 + ' '}${g.t}</button>`).join(''); tabs.querySelectorAll('button').forEach(b => b.onclick = () => start(+b.dataset.m));
      const show = !G.quiet || D.hint;
      now.innerHTML = D.end ? `<small>${D.m + 1}번 연습 끝</small><b>${'★'.repeat(D.star)}${'☆'.repeat(3 - D.star)} ${D.star === 3 ? '실수 없이 해냈어요!' : '해냈어요! 다시 하면 별을 더 모을 수 있어요.'}</b>`
        : `<small>${D.m + 1}번 연습 · ${D.i + 1}/${D.goals.length}</small><b>${show ? guide()[0] : goal().n ? '중립에 놓고 마쳐요' : goal().lift ? '포크 높이를 맞춰요' : goal().d > 0 ? '앞쪽 노란 칸에 멈춰요' + (goal().inch ? ' (인칭페달 쓰기)' : '') : '뒤쪽 노란 칸에 멈춰요'}</b>${show ? '' : '<button type="button" data-h>힌트 보기</button>'}`;
      const h = q(now, '[data-h]'); if (h) h.onclick = () => { D.hint = true; view(); };
      const nx = left();
      ctl.innerHTML = D.end ? `<div class="acts"><button type="button" class="btn w" data-r="${D.m}">다시 하기</button>${D.m < 5 || !all ? `<button type="button" class="btn y" data-r="${all ? D.m + 1 : nx}">다음: ${GAMES[all ? D.m + 1 : nx].t}</button>` : ''}</div>`
        : `<div class="ctlg"><div class="grp"><h4>살피기</h4><div><button type="button" class="btn ${D.look > 0 ? 'y' : 'w'}" data-k="look:1">앞 보기</button><button type="button" class="btn ${D.look < 0 ? 'y' : 'w'}" data-k="look:-1">뒤 돌아보기</button></div></div>
          <div class="grp"><h4>전후진 레버</h4><div>${[[1, 'F 앞 (FRONT)'], [0, 'N 중립'], [-1, 'R 뒤 (REAR)']].map(([v, t]) => `<button type="button" class="btn ${D.gear === v ? 'y' : 'w'}" aria-pressed="${D.gear === v}" data-k="gear:${v}">${t}</button>`).join('')}</div></div>
          <div class="grp"><h4>오른발 · 브레이크 <b>${D.brake ? '밟는 중' : '뗌'}</b></h4><div><button type="button" class="btn ${D.brake ? 'y' : ''}" aria-pressed="${D.brake}" data-k="brake"><svg viewBox="0 0 24 18" width="24" height="18" aria-hidden="true"><rect x="2" y="3" width="20" height="12" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M7 6v6M12 6v6M17 6v6" stroke="currentColor" stroke-width="2"/></svg> ${D.brake ? '브레이크에서 발 떼기' : '브레이크 밟기'}</button><button type="button" class="btn w hold" data-gas><svg viewBox="0 0 18 26" width="16" height="24" aria-hidden="true"><path d="M8 2h7l-5 22H3z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg> 가속 · 누르는 동안</button></div></div>
          ${G.pal ? `<div class="grp"><h4>리프트 레버</h4><div><button type="button" class="btn w" data-k="lift:1">뒤로 당기기</button><button type="button" class="btn w" data-k="lift:-1">앞으로 밀기</button></div></div>` : ''}
          <div class="grp ip" hidden><h4>왼발 · 인칭페달</h4><div>${['안 밟기', '살짝', '끝까지'].map((t, i) => `<button type="button" class="btn ${D.inch === i ? 'y' : 'w'}" aria-pressed="${D.inch === i}" data-k="inch:${i}">${t}</button>`).join('')}</div></div></div>`;
      ctl.insertAdjacentHTML('beforeend', `<div role="status">${D.msg ? `<div class="say ${D.msg.c}">${D.msg.t}</div>` : ''}</div>`);
      ctl.querySelectorAll('[data-r]').forEach(b => b.onclick = () => start(+b.dataset.r));
      ctl.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { const [a, v] = b.dataset.k.split(':'); act[a](v); view(); kick(); });
      const gas = q(ctl, '[data-gas]'); if (gas) { const off = () => { D.gas = false; ['pointerup', 'pointercancel', 'keyup', 'blur'].forEach(e => removeEventListener(e, off)); };
        const down = () => { if (D.gas) return; D.gas = true; kick(); ['pointerup', 'pointercancel', 'keyup', 'blur'].forEach(e => addEventListener(e, off)); }; gas.onpointerdown = down; gas.onkeydown = e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); down(); } }; gas.oncontextmenu = e => e.preventDefault(); }
      if (f) { const b = q(ctl, `[data-k="${f}"]`); if (b) b.focus({ preventScroll: true }); }
      paint(); tip(); }
    start(Math.max(0, left()));
    return { step, paint, open(){ if (left() >= 0) start(left()); } };
  }

  /* ===== 레버 빨리 고르기: 20개를 맞히면 끝 ===== */
  function drill(sel, best, finish){
    const ASK = [['앞으로 가고 싶어요', 'F'], ['뒤로 가고 싶어요', 'R'], ['뒤를 봤어요. 이제 후진해요', 'R'], ['앞을 봤어요. 이제 전진해요', 'F'], ['시동을 걸기 전 레버 자리', 'N'], ['바퀴로 힘이 가지 않게 세워 둬요', 'N'],
      ['포크를 올려요', 'L+'], ['팔레트를 들어 올려요', 'L+'], ['포크를 내려요', 'L-'], ['높이 든 짐을 낮춰요', 'L-'], ['마스트를 뒤로 기울여요', 'T+'], ['짐이 백레스트에 기대게 해요', 'T+'], ['마스트를 앞으로 기울여요', 'T-'], ['뒤로 기운 마스트를 바로 세워요', 'T-'],
      ['짐 앞에서 몇 cm만 더 가요', 'I'], ['바퀴로 가는 힘만 줄여요', 'I'], ['사람이 나타났어요!', 'B'], ['방향을 바꾸기 전에 완전히 멈춰요', 'B']];
    const KEYS = [['전후진 레버', [['F', 'F 앞 (FRONT)'], ['N', 'N 중립'], ['R', 'R 뒤 (REAR)']]], ['리프트 레버', [['L+', '당기기'], ['L-', '밀기']]], ['틸트 레버', [['T+', '당기기'], ['T-', '밀기']]], ['페달', [['I', '인칭 살짝'], ['B', '브레이크']]]], GOAL = 20;
    const box = document.querySelector(sel); let S = null;
    const pick = () => { let a; do a = ASK[Math.floor(Math.random() * ASK.length)]; while (S.a && (a === S.a || a[1] === S.a[1] && Math.random() < .7)); S.a = a; };
    function draw(m){
      if (!S || S.end) { box.innerHTML = `<div class="card ${S ? 'fin' : ''}">${S ? `<div class="big">✔ 20개를 ${S.sec}초에 맞혔어요!</div><p style="margin:4px 0 0">틀린 횟수 ${S.miss}번${best ? ` · 내 최고 기록 ${best}초` : ''}</p>` : `<b style="font-size:19px">지시를 보고 알맞은 레버나 페달을 골라요.</b><p style="margin:4px 0 0">20개를 맞히면 끝나요. 다시 하면서 내 기록을 줄여 보세요.${best ? ` 내 최고 기록은 ${best}초예요.` : ''}</p>`}<div class="acts" style="margin-top:12px"><button type="button" class="btn y">${S ? '기록 줄이기' : '시작하기'}</button></div></div>`;
        q(box, 'button').onclick = () => { S = { n: 0, miss: 0, t: performance.now() }; pick(); draw(); }; return; }
      const f = document.activeElement && document.activeElement.dataset && document.activeElement.dataset.v;
      box.innerHTML = `<div class="now" aria-live="polite"><small>${S.n} / ${GOAL}</small><b>${S.a[0]}</b></div><div class="ctlg">${KEYS.map(([h, k]) => `<div class="grp"><h4>${h}</h4><div>${k.map(([v, t]) => `<button type="button" class="btn w" data-v="${v}">${t}</button>`).join('')}</div></div>`).join('')}</div><div role="status">${m || ''}</div>`;
      box.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { if (b.dataset.v !== S.a[1]) { S.miss++; return draw('<div class="say no">다시 생각해 보세요. 무엇을 움직이고 싶은지 먼저 떠올려요.</div>'); }
        S.n++; if (S.n < GOAL) { pick(); return draw('<div class="say ok">맞았어요!</div>'); } S.sec = Math.max(1, Math.round((performance.now() - S.t) / 1000)); S.end = true; best = best ? Math.min(best, S.sec) : S.sec; finish(best); draw(); });
      if (f) { const b = q(box, `[data-v="${f}"]`); if (b) b.focus({ preventScroll: true }); }
    }
    draw(); return { state: () => S };
  }
  return { pedal, drive, drill, get D(){ return D; } };
})();
