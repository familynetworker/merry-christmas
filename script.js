'use strict';
const $ = s => document.querySelector(s);
const rnd = (a, b) => a + Math.random() * (b - a);
const pick = a => a[Math.floor(Math.random() * a.length)];
const sleep = ms => new Promise(r => setTimeout(r, ms));
let calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- the cast ---------- */
function santa(cls = '') {
  const leg = (c, x, boot) => `<g class="${c}"><path d="M${x - 17} 188h34v40h-34z" fill="#c81e1e"/><path d="M${x - 20} 222h40v13h-40z" fill="#fff"/>${boot
    ? `<path d="M${x - 15} 235h30v14q14 2 14 14h-44z" fill="#1d1d22"/>`
    : `<path d="M${x - 14} 235h28v16q16 2 16 13h-44z" fill="#fff"/><path d="M${x - 14} 239h28v5h-28zM${x - 14} 249h29v5h-29z" fill="#d8241f"/><circle cx="${x + 30}" cy="258" r="7" fill="#f3b48f"/>`}</g>`;
  const arm = (c, x, s) => `<g class="${c}"><path d="M${x} 130q${s * 34} 12 ${s * 36} 46" fill="none" stroke="#c81e1e" stroke-width="26" stroke-linecap="round"/><path d="M${x + s * 22} 172h${s * 28}" stroke="#fff" stroke-width="13" stroke-linecap="round"/><circle cx="${x + s * 37}" cy="189" r="13" fill="#2c7a3f"/></g>`;
  return `<svg class="santa ${cls}" viewBox="0 0 200 268">${leg('lL', 78, 1)}${leg('lR', 122, 0)}${arm('aL', 60, -1)}${arm('aR', 140, 1)}
  <g class="bel"><ellipse cx="100" cy="164" rx="62" ry="54" fill="#d8241f"/><path d="M92 112h16v106h-16z" fill="#fff"/><path d="M39 168q61 18 122 0v16q-61 19-122 0z" fill="#1d1d22"/><rect x="84" y="171" width="32" height="25" rx="4" fill="none" stroke="#f6c945" stroke-width="6"/></g>
  <g class="hd"><circle cx="100" cy="80" r="37" fill="#f7c3a0"/><path d="M60 78q-6 64 40 72q46-8 40-72q-8 16-22 14q-18-8-36 0q-14 2-22-14z" fill="#fff"/>
  <circle cx="86" cy="72" r="9" fill="#fff"/><circle cx="114" cy="72" r="9" fill="#fff"/><circle cx="88" cy="73" r="4" fill="#222"/><circle cx="112" cy="73" r="4" fill="#222"/>
  <path d="M74 60q10-9 20-2M106 58q10-7 20 2" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none"/>
  <circle cx="74" cy="87" r="7" fill="#f08a7a" opacity=".7"/><circle cx="126" cy="87" r="7" fill="#f08a7a" opacity=".7"/><circle cx="100" cy="85" r="9" fill="#ee6f5d"/>
  <path d="M100 95q-16-5-28 6q14 9 28 0q14 9 28 0q-12-11-28-6z" fill="#eef3f8"/><ellipse class="mo" cx="100" cy="113" rx="10" ry="9" fill="#6d1616"/><path d="M93 117q7-6 14 0q-7 6-14 0z" fill="#ef7a7a"/>
  <path d="M62 52q4-46 48-44q34 4 46 40q-18-12-30-10l8 14z" fill="#d8241f"/><circle class="pom" cx="156" cy="50" r="12" fill="#fff"/><rect x="56" y="44" width="88" height="17" rx="8.5" fill="#fff"/></g></svg>`;
}
function deer(cls = '', cookie = false) {
  const leg = (c, x) => `<g class="${c}"><path d="M${x} 140v56" stroke="#8a5a34" stroke-width="15" stroke-linecap="round"/><path d="M${x} 194v10" stroke="#33231a" stroke-width="16"/></g>`;
  return `<svg class="deer ${cls}" viewBox="0 0 270 215">${leg('fl', 104)}${leg('bl', 208)}
  <ellipse cx="156" cy="124" rx="76" ry="42" fill="#a06a3e"/><ellipse cx="160" cy="142" rx="52" ry="20" fill="#d9b48c"/><path d="M226 104q24-12 22 12q-12 12-24 4z" fill="#f1e2cf"/>
  ${leg('fl x', 126)}${leg('bl x', 190)}
  <path d="M112 128L74 78" stroke="#a06a3e" stroke-width="38" stroke-linecap="round"/><path d="M80 118l42-28" stroke="#2c8a4a" stroke-width="15" stroke-linecap="round"/>
  <g class="hd"><path d="M80 44q-14-16-8-38M75 26q-14 0-20-14M96 44q18-12 18-38M108 26q14 0 20-12" fill="none" stroke="#6d4a2c" stroke-width="7" stroke-linecap="round"/>
  <path d="M104 52q24-12 28 4q-14 12-28 6z" fill="#a06a3e"/><ellipse cx="72" cy="68" rx="37" ry="27" fill="#a06a3e"/><ellipse cx="44" cy="78" rx="25" ry="19" fill="#d9b48c"/>
  <circle cx="72" cy="56" r="10" fill="#fff"/><circle cx="69" cy="57" r="5" fill="#222"/><path d="M60 46l22 4" stroke="#6d4a2c" stroke-width="5" stroke-linecap="round"/>
  <circle cx="24" cy="70" r="11" fill="#ff2f2f"/><circle cx="20" cy="66" r="3" fill="#fff"/><path d="M28 88q14 10 32 2" stroke="#5d3a20" stroke-width="4" fill="none" stroke-linecap="round"/>
  ${cookie ? '<g><circle cx="24" cy="96" r="17" fill="#d79a4d"/><circle cx="18" cy="91" r="3.5" fill="#4a2710"/><circle cx="29" cy="93" r="3.5" fill="#4a2710"/><circle cx="23" cy="103" r="3.5" fill="#4a2710"/></g>' : ''}</g></svg>`;
}
const sled = `<svg viewBox="0 0 170 110" style="width:150px;margin-left:-8px"><path d="M18 22q10 48 44 46h64q30-4 26-48q14 10 10 34q-4 36-40 38H54Q18 88 18 22z" fill="#d8241f" stroke="#f6c945" stroke-width="5"/><path d="M12 104h124q26 0 26-18M52 90v14M116 90v14" fill="none" stroke="#f6c945" stroke-width="6" stroke-linecap="round"/><circle cx="92" cy="22" r="26" fill="#2c7a3f"/><rect x="56" y="14" width="26" height="34" fill="#7a3fb0"/></svg>`;

