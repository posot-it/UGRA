// 랩실에 누구 있나: 규칙, 이야기, 소리
import { makeWorld, ROOMS } from './world.js';
import { makeEscape } from './escape.js';

const SPEED = 1; // 시험할 때만 올려요
const $ = (s) => document.querySelector(s), G = $('#g'), el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), rnd = (a, b) => a + Math.random() * (b - a);

/* ---------- 저장 ----------
   esc: 1부 진행 {inv, sv, hints, sec, cd, done}, sur: 2부 진행 {act, ends} */
const KEY = 'lab-one-v1';
const World = { read() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } }, write(p) { try { localStorage.setItem(KEY, JSON.stringify({ ...World.read(), ...p })); } catch {} } };
const esc = () => World.read().esc || {}, has = (k) => (esc().inv || []).includes(k), sur = () => ({ act: 0, ends: [], ...(World.read().sur || {}) });

/* ---------- 난이도 ---------- */
const ACTS = [
  { from: 0, to: 34, h: [3, 14], end: [4, 0], ha: [8, 11], dy: 0, name: '1막', tip: ['발소리가 들리면 CCTV로 어디 있는지 보세요.', '하선배가 문 앞에 오면 문을 잠그고, 떠나면 바로 푸세요.'] },
  { from: 34, to: 67, h: [4, 0], end: [5, 0], ha: [9, 13], dy: [8, 11], name: '2막', tip: ['PC 3에 누가 앉아 있어요. 문으로는 못 막아요.', '내 뒤까지 오면 PC를 내리고 숨을 참으세요. 소리로 찾거든요.'] },
  { from: 67, to: 100, h: [5, 0], end: [6, 0], ha: [6.5, 9.5], dy: [6.5, 9], name: '3막', tip: ['둘 다 빨라졌어요.', '문 두드리는 소리가 나도 아무도 없을 때가 있어요. 복도등으로 확인하세요.'] },
];
const COST = { base: .58, pc: .35, lock: 1.7, lamp: 1.6 };
const RATE = 34 / 44;

/* ---------- 소리 ---------- */
let ac, mast, snd = true, amb;
function A0() { if (!snd) return null; try { if (!ac) { ac = new AudioContext(); mast = ac.createGain(); mast.gain.value = .9; const c = ac.createDynamicsCompressor(); mast.connect(c).connect(ac.destination); } if (ac.state === 'suspended') ac.resume(); return ac; } catch { return null; } }
function out(pan) { if (!pan) return mast; const p = ac.createStereoPanner(); p.pan.value = pan; p.connect(mast); return p; }
function nz(len, f, q, v, t = 0, ty = 'lowpass', atk = .02, pan = 0) { const a = A0(); if (!a) return; const b = a.createBuffer(1, a.sampleRate * len, a.sampleRate), x = b.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1; const s = a.createBufferSource(), l = a.createBiquadFilter(), g = a.createGain(), n = a.currentTime + t; s.buffer = b; l.type = ty; l.frequency.value = f; l.Q.value = q; g.gain.setValueAtTime(0, n); g.gain.linearRampToValueAtTime(v, n + atk); g.gain.linearRampToValueAtTime(0, n + len); s.connect(l).connect(g).connect(out(pan)); s.start(n); }
function tn(f, len, v, t = 0, ty = 'sine', end = 0, pan = 0) { const a = A0(); if (!a) return; const o = a.createOscillator(), g = a.createGain(), n = a.currentTime + t; o.type = ty; o.frequency.setValueAtTime(f, n); if (end) o.frequency.exponentialRampToValueAtTime(end, n + len); g.gain.setValueAtTime(0, n); g.gain.linearRampToValueAtTime(v, n + .006); g.gain.linearRampToValueAtTime(0, n + len); o.connect(g).connect(out(pan)); o.start(n); o.stop(n + len + .02); }
const X = {
  step(v = .3, pan = 0, n = 4) { for (let i = 0; i < n; i++) { tn(92, .1, v, i * .42, 'sine', 46, pan); nz(.06, 620, 1, v * .7, i * .42, 'lowpass', .004, pan); } },
  keys() { for (let i = 0; i < 6; i++) tn(2600 + Math.random() * 1800, .05, .05, i * .07, 'triangle'); }, knob() { nz(.06, 1700, 3, .4, 0, 'bandpass', .004); nz(.06, 1400, 3, .4, .13, 'bandpass', .004); },
  knock(n = 3) { for (let i = 0; i < n; i++) { tn(150, .13, .5, i * .36, 'sine', 70); nz(.05, 1300, 2, .25, i * .36, 'bandpass', .004); } }, lock() { nz(.05, 1700, 3, .5, 0, 'bandpass', .004); tn(120, .14, .45, .04, 'triangle', 62); },
  relay() { nz(.04, 2600, 2, .5, 0, 'bandpass', .004); tn(74, .7, .35, .02, 'sine', 40); }, click() { nz(.02, 3200, 2, .22, 0, 'bandpass', .003); }, msg() { tn(880, .09, .07); tn(1174, .15, .07, .09); },
  inh() { nz(.7, 1500, .9, .13, 0, 'bandpass', .45); }, exh() { nz(.9, 800, .8, .16, 0, 'bandpass', .12); }, cough() { nz(.16, 900, 1, .6, 0, 'bandpass', .01); nz(.2, 700, 1, .6, .24, 'bandpass', .01); },
  him() { nz(1.4, 620, 1.2, .3, 0, 'bandpass', .8, .7); nz(1.5, 380, 1, .34, 1.4, 'bandpass', .4, .7); }, cloth() { nz(.5, 2400, .6, .09, 0, 'bandpass', .2, .5); }, beat() { tn(58, .13, .5, 0, 'sine', 40); tn(52, .12, .36, .22, 'sine', 38); },
  boo() { nz(1.1, 1700, .7, .85, 0, 'bandpass', .008); tn(88, 1.4, .6, 0, 'sawtooth', 34); tn(932, .55, .2, 0, 'sawtooth', 380); tn(987, .55, .16, .01, 'sawtooth', 300); }, low() { tn(47, 3.2, .42, 0, 'sine', 31); }, type(n = 12) { for (let i = 0; i < n; i++) nz(.022, 2100 + Math.random() * 1500, 3, .2, i * .13 + Math.random() * .06, 'bandpass', .003, .5); }, ok() { [523, 659, 784].forEach((f, i) => tn(f, .3, .08, i * .12, 'triangle')); }, die() { tn(210, 2.2, .3, 0, 'sawtooth', 28); },
};
function hum(on) { const a = on ? A0() : ac; if (!a) return; if (on && !amb) { amb = [[60, .05], [120.5, .018], [41, .05]].map(([f, v]) => { const o = a.createOscillator(), g = a.createGain(); o.frequency.value = f; g.gain.value = v; o.connect(g).connect(mast); o.start(); return o; }); } else if (!on && amb) { amb.forEach((o) => o.stop()); amb = null; } }

