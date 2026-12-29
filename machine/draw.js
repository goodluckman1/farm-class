/* 농업기계 공통 · 지게차 그림 (직접 그린 그림이라 자유롭게 써도 돼요)
 * FarmDraw.truck({ lift:0~1, tilt:도(+뒤로,-앞으로), arrow:'up|down|fwd|back', att:'작업장치', box:true, label:'글' }) → svg 글자
 *   load:'ahead' 팔레트 짐이 앞 바닥에 있음, load:'on' 팔레트 짐을 포크에 올림
 * 지게차의 앞은 왼쪽이에요.
 */
window.FarmDraw = (function(){
  const K = '#1f2328', G = '#4a5057', Y = '#f6b900', O = '#e8590c', B = '#c98a4b';
  const box = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${B}" stroke="${K}" stroke-width="2"/><path d="M${x + w / 2} ${y}v${h}M${x} ${y + h * .3}h${w}" stroke="#8a5a2b" stroke-width="1.5" fill="none"/>`;
  const pallet = x => box(x, 132, 58, 46) + `<path d="M${x} 180.5h58M${x} 203.5h58" stroke="#8a5a2b" stroke-width="5"/><path d="M${x + 4} 183v18M${x + 29} 183v18M${x + 54} 183v18" stroke="#8a5a2b" stroke-width="8"/>`;
  const spin = (x, y) => `<path d="M${x - 24} ${y + 4}a26 26 0 1 1 14 20" fill="none" stroke="${O}" stroke-width="5"/><path d="M${x - 6} ${y + 14}l-10 12 16 4z" fill="${O}"/>`;
  const L = `<rect x="152" y="142" width="8" height="46" fill="${G}"/><path d="M160 184H74v5h86z" fill="${K}"/>`;
  /* 작업장치: 마스트 앞(오른쪽 끝 x=160, 바닥 y=189)에 붙여 그려요 */
  const ATT = {
    fork: L,
    high: L + box(84, 132, 62, 52),
    sideclamp: box(76, 122, 74, 64) + `<rect x="152" y="136" width="8" height="40" fill="${G}"/><rect x="68" y="140" width="92" height="26" rx="4" fill="#5b7f95" stroke="${K}" stroke-width="2"/><path d="M80 153h66" stroke="#fff" stroke-width="2" stroke-dasharray="6 5"/>`,
    rotclamp: `<g transform="rotate(-32 150 150)">${box(76, 122, 70, 58)}<rect x="68" y="138" width="86" height="26" rx="4" fill="#5b7f95" stroke="${K}" stroke-width="2"/></g><circle cx="154" cy="152" r="17" fill="${G}" stroke="${K}" stroke-width="2"/><circle cx="154" cy="152" r="5" fill="#fff"/>` + spin(74, 92),
    rotfork: `<g transform="rotate(-38 150 152)"><rect x="142" y="112" width="8" height="66" fill="${G}"/><path d="M150 172H70v6h80zM150 112H70v5h80z" fill="${K}"/><path d="M72 170h66v-40H72z" fill="none" stroke="${K}" stroke-width="2.5"/><path d="M76 168l14-22 12 12 10-16 22 26z" fill="${B}"/></g><circle cx="154" cy="152" r="17" fill="${G}" stroke="${K}" stroke-width="2"/>` + spin(66, 84),
    hingefork: `<rect x="152" y="136" width="8" height="52" fill="${G}"/><circle cx="152" cy="178" r="8" fill="${O}" stroke="${K}" stroke-width="2"/><path d="M154 182L78 140l-4 6 76 44z" fill="${K}"/>` + [[136, 154], [114, 142], [128, 130]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="13" fill="${B}" stroke="${K}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="6" fill="none" stroke="#8a5a2b" stroke-width="2"/>`).join(''),
    bucket: `<rect x="152" y="136" width="8" height="52" fill="${G}"/><path d="M84 142q18-26 34-10 16-14 30 8z" fill="#b99a63"/><path d="M72 140l12 0 64 0 0 48-52 0z" fill="#5b7f95" stroke="${K}" stroke-width="2.5"/><circle cx="150" cy="180" r="7" fill="${O}" stroke="${K}" stroke-width="2"/>`,
    stabil: L + box(86, 134, 60, 50) + box(90, 100, 52, 34) + `<path d="M152 142V84h8v58z" fill="${G}"/><rect x="78" y="86" width="78" height="9" rx="2" fill="#5b7f95" stroke="${K}" stroke-width="2"/><path d="M116 58v14" stroke="${O}" stroke-width="6"/><path d="M106 70h20l-10 13z" fill="${O}"/>`,
    drum: `<rect x="152" y="130" width="8" height="46" fill="${G}"/><path d="M84 116v64q28 12 56 0v-64z" fill="#2f7fb5" stroke="${K}" stroke-width="2"/><ellipse cx="112" cy="116" rx="28" ry="7" fill="#7db8dc" stroke="${K}" stroke-width="2"/><path d="M84 138q28 10 56 0M84 158q28 10 56 0" fill="none" stroke="${K}" stroke-width="2"/><path d="M160 142h-18q-30 14-62 0v14q32 14 62 0h18z" fill="${O}" stroke="${K}" stroke-width="2"/>`
  };
  const ARR = {
    up: `<path d="M44 176v-60" stroke="${O}" stroke-width="9"/><path d="M26 120h36l-18-28z" fill="${O}"/>`,
    down: `<path d="M44 92v60" stroke="${O}" stroke-width="9"/><path d="M26 148h36l-18 28z" fill="${O}"/>`,
    fwd: `<path d="M196 28q-46-10-76 12" fill="none" stroke="${O}" stroke-width="8"/><path d="M126 22l-24 32 36-4z" fill="${O}"/>`,
    back: `<path d="M126 34q40-20 78-2" fill="none" stroke="${O}" stroke-width="8"/><path d="M206 14l18 34-38-8z" fill="${O}"/>`
  };
  const body = `<path d="M214 118V62h72l12 56" fill="none" stroke="${K}" stroke-width="6"/><path d="M206 118h108q18 0 18 18v44H206z" fill="${Y}" stroke="${K}" stroke-width="2.5"/><path d="M302 122h12q16 0 16 14v42h-28z" fill="${G}"/><path d="M246 118v-26h9v18h22v8z" fill="${G}"/><path d="M226 116l10-28" stroke="${K}" stroke-width="4"/><ellipse cx="237" cy="86" rx="12" ry="4" fill="none" stroke="${K}" stroke-width="3" transform="rotate(20 237 86)"/><circle cx="214" cy="182" r="25" fill="${K}"/><circle cx="214" cy="182" r="10" fill="#9aa1a8"/><circle cx="304" cy="188" r="18" fill="${K}"/><circle cx="304" cy="188" r="7" fill="#9aa1a8"/>`;
  function truck(o){
    o = o || {}; const a = o.att || 'fork', high = a === 'high', dy = high ? -112 : -(o.lift || 0) * 90, top = high ? 14 : 58;
    const front = `<g transform="rotate(${o.tilt || 0} 170 190)"><rect x="162" y="${top}" width="7" height="${194 - top}" fill="${K}"/><rect x="172" y="${high ? 40 : 58}" width="6" height="${high ? 154 : 136}" fill="${G}"/><path d="M178 104l30 26" stroke="#9aa1a8" stroke-width="6"/><g transform="translate(0 ${dy})">${ATT[a]}${o.box && a === 'fork' ? box(88, 136, 58, 48) : ''}${o.load === 'on' ? pallet(90) : ''}</g></g>${o.load === 'ahead' ? pallet(8) : ''}`;
    return `<svg viewBox="0 0 350 216" role="img" aria-label="${o.label || '지게차 그림'}"><rect y="206" width="350" height="10" fill="#c9c3b0"/>${front}${body}${ARR[o.arrow] || ''}${o.text ? `<text x="342" y="24" text-anchor="end" font-size="15" font-weight="800" fill="${O}">${o.text}</text>` : ''}</svg>`;
  }
  /* 작은 옆모습: 앞바퀴 가운데가 (0,0) 바로 위. 운전 게임에서 움직이는 그림 */
  const mini = `<g><g id="gm"><rect x="-34" y="-76" width="8" height="78" fill="${K}"/><g id="gc"><rect x="-42" y="-34" width="7" height="34" fill="${G}"/><rect x="-92" y="-3" width="56" height="5" fill="${K}"/></g></g><path d="M-6-34v-38h58l10 40" fill="none" stroke="${K}" stroke-width="5"/><path d="M-14-34h92q14 0 14 14v22H-14z" fill="${Y}" stroke="${K}" stroke-width="2"/><circle cx="0" r="16" fill="${K}"/><circle r="6" fill="#9aa1a8"/><circle cx="70" cy="4" r="12" fill="${K}"/><circle cx="70" cy="4" r="5" fill="#9aa1a8"/></g>`;
  return { truck, mini, box, ATT };
})();