/* ---------- set dressing ---------- */
const TITLE = 'MERRY CHRISTMAS';
$('#title').innerHTML = [...TITLE].map((c, i) => c === ' ' ? '<span class="sp" aria-hidden="true"></span>' : `<span aria-hidden="true" style="--i:${i}">${c}</span>`).join('');
$('#stars').innerHTML = Array.from({ length: 80 }, () => `<i style="left:${rnd(0, 100)}%;top:${rnd(0, 60)}%;animation-delay:-${rnd(0, 6)}s"></i>`).join('');
$('#pines').innerHTML = Array.from({ length: 26 }, (_, i) => { const x = i * 64 + rnd(-18, 18), h = rnd(60, 120), y = 300; return `<path d="M${x} ${y - h}l${h * .32} ${h}h-${h * .64}z" fill="#174a3a"/><path d="M${x} ${y - h}l${h * .1} ${h * .3}q-${h * .1} ${h * .1}-${h * .2} 0z" fill="#fff"/>`; }).join('');
const cols = ['#ff4136', '#ffdc3c', '#3ddc5b', '#3fb4ff', '#ff6fe0'];
(function bulbs() {
  let h = ''; const nx = 16, ny = 8; let k = 0;
  const b = (x, y) => { h += `<i style="left:${x}%;top:${y}%;--c:${cols[k % 5]};--d:-${(k % 4) * .27}s"></i>`; k++; };
  for (let i = 0; i <= nx; i++) b(2 + 96 * i / nx, 97);
  for (let i = 1; i < ny; i++) { b(1.9, 6 + 91 * i / ny); b(98.1, 6 + 91 * i / ny); }
  $('#bulbs').innerHTML = h;
})();
document.querySelectorAll('.peek').forEach(p => p.innerHTML = santa('flail'));
$('#dancer').innerHTML = santa('dance');
$('#stuck').innerHTML = santa('flail');
$('#heist').innerHTML = deer('', true);

