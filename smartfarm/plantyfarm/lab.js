/* 자동화 연구소: 단계와 하루 시뮬레이션. 화면과 상관없는 규칙만 둔다.
   규칙 = {s:센서, o:'>='|'<=', v:값, (s2,o2,v2: 그리고 조건), d:기기, a:1 켜기 | 0 끄기}
   규칙은 위에서 아래로 살피고, 기기는 다른 규칙이 바꿀 때까지 그 상태를 지킨다(실제 온오프 제어기와 같은 방식).
   온도가 변하는 빠르기와 전기 사용량은 게임용 값이다. */
window.PTLab = (() => {
const SEN = {
  T: {n: '온도', u: '℃', min: 5, max: 40, st: 1, d: 24},
  B: {n: '온도 센서 B', u: '℃', min: 5, max: 40, st: 1, d: 24},
  H: {n: '습도', u: '%', min: 30, max: 95, st: 5, d: 70},
  C: {n: 'CO₂', u: 'ppm', min: 400, max: 2000, st: 50, d: 900},
  M: {n: '배지 수분', u: '%', min: 20, max: 100, st: 5, d: 60},
  K: {n: '시각', u: '시', min: 0, max: 24, st: 1, d: 12},
  G: {n: 'LED', u: '', min: 0, max: 1, st: 1, d: 1}
};
const DEV = {
  cool: {n: '냉방기', e: 3, c: '#2f7fd6'}, heat: {n: '난방기', e: 3, c: '#d8501f'}, fan: {n: '환기팬', e: 1, c: '#5a6b75'},
  dehum: {n: '제습기', e: 2, c: '#7b5cc0'}, co2: {n: 'CO₂ 공급기', e: 0, c: '#8a6a1f'}, led: {n: 'LED', e: 4, c: '#d6458a'}, pump: {n: '양액펌프', e: .5, c: '#12806f'}
};
const wave = (lo, hi, peak = 14) => h => (lo + hi) / 2 + (hi - lo) / 2 * Math.cos((h - peak) / 24 * 2 * Math.PI);
const R = (s, o, v, d, a, x) => ({s, o, v, d, a, ...x});
const day = [6, 22];

const STAGES = [
 {n: '켜기와 끄기', ch: 0, t: '한여름이에요. 냉방기를 켜는 규칙은 있는데 무엇이 빠졌을까요?', sen: ['T'], dev: ['cool'], max: 2,
  out: wave(26, 36), T: 24, led: day, goal: [{k: 'T', r: [18, 25]}], pre: [R('T', '>=', 24, 'cool', 1)],
  tip: '켜는 규칙만 있으면 냉방기가 밤새 돌아요. 끄는 규칙을 하나 더해 보세요.',
  c: ['센서, 제어기, 구동기', '스마트팜은 센서가 재고, 제어기가 판단하고, 구동기(냉방기, 펌프 같은 기기)가 움직여요. 지금 만든 규칙이 바로 제어기의 머릿속이에요.'],
  sol: [R('T', '>=', 23, 'cool', 1), R('T', '<=', 20, 'cool', 0)]},
 {n: '겨울밤 지키기', ch: 0, t: '바깥은 영하예요. 난방기로 상추를 따뜻하게 지켜 주세요.', sen: ['T'], dev: ['heat'], max: 2,
  out: wave(-6, 4), T: 20, led: day, goal: [{k: 'T', r: [17, 24]}], pre: [],
  tip: '추우면 켜고, 따뜻해지면 꺼요. 온도 규칙이 두 개 필요해요.',
  c: ['되먹임 제어', '기기를 움직인 결과를 센서가 다시 재고, 그 값으로 또 판단하는 것을 되먹임(피드백) 제어라고 해요. 바깥 날씨가 바뀌어도 알아서 맞춰 가요.'],
  sol: [R('T', '<=', 19, 'heat', 1), R('T', '>=', 22, 'heat', 0)]},
 {n: '딸깍딸깍 멈추기', ch: 0, t: '냉방기가 쉴 새 없이 켜졌다 꺼져요. 이러면 기기가 빨리 고장 나요.', sen: ['T'], dev: ['cool'], max: 2,
  out: wave(26, 36), T: 22, led: day, goal: [{k: 'T', r: [18, 26]}], cap: {sw: 24}, pre: [R('T', '>=', 22, 'cool', 1), R('T', '<=', 22, 'cool', 0)],
  tip: '켜는 온도와 끄는 온도를 벌려 보세요. 사이가 넓을수록 덜 자주 켜져요.',
  c: ['여유 폭(히스테리시스)', '켜는 값과 끄는 값을 다르게 두면 기기가 자주 켜졌다 꺼지지 않아요. 집에 있는 냉장고와 보일러도 이렇게 움직여요.'],
  sol: [R('T', '>=', 25, 'cool', 1), R('T', '<=', 20, 'cool', 0)]},
 {n: '낮에는 덥고 밤에는 춥고', ch: 0, t: '봄날이에요. 난방기와 냉방기가 서로 싸우지 않게 해 주세요.', sen: ['T'], dev: ['cool', 'heat'], max: 4,
  out: wave(4, 30), T: 20, led: day, goal: [{k: 'T', r: [17, 26]}], cap: {en: 26}, pre: [R('T', '>=', 22, 'cool', 1), R('T', '<=', 21, 'cool', 0), R('T', '<=', 21, 'heat', 1), R('T', '>=', 22, 'heat', 0)],
  tip: '난방기가 꺼지는 온도와 냉방기가 켜지는 온도 사이를 비워 두세요.',
  c: ['난방 목표와 냉방 목표', '두 목표 사이에 아무 기기도 돌지 않는 구간을 두면 데우고 식히는 낭비가 사라져요. 온실 제어기도 난방 온도와 냉방 온도를 따로 정해요.'],
  sol: [R('T', '>=', 25, 'cool', 1), R('T', '<=', 22, 'cool', 0), R('T', '<=', 18, 'heat', 1), R('T', '>=', 20, 'heat', 0)]},
 {n: '상추의 땀', ch: 1, t: 'LED가 켜지면 습도가 쑥 올라가요. 제습기로 60~80%를 지켜 주세요.', sen: ['H'], dev: ['dehum'], max: 2,
  out: () => 22, T: 21, H: 68, hout: 60, led: day, goal: [{k: 'H', r: [60, 80]}], pre: [],
  tip: '제습기를 켜는 습도와 끄는 습도를 60~80% 안에서 골라 보세요.',
  c: ['증산 작용', '상추는 뿌리로 마신 물을 잎의 기공으로 내보내요. 빛을 받으면 기공이 열려 습도가 올라가요. 너무 습하면 곰팡이병이 생기기 쉬워요.'],
  sol: [R('H', '>=', 75, 'dehum', 1), R('H', '<=', 65, 'dehum', 0)]},
 {n: '상추의 하루', ch: 1, t: 'LED를 하루 14~16시간만 켜 주세요. 상추도 어두운 시간에 쉬어야 해요.', sen: ['K'], dev: ['led'], max: 2,
  out: () => 20, T: 20, goal: [{k: 'L', r: [14, 16]}], pre: [R('K', '>=', 6, 'led', 1)],
  tip: '규칙은 위에서 아래로 살펴요. 끄는 규칙을 아래에 두면 밤에는 아래 규칙이 이겨요.',
  c: ['광주기', '하루에 빛을 받는 시간을 광주기라고 해요. 상추는 어두운 동안에도 호흡하고, 낮에 만든 양분을 옮겨요. 우리 플랜티팜 성채 기준은 14~16시간이에요.'],
  sol: [R('K', '>=', 6, 'led', 1), R('K', '>=', 21, 'led', 0)]},
 {n: '빛이 있을 때만 CO₂', ch: 1, t: 'LED는 아침 6시부터 밤 10시까지 켜져요. 불이 켜진 동안만 CO₂를 800~1,250 ppm으로 맞춰 주세요.', sen: ['C', 'G'], dev: ['co2'], max: 3, and: 1,
  out: () => 21, T: 21, C: 500, led: day, goal: [{k: 'C', r: [800, 1250], lit: 1}], cap: {gas: 7}, pre: [R('C', '<=', 900, 'co2', 1), R('C', '>=', 1100, 'co2', 0)],
  tip: '세 번째 규칙으로 LED가 꺼져 있으면 CO₂ 공급기도 끄게 해 보세요.',
  c: ['CO₂ 시비', '광합성은 빛, 물, CO₂로 양분을 만드는 일이에요. 빛이 없으면 CO₂를 넣어도 쓰지 못해 낭비가 돼요. 밀폐된 방에서는 사람의 안전을 위해 농도도 꼭 살펴요.'],
  sol: [R('C', '<=', 900, 'co2', 1), R('C', '>=', 1100, 'co2', 0), R('G', '<=', 0, 'co2', 0)]},
 {n: '목마른 뿌리', ch: 1, t: '빛이 밝을수록 배지가 빨리 말라요. 수분을 60~85%로 지켜 주세요.', sen: ['M', 'K'], dev: ['pump'], max: 3,
  out: () => 22, T: 21, M: 75, led: day, goal: [{k: 'M', r: [60, 85]}], cap: {sw: 24}, pre: [R('K', '>=', 9, 'pump', 1), R('K', '>=', 10, 'pump', 0)],
  tip: '시각보다 배지 수분을 보고 켜고 끄는 편이 정확해요. 센서를 바꿔 보세요.',
  c: ['수분 센서 급액', '정해진 시각에만 물을 주면 날씨나 자란 정도에 따라 모자라거나 넘쳐요. 배지의 수분을 재서 주면 식물이 쓴 만큼 채울 수 있어요.'],
  sol: [R('M', '<=', 65, 'pump', 1), R('M', '>=', 80, 'pump', 0)]},
 {n: '바람 먼저, 냉방은 나중', ch: 2, t: '환기팬은 전기를 적게 써요. 팬으로 버티다가 정말 더울 때만 냉방기를 켜 주세요.', sen: ['T'], dev: ['fan', 'cool'], max: 5,
  out: wave(16, 23), T: 20, lh: 6, led: day, goal: [{k: 'T', r: [16, 27]}], cap: {en: 25}, pre: [R('T', '>=', 23, 'cool', 1), R('T', '<=', 19, 'cool', 0)],
  tip: '팬은 낮은 온도에서, 냉방기는 더 높은 온도에서 켜지게 단계를 나눠 보세요.',
  c: ['단계 제어', '전기를 적게 쓰는 기기부터 차례로 켜는 방법이에요. 온실에서는 창문, 환기팬, 냉방기 순서로 단계를 나누기도 해요.'],
  sol: [R('T', '>=', 23, 'fan', 1), R('T', '<=', 19, 'fan', 0), R('T', '>=', 27, 'cool', 1), R('T', '<=', 25, 'cool', 0)]},
 {n: '거짓말하는 센서', ch: 2, t: '온도 센서 A가 아침 9시에 고장 나서 계속 같은 숫자만 보내요. 다행히 센서 B가 있어요.', sen: ['T', 'B'], dev: ['cool'], max: 4, bad: 9,
  out: wave(25, 36), T: 22, led: day, goal: [{k: 'T', r: [18, 26]}], pre: [R('T', '>=', 24, 'cool', 1), R('T', '<=', 20, 'cool', 0)],
  tip: '한 숫자에서 꼼짝하지 않는 센서는 의심해요. 규칙의 센서를 B로 바꿔 보세요.',
  c: ['센서 이중화', '중요한 값은 센서를 두 개 이상 두고 견주어 봐요. 값이 전혀 흔들리지 않거나 서로 많이 다르면 고장을 의심하고, 씻고 보정하거나 바꿔요.'],
  sol: [R('B', '>=', 24, 'cool', 1), R('B', '<=', 20, 'cool', 0)]},
 {n: '전기가 싼 시간', ch: 2, t: '낮 10시부터 저녁 6시까지는 전기 요금이 두 배예요. 빛은 14~16시간 주면서 요금을 아껴 주세요.', sen: ['K'], dev: ['led'], max: 3, peak: [10, 18],
  out: () => 20, T: 20, goal: [{k: 'L', r: [14, 16]}], cap: {cost: 64}, pre: [R('K', '>=', 6, 'led', 1), R('K', '>=', 21, 'led', 0)],
  tip: '창문 없는 농장에서는 밤을 낮으로 바꿀 수 있어요. 저녁에 켜서 다음 날 아침에 꺼 보세요. 0시에도 켜져 있으려면 0시 규칙도 필요해요.',
  c: ['부하 이동', '전기를 많이 쓰는 일을 요금이 싼 시간으로 옮기는 것을 부하 이동이라고 해요. 햇빛 대신 LED를 쓰는 식물공장은 불 켜는 시간을 고를 수 있어요. 이 요금표는 게임용이에요.'],
  sol: [R('K', '>=', 0, 'led', 1), R('K', '>=', 9, 'led', 0), R('K', '>=', 18, 'led', 1)]},
 {n: '통합 관제실', ch: 2, t: '이제 온도, 습도, CO₂를 한꺼번에 지켜요. 연구소의 마지막 시험이에요!', sen: ['T', 'H', 'C', 'G'], dev: ['cool', 'heat', 'dehum', 'co2'], max: 9, and: 1,
  out: wave(4, 28), T: 21, H: 66, C: 500, hout: 60, led: day, goal: [{k: 'T', r: [17, 26]}, {k: 'H', r: [55, 80]}, {k: 'C', r: [800, 1250], lit: 1}], cap: {en: 40, gas: 7.5}, pre: [],
  tip: '앞에서 배운 규칙을 기기마다 켜기와 끄기 한 쌍씩 만들어 보세요. CO₂에는 LED 규칙도 필요해요.',
  c: ['복합환경제어', '온도, 습도, CO₂, 빛은 서로 영향을 줘요. 그래서 하나씩 따로 맞추지 않고 함께 살피며 조절하는 것을 복합환경제어라고 해요. 이제 여러분도 스마트팜 관제사예요!'],
  sol: [R('T', '>=', 25, 'cool', 1), R('T', '<=', 22, 'cool', 0), R('T', '<=', 18, 'heat', 1), R('T', '>=', 20, 'heat', 0), R('H', '>=', 75, 'dehum', 1), R('H', '<=', 65, 'dehum', 0), R('C', '<=', 900, 'co2', 1), R('C', '>=', 1100, 'co2', 0), R('G', '<=', 0, 'co2', 0)]}
];
const CH = ['기초 제어', '빛과 물', '관제사 과정'];

/* 오늘의 연구 과제: 날짜마다 날씨와 목표가 달라진다 */
const WX = [['맑고 일교차가 큰 날이에요', 3, 31], ['갑자기 추워진 날이에요', -4, 17], ['때 이른 더위가 왔어요', 14, 34], ['흐리고 서늘한 날이에요', 7, 22], ['꽃샘추위가 왔어요', 0, 24]];
function daily(key) {
  let a = 2166136261; for (const c of 'ptf' + key) a = Math.imul(a ^ c.charCodeAt(0), 16777619) >>> 0;
  const w = WX[a % 5], lo = 17 + (a >>> 8) % 2, hum = (a >>> 12) % 2;
  return {n: '오늘의 연구 과제', daily: 1, t: `${w[0]}. 바깥은 ${w[1]}℃에서 ${w[2]}℃까지 바뀌어요. ${hum ? '온도와 습도를 함께 지켜 주세요.' : '전기를 아끼면서 온도를 지켜 주세요.'}`,
    sen: hum ? ['T', 'H'] : ['T'], dev: hum ? ['fan', 'cool', 'heat', 'dehum'] : ['fan', 'cool', 'heat'], max: 8, out: wave(w[1], w[2]), T: 21, H: 66, hout: 60, led: day,
    goal: [{k: 'T', r: [lo, lo + 9]}, ...(hum ? [{k: 'H', r: [50, 80]}] : [])], cap: {en: hum ? 42 : 34}, pre: [],
    tip: '난방기와 냉방기 사이를 비우고, 켜는 값과 끄는 값을 벌려 보세요.',
    sol: [R('T', '>=', lo + 8, 'cool', 1), R('T', '<=', lo + 5, 'cool', 0), R('T', '<=', lo + 1, 'heat', 1), R('T', '>=', lo + 3, 'heat', 0), ...(hum ? [R('H', '>=', 75, 'dehum', 1), R('H', '<=', 65, 'dehum', 0)] : [])]};
}

const N = 144, DT = 24 / N;                    // 10분씩 하루
function run(g, rules) {
  const s = {T: g.T, H: g.H || 65, C: g.C || 500, M: g.M || 75}, on = {}, tr = [], sw = {}; let en = 0, cost = 0, gas = 0, light = 0, stuck = null;
  for (const d of g.dev) { on[d] = 0; sw[d] = 0 }
  const G = () => g.led ? 0 : on.led;
  for (let i = 0; i < N; i++) {
    const h = i * DT, lit = g.led ? +(h >= g.led[0] && h < g.led[1]) : 0, was = {...on};
    if (g.bad && h >= g.bad && stuck === null) stuck = s.T;
    const rd = {T: stuck ?? s.T, B: s.T, H: s.H, C: s.C, M: s.M, K: h, G: lit || G()};
    const ok = (k, o, v) => o === '>=' ? rd[k] >= v - 1e-9 : rd[k] <= v + 1e-9;
    for (const r of rules) if (ok(r.s, r.o, r.v) && (!r.s2 || ok(r.s2, r.o2, r.v2))) on[r.d] = r.a;
    for (const d of g.dev) { if (on[d] !== was[d]) sw[d]++; if (on[d]) { const e = DEV[d].e * DT; en += e; cost += e * (g.peak && h >= g.peak[0] && h < g.peak[1] ? 2 : 1) } }
    const L = lit || (on.led ? 1 : 0), f = on.fan ? 1 : 0, o = g.out(h);
    if (L) light += DT; if (on.co2) gas += DT;
    s.T += DT * ((o - s.T) * (.22 + f * .9) + (L ? g.lh || 2.6 : 0) + (on.heat ? 9 : 0) - (on.cool ? 9 * Math.min(1, Math.max(0, (s.T - 8) / 6)) : 0));
    s.H += DT * (((g.hout || 60) - s.H) * (.15 + f * .8) + (L ? 8 : 2) - (on.dehum ? 20 : 0) - (on.cool ? 2 : 0));
    s.C += DT * ((420 - s.C) * (.4 + f * 2) - (L ? 90 : -10) + (on.co2 ? 900 : 0));
    s.M += DT * (-(L ? 9 : 2.5) + (on.pump ? 45 : 0));
    s.H = Math.min(99, Math.max(20, s.H)); s.C = Math.max(300, s.C); s.M = Math.min(100, Math.max(0, s.M));
    tr.push({h: h + DT, ...s, A: stuck ?? s.T, L, on: {...on}});
  }
  const per = g.goal.map(q => {
    if (q.k === 'L') { const d = light < q.r[0] ? q.r[0] - light : light > q.r[1] ? light - q.r[1] : 0; return Math.max(0, Math.round(100 - d * 12)) }
    const x = tr.filter((p, i) => i >= (q.lit ? 0 : 6) && (!q.lit || p.L && p.h > g.led[0] + 1)); return Math.round(x.filter(p => p[q.k] >= q.r[0] && p[q.k] <= q.r[1]).length / x.length * 100)
  });
  const all = {sw: Object.values(sw).reduce((a, b) => a + b, 0), en: Math.round(en), cost: Math.round(cost), gas: Math.round(gas * 10) / 10}, low = Math.min(...per), over = Object.keys(g.cap || {}).filter(k => all[k] > g.cap[k]);
  return {tr, per, ...all, light: Math.round(light * 10) / 10, over, star: low < 60 ? 0 : low < 80 ? 1 : low < 95 || over.length ? 2 : 3};
}
/* 잘 안 된 까닭을 말로 알려 준다 */
function why(g, rules, r) {
  const a = [], hh = p => p.h > 23.5 ? '밤 12시쯤' : `${Math.floor(p.h)}시쯤`;
  for (const d of g.dev) { const m = rules.filter(x => x.d === d); if (m.some(x => x.a) && !m.some(x => !x.a)) a.push(`${DEV[d].n}${d === 'fan' ? '을' : '를'} 끄는 규칙이 없어요. 한번 켜지면 계속 돌아요.`); else if (!m.some(x => x.a) && m.length) a.push(`${DEV[d].n}${d === 'fan' ? '을' : '를'} 켜는 규칙이 없어요.`) }
  g.goal.forEach((q, i) => { if (r.per[i] >= 95) return;
    if (q.k === 'L') { a.push(`빛을 ${r.light}시간 줬어요. ${r.light < q.r[0] ? '더 오래' : '더 짧게'} 켜야 해요.`); return }
    const x = r.tr.filter((p, j) => j >= 6 && (!q.lit || p.L)), hi = x.reduce((m, p) => p[q.k] > m[q.k] ? p : m), lo = x.reduce((m, p) => p[q.k] < m[q.k] ? p : m), S = SEN[q.k];
    if (hi[q.k] - q.r[1] > 0 && hi[q.k] - q.r[1] >= q.r[0] - lo[q.k]) a.push(`${hh(hi)} ${S.n} ${Math.round(hi[q.k])}${S.u}까지 올라갔어요.`); else if (lo[q.k] < q.r[0]) a.push(`${hh(lo)} ${S.n} ${Math.round(lo[q.k])}${S.u}까지 내려갔어요.`) });
  if (r.over.includes('sw')) a.push(`기기가 ${r.sw}번이나 켜지고 꺼졌어요. 켜는 값과 끄는 값을 더 벌려 보세요.`);
  if (r.over.includes('en')) a.push(`전기를 ${r.en}만큼 썼어요. ${g.cap.en} 아래로 줄여 보세요.`);
  if (r.over.includes('gas')) a.push(`CO₂를 ${r.gas}시간 넣었어요. 불이 꺼진 동안 새 나가지 않나요?`);
  if (r.over.includes('cost')) a.push(`요금이 ${r.cost}예요. 비싼 시간에는 불을 꺼 보세요.`);
  return a.slice(0, 3);
}
return {SEN, DEV, STAGES, CH, run, why, daily};
})();
