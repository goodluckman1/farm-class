/* 농업기계 공통 · 기록 보내기
 * 사용법: <script src="../config.js"></script><script src="../send.js"></script> 다음에
 * FarmSend.mount('#sendBox', { lesson:'2회차', done:()=>true, fields:[ ... ] });
 *  - lesson : 교사용 화면의 회차 이름과 똑같이
 *  - done   : 웹 미션을 모두 마쳤는지 알려 주는 함수
 *  - fields : { key:'시트에 보일 이름', label:'질문', help:'도움말', options:[..](고르기일 때), photo:true(사진일 때), required:true }
 *  - extra  : 함께 보낼 결과를 돌려주는 함수 ()=>({'시트에 보일 이름':'글'}). 아직 없으면 null. 이때 보여 줄 말은 wait 에 적어요.
 *             글은 최대 8개, 사진은 최대 3개. 학년·반·번호·이름 칸은 자동으로 들어갑니다.
 */
window.FarmSend = (function(){
  const css = `.farmsend{background:#fff;border:1px solid #e3ddcc;border-radius:18px;padding:20px}
.farmsend fieldset{border:0;margin:0;padding:0;min-width:0}.farmsend fieldset:disabled{opacity:.55}
.farmsend .q{display:block;font-weight:800;margin:16px 0 6px}
.farmsend small{display:block;font-weight:500;color:#4a5057;font-size:14px}
.farmsend input,.farmsend textarea,.farmsend select{font:inherit;padding:10px;border:2px solid #1f2328;border-radius:12px;background:#fff;color:inherit;min-height:48px;width:100%}
.farmsend textarea{min-height:84px;resize:vertical}
.farmsend .who{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;max-width:560px}
@media(min-width:560px){.farmsend .who{grid-template-columns:repeat(3,minmax(0,1fr)) minmax(0,2fr)}}
@media(max-width:559px){.farmsend .who label:last-child{grid-column:1/-1}}
.farmsend .who label{font-weight:800}.farmsend .who input,.farmsend .who select{font-weight:800;font-size:19px;height:52px}
.farmsend input.code{max-width:180px}.farmsend input[type=file]{border-style:dashed;padding:9px;font-size:15px}
.farmsend .pic{display:flex;gap:12px;align-items:center;margin-top:8px}.farmsend .pic img{max-width:160px;max-height:160px;border-radius:10px;display:block}
.farmsend .pic button{background:#fff;color:#1f2328;border:2px solid #1f2328;min-height:42px;padding:0 14px}
.farmsend .closed{background:#fff6d6;border-radius:12px;padding:12px 14px;margin:0 0 16px}
.farmsend .note{font-size:14px;color:#4a5057;margin:14px 0}
.farmsend button{border:0;border-radius:12px;background:#1f2328;color:#fff;font:inherit;font-weight:800;min-height:48px;padding:0 20px;cursor:pointer}
.farmsend button:disabled{opacity:.5;cursor:default}.farmsend .msg{font-weight:700;margin:10px 0 0}`;
  function el(tag, props, kids){
    const e = document.createElement(tag); Object.assign(e, props || {});
    (kids || []).forEach(k => e.append(k)); return e;
  }
  /* 사진을 긴 쪽 1600px JPEG 로 줄인다. 다시 그리므로 촬영 위치 같은 숨은 정보는 빠진다 */
  function shrink(file){
    return new Promise((ok, no) => {
      const u = URL.createObjectURL(file), im = new Image();
      im.onload = () => {
        const k = Math.min(1, 1600 / Math.max(im.naturalWidth, im.naturalHeight)), c = el('canvas', { width: Math.max(1, Math.round(im.naturalWidth * k)), height: Math.max(1, Math.round(im.naturalHeight * k)) });
        const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height);
        URL.revokeObjectURL(u); ok(c.toDataURL('image/jpeg', .8));
      };
      im.onerror = () => { URL.revokeObjectURL(u); no(); };
      im.src = u;
    });
  }
  function photoField(id, say){
    const inp = el('input', { type: 'file', accept: 'image/*', id }), view = el('div', { className: 'pic', hidden: true }), f = { inp, view, data: '', busy: false };
    view.style.display = 'none';
    const clear = () => { f.data = ''; inp.value = ''; view.replaceChildren(); view.style.display = 'none'; };
    inp.onchange = async () => {
      const file = inp.files[0]; if (!file) { clear(); return; }
      f.busy = true; f.data = '';
      try {
        f.data = await shrink(file);
        view.replaceChildren(el('img', { src: f.data, alt: '고른 사진' }), el('button', { type: 'button', textContent: '사진 빼기', onclick: clear }));
        view.hidden = false; view.style.display = '';
      } catch (e) { clear(); say('이 사진은 열 수 없어요. 다른 사진을 골라 주세요.'); }
      f.busy = false;
    };
    return f;
  }
  function mount(sel, o){
    const only = o.fields.length > 0 && o.fields.every(f => f.photo), res = !o.fields.length; // only: 사진만 받는 회차, res: 결과만 보내는 회차
    const box = document.querySelector(sel), url = (window.FARM_SUBMIT_URL || '').trim();
    document.head.append(el('style', { textContent: css }));
    const msg = el('p', { className: 'msg' }); msg.setAttribute('role', 'status');
    const say = (t, ok) => { msg.textContent = t; msg.style.color = ok ? '#1f8a4c' : '#c92a2a'; };
    const num = (label, max) => { const i = el('input', { type: 'number', inputMode: 'numeric', min: 1, max, required: true }); return [i, el('label', {}, [label, i])]; };
    const g = el('select', { required: true }, [el('option', { value: '', textContent: '선택' }), ...[1, 2, 3].map(y => el('option', { value: String(y), textContent: y + '학년' }))]), gl = el('label', {}, ['학년', g]);
    const [c, cl] = num('반', 30), [n, nl] = num('번호', 60);
    const name = el('input', { type: 'text', maxLength: 20, required: true, autocomplete: 'off' });
    const set = el('fieldset', { disabled: !url }, [el('div', { className: 'who' }, [gl, cl, nl, el('label', {}, ['이름', name])])]);
    const items = o.fields.map((f, i) => {
      const id = 'fs-' + i, p = f.photo ? photoField(id, say) : null;
      const inp = p ? p.inp : f.options ? el('select', { id }, f.options.map(t => el('option', { textContent: t }))) : el('textarea', { id, maxLength: 400, required: !!f.required });
      set.append(el('label', { className: 'q', htmlFor: id }, [f.label, el('small', { textContent: f.help || '' })]), inp);
      if (p) set.append(p.view);
      return { f, inp, p };
    });
    const code = el('input', { id: 'fs-code', className: 'code', inputMode: 'numeric', autocomplete: 'off', required: true });
    const btn = el('button', { className: 'go', textContent: only ? '사진 보내기' : res ? '결과 보내기' : '선생님께 보내기' });
    set.append(el('label', { className: 'q', htmlFor: 'fs-code' }, ['제출 코드', el('small', { textContent: '칠판에 적힌 번호예요.' })]), code,
      el('p', { className: 'note', textContent: res ? '학년·반·번호·이름, 웹 활동을 모두 마쳤는지, 마지막 확인 결과가 선생님께만 전달되고 수업 기록에 쓰여요.' : '학년·반·번호·이름, 웹 미션 완료 여부, ' + (only ? '올린 사진이' : '위에 쓴 글과 사진이') + ' 선생님께만 전달되고 수업 기록에 쓰여요. 친구 얼굴이 나온 사진은 올리지 마세요. 사전을 본 횟수나 틀린 횟수는 보내지 않아요.' }), btn);
    const form = el('form', { className: 'farmsend' }, [set, msg]);
    if (!url) form.prepend(el('p', { className: 'closed', textContent: res ? '아직 결과를 보낼 수 없어요. 열리면 선생님이 알려 주실 거예요.' : only ? '아직 사진 제출 창이 열리지 않았어요. 열리면 선생님이 알려 주실 거예요.' : '아직 제출 창이 열리지 않았어요. 오늘은 학습지에 적어서 내면 돼요.' }));
    form.onsubmit = async e => {
      e.preventDefault(); if (!url) return;
      const bad = items.find(x => x.f.required && (x.p ? !x.p.data : !x.f.options && x.inp.value.trim().length < 8));
      if (items.some(x => x.p && x.p.busy)) { say('사진을 준비하고 있어요. 잠시 뒤에 다시 눌러 주세요.'); return; }
      if (bad) { say(bad.p ? '“' + bad.f.label + '” 칸에 사진을 넣어 주세요.' : '“' + bad.f.label + '” 칸을 한 문장으로 조금 더 써 주세요.'); bad.inp.focus(); return; }
      const more = o.extra ? o.extra() : {}; if (!more) { say(o.wait || '활동을 먼저 마쳐 주세요.'); return; }
      const answers = {}, photos = {}; Object.assign(answers, more);
      items.forEach(x => { if (x.p) { if (x.p.data) photos[x.f.key] = x.p.data; } else answers[x.f.key] = x.inp.value.trim(); });
      btn.disabled = true; say(Object.keys(photos).length ? '사진과 함께 보내는 중이에요. 화면을 닫지 마세요.' : '보내는 중이에요.', true);
      try {
        const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ lesson: o.lesson, grade: g.value, cls: c.value, no: n.value, name: name.value.trim(), code: code.value.trim(), done: o.done ? !!o.done() : false, answers, photos }) });
        const r = await res.json();
        say(r.ok ? '✔ ' + name.value.trim() + (only ? ' 학생 사진을 보냈어요! 다시 보내면 새 사진으로 봐요.' : res ? ' 학생 결과를 보냈어요! 다시 보내면 마지막 결과로 봐요.' : ' 학생 기록을 보냈어요! 고쳐서 다시 보내면 마지막 글로 봐요.') : r.msg, r.ok);
      } catch (err) { say('보내지 못했어요. 인터넷을 확인하고 다시 눌러 주세요.' + (res ? '' : ' 쓴 글은 그대로 있어요.')); }
      btn.disabled = false;
    };
    box.replaceChildren(form);
  }
  return { mount };
})();