/* ---------- helpers ---------- */
const air = $('#air');
function add(html, css = {}, cls = '') { const d = document.createElement('div'); d.className = cls; d.innerHTML = html; Object.assign(d.style, css); air.append(d); return d; }
function fly(el, frames, opts) { const a = el.animate(frames, { fill: 'forwards', ...opts }); a.onfinish = () => el.remove(); return a; }
function bubble(text, x, y, ms = 1800) { const b = add(text, { left: Math.max(8, Math.min(x, innerWidth - 230)) + 'px', top: Math.max(8, y) + 'px' }, 'bubble'); setTimeout(() => b.remove(), ms); }
let toastT; function toast(t, ms = 2600) { $('#toast').textContent = t; $('#toast').classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => $('#toast').classList.remove('on'), ms); }
function pulse(el, cls, ms) { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); setTimeout(() => el.classList.remove(cls), ms); }
const shake = () => { if (!calm) pulse($('#world'), 'shake', 620); };
const whack = () => { if (!calm && !$('#hang').classList.contains('broken')) pulse($('#hang'), 'whack', 2400); };
function boom(text, x, y) { const b = add(text, { left: x + 'px', top: y + 'px' }, 'boom'); fly(b, [{ transform: 'translate(-50%,-50%) scale(0) rotate(-20deg)' }, { transform: 'translate(-50%,-50%) scale(1.15) rotate(6deg)', offset: .2 }, { transform: 'translate(-50%,-50%) scale(1) rotate(-4deg)', opacity: 1, offset: .75 }, { transform: 'translate(-50%,-50%) scale(1.3)', opacity: 0 }], { duration: 1300 }); }

/* ---------- noises (all homemade) ---------- */
let AC; const ac = () => { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); return AC; };
function tone(f0, f1, dur, type = 'sine', vol = .15, at = 0) { try { const c = ac(), o = c.createOscillator(), g = c.createGain(), t = c.currentTime + at; o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dur); o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur); } catch (e) { } }
const SOUNDS = ['boom', 'bonk', 'trombone', 'scratch', 'airhorn', 'splat', 'squeak', 'crunch', 'burp', 'scream', 'dundun', 'cannon', 'boing', 'snow', 'goat', 'choir'];
const raw = {}, buf = {}; let muted = false, master;
SOUNDS.forEach(n => raw[n] = fetch(`sounds/${n}.mp3`).then(r => r.ok ? r.arrayBuffer() : null).catch(() => null));
/* Browsers only allow sound after a tap, so everything is unlocked on the first one. */
async function unlock() { const c = ac(); if (master) return; master = c.createGain(); const l = c.createDynamicsCompressor(); master.connect(l).connect(c.destination); for (const n of SOUNDS) raw[n].then(b => b && c.decodeAudioData(b).then(d => buf[n] = d).catch(() => { })); }
addEventListener('pointerdown', unlock, { capture: true }); addEventListener('keydown', unlock, { capture: true });
function snd(n, vol = 1, wob = .06, at = 0) {
  if (muted || calm || !master || !buf[n]) return; const c = ac(), o = c.createBufferSource(), g = c.createGain();
  o.buffer = buf[n]; o.playbackRate.value = 1 + rnd(-wob, wob); g.gain.value = vol * ($('#vid').paused ? 1 : .45); o.connect(g).connect(master); o.start(c.currentTime + at);
}
$('#btnMute').onclick = e => { muted = !muted; if (master) master.gain.value = muted ? 0 : 1; e.target.textContent = muted ? '🔇 Sounds: off' : '🔊 Sounds: on'; e.target.setAttribute('aria-pressed', !muted); };
const N = { C: 523, D: 587, E: 659, F: 698, G: 784, g: 392 };
const TUNE = 'E1 E1 E2 E1 E1 E2 E1 G1 C1.5 D.5 E4 F1 F1 F1.5 F.5 F1 E1 E1 E.5 E.5 E1 D1 D1 E1 D2 G2 E1 E1 E2 E1 E1 E2 E1 G1 C1.5 D.5 E4 F1 F1 F1.5 F.5 F1 E1 E1 E.5 E.5 G1 G1 F1 D1 C4'.split(' ');
let music = false, mi = 0, mt;
function tick() { if (!music) return; const n = TUNE[mi++ % TUNE.length], len = parseFloat(n.slice(1)) * .27; if ($('#vid').paused) { tone(N[n[0]], N[n[0]], len * .95 + .1, 'triangle', .11); tone(N[n[0]] * 2, N[n[0]] * 2, .12, 'sine', .04); } mt = setTimeout(tick, len * 1000); }
$('#btnMusic').onclick = e => { music = !music; e.target.textContent = '🎵 Music: ' + (music ? 'on' : 'off'); e.target.setAttribute('aria-pressed', music); clearTimeout(mt); mi = 0; if (music) tick(); };