/* ---------- 상태 ---------- */
let W, S, E, run = 0, last = 0, spd = SPEED;
const fresh = (n) => ({ act: n, up: ACTS[n].from, pw: 100, lung: 100, pc: false, was: false, tab: 'send', cam: 1, lock: false, hold: false, lamp: false, el: 0, ha: { at: 0, t: rnd(...ACTS[n].ha) * (n ? 1 : .8), g: 0, l: 0, seen: 0 }, dy: { st: 0, t: ACTS[n].dy ? rnd(...ACTS[n].dy) : 1e9, g: 0, h: 0 }, fake: n === 2 ? rnd(24, 34) : 1e9, fakeOn: 0, bt: 0, note: {}, fin: null });
let mode = 'title', view = -1;

/* ---------- 화면 ---------- */
const files = ['원본_CNT_1차.csv', '원본_CNT_2차.csv', 'P값_0.68_기각.xlsx', '항체구매_세금계산서.pdf', 'TEM_원본_30장.zip', '서버_접속기록.txt', '그림3_수정전.tif', '학위논문_v41.zip', '학위논문_v44.zip', '학위논문_최종_v47.zip'];
function talk(t, who) { const p = el('p', who ? '' : 's'); if (who) { p.append(el('b', '', who)); X.msg(); } p.append(t); const T = $('#talk'); T.append(p); while (T.children.length > 2) T.firstChild.remove(); setTimeout(() => p.remove(), 2600 + t.length * 75); }
function once(k, f) { if (!S.note[k]) { S.note[k] = 1; f(); } }
function setPc(on, quiet) { if (S.pc === on) return; S.pc = on; if (!quiet) X.click(); ui(); }
function setLock(on) { if (S.lock === on) return; S.lock = on; W.lock(on); X.lock(); ui(); }
function ui() {
  G.classList.toggle('pc', S.pc && !S.fin); $('#bp').textContent = S.pc ? 'PC 내리기' : 'PC 보기'; $('#bp').classList.toggle('on', S.pc);
  $('#bl').firstChild.textContent = S.lock ? '문 풀기' : '문 잠그기'; $('#bl').classList.toggle('on', S.lock); $('#bl small').textContent = S.lock ? '전력이 빨리 닳는 중' : '전력 많이 씀';
  const cc = S.tab === 'cctv'; $('#send').hidden = cc; $('#cctv').hidden = !cc; document.querySelectorAll('#tabs button').forEach((b) => b.classList.toggle('on', b.dataset.t === S.tab)); document.querySelectorAll('#cams button').forEach((b, i) => b.classList.toggle('on', i === S.cam));
  view = S.pc && cc ? S.cam : -1; $('#cv').classList.toggle('cam', view >= 0); $('#noise').hidden = view < 0;
  if (view >= 0) $('#hole b').textContent = ROOMS[S.cam];
}
function hud() {
  const A = ACTS[S.act], k = clamp((S.up - A.from) / (A.to - A.from), 0, 1), m = Math.floor(A.h[0] * 60 + A.h[1] + k * ((A.end[0] - A.h[0]) * 60 + A.end[1] - A.h[1]));
  const t = `0${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`; $('#time').textContent = t;
  $('#pw b').textContent = Math.ceil(S.pw) + '%'; $('#pw i').style.transform = `scaleX(${S.pw / 100})`; $('#pw').classList.toggle('lo', S.pw < 25);
  $('#pct').textContent = Math.floor(S.up) + '%'; $('#bar i').style.transform = `scaleX(${S.up / 100})`;
  const n = Math.floor(S.up / 10); if ($('#files').childElementCount !== n + 1) { $('#files').textContent = ''; for (let i = Math.max(0, n - 5); i <= n; i++) $('#files').append(el('div', '', i < n ? files[i] + '  전송됨' : (files[i] || '') + '  보내는 중')); while ($('#files').childElementCount < n + 1) $('#files').prepend(el('div')); }
  $('#bh i').style.transform = `scaleX(${S.lung / 100})`; $('#bh').classList.toggle('lo', S.lung < 30); $('#bh').classList.toggle('on', S.hold);
  if (view >= 0) $('#hole em').textContent = `CAM ${S.cam + 1}  ${t}:${String(Math.floor(S.el * 7) % 60).padStart(2, '0')}`;
}
function noise() { const c = $('#noise'); if (c.hidden) return; const x = c.getContext('2d'), d = x.createImageData(160, 200); for (let i = 0; i < d.data.length; i += 4) { const v = Math.random() * 255 * ((i / 640 | 0) % 3 ? .75 : 1); d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; } x.putImageData(d, 0, 0); }
function hole() { const a = G.getBoundingClientRect(), b = $('#hole').getBoundingClientRect(), n = $('#noise').style; const r = { x: b.left - a.left, y: b.top - a.top, w: b.width, h: b.height }; n.left = r.x + 'px'; n.top = r.y + 'px'; n.width = r.w + 'px'; n.height = r.h + 'px'; return r; }

