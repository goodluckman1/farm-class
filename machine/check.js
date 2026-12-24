/* 농업기계 공통 · 마지막 확인 (2회차부터 모든 차시에서 사용)
 * 시작하면 화면 전체를 덮어서, 다 풀 때까지 위의 내용으로 올라가 볼 수 없어요. 그만두면 처음부터 다시 풀어요.
 * 사용법: <script src="../check.js"></script> 다음에
 * FarmCheck.mount('#checkBox', { items:[ ... ], locked:()=>'', done:(맞은 수, 전체 수, 틀린 질문들)=>{} });
 *  - items  : 고르기   { type:'choice', q:'질문', o:['정답','오답','오답'], why:'설명' }  첫 번째가 정답. 화면에서는 섞여요.
 *             순서     { type:'order',  q:'질문', o:['첫째','둘째','셋째'], why:'설명' }  올바른 순서로 적어요. 화면에서는 섞여요.
 *             사진 찾기 { type:'spot',   q:'질문', img:'사진 주소', alt:'설명', box:[왼쪽,위,오른쪽,아래](%), a:'정답 이름', why:'설명' }
 *  - locked : 아직 풀 수 없을 때 보여 줄 글. 풀어도 되면 빈 글자
 *             { text:'글', left:[{ t:'남은 활동', go(){ 그곳으로 가기 } }] } 로 적으면 남은 활동이 단추로 나와요.
 *  - done   : 끝까지 풀거나 틀린 문제를 다시 풀 때마다 부르는 함수. 선생님께 보내려면 send.js 의 extra 에 결과를 적어요.
 */