/* ---------- snow that piles up ---------- */
const cv = $('#snow'), cx = cv.getContext('2d'); let W, H, flakes = [], pile = [], wind = 0, blizzard = 0;
const CW = 8, MAXP = 46;
function size() { const d = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; cx.setTransform(d, 0, 0, d, 0, 0); pile = Array.from({ length: Math.ceil(W / CW) + 2 }, (_, i) => pile[i] || 6); flakes = Array.from({ length: Math.min(230, W / 5) }, () => ({ x: rnd(0, W), y: rnd(0, H), r: rnd(1.2, 4.6), s: rnd(.6, 1.9), p: rnd(0, 7) })); }
addEventListener('resize', size); size();
const runners = new Set(); let last = 0;
function draw(t) {
  requestAnimationFrame(draw); if (calm || document.hidden) return;
  const dt = Math.min((t - last) / 16.7, 3); last = t;
  cx.clearRect(0, 0, W, H); wind += ((blizzard ? 13 : Math.sin(t / 4000) * .8) - wind) * .02 * dt;
  cx.fillStyle = '#fff'; cx.beginPath();
  for (const f of flakes) {
    f.y += f.s * (blizzard ? 2.6 : 1) * dt * f.r * .42; f.x += (wind * f.r * .3 + Math.sin(t / 900 + f.p) * .4) * dt;
    if (f.x > W + 5) f.x = -4; if (f.x < -5) f.x = W + 4;
    const c = Math.floor(f.x / CW);
    if (f.y > H - (pile[c] || 0)) { if (pile[c] < MAXP) pile[c] += f.r * .22; f.y = -6; f.x = rnd(0, W); }
    cx.moveTo(f.x + f.r, f.y); cx.arc(f.x, f.y, f.r, 0, 7);
  }
  cx.fill();
  for (const r of runners) { const b = r.getBoundingClientRect(), a = Math.floor(b.left / CW), z = Math.ceil(b.right / CW); for (let i = Math.max(0, a); i < z && i < pile.length; i++) pile[i] = Math.max(3, pile[i] - 2 * dt); }
  for (let i = 1; i < pile.length - 1; i++) pile[i] += ((pile[i - 1] + pile[i + 1]) / 2 - pile[i]) * .05;
  cx.beginPath(); cx.moveTo(0, H); pile.forEach((h, i) => cx.lineTo(i * CW, H - h)); cx.lineTo(W, H); cx.fill();
}
requestAnimationFrame(draw);

