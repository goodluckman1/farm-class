/* 2회차 · 레버와 페달 고르기: 하고 싶은 일을 보고 하나씩 골라요 (학습지 미션3과 같은 표)
 * Lever2('#leverBox', 맞힌 번호 목록, 바뀔 때마다 부를 함수) */
window.Lever2 = function(sel, saved, finish){
  /* k: L 리프트·틸트(레버와 방향), G 전후진 레버, P 페달 */
  const JOB = [['포크 올리기', 'L', 'LB'], ['포크 내리기', 'L', 'LF'], ['마스트 뒤로 기울이기', 'L', 'TB'], ['마스트 앞으로 기울이기', 'L', 'TF'], ['앞으로 가기', 'G', 'F'], ['뒤로 가기', 'G', 'R'], ['시동 걸기 전', 'G', 'N'], ['사람이 나타나 멈추기', 'P', 'B'], ['짐을 빠르게 들기', 'P', 'I'], ['더 빨리 달리기', 'P', 'A']];
  const SET = { L: [['어떤 레버?', { L: '리프트 레버', T: '틸트 레버' }], ['어느 쪽으로?', { F: '앞으로 밀기', B: '뒤로 당기기' }]], G: [['전후진 레버를 어디에 놓을까요?', { F: 'F 앞', N: 'N 중립', R: 'R 뒤' }]], P: [['어떤 페달을 밟을까요?', { I: '인칭', B: '브레이크', A: '가속' }]] };
  const DO = { LB: ['포크가 올라가요.', { lift: .8, arrow: 'up' }], LF: ['포크가 내려가요.', { lift: 0, arrow: 'down' }], TB: ['마스트가 뒤로 기울어요.', { lift: .2, tilt: 7, arrow: 'back' }], TF: ['마스트가 앞으로 기울어요.', { lift: .2, tilt: -7, arrow: 'fwd' }] };
  const SAY = { G: { F: '앞(FRONT)으로 가는 자리예요.', N: '바퀴로 힘이 가지 않는 중립이에요.', R: '뒤(REAR)로 가는 자리예요.' }, P: { I: '인칭페달은 차는 세워 둔 채 짐을 빠르게 들 때 밟아요.', B: '브레이크는 달리다가 멈출 때 밟아요.', A: '가속 페달은 더 빨리 달릴 때 밟아요.' } };
  const VIEW = { G: [180, 130, 460, 210, '핸들 왼쪽 뒤에 있는 전후진 레버'], P: [430, 530, 500, 225, '왼쪽부터 인칭, 브레이크, 가속 페달'] };
  const box = document.querySelector(sel), ok = new Set(saved || []); let i = 0, v = ['', ''], msg = '';
  const next = () => { const n = JOB.findIndex((_, k) => !ok.has(k)); return n < 0 ? 0 : n; }; i = next();
  const go = k => { i = k; v = ['', '']; msg = ''; draw(); };
  function draw(){
    const [t, k, a] = JOB[i], S = SET[k], c = v.slice(0, S.length).join(''), r = k === 'L' && c.length === 2 ? DO[c] : null, w = VIEW[k];
    const pic = k === 'L' ? FarmDraw.truck(Object.assign({ label: r ? r[0] : '포크를 낮게 둔 지게차' }, r ? r[1] : { lift: .2 })) : `<svg viewBox="${w.slice(0, 4).join(' ')}" role="img" aria-label="${w[4]}"><image href="../../forklift/images/cab.jpg" width="1400" height="1050"/></svg>`;
    box.innerHTML = `<div class="tabs lvt">${JOB.map((j, n) => `<button type="button" data-j="${n}" aria-pressed="${n === i}">${ok.has(n) ? '✔ ' : ''}${j[0]}</button>`).join('')}</div>
      <div class="cab"><div><div class="view" style="margin:0">${pic}</div>${w ? `<p class="cap">${w[4]}</p>` : ''}</div>
      <div class="card panel"><h3>${t}</h3><p class="role">하나씩만 골라요.</p>${S.map(([h, o], n) => `<div class="seg" role="group" aria-label="${h}"><span>${h}</span><div>${Object.entries(o).map(([x, y]) => `<button type="button" data-s="${n}${x}" aria-pressed="${v[n] === x}">${y}</button>`).join('')}</div></div>`).join('')}<div role="status">${msg}</div>${ok.size === JOB.length ? '<div class="safe" style="margin-top:12px">10개를 모두 골랐어요. 이제 학습지 미션3 표에 ○ 해 보세요.</div>' : ''}</div></div>`;
    box.querySelectorAll('[data-j]').forEach(b => b.onclick = () => go(+b.dataset.j));
    box.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { v[+b.dataset.s[0]] = b.dataset.s[1]; judge(); const z = box.querySelector(`[data-s="${b.dataset.s}"]`); if (z) z.focus({ preventScroll: true }); });
    const n = box.querySelector('[data-n]'); if (n) n.onclick = () => go(next());
  }
  function judge(){
    const [t, k, a] = JOB[i], c = v.slice(0, SET[k].length).join(''); msg = '';
    if (c.length < SET[k].length) return draw();
    const what = k === 'L' ? `${c[0] === 'L' ? '리프트' : '틸트'} 레버를 ${c[1] === 'B' ? '뒤로 당기면' : '앞으로 밀면'} ${DO[c][0]}` : SAY[k][c];
    if (c === a) { const fresh = !ok.has(i); ok.add(i); msg = `<div class="say ok">맞았어요! ${what}</div>${ok.size < JOB.length ? '<button type="button" class="btn y wide" data-n>다음 문제</button>' : ''}`; if (fresh) finish([...ok]); }
    else msg = `<div class="say no">${what} “${t}”에 맞는 것을 다시 골라 보세요.</div>`;
    draw();
  }
  draw();
};