/* ---------- 한 순간씩 ---------- */
function tick(dt) {
  const A = ACTS[S.act], H = S.ha, D = S.dy; S.el += dt;
  // 숨
  if (S.hold) { S.lung = Math.max(0, S.lung - 11 * dt); if (S.lung <= 0) { release(); X.cough(); talk('참지 못하고 기침이 나왔다.'); if (D.st === 3) return dead('do'); if (S.fin) return dead('ha'); } } else S.lung = Math.min(100, S.lung + 15 * dt);
  if (S.hold || D.st === 3 || H.at === 3 || S.fin) { S.bt -= dt; if (S.bt <= 0) { S.bt = S.fin || D.st === 3 ? .62 : .85; X.beat(); } }
  if (S.fin) return finale(dt);
  // 전력
  S.pw = Math.max(0, S.pw - dt * (COST.base + (S.pc ? COST.pc : 0) + (S.lock ? COST.lock : 0) + (S.lamp ? COST.lamp : 0)));
  if (S.pw < 25) once('low', () => { X.relay(); talk('비상 전력이 얼마 안 남았다.'); });
  if (S.pw <= 0) return dead('pw');
  // 전송
  if (S.pc && S.tab === 'send') S.up += RATE * dt;
  // 하선배
  const watched = view === H.at && H.at < 3;
  if (H.at < 3) { H.seen = watched ? H.seen + dt : 0; if (!watched || H.seen > 5) H.t -= dt; if (H.t <= 0) { H.at++; H.seen = 0; H.t = rnd(...A.ha) * (H.at === 3 ? 1 : .72); W.setHa(H.at); X.step([.1, .16, .26, .42][H.at], [-.8, -.6, .6, 0][H.at], H.at === 3 ? 5 : 4); if (H.at === 3) { H.g = 6.2 + (has('receipt') ? 1.5 : 0) - S.act * .5; H.l = 0; setTimeout(() => X.keys(), 1500); once('door', () => talk('누가 문 앞에 섰다.')); } } }
  else {
    H.g -= dt; const p = Math.floor(H.g * 1.4); if (S.lock) { H.l += dt; H.g = Math.max(H.g, .8); W.knob(Math.sin(S.el * 34) * .4 * (Math.sin(S.el * 3) > 0 ? 1 : 0)); if (p !== H.p) { H.p = p; } if (Math.floor(H.l * 1.1) !== H.q) { H.q = Math.floor(H.l * 1.1); X.knob(); } if (H.l > 3.4) { H.at = 0; H.t = rnd(...A.ha) * 1.35; W.setHa(0); W.knob(0); X.step(.3, -.4, 5); once('gone', () => talk('발소리가 멀어진다. 이제 문을 풀어도 된다.')); } }
    else { W.knob(0); if (H.g <= 0) return dead('ha'); }
  }
  // 가짜 노크
  S.fake -= dt; if (S.fake <= 0 && H.at !== 3) { S.fake = 1e9; S.fakeOn = 1; X.knock(3); talk('문 좀 열어 봐. 나 카드 두고 왔어.', '하선배'); }
  // 한도윤
  if (D.st < 3) { const w = view === 3; if (!w) D.t -= dt * (S.pc && S.tab === 'send' ? 1.45 : 1); if (D.t <= 0) { D.st++; D.t = rnd(...A.dy) * .8; W.setDo(D.st); X.cloth(); if (D.st === 1) once('up', () => { X.type(5); }); if (D.st === 3) { D.g = 6.8 - S.act * .4; D.h = 0; X.him(); once('him', () => talk('바로 뒤에서 숨소리가 난다.')); } } }
  else { if (S.hold && !S.pc) { D.h += dt; if (D.h > 3) { D.st = 0; D.t = rnd(...A.dy) * 1.3; W.setDo(0); X.cloth(); once('back', () => talk('숨소리가 사라졌다. PC 3 의자가 삐걱거린다.')); } } else { D.g -= dt; if (D.g <= 0) return dead('do'); } W.dim = Math.random() < .2 ? .35 : 1; }
  if (D.st !== 3) W.dim = 1;
  if (S.up >= A.to) { S.up = A.to; return next(); }
}
function frame(now) {
  requestAnimationFrame(frame); if (document.hidden) { last = now; return; }
  const dt = Math.min(.05, (now - last) / 1000 || 0); last = now;
  if (S && mode === 'play') { for (let i = 0; i < spd && mode === 'play'; i++) tick(dt); hud(); }
  if (mode === 'esc') E.tick(dt * spd);
  const h = S && mode === 'play' && S.hold; G.classList.toggle('hold', !!h);
  W.near = mode === 'play' && S.pc; if (mode === 'play') W.monOn = !S.hold && !S.fin; if (mode === 'esc') { W.near = false; W.monOn = true; } if (mode === 'play') W.lampFix = 0; W.lamp = W.lampFix || (S && S.lamp ? 1 : 0);
  if (mode === 'play') {
    if (view < 0 && S.dy.st === 3 && !S.pc) { const k = S.hold ? clamp(1 - S.dy.h / 3, 0, 1) : clamp(1 - S.dy.g / 7, .15, 1); W.peek(k); } else if (S.dy.st === 3) W.setDo(3);
    if (S.fin) { /* 카메라는 finale()이 움직여요 */ } else if (!S.pc) { W.look.p.set(0, 1.4, .62); W.look.t.set(0, 1.12, -3); } else { W.look.p.set(0, 1.15, .1); W.look.t.set(0, 1.0, -1); }
    W.me.visible = view === 3;
  }
  noise(); W.draw(view, dt, view >= 0 ? hole() : null);
}