/* ---------- whack-a-Santa and snowballs ---------- */
let score = 0;
const OW = ['OW! That was my GOOD ear!', 'You’re on THE LIST.', 'Ho ho NO!', 'I know where you live.', 'Coal. Just coal for you.', 'My union will hear of this!', 'Mrs. Claus was right.', 'That’s a paddlin’.'];
const RANK = { 5: 'Rank up: Slightly Naughty', 10: 'Rank up: Professionally Naughty', 20: 'Rank up: Banned From The North Pole', 35: 'Rank up: You ARE The Grinch’s Life Coach' };
function bonk(p) {
  if (!p.classList.contains('up') || p.dataset.hit) return; p.dataset.hit = 1; snd('bonk', 1, .18); if (score % 5 === 4) snd('airhorn', .8, .03, .25); score++; $('#n').textContent = score;
  const b = p.getBoundingClientRect(); bubble(pick(OW), b.left, b.top - 30); pulse(p, 'bonked', 700); if (RANK[score]) toast(RANK[score]);
  setTimeout(() => { p.classList.remove('up'); delete p.dataset.hit; }, 720);
}
document.querySelectorAll('.peek').forEach(p => p.addEventListener('click', () => bonk(p)));
(async function peeks() {
  for (; ;) {
    await sleep(rnd(1100, 2600)); if (calm || document.hidden) continue;
    const vis = [...document.querySelectorAll('.peek')].filter(p => getComputedStyle(p).display !== 'none' && !p.classList.contains('up')); if (!vis.length) continue;
    const p = pick(vis); if (p.dataset.side === 'top') p.style.setProperty('--p', rnd(3, 76)); p.classList.add('up');
    setTimeout(() => { if (!p.dataset.hit) p.classList.remove('up'); }, rnd(1500, 2600));
  }
})();
addEventListener('pointerdown', e => {
  if (e.target.closest('#fam,#controls,#wrap,#again,#calm,.peek')) return;
  const x = e.clientX, y = e.clientY, ball = add('', { left: 0, top: 0, width: '26px', height: '26px', margin: '-13px', borderRadius: '50%', background: '#fff', boxShadow: 'inset -5px -5px 8px #a9c6e4' });
  const sx = innerWidth / 2 + rnd(-90, 90), sy = innerHeight + 30;
  fly(ball, [{ transform: `translate(${sx}px,${sy}px) scale(2.6)` }, { transform: `translate(${(sx + x) / 2}px,${Math.min(y, sy) - 60}px) scale(1.8)`, offset: .55 }, { transform: `translate(${x}px,${y}px) scale(1)` }], { duration: 330, easing: 'ease-out' }).finished.then(() => {
    snd('snow', .9, .15); const s = add('', { left: x + 'px', top: y + 'px' }, 'splat');
    fly(s, [{ transform: 'scale(.2)' }, { transform: 'scale(1.1)', offset: .06 }, { transform: 'scale(1)', opacity: 1, offset: .5 }, { transform: 'translateY(130px) scale(.75,1.4)', opacity: 0 }], { duration: 2300 });
    const f = $('#frame').getBoundingClientRect(); if (x > f.left && x < f.right && y > f.top && y < f.bottom) { whack(); snd('boing', .7, .15); }
  }).catch(() => { });
});

