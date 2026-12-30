/* 농업기계 3회차 · 실제 사진 보기
 * 교과서와 학습지 사진은 수업에서만 쓰도록 photos.json 에 암호를 걸어 두었어요. 수업 암호를 넣은 기기에서만 사진으로 바뀌어요.
 * 암호를 넣지 않으면 직접 그린 그림(pics.js)이 보여요. 지게차(우리 학교), 이앙기와 콤바인(자유 이용 사진, 출처는 index.html 아래)은 바로 보여요.
 * 암호는 이 저장소에 적지 않아요. 바꾸려면 photos.json 을 새로 만들어야 해요.
 */
(function(){
  const SVG = window.Pic3, DAY = 864e5, KEY = 'farm-photo', url = {}; let on = false;
  const alt = id => (SVG[id].match(/aria-label="([^"]*)"/) || [])[1] || '기계';
  const own = { fork: '../../forklift/images/side.jpg', planter: 'planter.jpg', combine: 'combine.jpg' };
  class MPic extends HTMLElement {
    connectedCallback(){ this.draw(); this.f = () => this.draw(); document.addEventListener('farmphoto', this.f); }
    disconnectedCallback(){ document.removeEventListener('farmphoto', this.f); }
    draw(){ const id = this.getAttribute('m'), u = own[id] || url[id]; if (!u) { this.innerHTML = SVG[id]; return; }
      const i = new Image(); i.src = u; i.alt = alt(id); i.draggable = false; i.oncontextmenu = e => e.preventDefault(); if (own[id]) i.className = 'cv'; this.replaceChildren(i); }
  }
  customElements.define('m-pic', MPic);
  window.Pic3 = Object.fromEntries(Object.keys(SVG).map(k => [k, `<m-pic m="${k}"></m-pic>`]));
  const un = t => Uint8Array.from(atob(t), c => c.charCodeAt(0));
  async function open(code){
    const r = await fetch('photos.json'); if (!r.ok) throw new Error('net'); const f = await r.json();
    const k0 = await crypto.subtle.importKey('raw', new TextEncoder().encode(code.normalize('NFC').replace(/\s/g, '')), 'PBKDF2', false, ['deriveKey']);
    const k = await crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: un(f.s), iterations: f.n }, k0, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    let p; try { p = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: un(f.i) }, k, un(f.d)); } catch (e) { throw new Error('code'); }
    for (const [id, b] of Object.entries(JSON.parse(new TextDecoder().decode(p)))) url[id] = URL.createObjectURL(new Blob([un(b)], { type: 'image/jpeg' }));
    on = true; document.dispatchEvent(new Event('farmphoto'));
  }
  window.Photo3 = function(sel){
    const root = document.querySelector(sel);
    const done = () => { root.innerHTML = '<p class="pnote">📷 실제 사진으로 보고 있어요. 수업에서만 쓰는 사진이니 내려받거나 다른 곳에 올리지 않아요.<br><small>사진: 농업기계 교과서(2022 개정), 수업 학습지, 우리 학교 지게차</small></p>'; };
    root.innerHTML = '<form class="pform"><label for="pcode"><b>📷 실제 사진으로 바꾸기</b> <span>칠판에 적힌 수업 암호를 넣어요.</span></label><div class="inrow"><input id="pcode" class="numin pc" type="text" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="btn y">사진 보기</button></div><div class="psay" role="status"></div></form>';
    const fm = root.querySelector('form'), inp = root.querySelector('input'), bt = root.querySelector('button'), say = root.querySelector('.psay');
    async function go(code, quiet){ bt.disabled = true; if (!quiet) say.textContent = '사진을 여는 중이에요.';
      try { await open(code); try { localStorage.setItem(KEY, JSON.stringify({ t: Date.now(), c: code })); } catch (e) {} done(); }
      catch (e) { bt.disabled = false; if (e.message === 'code') { try { localStorage.removeItem(KEY); } catch (x) {} } say.textContent = quiet ? '' : e.message === 'code' ? '암호가 달라요. 띄어쓰기와 받침을 확인해 주세요.' : '사진을 불러오지 못했어요. 인터넷을 확인하고 다시 눌러 주세요.'; } }
    fm.onsubmit = e => { e.preventDefault(); const c = inp.value.trim(); if (!c) { say.textContent = '암호를 넣어 주세요.'; inp.focus(); return; } go(c); };
    try { const v = JSON.parse(localStorage.getItem(KEY)); if (v && Date.now() - v.t < 30 * DAY) go(v.c, true); } catch (e) {}
  };
})();