/* ---------- 조작 ---------- */
function release() { if (!S || !S.hold) return; S.hold = false; X.exh(); if (S.was && mode === 'play' && !S.fin) setPc(true, 1); S.was = false; }
function holdOn() { if (mode !== 'play' || S.hold || S.lung < 8) return; S.hold = true; S.was = S.pc; X.inh(); if (S.pc) setPc(false, 1); if (S.lamp) lampOn(false); }
function lampOn(on) { if (!S || S.lamp === on) return; S.lamp = on; X.click(); $('#lamp').classList.toggle('on', on); if (on && S.fakeOn && S.ha.at !== 3) { S.fakeOn = 0; X.low(); talk('복도에는 아무도 없다.'); } }
const play = () => mode === 'play' && !S.fin;
$('#bp').onclick = () => play() && !S.hold && setPc(!S.pc);
$('#bl').onclick = () => play() && setLock(!S.lock);
$('#bh').addEventListener('pointerdown', (e) => { e.preventDefault(); A0(); holdOn(); }); $('#bh').addEventListener('contextmenu', (e) => e.preventDefault());
$('#lamp').addEventListener('pointerdown', (e) => { e.preventDefault(); if (play() && !S.hold) lampOn(true); }); $('#lamp').addEventListener('contextmenu', (e) => e.preventDefault());
for (const k of ['pointerup', 'pointercancel', 'blur']) addEventListener(k, () => { release(); lampOn(false); });
$('#tabs').onclick = (e) => { const b = e.target.closest('button'); if (b && play()) { S.tab = b.dataset.t; X.click(); ui(); } };
ROOMS.forEach((r, i) => { const b = el('button', '', r); b.onclick = () => { if (!play()) return; S.cam = i; X.click(); nz(.12, 3000, .6, .1, 0, 'highpass'); ui(); }; $('#cams').append(b); });
$('#mute').onclick = () => { snd = !snd; if (!snd) { hum(false); ac?.suspend(); } else hum(mode === 'play'); $('#mute').textContent = snd ? '소리 끄기' : '소리 켜기'; };
addEventListener('keydown', (e) => { if (e.repeat || mode !== 'play') return; const k = e.key.toLowerCase(); if (k === ' ' || k === 'shift') { e.preventDefault(); holdOn(); } else if (play()) { if (k === 'e') setPc(!S.pc); if (k === 'q') setLock(!S.lock); if (k === 'f') lampOn(true); if (k === 'tab') { e.preventDefault(); S.tab = S.tab === 'send' ? 'cctv' : 'send'; ui(); } if ('1234'.includes(k)) { S.tab = 'cctv'; S.cam = k - 1; setPc(true); ui(); } } });
addEventListener('keyup', (e) => { const k = e.key.toLowerCase(); if (k === ' ' || k === 'shift') release(); if (k === 'f') lampOn(false); });

