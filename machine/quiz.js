/* 농업기계 공통 · 문제 묶음 (맞았는지 바로 알려 주고, 틀린 문제는 뒤에서 다시 나와요. 모두 맞히면 끝)
 * FarmQuiz.mount('#quizBox', { sets:[{ id:'a', t:'묶음 이름', items:[ ... ] }], get:id=>기억한 것, set:(id, 상태)=>{} });
 *  - items : { q:'질문', o:['정답','오답','오답'], why:'설명', pic:'<svg…>' }  첫 번째가 정답. 화면에서는 섞여요.
 *            순서를 그대로 보여 줄 때는 { fix:true, a:정답 번호(0부터) }
 *  - 상태  : { ok:[맞힌 문제 번호], bad:[한 번이라도 틀린 번호], end:모두 맞혔는지 }
 */
window.FarmQuiz = (function(){
  const css = `.fquiz .sets{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin-bottom:12px}
.fquiz .sets button{border:2px solid #1f2328;background:#fff;border-radius:12px;padding:6px 10px;font-weight:800;font-size:15px;line-height:1.3;min-height:52px}
.fquiz .sets button small{display:block;font-weight:600;font-size:13px;color:#4a5057}.fquiz .sets button[aria-pressed=true]{background:#f6b900}.fquiz .sets button[aria-pressed=true] small{color:#1f2328}
.fquiz .box{background:#fff;border:1px solid #e3ddcc;border-radius:18px;padding:18px;scroll-margin-top:12px}
.fquiz .cnt{font-weight:800;font-size:14px;color:#b34700;margin:0 0 4px}
.fquiz .bar{height:8px;border-radius:9px;background:#e3ddcc;margin:0 0 14px;overflow:hidden}.fquiz .bar i{display:block;height:100%;background:#1f8a4c}
.fquiz h3{margin:0 0 12px;font-size:19px;line-height:1.45}
.fquiz .fpic{max-width:440px;margin:0 auto 12px;background:#eaf1f4;border-radius:14px;overflow:hidden}.fquiz .fpic svg{display:block;width:100%;height:auto}
.fquiz .opts{display:grid;gap:8px}@media(min-width:700px){.fquiz .opts.short{grid-template-columns:1fr 1fr}}
.fquiz .op{display:flex;align-items:center;gap:10px;text-align:left;border:2px solid #1f2328;background:#fff;border-radius:12px;min-height:50px;padding:8px 12px;font-weight:600}
.fquiz .op i{flex:none;font-style:normal;font-weight:900;width:26px;height:26px;border-radius:50%;display:grid;place-items:center;background:#f6f3ea;font-size:14px}
.fquiz .op:disabled{color:inherit;opacity:.6;cursor:default}.fquiz .op.ok{opacity:1;border-color:#1f8a4c;background:#e7f7ed}.fquiz .op.no{opacity:1;border-color:#c92a2a;background:#fff0f0}
.fquiz .why{margin:12px 0 0;border-radius:12px;padding:10px 12px;font-size:16px;background:#e7f7ed}.fquiz .why.no{background:#fff0f0}.fquiz .why b{display:block}
.fquiz .next{margin-top:12px;border:0;border-radius:12px;background:#1f2328;color:#fff;font-weight:800;min-height:50px;padding:0 22px;font-size:17px}
.fquiz .next.w{background:#fff;color:#1f2328;border:2px solid #1f2328}.fquiz .endb{text-align:center;border:4px solid #1f8a4c}.fquiz .endb b{font-size:22px;color:#1f8a4c}`;
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const el = (t, p, k) => { const e = document.createElement(t); Object.assign(e, p || {}); (k || []).forEach(x => e.append(x)); return e; };
  let styled = false;
  function mount(sel, o){
    if (!styled) { document.head.append(el('style', { textContent: css })); styled = true; }
    const root = document.querySelector(sel), tabs = el('div', { className: 'sets' }), box = el('div', { className: 'box' });
    root.classList.add('fquiz'); root.replaceChildren(...(o.sets.length > 1 ? [tabs] : []), box);
    let cur = o.sets.find(s => !(o.get(s.id) || {}).end) || o.sets[0];
    const st = s => Object.assign({ ok: [], bad: [], end: false }, o.get(s.id));
    const drawTabs = () => tabs.replaceChildren(...o.sets.map(s => { const x = st(s); const b = el('button', { type: 'button', onclick: () => { cur = s; show(); } }, [(x.end ? '✔ ' : '') + s.t, el('small', { textContent: `${x.end ? s.items.length : x.ok.length} / ${s.items.length} 해결` })]); b.setAttribute('aria-pressed', s === cur); return b; }));
    const top = () => { const r = box.getBoundingClientRect(); if (r.top < 0 || r.top > innerHeight * .6) box.scrollIntoView({ block: 'start' }); };
    function show(){
      drawTabs(); box.className = 'box'; const s = cur, x = st(s), n = s.items.length;
      if (x.end) { const nx = o.sets.find(y => !st(y).end); box.className = 'box endb';
        box.replaceChildren(el('b', { textContent: `✔ ${s.t} 끝!` }), el('p', { textContent: `${n}문제를 모두 해결했어요. 한 번에 맞힌 문제는 ${n - x.bad.length}개예요.`, style: 'margin:4px 0 0' }),
          ...(nx ? [el('button', { className: 'next', type: 'button', textContent: '다음: ' + nx.t, onclick: () => { cur = nx; show(); top(); } }), ' '] : []),
          el('button', { className: 'next w', type: 'button', textContent: '다시 풀기', onclick: () => { again(s); } })); return; }
      const left = s.items.map((_, i) => i).filter(i => !x.ok.includes(i)), i = left.find(k => !x.bad.includes(k)) ?? x.bad.find(k => left.includes(k)), it = s.items[i];
      const order = it.fix ? it.o.map((_, k) => k) : shuffle(it.o.map((_, k) => k)), ans = it.a || 0;
      const say = el('div'), bar = el('i'); bar.style.width = x.ok.length / n * 100 + '%'; say.setAttribute('role', 'status');
      const ops = order.map((k, m) => { const b = el('button', { type: 'button', className: 'op' }, [el('i', { textContent: '①②③④⑤⑥'[m] }), el('span', { textContent: it.o[k] })]); b.dataset.k = k; b.onclick = () => pick(k); return b; });
      function pick(k){
        const good = k === ans, y = st(s); ops.forEach(b => { b.disabled = true; if (+b.dataset.k === ans) b.classList.add('ok'); else if (+b.dataset.k === k) b.classList.add('no'); });
        if (good) y.ok.push(i); else y.bad = y.bad.filter(v => v !== i).concat(i);
        const fin = y.ok.length === n; if (fin) y.end = true; o.set(s.id, y); drawTabs(); bar.style.width = y.ok.length / n * 100 + '%';
        const nb = el('button', { type: 'button', className: 'next', textContent: fin ? '결과 보기' : '다음 문제', onclick: () => { show(); top(); } });
        say.replaceChildren(el('div', { className: 'why' + (good ? '' : ' no') }, [el('b', { textContent: good ? '맞았어요!' : '아쉬워요. 이 문제는 뒤에서 다시 나와요.' }), it.why || '']), nb);
        const r = nb.getBoundingClientRect(); if (r.bottom > innerHeight) nb.scrollIntoView({ block: 'end' });
      }
      const pic = it.pic ? [el('div', { className: 'fpic', innerHTML: it.pic })] : [];
      box.replaceChildren(el('p', { className: 'cnt', textContent: `${s.t} · ${x.ok.length} / ${n} 해결${x.bad.includes(i) ? ' · 다시 나온 문제' : ''}` }), el('div', { className: 'bar' }, [bar]), el('h3', { textContent: it.q }), ...pic,
        el('div', { className: 'opts' + (it.o.every(t => t.length < 22) ? ' short' : '') }, ops), say);
    }
    /* 다시 풀기: 이미 끝낸 표시는 그대로 두고 연습만 다시 */
    function again(s){ const keep = o.get(s.id), get = o.get, set = o.set; let tmp = { ok: [], bad: [] };
      o.get = id => id === s.id ? tmp : get(id); o.set = (id, v) => { if (id === s.id) { tmp = v; if (v.end) { o.get = get; o.set = set; } } else set(id, v); }; cur = s; show(); top(); }
    show();
    return { open(id){ cur = o.sets.find(s => s.id === id) || cur; show(); } };
  }
  return { mount };
})();
