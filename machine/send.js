/* 농업기계 공통 · 기록 보내기
 * 사용법: <script src="../config.js"></script><script src="../send.js"></script> 다음에
 * FarmSend.mount('#sendBox', { lesson:'2회차', done:()=>true, fields:[ ... ] });
 *  - lesson : 교사용 화면의 회차 이름과 똑같이
 *  - done   : 웹 미션을 모두 마쳤는지 알려 주는 함수
 *  - fields : { key:'시트에 보일 이름', label:'질문', help:'도움말', options:[..](고르기일 때), required:true }  최대 8개
 */
window.FarmSend = (function(){
  const css = `.farmsend{background:#fff;border:1px solid #e3ddcc;border-radius:18px;padding:20px}
.farmsend>label{display:block;font-weight:800;margin:16px 0 6px}
.farmsend small{display:block;font-weight:500;color:#4a5057;font-size:14px}
.farmsend input,.farmsend textarea,.farmsend select{font:inherit;padding:10px;border:2px solid #1f2328;border-radius:12px;background:#fff;color:inherit;min-height:48px;width:100%}
.farmsend textarea{min-height:84px;resize:vertical}
.farmsend .who{display:grid;grid-template-columns:repeat(3,minmax(0,110px));gap:10px}
.farmsend .who label{font-weight:800}.farmsend .who input{text-align:center;font-weight:800;font-size:20px}
.farmsend input.code{max-width:180px}
.farmsend .note{font-size:14px;color:#4a5057;margin:14px 0}
.farmsend button{border:0;border-radius:12px;background:#1f2328;color:#fff;font:inherit;font-weight:800;min-height:48px;padding:0 20px;cursor:pointer}
.farmsend button:disabled{opacity:.5}.farmsend .msg{font-weight:700;margin:10px 0 0}`;
  function el(tag, props, kids){
    const e = document.createElement(tag); Object.assign(e, props || {});
    (kids || []).forEach(k => e.append(k)); return e;
  }
  function mount(sel, o){
    const box = document.querySelector(sel), url = (window.FARM_SUBMIT_URL || '').trim();
    document.head.append(el('style', { textContent: css }));
    if (!url) {
      box.replaceChildren(el('div', { className: 'farmsend' }, [el('b', { textContent: '아직 제출 창이 열리지 않았어요.' }), el('p', { className: 'note', textContent: '오늘은 학습지에 적어서 내면 돼요.' })]));
      return;
    }
    const num = (label, max) => { const i = el('input', { type: 'number', inputMode: 'numeric', min: 1, max, required: true }); return [i, el('label', {}, [label, i])]; };
    const [g, gl] = num('학년', 3), [c, cl] = num('반', 30), [n, nl] = num('번호', 60);
    const form = el('form', { className: 'farmsend' }, [el('div', { className: 'who' }, [gl, cl, nl])]);
    const inputs = o.fields.map((f, i) => {
      const id = 'fs-' + i, inp = f.options ? el('select', { id }, f.options.map(t => el('option', { textContent: t }))) : el('textarea', { id, maxLength: 400, required: !!f.required });
      form.append(el('label', { htmlFor: id }, [f.label, el('small', { textContent: f.help || '' })]), inp);
      return inp;
    });
    const code = el('input', { id: 'fs-code', className: 'code', inputMode: 'numeric', autocomplete: 'off', required: true });
    const btn = el('button', { textContent: '선생님께 보내기' }), msg = el('p', { className: 'msg' });
    msg.setAttribute('role', 'status');
    form.append(el('label', { htmlFor: 'fs-code' }, ['제출 코드', el('small', { textContent: '칠판에 적힌 번호예요.' })]), code,
      el('p', { className: 'note', textContent: '학년·반·번호, 웹 미션 완료 여부, 위에 쓴 글이 선생님께 전달되고 수업 기록에 쓰여요. 이름이나 전화번호는 쓰지 마세요. 사전을 본 횟수나 틀린 횟수는 보내지 않아요.' }), btn, msg);
    const say = (t, ok) => { msg.textContent = t; msg.style.color = ok ? '#1f8a4c' : '#c92a2a'; };
    form.onsubmit = async e => {
      e.preventDefault();
      const short = o.fields.findIndex((f, i) => f.required && !f.options && inputs[i].value.trim().length < 8);
      if (short >= 0) { say('“' + o.fields[short].label + '” 칸을 한 문장으로 조금 더 써 주세요.'); inputs[short].focus(); return; }
      btn.disabled = true; say('보내는 중이에요.', true);
      try {
        const answers = {}; o.fields.forEach((f, i) => { answers[f.key] = inputs[i].value.trim(); });
        const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ lesson: o.lesson, grade: g.value, cls: c.value, no: n.value, code: code.value.trim(), done: o.done ? !!o.done() : false, answers }) });
        const r = await res.json();
        say(r.ok ? '✔ 보냈어요! 고쳐서 다시 보내면 마지막 글로 봐요.' : r.msg, r.ok);
      } catch (err) { say('보내지 못했어요. 인터넷을 확인하고 다시 눌러 주세요. 쓴 글은 그대로 있어요.'); }
      btn.disabled = false;
    };
    box.replaceChildren(form);
  }
  return { mount };
})();
