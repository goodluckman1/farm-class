/* 농업기계 3회차 · 실제 사진 보기
 * 이 폴더의 사진은 모두 자유 이용 사진(출처는 index.html 아래)이거나 우리 학교 사진이에요.
 * 사진을 바꾸려면 같은 이름의 jpg(가로 3 : 세로 2)로 덮어쓰고 출처를 고쳐요. 사진을 못 불러오면 그림(pics.js)이 나와요.
 */
(function(){
  const SVG = window.Pic3, src = k => k === 'fork' ? '../../forklift/images/side.jpg' : k + '.jpg';
  const alt = k => (SVG[k].match(/aria-label="([^"]*)"/) || [])[1] || '기계';
  class MPic extends HTMLElement {
    connectedCallback(){ const k = this.getAttribute('m'), i = new Image(); i.alt = alt(k); i.draggable = false; i.onerror = () => { this.innerHTML = SVG[k]; }; i.src = src(k); this.replaceChildren(i); }
  }
  customElements.define('m-pic', MPic);
  window.Pic3 = Object.fromEntries(Object.keys(SVG).map(k => [k, `<m-pic m="${k}"></m-pic>`]));
})();