/* ---------- running gags, literally ---------- */
function cross(html, w, dur, bottom, rtl, say) {
  const el = add(html, { left: 0, bottom: bottom + 'px', width: w + 'px' }); runners.add(el);
  const a = `translateX(${-w - 60}px)`, b = `translateX(${innerWidth + 60}px)`, f = rtl ? '' : ' scaleX(-1)';
  fly(el, [{ transform: (rtl ? b : a) + f }, { transform: (rtl ? a : b) + f }], { duration: dur }).finished.finally(() => runners.delete(el));
  if (say) setTimeout(() => { const r = el.getBoundingClientRect(); if (el.isConnected) bubble(say, r.left, r.top - 34, 1500); }, dur * .45);
}
async function chase() {
  if (Math.random() < .5) snd('goat', .35, .2, 1.2);
  const rtl = Math.random() < .5, d = innerWidth < 700 ? 4200 : 6000;
  cross(santa('run'), 110, d, 4, rtl, pick(['IT’S MY COOKIE!', 'HE’S GOT A TASTE FOR RED!', 'NOT THE FACE!', 'I FED YOU YESTERDAY!']));
  await sleep(850); cross(deer('gallop'), 190, d, 2, rtl);
  await sleep(d + 700); if (Math.random() < .6) { cross(deer('gallop'), 190, d * .8, 2, !rtl, 'why is he chasing me'); await sleep(620); cross(santa('run'), 110, d * .8, 4, !rtl, 'GIVE IT BACK!'); }
}
function sleigh() {
  const el = add(`<div style="width:150px">${deer('gallop')}</div>${sled}<div style="width:84px;margin:0 0 -96px -34px;transform:rotate(38deg)">${santa('flail')}</div>`, { left: 0, top: rnd(20, 90) + 'px' }, 'sleigh');
  fly(el, [{ transform: `translate(${innerWidth + 60}px,60px) rotate(5deg)` }, { transform: `translate(${innerWidth * .5}px,-10px) rotate(-4deg)` }, { transform: 'translate(-560px,50px) rotate(6deg)' }], { duration: 7500 });
  setTimeout(() => { if (!el.isConnected) return; const r = el.getBoundingClientRect(); bubble(pick(['WHO IS DRIVING?!', 'I LEFT THE OVEN ON!', 'SLOW DOWN, KEVIN!']), r.left + 250, r.bottom + 60); snd('scream', .35, .2); }, 3300);
}
let eating = false;
async function eatLetter() {
  if (eating) return; eating = true;
  const l = pick([...document.querySelectorAll('#title span:not(.sp):not(.eaten)')]), r = l.getBoundingClientRect();
  if (r.bottom < 0) { eating = false; return; }
  const w = Math.max(130, r.height * 2.2), y = r.top + r.height / 2 - w * .31, el = add(deer(), { left: 0, top: y + 'px', width: w + 'px' });
  const at = `translateX(${r.right - w * .12}px)`, off = `translateX(${innerWidth + 40}px)`;
  try { await el.animate([{ transform: off }, { transform: at }], { duration: 1300, easing: 'ease-out', fill: 'forwards' }).finished; } catch (e) { }
  l.classList.add('eaten'); snd('crunch', .8); bubble('*CRONCH*', r.left, r.bottom + 6, 1100); await sleep(1300);
  snd('burp', .9, .15); bubble('buuurp', r.left, r.bottom + 6, 1000); fly(el, [{ transform: at }, { transform: off }], { duration: 1500, easing: 'ease-in' });
  await sleep(1500); l.classList.remove('eaten'); pulse(l, 'back', 700); eating = false;
}
/* Santa, meet screen. */
let firing = false;
async function cannon() {
  if (firing) return; firing = true; snd('dundun'); toast('3… 2… Santa did not consent to this…', 2300);
  const s = Math.min(150, innerWidth * .3), el = add(santa('flail'), { left: 0, top: 0, width: s + 'px' }), cx0 = innerWidth / 2 - s / 2;
  await sleep(1900); snd('cannon'); snd('scream', 1, .1, .2); shake(); puff(60, innerHeight - 40, 8);
  const flat = `translate(${cx0}px,${innerHeight * .3}px)`;
  const a = el.animate([{ transform: `translate(-40px,${innerHeight}px) rotate(0) scale(.5)` }, { transform: `translate(${innerWidth * .72}px,40px) rotate(560deg) scale(.4)`, offset: .55 }, { transform: `${flat} rotate(1080deg) scale(3)` }], { duration: 1700, easing: 'cubic-bezier(.3,.4,.7,1)', fill: 'forwards' });
  try { await a.finished; } catch (e) { } snd('splat'); snd('boom'); snd('squeak', .9, .05, .7); shake(); boom('SPLAT!', innerWidth / 2, innerHeight * .2);
  el.firstChild.classList.remove('flail');
  fly(el, [{ transform: `${flat} scale(3.5,2.5)` }, { transform: `${flat} scale(3.2,2.7)`, offset: .25 }, { transform: `translate(${cx0}px,${innerHeight * .62}px) scale(3.1,2.9) rotate(4deg)`, offset: .7 }, { transform: `translate(${cx0}px,${innerHeight + s * 3}px) scale(3) rotate(14deg)` }], { duration: 2900 });
  await sleep(1300); bubble('…I can see your browser history.', innerWidth / 2 - 110, innerHeight * .16, 1900); await sleep(1700); firing = false;
}