window.FarmCheck = (function(){
  const css = `.fcheck{background:#fff;border:3px solid #1f2328;border-radius:18px;padding:20px}
.fcheck h3{margin:0 0 12px;font-size:20px;line-height:1.45}.fcheck p{margin:0 0 12px}
.fcheck .cnt{font-weight:800;font-size:14px;color:#b34700;margin:0 0 4px}
.fcheck .bar{height:8px;border-radius:9px;background:#e3ddcc;margin:0 0 16px;overflow:hidden}.fcheck .bar i{display:block;height:100%;background:#f6b900}
.fcheck .list{display:grid;gap:8px}
.fcheck .it{display:flex;gap:10px;align-items:center;text-align:left;border:2px solid #1f2328;background:#fff;border-radius:12px;min-height:50px;padding:8px 12px;font:inherit;font-weight:600;color:inherit;cursor:pointer}
.fcheck .it[aria-pressed=true]{background:#fff0bf}
.fcheck .it b{flex:none;width:28px;height:28px;border-radius:50%;border:2px dashed #8b8674;display:grid;place-items:center;font-size:15px}
.fcheck .it[aria-pressed=true] b{border:0;background:#1f2328;color:#f6b900}
.fcheck .pic{position:relative;border-radius:14px;overflow:hidden;line-height:0;cursor:crosshair;touch-action:manipulation}
.fcheck .pic img{width:100%;height:auto;display:block;user-select:none;-webkit-user-drag:none}
.fcheck .dot{position:absolute;width:30px;height:30px;margin:-15px 0 0 -15px;border-radius:50%;border:4px solid #e8590c;background:rgba(246,185,0,.35);box-shadow:0 0 0 2px #fff;pointer-events:none}
.fcheck .area{position:absolute;border:4px solid #35c26e;border-radius:8px;box-shadow:0 0 0 2px #fff;pointer-events:none}
.fcheck .row{display:flex;gap:8px;flex-wrap:wrap;margin-top:16px}
.fcheck .go{border:2px solid #1f2328;border-radius:12px;background:#1f2328;color:#fff;font:inherit;font-weight:800;min-height:50px;padding:0 22px;cursor:pointer}
.fcheck .go.w{background:#fff;color:#1f2328}.fcheck .go:disabled{opacity:.4;cursor:default}
.fcheck .score{font-size:26px;font-weight:900;margin:0}
.fcheck .res{list-style:none;padding:0;margin:14px 0 0;display:grid;gap:10px}
.fcheck .res li{border:2px solid #1f8a4c;background:#f1faf4;border-radius:12px;padding:12px 14px}.fcheck .res li.no{border-color:#c92a2a;background:#fff5f5}
.fcheck .res strong{display:block}.fcheck .res p{margin:4px 0 0;font-size:16px}.fcheck .res .pic{margin-top:8px;max-width:420px;cursor:default}`;
  const full = `.fcheck-full{position:fixed;inset:0;width:100%;max-width:none;height:100%;max-height:none;margin:0;padding:0;border:0;background:#f6f3ea;color:#1f2328;overflow-y:auto;overscroll-behavior:contain}
.fcheck-full::backdrop{background:#f6f3ea}
.fcheck-full .fcheck{border:0;border-radius:0;background:none;max-width:760px;min-height:100%;margin:0 auto;padding:calc(14px + env(safe-area-inset-top)) 18px calc(24px + env(safe-area-inset-bottom))}
.fcheck .head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:0 0 8px}.fcheck .head .cnt{margin:0;font-size:16px}
.fcheck .quit{border:1.5px solid #8b8674;border-radius:999px;background:none;color:inherit;font:inherit;font-size:15px;font-weight:700;min-height:44px;padding:4px 16px;cursor:pointer}
.fcheck .ask{border:2px solid #c92a2a;background:#fff5f5;border-radius:12px;padding:12px 14px;margin:0 0 14px}.fcheck .ask p{margin:0;font-weight:700}.fcheck .ask .row{margin-top:10px}
.fcheck-lock,.fcheck-lock body{overflow:hidden}`;
  const el = (tag, props, kids) => { const e = document.createElement(tag); Object.assign(e, props || {}); (kids || []).forEach(k => e.append(k)); return e; };
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  /* 섞었는데 우연히 정답 순서가 나오면 다시 섞기 */
  const mix = n => { const base = [...Array(n).keys()]; let m; do m = shuffle(base); while (n > 1 && m.every((v, i) => v === i)); return m; };
  const pct = v => v.toFixed(2) + '%';
  function picture(it, dot, area){
    const p = el('div', { className: 'pic' }, [el('img', { src: it.img, alt: it.alt || '', draggable: false })]);
    if (area) { const a = el('div', { className: 'area' }), [l, t, r, b] = it.box; Object.assign(a.style, { left: pct(l), top: pct(t), width: pct(r - l), height: pct(b - t) }); p.append(a); }
    if (dot) { const d = el('div', { className: 'dot' }); d.style.left = pct(dot[0]); d.style.top = pct(dot[1]); p.append(d); }
    return p;
  }
  function right(it, a){
    if (it.type === 'spot') return a[0] >= it.box[0] && a[0] <= it.box[2] && a[1] >= it.box[1] && a[1] <= it.box[3];
    if (it.type === 'order') return a.every((v, i) => v === i);
    return a === 0;
  }
  function mount(sel, o){
    const box = document.querySelector(sel), card = el('div', { className: 'fcheck' });
    document.head.append(el('style', { textContent: css + full })); box.replaceChildren(card);
    /* 푸는 동안 카드를 전체 화면 창으로 옮겨요. 뒤의 내용은 보이지도 눌리지도 않아요. */
    const dlg = el('dialog', { className: 'fcheck-full' }); dlg.setAttribute('aria-label', '마지막 확인'); document.body.append(dlg);
    const open = () => { if (dlg.open) return; dlg.append(card); document.documentElement.classList.add('fcheck-lock'); dlg.showModal(); };
    const close = () => { if (dlg.open) dlg.close(); };
    dlg.addEventListener('close', () => { box.append(card); document.documentElement.classList.remove('fcheck-lock'); if (run) start(); const x = card.querySelector('.out'); if (x) x.remove(); box.scrollIntoView({ block: 'start', behavior: 'instant' }); });
    /* Esc 키나 휴대전화의 뒤로 가기: 푸는 중이면 정말 그만둘지 물어봐요 */
    dlg.addEventListener('cancel', e => { if (run) { e.preventDefault(); askQuit(); } });
    function askQuit(){
      if (card.querySelector('.ask')) return;
      const q = el('div', { className: 'ask' }, [el('p', { textContent: '그만두면 처음부터 다시 풀어야 해요. 그만둘까요?' }),
        el('div', { className: 'row' }, [el('button', { className: 'go', textContent: '계속 풀기', onclick: () => q.remove() }), el('button', { className: 'go w', textContent: '그만두기', onclick: close })])]);
      q.setAttribute('role', 'alert'); card.querySelector('.head').after(q); dlg.scrollTop = 0;
    }
    let run = null; // { ids: 풀 문제, at: 몇 번째, ans: {번호: 답}, retry }
    const top = () => { if (dlg.open) dlg.scrollTop = 0; else if (card.getBoundingClientRect().top < 0) card.scrollIntoView({ block: 'start' }); };
    const begin = (ids, retry) => { run = { ids, at: 0, ans: {}, retry }; open(); ask(); top(); };
    const all = () => o.items.map((_, i) => i);
    function start(){
      run = null; delete card.dataset.end; const lock = o.locked ? o.locked() : '';
      card.replaceChildren(el('h3', { textContent: '보지 않고 기억나는지 확인해요' }),
        el('p', { textContent: `문제 ${o.items.length}개예요. 푸는 동안에는 맞았는지 알려 주지 않고, 끝나면 한꺼번에 보여 줘요. 시작하면 다 풀 때까지 위의 내용을 볼 수 없어요.` }));
      if (lock) card.append(el('p', { textContent: '🔒 ' + (lock.text || lock), style: 'font-weight:700' }));
      if (lock && lock.left) { // 남은 활동을 단추로 보여 주고, 누르면 그곳으로 가요
        card.append(el('div', { className: 'list' }, lock.left.map(x => el('button', { type: 'button', className: 'it', textContent: '☐ ' + x.t, onclick: x.go }))),
          el('div', { className: 'row' }, [el('button', { className: 'go', textContent: '남은 연습 하러 가기', onclick: lock.left[0].go })]));
        return;
      }
      card.append(el('div', { className: 'row' }, [el('button', { className: 'go', textContent: '시작하기', disabled: !!lock, onclick: () => begin(all()) })]));
    }
    function ask(){
      const i = run.ids[run.at], it = o.items[i]; let a = it.type === 'order' ? [] : null;
      const nextBtn = el('button', { className: 'go', textContent: run.at + 1 < run.ids.length ? '다음 문제' : '결과 보기', disabled: true });
      nextBtn.onclick = () => { run.ans[i] = a; run.at++; if (run.at < run.ids.length) { ask(); top(); } else result(); };
      const body = el('div', { className: 'list' });
      if (it.type === 'spot') {
        const p = picture(it); body.append(p);
        p.onclick = e => { const r = p.getBoundingClientRect(); a = [(e.clientX - r.left) / r.width * 100, (e.clientY - r.top) / r.height * 100];
          p.querySelectorAll('.dot').forEach(x => x.remove()); const d = el('div', { className: 'dot' }); d.style.left = pct(a[0]); d.style.top = pct(a[1]); p.append(d); nextBtn.disabled = false; };
      } else {
        const btns = mix(it.o.length).map(k => {
          const n = el('b'), b = el('button', { type: 'button', className: 'it' }, it.type === 'order' ? [n, it.o[k]] : [it.o[k]]);
          b.onclick = () => { if (it.type === 'order') a.includes(k) ? a.splice(a.indexOf(k), 1) : a.push(k); else a = k; paint(); };
          return { k, n, b }; });
        const paint = () => { btns.forEach(x => { const at = it.type === 'order' ? a.indexOf(x.k) : -1; x.n.textContent = at < 0 ? '' : at + 1; x.b.setAttribute('aria-pressed', it.type === 'order' ? at >= 0 : a === x.k); });
          nextBtn.disabled = it.type === 'order' ? a.length < it.o.length : a === null; };
        btns.forEach(x => body.append(x.b)); paint();
      }
      const bar = el('i'); bar.style.width = pct(run.at / run.ids.length * 100);
      const guide = { order: '먼저 할 일부터 차례대로 눌러요. 다시 누르면 취소돼요.', spot: '사진에서 그 자리를 눌러요. 다시 누르면 옮겨져요.' }[it.type];
      card.replaceChildren(el('div', { className: 'head' }, [el('p', { className: 'cnt', textContent: `${run.retry ? '다시 풀기' : '마지막 확인'} ${run.at + 1} / ${run.ids.length}` }), el('button', { type: 'button', className: 'quit', textContent: '그만두기', onclick: askQuit })]), el('div', { className: 'bar' }, [bar]), el('h3', { textContent: it.q }));
      if (guide) card.append(el('p', { textContent: guide }));
      card.append(body, el('div', { className: 'row' }, [nextBtn]));
    }
    function result(){
      const ids = run.ids, ans = run.ans, wrong = ids.filter(i => !right(o.items[i], ans[i])), ok = ids.length - wrong.length;
      const list = el('ul', { className: 'res' }, ids.map(i => { const it = o.items[i], good = !wrong.includes(i);
        const li = el('li', { className: good ? '' : 'no' }, [el('strong', { textContent: (good ? '✔ ' : '✘ ') + it.q })]);
        if (!good) li.append(el('p', { textContent: '정답: ' + (it.type === 'order' ? it.o.map((t, n) => `${n + 1}. ${t}`).join('  →  ') : it.type === 'spot' ? it.a : it.o[0]) }));
        if (it.type === 'spot') li.append(picture(it, ans[i], true));
        if (it.why) li.append(el('p', { textContent: it.why })); return li; }));
      const head = el('p', { className: 'score', textContent: `${ids.length}개 중 ${ok}개를 기억했어요` }); head.setAttribute('role', 'status');
      card.replaceChildren(head, el('p', { textContent: !wrong.length ? '모두 맞았어요! 순서를 잘 기억하고 있어요.' : '틀린 문제는 설명을 읽고 한 번 더 풀어 봐요.' }), list,
        el('div', { className: 'row' }, [...(wrong.length ? [el('button', { className: 'go', textContent: `틀린 문제 ${wrong.length}개 다시 풀기`, onclick: () => begin(wrong, true) })] : []), el('button', { className: 'go w', textContent: '처음부터 다시', onclick: () => begin(all()) }), el('button', { className: 'go w out', textContent: '닫기', onclick: close })]));
      run = null; card.dataset.end = '1'; top(); if (o.done) o.done(o.items.length - wrong.length, o.items.length, wrong.map(i => o.items[i].q));
    }
    start();
    return { refresh(){ if (!run && !card.dataset.end) start(); } }; // 잠금이 풀렸을 때 다시 그리기
  }
  return { mount };
})();