/* ---------- 장면 ---------- */
const wait = (ms) => { const r = run; return new Promise((y, n) => setTimeout(() => (r === run ? y() : n('stop')), ms / spd)); };
const fade = async (on) => { $('#fl').style.opacity = on ? 1 : 0; await wait(520); };
async function say(t, ms) { const s = $('#say'); s.hidden = false; let p = s.querySelector('p'); if (!p) { p = el('p'); s.prepend(p); } p.textContent = t; await wait(ms || 1100 + t.length * 66); }
function ask(o) { return new Promise((y) => { const s = $('#say'); s.hidden = false; const bs = o.map((t, i) => { const b = el('button', 'b' + (i ? ' w' : ''), t); b.onclick = () => { X.click(); bs.forEach((z) => z.remove()); y(i); }; return b; }); s.append(...bs); }); }
const shut = () => { $('#say').textContent = ''; $('#say').hidden = true; };
function scene() { mode = 'scene'; G.classList.remove('play', 'pc', 'hold', 'esc'); $('#hud').hidden = true; $('#talk').textContent = ''; view = -1; $('#cv').classList.remove('cam'); $('#noise').hidden = true; if (S) { S.hold = S.lamp = false; } $('#lamp').classList.remove('on'); W.me.visible = false; }

async function begin(n, skip) {
  run++; S = fresh(n); $('#cover').hidden = true; hum(true); scene(); reset();
  try {
    if (!skip) {
      await fade(false);
      if (n === 0) { await say('새벽 3시 14분. 책상 밑에서 눈을 떴다.', 2800); await say('건물은 정전이다. 비상 전력으로 이 PC만 켜진다.', 3000); await say('USB는 이 PC에서만 열린다. 원본을 연구윤리위원회에 보내자.', 3400); }
      if (n === 1) { X.type(16); await say('뒤에서 타자 소리가 난다.', 2400); await say('PC 3은 6년째 아무도 안 쓰는 자리다.', 2800); }
      if (n === 2) { X.relay(); await say(has('thesis') ? 'v47 파일이 저절로 전송 목록 맨 위로 올라갔다.' : '전송 목록에 넣은 적 없는 파일이 있다.', 2600); await say('학위논문_최종_v47.zip. 작성자 한도윤.', 2800); }
      await say(ACTS[n].tip[0], 3000); await say(ACTS[n].tip[1], 3400);
    }
    shut(); mode = 'play'; G.classList.add('play'); $('#hud').hidden = false; $('#time').textContent = '';
    if (n === 0 && has('receipt')) talk('영수증 이야기를 꺼내자 하선배가 문 앞에서 더 망설인다.');
    if (n === 0) setTimeout(() => mode === 'play' && S.act === 0 && talk('너 아직 랩실이지? 문 연 기록 다 떠.', '하선배'), 6000);
    if (n === 1) setTimeout(() => mode === 'play' && S.act === 1 && talk('거기 너 말고 누구 또 있어? CCTV에 둘로 보여.', '하선배'), 7000);
    setPc(true, 1); ui(); hud();
  } catch (e) { if (e !== 'stop') throw e; }
}
function reset() { W.free = null; W.room = W.alarm = 0; W.monOn = true; W.lampFix = 0; W.setHa(0); W.setDo(ACTS[S.act].dy || S.act ? 0 : -1); W.lock(false); W.knob(0); W.top = 0; W.dim = 1; W.door.rotation.y = 0; W.look.yaw = 0; W.look.p.set(0, 1.36, .62); W.look.t.set(0, 1.26, -3); W.L.em.intensity = 1.1; W.L.pc3.color.set(0x6fa0e0); }
async function next() {
  if (S.act === 2) return startFinale();
  const n = S.act + 1; World.write({ sur: { ...sur(), act: Math.max(sur().act, n) } }); X.ok(); scene();
  try { await fade(true); await wait(500); begin(n); } catch {}
}
const DEAD = {
  ha: ['공동저자', '하선배가 USB를 뽑아 갔다. 다음 달 논문에 내 이름이 두 번째로 올라갔다. 축하 인사를 많이 받았다.', '문 앞까지 오면 6초쯤 여유가 있어요. 그때만 잠그면 전력을 아낄 수 있어요.'],
  do: ['야간 관찰 일지', '프린터가 혼자 돌아간다. ‘대상: 학부연구생. 숨소리로 찾았다.’ 그날부터 PC 3 옆에 의자가 하나 더 있다.', '숨소리가 들리면 PC부터 내려가요. 3초쯤 참으면 돌아가요.'],
  pw: ['정전', '모니터가 꺼졌다. 문이 저절로 풀렸다. 발소리 두 개가 동시에 들어왔다.', '문은 사람이 앞에 있을 때만 잠그고, 복도등은 짧게 비추세요.'],
};
async function dead(k) {
  const act = S.act, fin = !!S.fin; scene(); run++; $('#fl').style.opacity = 0;
  try {
    if (k === 'ha') { X.knob(); W.setHa(3); W.setDo(-1); W.ha.position.set(.12, 0, -1.25); W.ha.rotation.y = Math.PI; W.look.t.set(0, 1.5, -3); W.door.rotation.y = 1.5; W.monOn = false; W.lampFix = 1; W.top = .035; W.look.shake = calm ? 0 : .06; X.boo(); await wait(1700); }
    if (k === 'do') { W.setHa(-1); W.setDo(1); W.doT.position.set(.02, -.17, calm ? -.5 : -.02); W.doT.rotation.y = Math.PI; W.doT.head.rotation.set(-.1, 0, .3); W.look.p.set(0, 1.4, .62); W.look.t.set(0, 1.42, -3); W.top = .05; W.look.shake = calm ? 0 : .09; X.boo(); await wait(1500); }
    if (k === 'pw') { X.die(); W.monOn = false; W.L.em.intensity = 0; hum(false); await wait(1900); X.step(.4, 0, 5); await wait(2200); }
    await fade(true); hum(false); X.low(); cover(DEAD[k][0], DEAD[k][1], DEAD[k][2], [[fin ? '마지막 고비부터' : `${ACTS[act].name}부터 다시`, () => (fin ? retryFin() : begin(act, 1))], ['처음 화면', title]]); $('#fl').style.opacity = 0;
  } catch {}
}