/* ---------- the video leaks into the page ---------- */
function puff(x, y, n = 16) { for (let i = 0; i < n; i++) { const r = rnd(90, 260), e = add('', { left: x - r / 2 + 'px', top: y - r / 2 + 'px', width: r + 'px', height: r + 'px' }, 'soot'); fly(e, [{ transform: 'scale(.2)', opacity: .95 }, { transform: `translate(${rnd(-1, 1) * innerWidth * .45}px,${rnd(-260, 120)}px) scale(1.7)`, opacity: 0 }], { duration: rnd(1300, 2600), easing: 'ease-out' }); } }
function coffee(x, y) {
  for (let i = 0; i < 34; i++) {
    const r = rnd(9, 36), e = add('', { left: x + 'px', top: y + 'px', width: r + 'px', height: r * 1.15 + 'px' }, 'drip'), dx = rnd(-1, 1) * innerWidth * .5, up = -rnd(120, 420);
    fly(e, [{ transform: 'scale(.3)' }, { transform: `translate(${dx * .6}px,${up}px) scale(1.2)`, offset: .25, easing: 'ease-in' }, { transform: `translate(${dx}px,${rnd(-60, 160)}px) scale(1)`, offset: .45 }, { transform: `translate(${dx}px,${innerHeight}px) scale(.7,2.4)` }], { duration: rnd(2300, 4600), easing: 'ease-out' });
  }
}
const vid = $('#vid'), mid = (fx, fy) => { const b = vid.getBoundingClientRect(); return [b.left + b.width * fx, b.top + b.height * fy]; };
const CUES = [
  [2.35, () => { const [x, y] = mid(.5, .55); shake(); whack(); puff(x, y); snd('boom', 1.8, 0); boom('AAACHOO!', innerWidth / 2, Math.max(110, y - 60)); }],
  [2.85, () => coffee(...mid(.33, .6))],
  [8.3, () => toast('Health inspector note: that is not a dipping sauce.')],
  [10.9, () => { $('#heist').animate([{ transform: 'translateX(120%)', opacity: 1 }, { transform: 'translateX(30%)', opacity: 1, offset: .2 }, { transform: 'translateX(34%) rotate(3deg)', opacity: 1, offset: .8 }, { transform: 'translateX(130%)', opacity: 1 }], { duration: 2600 }); const [x, y] = mid(.9, .2); bubble('mine now', x, y, 1900); }],
  [13.6, () => toast('Santa’s official statement: “Ho… ho… help.”')]
];
let next = 0;
vid.addEventListener('timeupdate', () => { while (next < CUES.length && vid.currentTime >= CUES[next][0]) { const c = CUES[next++]; if (!calm) c[1](); } });
vid.addEventListener('ended', () => { $('#again').hidden = false; $('#btnPause').hidden = true; snd('trombone'); if (!calm) rain(14); });
vid.addEventListener('error', () => toast('The video slipped on the ice. Try reloading.'));
function play() { next = 0; vid.currentTime = 0; $('#again').hidden = true; $('#btnPause').hidden = false; $('#btnPause').textContent = '⏸ Pause video'; vid.play().catch(() => toast('Tap the picture again to play.')); }
$('#wrap').onclick = () => { $('#wrap').classList.add('open'); setTimeout(() => $('#wrap').hidden = true, 900); play(); };
$('#replay').onclick = play;
$('#btnPause').onclick = e => { if (vid.paused) { vid.play(); e.target.textContent = '⏸ Pause video'; } else { vid.pause(); e.target.textContent = '▶ Resume video'; } };

/* ---------- the button you were told not to press ---------- */
function rain(n) { for (let i = 0; i < n; i++) setTimeout(() => { const w = rnd(50, 120), x = rnd(0, innerWidth - w), e = add(santa('flail'), { left: x + 'px', top: 0, width: w + 'px' }); fly(e, [{ transform: 'translateY(-260px)' }, { transform: `translateY(${innerHeight - w * 1.2}px) rotate(${rnd(-300, 300)}deg)`, offset: .6, easing: 'ease-out' }, { transform: `translateY(${innerHeight - w * 3}px) rotate(${rnd(-300, 300)}deg)`, offset: .78, easing: 'ease-in' }, { transform: `translateY(${innerHeight + 260}px)` }], { duration: rnd(1900, 3000), easing: 'ease-in' }); }, i * 110); }
const CHAOS = [
  ['🚨 I SAID DON’T', () => { $('#world').classList.add('flip'); snd('scratch'); snd('boom', 1, 0, .5); toast('Congratulations. You broke gravity.'); setTimeout(() => $('#world').classList.remove('flip'), 3200); }],
  ['🚨 SERIOUSLY, STOP', () => { toast('It’s raining men. Specifically, one man. Repeatedly.'); for (let i = 0; i < 4; i++) snd('scream', .7, .3, i * .6); rain(30); }],
  ['🚨 LAST WARNING', () => { toast('Someone left the North Pole door open!'); snd('dundun'); blizzard = 1; setTimeout(() => blizzard = 0, 7000); }],
  ['🚨 WHO RAISED YOU?', () => { toast('SANTA DISCO!'); snd('airhorn'); snd('airhorn', .9, .02, 2.6); $('#world').classList.add('disco'); for (let i = 0; i < 6; i++) { const e = add(santa('dance'), { left: 4 + i * 16 + '%', bottom: '6px', width: 'min(13vw,130px)' }); setTimeout(() => e.remove(), 7000); } setTimeout(() => $('#world').classList.remove('disco'), 7000); }],
  ['🔧 Fix the frame', () => { $('#hang').classList.add('broken'); shake(); snd('boing'); snd('trombone', 1, .02, .6); toast('Great. Now it’s crooked. Are you happy?'); }],
  ['🚨 DO NOT PRESS', () => { $('#hang').classList.remove('broken'); toast('Fixed. Let us never speak of this again.'); snd('choir', 1, 0); }]
];
let ch = 0; $('#btnNo').onclick = e => { if (calm) return toast('Calm mode is on. Santa is napping.'); const c = CHAOS[ch++ % CHAOS.length]; e.target.textContent = c[0]; c[1](); };
$('#btnCannon').onclick = () => calm ? toast('Calm mode is on. Santa is napping.') : cannon();
$('#btnDeer').onclick = () => { if (calm) return toast('Calm mode is on. The reindeer are napping.'); snd('goat'); chase(); eatLetter(); };

