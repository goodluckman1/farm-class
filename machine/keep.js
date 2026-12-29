/* 농업기계 공통 · 하던 곳 기억하기 (학습이 길어서, 창을 닫아도 7일 동안 이 기기에 남아요)
 * 사용법: const K = FarmKeep('farm-3'); K.done 에 적고 K.save(). 화면 위에 '이어서 하기' 안내는 K.bar('#keep');
 */
window.FarmKeep = function(key){
  const DAY = 864e5; let done = {};
  try { const v = JSON.parse(localStorage.getItem(key)); if (v && Date.now() - v.t < 7 * DAY) done = v.d || {}; } catch (e) {}
  const had = Object.keys(done).length > 0;
  return { done, had,
    save(){ try { localStorage.setItem(key, JSON.stringify({ t: Date.now(), d: done })); } catch (e) {} },
    clear(){ try { localStorage.removeItem(key); } catch (e) {} location.hash = ''; location.reload(); },
    bar(sel){ const b = document.querySelector(sel); if (!b || !had) return;
      b.innerHTML = '<div class="keepbar"><span><b>하던 곳부터 이어서 해요.</b> 다른 사람이 하던 기기라면 처음부터 시작해요.</span><button type="button">처음부터 하기</button></div>';
      let sure = false; const t = b.querySelector('button');
      t.onclick = () => { if (!sure) { sure = true; t.textContent = '정말 지울까요? 한 번 더 누르기'; return; } this.clear(); }; } };
};
document.head.append(Object.assign(document.createElement('style'), { textContent: `.keepbar{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;justify-content:space-between;background:#fff6d6;border:1px solid #e3ddcc;border-radius:14px;padding:10px 14px;margin-top:18px;font-size:15px}
.keepbar button{border:1.5px solid #8b8674;background:none;border-radius:999px;font-weight:700;font-size:15px;min-height:42px;padding:4px 14px}` }));