/* ---------- 마지막 고비: 걸으면 숨 쉬고, 멈추면 참는다 ---------- */
async function startFinale() {
  scene(); World.write({ sur: { ...sur(), act: 2 } });
  try { X.ok(); await say('100%. 전송이 끝났다.', 2400); X.die(); hum(false); W.monOn = false; W.L.em.intensity = .35; await say('비상 전력이 꺼졌다. 문 잠금도 풀렸다.', 2800); X.keys(); await say('하선배가 들어온다. 책상 밑으로 숨었다.', 2600); await say('걷는 동안 숨을 쉬고, 멈추면 참자.', 2800); finPlay(); } catch {}
}
function retryFin() { run++; S = fresh(2); S.up = 100; $('#cover').hidden = true; scene(); reset(); finPlay(); }
function finPlay() { shut(); S.up = 100; S.lung = 100; S.pc = false; S.fin = { n: 0, walk: true, t: 3, miss: 0 }; mode = 'play'; G.classList.add('play'); ui(); $('#bp').disabled = $('#bl').disabled = true; $('#lamp').style.display = 'none'; W.setDo(-1); W.L.em.intensity = .5; W.door.rotation.y = 1.5; W.look.p.set(0, .55, .3); finPose(); X.step(.45, 0, 6); }
const FP = [[0, -2.4, Math.PI], [-1.5, -1.0, Math.PI - .7], [1.5, -1.2, Math.PI + .8], [.35, -1.05, Math.PI], [0, -.95, Math.PI]];
function finPose() { const [x, z, r] = FP[S.fin.n]; W.setHa(3); W.ha.position.set(x, 0, z); W.ha.rotation.y = r; }
function finale(dt) {
  const F = S.fin; F.t -= dt; const tx = FP[F.n]; W.look.p.set(0, 1.02, .5); W.look.t.set(tx[0] * .85, 1.2, tx[1] - .3);
  if (F.walk) { if (F.t <= 0) { F.walk = false; F.t = 3.4; F.miss = 0; X.cloth(); talk(['멈췄다.', '멈췄다. 듣고 있다.', '또 멈췄다.', '바로 앞이다.', ''][F.n]); W.ha.head.rotation.x = .25; } return; }
  if (!S.hold) { F.miss += dt; if (F.miss > 1.15) return dead('ha'); }
  if (F.t <= 0) { F.n++; if (F.n > 3) return void ending(); F.walk = true; F.t = [0, 3.1, 2.8, 2.6][F.n]; X.step(.45, [0, -.7, .7, 0][F.n], 6); finPose(); once('walk' + F.n, () => F.n === 1 && talk('다시 걷는다. 숨을 쉬자.')); }
}
async function ending() {
  scene(); W.monOn = false; W.door.rotation.y = 1.5; $('#bp').disabled = $('#bl').disabled = false; $('#lamp').style.display = '';
  try {
    W.look.p.set(0, 1.3, .5); W.L.pc3.color.set(0xbfe0ff); X.relay(); X.type(8); await say('뒤에서 PC 3이 저절로 켜졌다.', 2700); W.setDo(1); W.look.t.set(0, 1.3, -3); W.lampFix = .55; W.doT.position.set(-.2, 0, -2.75); W.doT.rotation.y = Math.PI; W.ha.position.set(.75, 0, -1.35); W.ha.rotation.y = .5; W.top = .02; X.low(); await say('하선배가 고개를 들었다. “…도윤이 형?”', 3200);
    X.step(.5, 0, 8); X.keys(); W.setHa(-1); await say('하선배는 6년 전 그 논문을 자기 이름으로 냈다. 뛰쳐나가는 소리가 났다.', 4300); await say('PC 3 화면에 출입 기록이 떠 있다.', 2600);
    const t = el('table', 'log'); t.innerHTML = '<thead><tr><th>이름</th><th>입실</th><th>퇴실</th></tr></thead><tbody><tr><td>한도윤</td><td>6년 전 03:14</td><td class="x">없음</td></tr><tr><td>나</td><td>오늘 02:50</td><td class="x">없음</td></tr></tbody>'; $('#say').prepend(t);
    $('#say p').textContent = '어떻게 할까?';
    const i = await ask(['한도윤 선배도 퇴실 처리한다', '나만 퇴실한다', ...(has('thesis') ? ['PC 3에서 찾은 논문을 원저자 이름으로 보낸다'] : [])]); t.remove();
    if (i === 0) { $('#say p').textContent = '퇴실 사유를 고르세요.'; const j = await ask(['졸업', '제적', '자퇴']); if (j) return fin('out'); return fin('grad'); }
    fin(i === 1 ? 'one' : 'author');
  } catch {}
}
const END = {
  grad: ['퇴실 2명', '‘퇴실 06:00, 한도윤, 사유 졸업.’ PC 3이 꺼졌다. 프린터에서 종이가 한 장 나왔다. ‘고맙습니다. 후배님은 제때 퇴근하세요.’ 창밖이 밝았다.'],
  author: ['원저자 한도윤', '철회 공지가 떴고, 석 달 뒤 정정 논문이 나왔다. 1저자 한도윤. 감사의 글 마지막 줄에 내 이름이 있었다. PC 3은 아직 켜져 있지만, 이제 타자 소리는 나지 않는다.'],
  one: ['재실 1명', '제보는 접수됐고 하선배는 랩을 떠났다. 출입 기록에는 아직 ‘재실 1명’이 남아 있다. 월요일 새벽 3시 14분, 메일이 왔다. ‘자네 지금 랩실인가?’'],
  out: ['반려', '화면에 빨간 글씨가 떴다. ‘본인 확인이 필요합니다.’ 뒤에서 의자가 끌렸다. 다음 날 출입 기록에는 재실 2명이라고 적혀 있었다.'],
};
async function fin(k) {
  const s = sur(); World.write({ sur: { ...s, act: 2, ends: [...new Set([...s.ends, k])] } }); shut(); k === 'grad' || k === 'author' ? X.ok() : X.low();
  W.setDo(k === 'out' ? 2 : -1); if (k !== 'out') { W.look.p.set(0, 1.45, .7); W.look.t.set(0, .75, -3); W.lampFix = 1; W.top = k === 'one' ? .12 : .75; } await wait(900).catch(() => {});
  cover(END[k][0], END[k][1], count() + (has('thesis') ? '' : ' 1부에서 PC 3을 열면 다른 결말이 하나 더 있어요.'), [['마지막 선택으로', () => { run++; $('#cover').hidden = true; S = fresh(2); reset(); ending(); }], ['처음 화면', title]]);
}
/* 1부에서 끝나는 결말 */
const EARLY = {
  guard: ['시말서', '경비 아저씨가 문을 열어 줬다. 월요일까지 야간 잔류 사유서를 다섯 장 쓰기로 했다. 뒤돌아보니 PC 3이 켜져 있었다.'],
  deal: ['공동 2저자', '초기화를 승인했다. 다음 달 논문에 내 이름이 두 번째로 실렸다. 그날부터 새벽 3시 14분마다 메일이 온다. ‘원본은 어디 있나요?’'],
  wipe: ['초기화 완료', '서버가 비었다. 월요일 아침, 마지막까지 랩실에 있던 사람은 나뿐이었다. 모든 책임이 내 이름 옆에 적혔다.'],
};
const count = () => `일곱 결말 중 ${sur().ends.length}개를 봤어요.`;
async function early(k) { const s = sur(); World.write({ sur: { ...s, ends: [...new Set([...s.ends, k])] } }); run++; scene(); X.low(); try { await fade(true); cover(EARLY[k][0], EARLY[k][1], count(), [['그 직전으로', () => part1(true)], ['처음 화면', title]]); $('#fl').style.opacity = 0; } catch {} }