/* ---------- calm mode + the show schedule ---------- */
function setCalm(v) { calm = v; document.body.classList.toggle('calm', v); $('#calm').textContent = v ? '🎅 Unleash chaos' : '❄ Calm mode'; if (v) { if (AC) AC.suspend(); cx.clearRect(0, 0, W, H); air.innerHTML = ''; runners.clear(); } }
$('#calm').onclick = () => setCalm(!calm); setCalm(calm);
const TAGS = ['No Santas were harmed. One was mildly inconvenienced.', 'Sponsored by coffee. So much coffee.', 'Now with 40% more reindeer.', 'The marshmallow did its own stunts.', 'Rated E for Elf-inflicted injuries.', 'The cookie is survived by three crumbs.'];
let tg = 0; setInterval(() => { if (!calm) $('#tagline').textContent = TAGS[++tg % TAGS.length]; }, 5200);
(async function show() { const acts = [chase, sleigh, eatLetter]; let i = 0; await sleep(2500); for (; ;) { if (!calm && !document.hidden) acts[i++ % 3](); await sleep(rnd(8500, 12000)); } })();

/* The family version is encrypted; without the password family.bin is just noise. */
const cleanPw = p => p.trim().toLowerCase().split(/[^a-z]+/).filter(Boolean).join('-');
let famOpen = false, famBusy = false;
async function unlockFamily(p) {
  const r = await fetch('family.bin'); if (!r.ok) throw new Error('download');
  const d = new Uint8Array(await r.arrayBuffer());
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(cleanPw(p)), 'PBKDF2', false, ['deriveKey']);
  const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: d.slice(0, 16), iterations: 1000000 }, k, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
  const v = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: d.slice(16, 28) }, key, d.slice(28));
  vid.pause(); vid.src = URL.createObjectURL(new Blob([v], { type: 'video/mp4' })); vid.load();
  famOpen = true; next = 0; $('#again').hidden = true; $('#btnPause').hidden = true; $('#btnFam').hidden = true;
  const w = $('#wrap'); w.hidden = false; w.classList.remove('open'); w.disabled = false; $('#wrap .cta').textContent = 'TAP TO UNWRAP 🔊';
}
async function tryFamily(p) {
  if (famBusy) return; famBusy = true; $('#famGo').disabled = true; $('#famM').textContent = 'Santa is checking the list…';
  try { await unlockFamily(p); if ($('#fam').open) $('#fam').close(); toast('You made the list! Tap the gift.', 3000); return true; }
  catch (e) { $('#famM').textContent = e.name === 'OperationError' ? 'Not on the list. Check the password and try again.' : 'The video did not download. Check your internet and try again.'; return false; }
  finally { famBusy = false; $('#famGo').disabled = false; }
}
$('#btnFam').onclick = () => { $('#famM').textContent = ''; $('#fam').showModal(); };
$('#famX').onclick = () => $('#fam').close();
$('#famF').onsubmit = e => { e.preventDefault(); tryFamily($('#famP').value); };
async function fromLink() {
  let p = ''; try { p = decodeURIComponent(location.hash.slice(1)); } catch { } if (!p || famOpen) return;
  $('#wrap').disabled = true; $('#wrap .cta').textContent = 'WRAPPING YOUR GIFT…';
  if (!await tryFamily(p)) { $('#wrap').disabled = false; $('#wrap .cta').textContent = 'TAP TO UNWRAP 🔊'; $('#famP').value = p; if (!$('#fam').open) $('#fam').showModal(); }
}
addEventListener('hashchange', fromLink); fromLink();