/* ---------- 1부와 2부를 잇는 곳 ---------- */
async function part1(resume) {
  run++; if (!resume) World.write({ esc: {}, sur: { ...sur(), act: 0 } }); $('#cover').hidden = true; S = null; scene(); S = fresh(0); reset(); W.setHa(-1); W.setDo(-1); W.room = 1; hum(true); A0();
  try {
    if (!resume) { await fade(false); await say('금요일 밤 11시. 퇴근하려는데 랩실 문이 밖에서 잠겼다.', 3000); await say('출입카드도 안에서 잃어버렸다. 하선배는 회식 중이라며 카톡만 한다.', 3600); }
    shut(); $('#fl').style.opacity = 0; mode = 'esc'; E.start(resume);
  } catch {}
}
/* 문을 열었더니 하선배가 서 있다 → 정전 → 2부 */
async function bridge() {
  E.stop(); run++; scene(); World.write({ esc: { ...esc(), done: true } });
  try {
    X.lock(); W.free = null; W.look.p.set(0, 1.4, .5); W.look.t.set(0, 1.3, -3); W.room = .5; await say('문이 열렸다.', 1500);
    W.setHa(3); W.door.rotation.y = 1.5; W.alarm = 0; W.room = 0; W.lampFix = 1; X.boo(); W.look.shake = calm ? 0 : .05; await say('복도에 하선배가 서 있다.', 2400);
    await say('“회식? 아까 끝났지. 가방 좀 볼까?”', 3000); W.door.rotation.y = 0; X.lock(); W.look.shake = calm ? 0 : .03; await say('문을 닫고 온 힘으로 막았다.', 2200);
    W.lampFix = 0; W.monOn = false; W.L.em.intensity = 0; X.die(); hum(false); await say('그때 건물 전체가 꺼졌다.', 2600); X.step(.3, -.5, 6); await say('발소리가 배전실 쪽으로 멀어진다. 책상 밑에 숨었다.', 3200); await fade(true); await wait(900); begin(0);
  } catch {}
}

/* ---------- 표지 ---------- */
function cover(h, t, sub, bs) {
  mode = 'title'; shut(); const C = $('#cover'); C.hidden = false; C.textContent = ''; const c = el('div', 'c'); c.append(el('h1', '', h), el('p', '', t), el('p', 'dim', sub));
  bs.forEach(([x, f], i) => { const b = el('button', 'b' + (i ? ' w' : ''), x); b.onclick = () => { A0(); f(); }; c.append(b); });
  C.append(c); C.scrollTop = 1e6;
}
function title() {
  run++; E?.stop(); hum(false); S = fresh(0); scene(); reset(); W.setHa(3); W.setDo(-1); W.lampFix = .8; W.look.t.set(0, .55, -3); $('#fl').style.opacity = 0; $('#bp').disabled = $('#bl').disabled = false; $('#lamp').style.display = '';
  const e = esc(), s = sur(), mid = e.inv?.length && !e.done; cover('랩실에 누구 있나', '금요일 밤, 잠긴 랩실에서 증거를 찾고 새벽 6시까지 버티세요.', '', []);
  const c = $('#cover .c'); c.lastChild.remove();
  const u = el('ul'); [['1부 밤 11시', '랩실을 뒤져 퍼즐을 풀고 증거를 모아요.'], ['2부 새벽 3시', 'CCTV, 비상 전력, 숨 참기로 두 사람을 피해요.']].forEach(([a, b]) => { const l = el('li'); l.append(el('b', '', a), el('span', '', b)); u.append(l); }); c.append(u);
  const add = (t, f, w, to = c) => { const b = el('button', w ? 'b w' : 'b', t); b.onclick = () => { A0(); f(); }; to.append(b); };
  if (e.done) add(`이어서 하기: 2부 ${ACTS[s.act].name}`, () => begin(s.act)); else if (mid) add('이어서 하기: 1부', () => part1(true)); else add('시작하기', () => part1(false));
  const two = el('div', 'two'); if (e.done) add('2부 처음부터', () => begin(0), 1, two); if (e.done || mid) { add('1부부터 새로', () => part1(false), 1, two); if (!e.done) two.style.gridTemplateColumns = '1fr'; c.append(two); }
  c.append(el('p', 'dim', `20분쯤 걸리고 중간에 저장돼요. 큰 소리와 갑자기 놀라는 장면이 있어요. ${s.ends.length ? count() + ' ' : ''}지어낸 이야기입니다.`)); $('#cover').scrollTop = 1e6;
}

/* ---------- 시작 ---------- */
try {
  W = makeWorld($('#cv'));
  E = makeEscape({ W, X, tn, nz, el, $, talk, World, esc, calm, early, bridge });
  const fit = () => { const r = G.getBoundingClientRect(); W.R.setPixelRatio(Math.min(devicePixelRatio, 1.6)); W.resize(r.width, r.height); };
  new ResizeObserver(fit).observe(G); fit(); title(); requestAnimationFrame(frame);
} catch (e) { console.error(e); $('#cover p').textContent = '이 브라우저에서는 3D 화면을 열 수 없어요. 크롬이나 사파리 최신 버전으로 열어 주세요.'; }
addEventListener('visibilitychange', () => { if (document.hidden) { release(); lampOn(false); E?.letGo(); ac?.suspend(); } else if (snd) ac?.resume(); });
