/* NEXAVANTH: deterministic infinite identity universe. Vanilla JS, no dependencies. */
(() => {
'use strict';
const G = typeof window !== 'undefined' ? window : globalThis;
const D = G.NXD;
const NOW = Date.UTC(2026, 11, 1); // fixed reference so identities never drift

/* ---------- deterministic core (BigInt-safe) ---------- */
const M64 = (1n << 64n) - 1n;
function hash(str) { // FNV-1a over BigInt, folded to 32 bits
  let h = 0xcbf29ce484222325n;
  for (let i = 0; i < str.length; i++) { h ^= BigInt(str.charCodeAt(i)); h = (h * 0x100000001b3n) & M64; }
  h ^= h >> 32n; h = (h * 0x9E3779B97F4A7C15n) & M64; h ^= h >> 29n;
  return Number(h & 0xFFFFFFFFn) >>> 0;
}
function rng(seed) { // mulberry32
  let a = seed >>> 0;
  return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
const pick = (r, a) => a[Math.floor(r() * a.length)];
const cap = s => s[0].toUpperCase() + s.slice(1);
function shuf(r, a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = n => n >= 1e6 ? (n / 1e6).toFixed(n >= 1e7 ? 0 : 1).replace(/\.0$/, '') + 'M' : n >= 1e3 ? (n / 1e3).toFixed(n >= 1e4 ? 0 : 1).replace(/\.0$/, '') + 'K' : String(n);
const fdate = t => new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
const ftime = t => new Date(t).toISOString().slice(11, 16) + ' UTC';
const fT = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
const cache = new Map();
function lru(key, fn) {
  if (cache.has(key)) { const v = cache.get(key); cache.delete(key); cache.set(key, v); return v; }
  const v = fn(); cache.set(key, v); if (cache.size > 700) cache.delete(cache.keys().next().value); return v;
}
function parseId(s) {
  s = String(s).trim();
  if (!/^\d+$/.test(s) || s.length > 1000) return null;
  s = s.replace(/^0+(?=\d)/, '');
  return s !== '0' ? BigInt(s) : null;
}
function streamId(salt, i) {
  const s = salt + ':' + i;
  const a = BigInt(hash('a' + s)), b = BigInt(hash('b' + s)), c = BigInt(hash('c' + s)), sh = BigInt(hash('s' + s) % 100);
  return ((a << 64n | b << 32n | c) >> sh) + 1n;
}

/* ---------- identities ---------- */
const FN = [...D.fem, ...D.masc, ...D.neu];
const NF = BigInt(FN.length), NL = BigInt(D.last.length), NM = BigInt(D.mid.length), NN = NF * NL * NM;
const gcd = (a, b) => { while (b) { [a, b] = [b, a % b]; } return a; };
let MUL = 2654435761n; while (gcd(MUL, NN) !== 1n) MUL += 2n;
const SKIN = ['#f1c9a5', '#e0a97d', '#c68863', '#a06a45', '#7a4a2e', '#5b3722'];
const HAIR = ['#1a1412', '#3b2a1e', '#6b4a2b', '#a67c52', '#c9c9d1', '#7a1f2b', '#4a2a7a'];

function profile(id) {
  return lru('p' + id, () => {
    const s = id.toString(), r = rng(hash('P' + s)), z = id - 1n, tier = z / NN, k = ((z % NN) * MUL + 977777n) % NN;
    const fi = Number(k % NF), li = Number((k / NF) % NL), mi = Number(k / (NF * NL));
    const first = FN[fi], last = D.last[li];
    const gender = fi < D.fem.length ? 'Woman' : fi < D.fem.length + D.masc.length ? 'Man' : 'Non-binary';
    const name = `${first} ${D.mid[mi]}. ${last}${tier > 0n ? ' \u00B7' + tier.toString(36).toUpperCase() : ''}`;
    const fl = first.toLowerCase(), ll = last.toLowerCase();
    const user = [fl + '.' + ll, fl + '_' + ll, ll + fl[0], fl + ll[0] + 'x'][Math.floor(r() * 4)] + '_' + id.toString(36);
    const cat = pick(r, D.catNames), job = pick(r, D.jobs[cat]), [city, country] = pick(r, D.cities);
    const interests = [...new Set([...shuf(r, D.ints[cat]).slice(0, 3), ...shuf(r, D.ints.General).slice(0, 2)])];
    const hobbies = shuf(r, D.hob).slice(0, 3);
    const pa = pick(r, D.pers), pers = { n: pa[0], b: pa[1], c: pa[2], st: pa[3] };
    const age = 18 + Math.floor(Math.pow(r(), 1.3) * 62);
    const followers = Math.floor(Math.pow(10, 1 + r() * 5.6)), following = Math.floor(Math.pow(10, 1.2 + r() * 2.8));
    let created = Date.UTC(2009 + Math.floor(r() * 17.9), Math.floor(r() * 12), 1 + Math.floor(r() * 28));
    if (created > NOW - 864e5 * 30) created = NOW - 864e5 * 30 * (1 + r());
    const h1 = pick(r, [350, 356, 0, 8, 18, 268, 278, 290, 205, 162, 38]), h2 = (h1 + 50 + Math.floor(r() * 90)) % 360;
    const v = { h1, h2, skin: pick(r, SKIN), hair: pick(r, HAIR), hs: Math.floor(r() * 5), gl: r() < .25, seed: hash('V' + s) };
    const span = NOW - created, fr = [0, .12 + r() * .1, .3 + r() * .1, .55 + r() * .1, .8 + r() * .15];
    const tlx = [`Joined NEXAVANTH`, `Posted a first ${pick(r, interests)} note`, `Started working as a ${job}`, `Moved to ${city}`, `Passed ${fmt(Math.max(100, Math.floor(followers / 3)))} followers`];
    const timeline = fr.map((f, j) => [created + span * f, tlx[j]]);
    const w = D.pc.map(() => .15 + Math.pow(r(), 2) * 3);
    return {
      id, s, name, user, gender, age, cat, job, city, country, interests, hobbies, pers, followers, following, created, v, timeline,
      posts: Math.floor(12 + r() * r() * 1400), verified: followers > 150000 || r() < .03,
      bio: `${cap(job)} in ${city}, ${country}. ${pick(r, pers.b)} Spends free time on ${hobbies[0]} and ${interests[0]}, and keeps returning to ${interests[1]}.`,
      w, ws: w.reduce((a, b) => a + b, 0), gap: r()
    };
  });
}

function post(p, k) {
  return lru('q' + p.s + ':' + k, () => {
    const r = rng(hash('Q' + p.s + ':' + k));
    let x = r() * p.ws, ci = 0; while (ci < 12 && x > p.w[ci]) { x -= p.w[ci]; ci++; }
    const cat = D.pc[ci], media = pick(r, D.media[cat]);
    const sub = t => t.replace('{i}', pick(r, p.interests)).replace('{c}', p.city).replace('{j}', p.job);
    let cp = sub(pick(r, D.fr[cat])); if (r() < .6) cp += ' ' + pick(r, p.pers.c);
    if (p.pers.st === 'l') cp = cp.toLowerCase(); else if (p.pers.st === 'x') cp = cp.replace(/\./g, '!');
    const desc = sub(pick(r, D.ds));
    const th = pick(r, ['cinematic', 'music', 'nature', 'voice']);
    const at = D.at[th];
    let t = NOW - (k + 1) * (0.4 + p.gap * 2) * 864e5 * (0.6 + r() * 0.8);
    if (t < p.created) t = p.created + ((p.created - t) % (NOW - p.created));
    const likes = Math.floor(p.followers * (0.002 + r() * 0.08)) + Math.floor(r() * 30);
    return {
      id: p.s + '-' + k, pid: p.s, k, cat, media, caption: cp, desc, t, likes,
      comments: Math.floor(likes * r() * 0.1), shares: Math.floor(likes * r() * 0.05), seed: hash('I' + p.s + ':' + k),
      th, atitle: pick(r, at[0]) + ' ' + pick(r, at[1]), dur: 30 + Math.floor(r() * 60)
    };
  });
}
const match = (q, f) => f === 'all' || (f === 'media' && q.media !== 'none') || (f === 'photo' && (q.media === 'photo' || q.media === 'mixed')) ||
  (f === 'video' && q.media === 'video') || (f === 'audio' && (q.media === 'audio' || q.media === 'mixed'));

if (typeof document === 'undefined') { module.exports = { profile, post, parseId, streamId, hash }; return; }

/* ---------- canvas painters (portraits, covers, photographs) ---------- */
function scene(x, w, h, seed, h1, h2) {
  const r = rng(seed), t = seed % 5;
  const g = x.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, `hsl(${h1} 55% 8%)`); g.addColorStop(1, `hsl(${h2} 70% ${28 + r() * 20}%)`);
  x.fillStyle = g; x.fillRect(0, 0, w, h);
  if (t === 0) {
    x.fillStyle = `hsla(${h2},90%,72%,.9)`; x.beginPath(); x.arc(w * (.2 + .6 * r()), h * (.3 + .2 * r()), h * .12, 0, 7); x.fill();
    for (let L = 0; L < 3; L++) { x.fillStyle = `hsl(${h1} 40% ${6 + L * 5}%)`; x.beginPath(); x.moveTo(0, h); for (let xx = 0; xx <= w + 1; xx += w / 12) x.lineTo(xx, h * (.5 + L * .12) + Math.sin(xx * .01 * (1 + L) + r() * 6) * h * .12 - r() * h * .08); x.lineTo(w, h); x.fill(); }
  } else if (t === 1) {
    x.fillStyle = `hsla(${h2},40%,88%,.85)`; x.beginPath(); x.arc(w * (.15 + .7 * r()), h * .2, h * .07, 0, 7); x.fill();
    for (let xx = 0; xx < w;) { const bw = w * .03 + r() * w * .04, bh = h * (.25 + r() * .5); x.fillStyle = `hsl(${h1} 30% ${5 + r() * 6}%)`; x.fillRect(xx, h - bh, bw, bh); x.fillStyle = 'rgba(255,214,140,.8)'; for (let yy = h - bh + 6; yy < h - 4; yy += 9) for (let wx = xx + 3; wx < xx + bw - 4; wx += 8) if (r() < .3) x.fillRect(wx, yy, 3, 4); xx += bw + 1; }
  } else if (t === 2) {
    x.fillStyle = `hsla(${h2},90%,70%,.8)`; x.beginPath(); x.arc(w * .5, h * .38, h * .1, 0, 7); x.fill();
    for (let L = 0; L < 9; L++) { x.fillStyle = `hsla(${h1 + L * 6},60%,${10 + L * 4}%,.85)`; x.beginPath(); x.moveTo(0, h); const y0 = h * (.45 + L * .06), ph = r() * 6; for (let xx = 0; xx <= w + 1; xx += 8) x.lineTo(xx, y0 + Math.sin(xx * .02 + ph + L) * (3 + L * 1.2)); x.lineTo(w, h); x.fill(); }
  } else if (t === 3) {
    x.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 7; i++) { const cx = r() * w, cy = r() * h, rr = h * (.25 + r() * .5), gg = x.createRadialGradient(cx, cy, 0, cx, cy, rr); gg.addColorStop(0, `hsla(${i % 2 ? h1 : h2},85%,50%,.5)`); gg.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = gg; x.fillRect(0, 0, w, h); }
    x.globalCompositeOperation = 'source-over';
  } else {
    x.fillStyle = '#fff'; for (let i = 0; i < 70; i++) { x.globalAlpha = .3 + r() * .6; x.fillRect(r() * w, r() * h * .6, 1.5, 1.5); } x.globalAlpha = 1;
    for (let L = 0; L < 3; L++) { x.fillStyle = `hsl(${h1} 35% ${3 + L * 3}%)`; for (let xx = -10; xx < w + 10; xx += 16 + r() * 10) { const th = h * (.18 + r() * .22 + L * .04), yb = h * (.78 + L * .1); x.beginPath(); x.moveTo(xx, yb); x.lineTo(xx + 14, yb); x.lineTo(xx + 7, yb - th); x.fill(); } }
  }
  const vg = x.createRadialGradient(w / 2, h / 2, h * .3, w / 2, h / 2, w * .7); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.55)'); x.fillStyle = vg; x.fillRect(0, 0, w, h);
}
function avatar(x, w, h, p) {
  const v = p.v, r = rng(v.seed);
  const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, `hsl(${v.h1} 60% 12%)`); g.addColorStop(1, `hsl(${v.h2} 60% 30%)`); x.fillStyle = g; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 6; i++) { x.fillStyle = `hsla(${v.h2},80%,60%,.12)`; x.beginPath(); x.arc(r() * w, r() * h, w * (.05 + r() * .12), 0, 7); x.fill(); }
  const E = (cx, cy, rx, ry, c) => { x.fillStyle = c; x.beginPath(); x.ellipse(cx, cy, rx, ry, 0, 0, 7); x.fill(); };
  E(w / 2, h * 1.02, w * .38, h * .34, `hsl(${v.h2} 35% 16%)`);
  x.fillStyle = v.skin; x.fillRect(w * .44, h * .5, w * .12, h * .16); E(w / 2, h * .42, w * .19, h * .24, v.skin);
  x.fillStyle = v.hair;
  if (v.hs === 0) { x.beginPath(); x.ellipse(w / 2, h * .36, w * .2, h * .2, 0, Math.PI, 0); x.fill(); }
  else if (v.hs === 1) { x.beginPath(); x.ellipse(w / 2, h * .36, w * .2, h * .2, 0, Math.PI, 0); x.fill(); x.fillRect(w * .3, h * .34, w * .07, h * .34); x.fillRect(w * .63, h * .34, w * .07, h * .34); }
  else if (v.hs === 2) { x.beginPath(); x.ellipse(w / 2, h * .36, w * .2, h * .19, 0, Math.PI, 0); x.fill(); E(w / 2, h * .13, w * .08, w * .08, v.hair); }
  else if (v.hs === 4) { for (let i = 0; i < 9; i++) { const a = Math.PI + i * Math.PI / 8; E(w / 2 + Math.cos(a) * w * .2, h * .38 + Math.sin(a) * h * .2, w * .06, w * .06, v.hair); } }
  E(w * .43, h * .42, w * .018, w * .022, '#14141a'); E(w * .57, h * .42, w * .018, w * .022, '#14141a');
  x.strokeStyle = '#14141a'; x.lineWidth = Math.max(1, w * .012); x.beginPath(); x.arc(w / 2, h * .5, w * .05, .15 * Math.PI, .85 * Math.PI); x.stroke();
  if (v.gl) { x.strokeStyle = '#14141a'; x.beginPath(); x.arc(w * .43, h * .42, w * .05, 0, 7); x.moveTo(w * .62, h * .42); x.arc(w * .57, h * .42, w * .05, 0, 7); x.moveTo(w * .48, h * .42); x.lineTo(w * .52, h * .42); x.stroke(); }
}
function idleWave(c) {
  const d = c.parentNode.dataset, x = c.getContext('2d'), W = c.width, H = c.height, r = rng(+d.seed);
  x.clearRect(0, 0, W, H); const g = x.createLinearGradient(0, 0, W, 0); g.addColorStop(0, `hsl(${d.h1} 85% 58%)`); g.addColorStop(1, `hsl(${d.h2} 85% 62%)`); x.fillStyle = g;
  for (let i = 0; i < 64; i++) { const h = (.15 + .85 * Math.abs(Math.sin(i * .35 + r() * 3)) * r()) * H * .8; x.fillRect(i * (W / 64) + 1, (H - h) / 2, W / 64 - 3, h); }
}
function paint(c) {
  const d = c.dataset, x = c.getContext('2d');
  if (d.k === 'av') avatar(x, c.width, c.height, profile(BigInt(d.pid)));
  else if (d.k === 'sc') scene(x, c.width, c.height, +d.seed, +d.h1, +d.h2);
  else if (d.k === 'vz') idleWave(c);
}
function hydrate(root) { root.querySelectorAll('canvas[data-k]').forEach(c => { if (!c.dataset.done) { c.dataset.done = 1; paint(c); } }); }
function poster(seed, h1, h2) { const c = document.createElement('canvas'); c.width = 480; c.height = 270; scene(c.getContext('2d'), 480, 270, seed, h1, h2); return c.toDataURL('image/jpeg', .7); }

/* ---------- audio engine (real synthesis + real analyser) ---------- */
const AU = { ctx: null, cur: null, noise: null };
const SC = [0, 2, 3, 5, 7, 8, 10, 12, 14, 15];
const fq = m => 440 * Math.pow(2, (m - 69) / 12);
function noiseBuf(c) { if (!AU.noise) { const b = c.createBuffer(1, c.sampleRate * 2, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; AU.noise = b; } return AU.noise; }
function tone(c, dst, type, f, when, att, dec, vol) { const o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0.0001, when); g.gain.linearRampToValueAtTime(vol, when + att); g.gain.exponentialRampToValueAtTime(0.0001, when + att + dec); o.connect(g); g.connect(dst); o.start(when); o.stop(when + att + dec + .05); }
function voiceEv(S, i, when, len) {
  const r = rng(S.seed * 7 + i * 131), v = S.v, c = S.c;
  if (i % 7 === 6) { v.g.gain.setTargetAtTime(0, when, .03); return; }
  v.o.frequency.setTargetAtTime(105 + r() * 90, when, .03); v.f1.frequency.setTargetAtTime(350 + r() * 500, when, .03); v.f2.frequency.setTargetAtTime(1000 + r() * 1500, when, .03);
  v.g.gain.setTargetAtTime(.35 * (.5 + r()), when, .02); v.g.gain.setTargetAtTime(.04, when + len * .7, .03);
}
function ev(S, i, when, len) {
  const c = S.c, r = rng(S.seed * 13 + i * 17);
  if (S.th === 'music') {
    tone(c, S.m, 'triangle', fq(S.root + 12 + SC[Math.floor(r() * 8)]), when, .01, Math.min(.9, len * 2.5), .2);
    if (i % 4 === 0) tone(c, S.m, 'sawtooth', fq(S.root - 12 + SC[(i >> 2) % 5]), when, .02, len * 3.2, .12);
  } else if (S.th === 'cinematic') {
    const prog = [0, -4, -2, -5][i % 4], ch = [0, 7, 12];
    S.os.forEach((o, j) => o.frequency.setTargetAtTime(fq(S.root - 12 + ch[j] + prog), when, 1.5));
    S.f.frequency.setTargetAtTime(300 + r() * 700, when, 2);
  } else if (S.th === 'nature') {
    if (r() < .6) { const o = c.createOscillator(), g = c.createGain(), f0 = 2500 + r() * 1500; o.frequency.setValueAtTime(f0, when); o.frequency.exponentialRampToValueAtTime(f0 + 900, when + .12); g.gain.setValueAtTime(0.0001, when); g.gain.linearRampToValueAtTime(.08, when + .03); g.gain.exponentialRampToValueAtTime(0.0001, when + .18); o.connect(g); g.connect(S.m); o.start(when); o.stop(when + .2); }
  } else voiceEv(S, i, when, len);
}
function setProg(el, pos, dur) { el.querySelector('.bar i').style.width = (100 * pos / dur) + '%'; el.querySelector('.tm').textContent = fT(pos) + ' / ' + fT(dur); }
function startAudio(el) {
  stopAudio(); document.querySelectorAll('video').forEach(v => v.pause());
  const C = G.AudioContext || G.webkitAudioContext; if (!C) { toast('Web Audio is not supported in this browser'); return; }
  const c = AU.ctx || (AU.ctx = new C()); if (c.resume) c.resume();
  const d = el.dataset, S = { el, th: d.th, seed: +d.seed, dur: +d.dur, pos: el._pos || 0, sp: +el.querySelector('.spd').value, nodes: [], last: performance.now(), c };
  const m = c.createGain(); m.gain.value = +el.querySelector('.vol').value; const an = c.createAnalyser(); an.fftSize = 256; an.smoothingTimeConstant = .82; m.connect(an); an.connect(c.destination); S.m = m; S.an = an;
  S.root = 45 + Math.floor(rng(S.seed)() * 12);
  const add = n => (S.nodes.push(n), n);
  if (S.th === 'cinematic') {
    const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 500; f.Q.value = 2; f.connect(m); S.f = f;
    S.os = [0, 1, 2].map(j => { const o = add(c.createOscillator()); o.type = j ? 'sawtooth' : 'sine'; o.detune.value = (j - 1) * 9; o.frequency.value = fq(S.root - 12); const g = c.createGain(); g.gain.value = j ? .12 : .3; o.connect(g); g.connect(f); o.start(); return o; });
    const l = add(c.createOscillator()), lg = c.createGain(); l.frequency.value = .12; lg.gain.value = 300; l.connect(lg); lg.connect(f.frequency); l.start(); S.step = 8;
  } else if (S.th === 'nature') {
    const s = add(c.createBufferSource()); s.buffer = noiseBuf(c); s.loop = true; const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 700; f.Q.value = .6; const g = c.createGain(); g.gain.value = .5; s.connect(f); f.connect(g); g.connect(m);
    const l = add(c.createOscillator()), lg = c.createGain(); l.frequency.value = .2; lg.gain.value = .3; l.connect(lg); lg.connect(g.gain); s.start(); l.start(); S.step = 1.6;
  } else if (S.th === 'voice') {
    const o = add(c.createOscillator()), g = c.createGain(), f1 = c.createBiquadFilter(), f2 = c.createBiquadFilter(); o.type = 'sawtooth'; g.gain.value = 0; f1.type = f2.type = 'bandpass'; f1.Q.value = f2.Q.value = 6;
    o.connect(f1); o.connect(f2); f1.connect(g); f2.connect(g); g.connect(m); o.start(); S.v = { o, g, f1, f2 }; S.step = .21;
  } else S.step = .36;
  S.ev = Math.ceil(S.pos / S.step);
  S.t = setInterval(() => {
    const now = performance.now(), dt = (now - S.last) / 1000; S.last = now; S.pos += dt * S.sp;
    while (S.ev * S.step < S.pos + .25 * S.sp) { ev(S, S.ev, c.currentTime + Math.max(0, (S.ev * S.step - S.pos) / S.sp), S.step / S.sp); S.ev++; }
    if (S.pos >= S.dur) stopAudio(true);
  }, 60);
  AU.cur = S; el.classList.add('play'); el.querySelector('.pp').textContent = '\u275A\u275A';
  const cv = el.querySelector('.vz'), x = cv.getContext('2d'), W = cv.width, H = cv.height, fd = new Uint8Array(an.frequencyBinCount), td = new Uint8Array(an.fftSize), h1 = +d.h1, h2 = +d.h2;
  const draw = () => {
    S.raf = requestAnimationFrame(draw); an.getByteFrequencyData(fd); an.getByteTimeDomainData(td);
    x.clearRect(0, 0, W, H); const gr = x.createLinearGradient(0, 0, W, 0); gr.addColorStop(0, `hsl(${h1} 90% 58%)`); gr.addColorStop(1, `hsl(${h2} 90% 64%)`);
    const tt = performance.now() / 1000;
    if (S.th === 'cinematic') {
      let b = 0; for (let i = 0; i < 6; i++) b += fd[i]; b /= 1530;
      for (let i = 0; i < 3; i++) { const cx = W * (.5 + .35 * Math.sin(tt * .5 + i * 2)), rr = H * (1 + b * 2), rg = x.createRadialGradient(cx, H / 2, 0, cx, H / 2, rr); rg.addColorStop(0, `hsla(${i % 2 ? h1 : h2},90%,55%,${.35 + b})`); rg.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = rg; x.fillRect(0, 0, W, H); }
    } else if (S.th === 'music') {
      x.fillStyle = gr; const n = 48, bw = W / n; for (let i = 0; i < n; i++) { const h = Math.max(2, fd[i + 2] / 255 * H * .95); x.fillRect(i * bw + 1, H - h, bw - 3, h); }
    } else if (S.th === 'nature') {
      for (let L = 0; L < 2; L++) { x.fillStyle = L ? gr : `hsla(${h2},70%,50%,.25)`; x.beginPath(); x.moveTo(0, H); for (let i = 0; i <= 64; i++) { const a = (td[i * 2] - 128) / 128; x.lineTo(i * W / 64, H * (.55 - L * .1) + a * H * (.35 + L * .1) + Math.sin(i * .3 + tt + L) * 6); } x.lineTo(W, H); x.fill(); }
    } else {
      x.fillStyle = gr; const n = 64, bw = W / n; for (let i = 0; i < n; i++) { const a = Math.abs(td[i * 2] - 128) / 128, h = Math.max(3, a * H * 1.6); x.fillRect(i * bw + 1, (H - h) / 2, bw - 3, h); }
    }
    x.fillStyle = 'rgba(245,245,247,.55)'; for (let i = 0; i < 24; i++) { const h = 2 + fd[i * 3] / 255 * 14; x.fillRect(W - 24 * 8 - 6 + i * 8, H - 4 - h, 5, h); }
    setProg(el, Math.min(S.pos, S.dur), S.dur);
  };
  draw();
}
function stopAudio(ended) {
  const S = AU.cur; if (!S) return; AU.cur = null;
  clearInterval(S.t); cancelAnimationFrame(S.raf);
  S.nodes.forEach(n => { try { n.stop && n.stop(); n.disconnect && n.disconnect(); } catch (e) { /* already stopped */ } });
  try { S.m.disconnect(); S.an.disconnect(); } catch (e) { /* ignore */ }
  S.el._pos = ended ? 0 : S.pos; S.el.classList.remove('play'); S.el.querySelector('.pp').textContent = '\u25B6';
  setProg(S.el, S.el._pos, S.dur); idleWave(S.el.querySelector('.vz'));
}

/* ---------- html builders ---------- */
const likedSet = new Set();
const cv = (k, w, h, a, cls) => `<canvas class="${cls || ''}" data-k="${k}" width="${w}" height="${h}" ${a}></canvas>`;
const av = (p, n, cls) => cv('av', n, n, `data-pid="${p.s}"`, 'av ' + (cls || ''));
const vbadge = p => p.verified ? '<span class="vf" title="Verified">Verified</span>' : '';
function audioHTML(p, q) {
  return `<div class="aud th-${q.th}" data-th="${q.th}" data-seed="${q.seed}" data-dur="${q.dur}" data-h1="${p.v.h1}" data-h2="${p.v.h2}">
<div class="at"><button class="pp" aria-label="Play or pause">\u25B6</button><div><b>${esc(q.atitle)}</b><span>${esc(p.name)} \u00B7 ${q.th} \u00B7 synthesised live</span></div><span class="tm">0:00 / ${fT(q.dur)}</span></div>
<canvas class="vz" data-k="vz" width="640" height="130"></canvas><div class="bar" title="Seek"><i></i></div>
<div class="ac"><label>Vol <input class="vol" type="range" min="0" max="1" step=".02" value=".7"></label><label>Speed <select class="spd"><option>0.75</option><option selected>1</option><option>1.25</option><option>1.5</option></select></label></div></div>`;
}
function videoHTML(p, q) {
  const v = D.vids[q.seed % D.vids.length];
  return `<div class="vid"><video controls preload="none" playsinline poster="${poster(q.seed, p.v.h1, p.v.h2)}">${v.map(u => `<source src="${u}" type="video/${u.split('.').pop() === 'mp4' ? 'mp4' : u.split('.').pop() === 'webm' ? 'webm' : 'ogg'}">`).join('')}</video><div class="verr" hidden>This video source could not be reached (are you offline?).</div></div>`;
}
function postHTML(p, q) {
  let m = '';
  if (q.media === 'photo' || q.media === 'mixed') m += `<div class="ph" role="button" tabindex="0" aria-label="Open image" data-seed="${q.seed}" data-h1="${p.v.h1}" data-h2="${p.v.h2}">${cv('sc', 560, 350, `data-seed="${q.seed}" data-h1="${p.v.h1}" data-h2="${p.v.h2}"`, 'pc')}</div>`;
  if (q.media === 'video') m += videoHTML(p, q);
  if (q.media === 'audio' || q.media === 'mixed') m += audioHTML(p, q);
  const lk = likedSet.has(q.id);
  return `<article class="post" data-pid="${p.s}" data-k="${q.k}"><header><a class="who" href="#/p/${p.s}">${av(p, 88)}<div><b>${esc(p.name)} ${vbadge(p)}</b><span>@${esc(p.user)} \u00B7 ${fdate(q.t)} \u00B7 ${ftime(q.t)}</span></div></a><span class="chip">${D.label[q.cat]}</span></header>
<p class="cap">${esc(q.caption)}</p>${m}<p class="desc">${esc(q.desc)}</p>
<footer><button class="lk${lk ? ' on' : ''}" data-n="${q.likes}">${lk ? 'Liked' : 'Like'} \u00B7 ${fmt(q.likes + (lk ? 1 : 0))}</button><button class="cm">Comments \u00B7 ${fmt(q.comments)}</button><button class="sh">Share \u00B7 ${fmt(q.shares)}</button><span class="pid">Post ${q.id.length > 24 ? q.id.slice(0, 10) + '\u2026' + q.id.slice(-10) : q.id}</span></footer><div class="cl" hidden></div></article>`;
}
function commentsHTML(p, q) {
  let h = ''; const n = Math.min(4, q.comments);
  if (!n) return '<p class="muted">No comments yet.</p>';
  for (let j = 0; j < n; j++) { const cp = profile(streamId('C' + q.id, j)), r = rng(hash('c' + q.id + j)); h += `<div class="c"><a href="#/p/${cp.s}">${av(cp, 56)}</a><p><a href="#/p/${cp.s}"><b>${esc(cp.name)}</b></a> ${esc(pick(r, D.cm).replace('{i}', pick(r, p.interests)))}</p></div>`; }
  return h;
}
function rowHTML(p) {
  return `<a class="row" href="#/p/${p.s}">${cv('sc', 360, 100, `data-seed="${p.v.seed}" data-h1="${p.v.h1}" data-h2="${p.v.h2}"`, 'rc')}${av(p, 96)}<div class="ri"><b>${esc(p.name)} ${vbadge(p)}</b><span>@${esc(p.user)}</span><span>${esc(cap(p.job))} \u00B7 ${esc(p.city)}, ${esc(p.country)}</span></div><div class="rs"><b>#${p.s.length > 22 ? p.s.slice(0, 8) + '\u2026' + p.s.slice(-8) : p.s}</b><span>${fmt(p.followers)} followers</span><span>${p.pers.n}</span></div></a>`;
}
const miniHTML = p => `<a class="mini" href="#/p/${p.s}">${av(p, 96)}<b>${esc(p.name)}</b><span>${esc(cap(p.job))}</span><span>${fmt(p.followers)} followers</span></a>`;

/* ---------- virtualised infinite feed ---------- */
const cleanups = [];
function makeFeed(host, o) {
  // Resolve each item only when it is close to the viewport. In filtered feeds,
  // resolving 300 slots eagerly could otherwise generate hundreds of thousands
  // of posts before the user has even scrolled.
  const keys = [], B = o.batch || 300; let n = 0, alive = true, tick = 0;
  const sentinel = document.createElement('div'); sentinel.className = 'sent'; host.append(sentinel);
  const resolveAt = i => {
    if (!Object.prototype.hasOwnProperty.call(keys, i)) keys[i] = o.resolve(i);
    return keys[i];
  };
  const fill = s => {
    if (!alive || s.classList.contains('on')) return;
    s.style.height = '';
    s.innerHTML = o.render(resolveAt(+s.dataset.i));
    hydrate(s);
    s.classList.add('on');
  };
  const empty = s => {
    if (!s.classList.contains('on')) return;
    if (AU.cur && s.contains(AU.cur.el)) return;
    if ([...s.querySelectorAll('video')].some(v => !v.paused)) return;
    s.style.height = s.offsetHeight + 'px';
    s.innerHTML = '';
    s.classList.remove('on');
  };
  const hasIO = 'IntersectionObserver' in G;
  const vio = hasIO ? new IntersectionObserver(es => {
    for (const e of es) e.isIntersecting ? fill(e.target) : empty(e.target);
  }, { rootMargin: '1600px 0px' }) : null;
  const scanFallback = () => {
    if (hasIO || !alive) return;
    const edge = innerHeight + 1600;
    host.querySelectorAll('.slot').forEach(s => {
      const r = s.getBoundingClientRect();
      if (r.top < edge && r.bottom > -1600) fill(s);
      else empty(s);
    });
  };
  const grow = () => {
    if (!alive) return;
    const f = document.createDocumentFragment();
    for (let j = 0; j < B; j++) {
      const i = n++, s = document.createElement('div');
      s.className = 'slot'; s.dataset.i = i; s.style.height = o.est + 'px';
      f.append(s);
      if (vio) vio.observe(s);
    }
    host.insertBefore(f, sentinel);
    if (sio) { sio.unobserve(sentinel); sio.observe(sentinel); }
    else scanFallback();
  };
  const sio = hasIO ? new IntersectionObserver(es => {
    if (es.some(e => e.isIntersecting)) grow();
  }, { rootMargin: '2500px 0px' }) : null;
  let growing = false;
  const onScroll = () => {
    if (tick) return;
    tick = requestAnimationFrame(() => {
      tick = 0;
      if (!alive) return;
      if (!hasIO) scanFallback();
      if (!growing && sentinel.getBoundingClientRect().top < innerHeight + 2500) {
        growing = true;
        grow();
        growing = false;
      }
    });
  };
  addEventListener('scroll', onScroll, { passive: true });
  grow();
  cleanups.push(() => {
    alive = false;
    if (tick) cancelAnimationFrame(tick);
    vio && vio.disconnect();
    sio && sio.disconnect();
    removeEventListener('scroll', onScroll);
  });
}
function postResolver(salt, filter) {
  return i => {
    const p = profile(streamId(salt, i)), base = i * 24;
    if (filter === 'trend') { let bl = -1, bk = base; for (let o = 0; o < 12; o++) { const l = post(p, base + o).likes; if (l > bl) { bl = l; bk = base + o; } } return [p.id, bk]; }
    if (filter === 'all') return [p.id, base];
    for (let j = 0; j < 40; j++) {
      const pj = j ? profile(streamId(salt + '~' + j, i)) : p;
      for (let o = 0; o < 24; o++) if (match(post(pj, base + o), filter)) return [pj.id, base + o];
    }
    return [p.id, base];
  };
}
const postRender = q => { const p = profile(q[0]); return postHTML(p, post(p, q[1])); };
const postFeed = (salt, filter) => makeFeed($('#feed'), { resolve: postResolver(salt, filter), render: postRender, est: 560 });
function profFeed(p, filter) {
  let k = 0;
  makeFeed($('#feed'), { resolve: () => { for (; ;) { const q = post(p, k++); if (match(q, filter)) return [p.id, k - 1]; } }, render: postRender, est: 560 });
}
const rowFeed = (resolve, batch) => makeFeed($('#feed'), { resolve, render: id => rowHTML(profile(id)), est: 112, batch });

/* ---------- views ---------- */
const V = $('#view');
const NAV = [['home', 'Home'], ['profiles', 'Infinite Profiles'], ['discover', 'Discover'], ['trending', 'Trending'], ['media', 'Media Explorer'], ['photos', 'Photo Explorer'], ['videos', 'Video Explorer'], ['audio', 'Audio Explorer'], ['random', 'Random Profile'], ['search', 'Profile Search']];
$('#nav').innerHTML = NAV.map(n => `<a href="#/${n[0]}" data-r="${n[0]}">${n[1]}</a>`).join('');
const qform = (go, ph) => `<form class="qform" data-go="${go}" autocomplete="off" novalidate><input class="qin" inputmode="${go === 'search' ? 'search' : 'numeric'}" placeholder="${ph || (go === 'search' ? 'Search names, usernames, places, interests, posts or exact ID' : 'Enter a profile ID, any size')}" aria-label="${go === 'search' ? 'Search profiles and posts' : 'Profile ID'}"><button type="button" class="qclear" aria-label="Clear" hidden>\u00D7</button><button class="qgo">Search</button><div class="qprev" hidden></div></form>`;
function setView(html) { V.className = 'view'; V.innerHTML = html; scrollTo(0, 0); hydrate(V); void V.offsetWidth; V.classList.add('in'); }
const chips = (items, cur, base) => `<div class="chips">${items.map(([k, l]) => `<a class="chip${k === cur ? ' on' : ''}" href="#/${base}${k ? '/' + k : ''}">${l}</a>`).join('')}</div>`;
const strip = (title, ps) => `<h2 class="sec">${title}</h2><div class="strip">${ps.map(miniHTML).join('')}</div>`;
function topBy(salt, count, pool, score) { const a = []; for (let i = 0; i < pool; i++) a.push(profile(streamId(salt, i))); return a.sort((x, y) => score(y) - score(x)).slice(0, count); }
function related(p) { const out = [], seen = new Set([p.s]); for (let j = 0; j < 80 && out.length < 6; j++) { const q = profile(streamId('R' + p.s, j)); if (!seen.has(q.s) && (q.cat === p.cat || j > 50)) { seen.add(q.s); out.push(q); } } return out; }

const views = {
  home() {
    setView(`<section class="hero"><p class="eyebrow">Digital civilization archive</p><h1>NEXAVANTH</h1><p class="lead">Every numerical ID is a unique person. Every person has a story. Explore without end.</p>${qform('search', 'Search names, usernames, locations, interests, posts or enter an exact ID')}<div class="cta"><a class="btn" href="#/random">Random profile</a><a class="btn ghost" href="#/profiles">Browse identities</a></div></section><h2 class="sec">Live from the universe</h2><div id="feed" class="feed"></div>`);
    postFeed('H', 'all');
  },
  profiles(a) {
    const st = (a[0] && parseId(a[0])) || 1n;
    setView(`<h2 class="sec">Infinite Profiles</h2><p class="muted">Consecutive IDs from #${esc(st.toString())}. Each is a different person. Start anywhere:</p>${qform('profiles', 'Start listing at ID')}<div id="feed" class="feed list"></div>`);
    rowFeed(i => st + BigInt(i));
  },
  discover(a) {
    const cat = D.catNames.includes(a[0]) ? a[0] : '';
    const rec = topBy('Rec', 10, 60, p => p.created);
    setView(`<h2 class="sec">Discover</h2>${chips([['', 'All'], ...D.catNames.map(c => [c, c])], cat, 'discover')}${strip('Recently generated identities', rec)}<h2 class="sec">${cat || 'All'} identities</h2><div id="feed" class="feed list"></div>`);
    rowFeed(cat ? i => { for (let j = 0; ; j++) { const id = streamId('D' + cat, i * 400 + j); if (profile(id).cat === cat) return id; } } : i => streamId('DA', i), cat ? 120 : 300);
  },
  trending() {
    const day = new Date().toISOString().slice(0, 10);
    const top = topBy('TR' + day, 12, 160, p => p.followers * (1 + (hash(p.s + day) % 100) / 100));
    setView(`<h2 class="sec">Trending</h2>${strip('Trending identities today', top)}<h2 class="sec">Popular posts</h2><div id="feed" class="feed"></div>`);
    postFeed('T', 'trend');
  },
  explorer(kind) {
    const T = { media: ['media', 'Media Explorer'], photos: ['photo', 'Photo Explorer'], videos: ['video', 'Video Explorer'], audio: ['audio', 'Audio Explorer'] }[kind];
    setView(`<h2 class="sec">${T[1]}</h2><div class="chips">${NAV.slice(4, 8).map(n => `<a class="chip${n[0] === kind ? ' on' : ''}" href="#/${n[0]}">${n[1].replace(' Explorer', '')}</a>`).join('')}</div><div id="feed" class="feed"></div>`);
    postFeed('M' + kind, T[0]);
  },
  random() {
    const u = crypto.getRandomValues(new Uint32Array(4)), id = ((BigInt(u[0]) << 96n | BigInt(u[1]) << 64n | BigInt(u[2]) << 32n | BigInt(u[3])) >> BigInt(u[3] % 90)) + 1n;
    location.replace('#/p/' + id);
  },
  search(a = []) {
    let query = a[0] || ''; try { query = decodeURIComponent(query); } catch (_) {} query = query.trim();
    if (!query) {
      setView(`<section class="hero small"><h1>Search NEXAVANTH</h1><p class="lead">Search people and their histories by name, username, location, occupation, interests, hobbies, biography, or post text. Enter an exact numerical ID to open that profile directly.</p>${qform('search')}</section><section class="search-help"><h3>What you can search</h3><p class="muted">Try a name such as “Mira”, a city such as “Osaka”, a profession such as “photographer”, an interest such as “open-source”, or a phrase from a post.</p></section>`);
      return;
    }
    const exact = parseId(query);
    if (exact) { views.profile([exact.toString()]); return; }
    const needle = query.toLocaleLowerCase();
    const found = [], seen = new Set();
    // Search a deterministic discovery index. Each query examines a broad, repeatable
    // sample of generated identities and their own recent posts without a backend.
    for (let i = 0; i < 2400 && found.length < 48; i++) {
      const p = profile(streamId('NEXAVANTH_SEARCH', i));
      const fields = [p.name, p.user, p.city, p.country, p.job, p.cat, p.bio, p.pers.n, ...p.interests, ...p.hobbies];
      let hit = fields.some(x => String(x).toLocaleLowerCase().includes(needle));
      if (!hit) {
        for (let k = 0; k < 8; k++) {
          const q = post(p, k);
          if ((q.caption + ' ' + q.desc).toLocaleLowerCase().includes(needle)) { hit = true; break; }
        }
      }
      if (hit && !seen.has(p.s)) { seen.add(p.s); found.push(p); }
    }
    const results = found.map(rowHTML).join('');
    setView(`<section class="hero small"><h1>Search Results</h1><p class="lead">Results for “${esc(query)}” · ${found.length} matching identities</p>${qform('search')}</section><div class="search-results"><h2 class="sec">${found.length ? 'Matching profiles' : 'No matches in the current discovery index'}</h2>${found.length ? `<div class="feed list">${results}</div>` : `<p class="muted">Try a shorter or different keyword, or search by an exact numerical profile ID. Search covers generated profile details and recent post text.</p>`}</div>`);
    const inp = V.querySelector('.qin'); if (inp) inp.value = query;
  },
  profile(a) {
    const id = parseId(a[0]);
    if (!id) return setView(`<section class="hero small"><h1>Invalid ID</h1><p class="lead">\u201C${esc(a[0])}\u201D is not a valid profile ID. Use digits only, starting from 1.</p>${qform('p')}</section>`);
    const p = profile(id), tab = ['photo', 'video', 'audio'].includes(a[1]) ? a[1] : 'all', v = p.v;
    const rel = related(p), tabs = [['all', 'Posts'], ['photo', 'Photos'], ['video', 'Videos'], ['audio', 'Audio']];
    setView(`<section class="prof" style="--a1:hsl(${v.h1} 85% 56%);--a2:hsl(${v.h2} 85% 62%)">
<div class="cover">${cv('sc', 1200, 300, `data-seed="${v.seed}" data-h1="${v.h1}" data-h2="${v.h2}"`, '')}</div>
<div class="pin">${av(p, 220, 'big')}<div><h1>${esc(p.name)} ${vbadge(p)}</h1><p class="u">@${esc(p.user)} \u00B7 ID #${esc(p.s)}</p></div><div class="pn">${id > 1n ? `<a class="btn ghost" href="#/p/${id - 1n}">\u2190 Prev ID</a>` : ''}<a class="btn ghost" href="#/p/${id + 1n}">Next ID \u2192</a></div></div>
<p class="bio">${esc(p.bio)}</p>
<dl class="facts"><div><dt>Age</dt><dd>${p.age}</dd></div><div><dt>Gender</dt><dd>${p.gender}</dd></div><div><dt>Location</dt><dd>${esc(p.city)}, ${esc(p.country)}</dd></div><div><dt>Occupation</dt><dd>${esc(cap(p.job))}</dd></div><div><dt>Personality</dt><dd>${p.pers.n}</dd></div><div><dt>Joined</dt><dd>${fdate(p.created)}</dd></div></dl>
<div class="stats"><div><b>${fmt(p.posts)}</b><span>Posts</span></div><div><b>${fmt(p.followers)}</b><span>Followers</span></div><div><b>${fmt(p.following)}</b><span>Following</span></div><div><b>${(1 + (hash('E' + p.s) % 900) / 100).toFixed(1)}%</b><span>Engagement</span></div></div>
<div class="tags">${p.interests.map(i => `<span class="chip">${esc(i)}</span>`).join('')}${p.hobbies.map(i => `<span class="chip alt">${esc(i)}</span>`).join('')}</div>
<h3>Profile History</h3><p class="muted">A chronological record of this identity’s milestones and published activity.</p><ul class="tl">${[...p.timeline.map(t => ({ t: t[0], label: t[1], kind: 'Milestone' })), ...Array.from({ length: 24 }, (_, k) => { const q = post(p, k); return { t: q.t, label: q.caption, kind: D.label[q.cat] }; })].sort((x, y) => y.t - x.t).map(t => `<li><time>${fdate(t.t)}</time><span class="history-kind">${esc(t.kind)}</span>${esc(t.label)}</li>`).join('')}</ul>
${strip('Related personalities', rel)}
<nav class="tabs">${tabs.map(t => `<a class="${t[0] === tab ? 'on' : ''}" href="#/p/${p.s}${t[0] === 'all' ? '' : '/' + t[0]}">${t[1]}</a>`).join('')}</nav><div id="feed" class="feed"></div></section>`);
    profFeed(p, tab);
  }
};

function route() {
  cleanups.splice(0).forEach(f => f()); stopAudio();
  const seg = (location.hash.slice(2) || 'home').split('/'), name = seg[0];
  document.querySelectorAll('#nav a').forEach(a => a.classList.toggle('on', a.dataset.r === name || (name === 'p' && false)));
  $('#nav').classList.remove('open'); $('#menu').setAttribute('aria-expanded', 'false');
  if (name === 'p') views.profile(seg.slice(1));
  else if (['media', 'photos', 'videos', 'audio'].includes(name)) views.explorer(name);
  else if (views[name] && name !== 'profile' && name !== 'explorer') views[name](seg.slice(1));
  else location.replace('#/home');
}

/* ---------- global interaction ---------- */
let toastT; function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2200); }
function openLB(ph) {
  const d = ph.dataset, lb = $('#lb'); lb.innerHTML = '<button aria-label="Close">\u00D7</button><canvas width="1280" height="800"></canvas>'; lb.hidden = false;
  scene(lb.querySelector('canvas').getContext('2d'), 1280, 800, +d.seed, +d.h1, +d.h2);
}
document.addEventListener('click', e => {
  const t = e.target, $c = s => t.closest(s);
  if ($c('#menu')) { const o = $('#nav').classList.toggle('open'); $('#menu').setAttribute('aria-expanded', o); return; }
  if ($c('#lb')) { $('#lb').hidden = true; $('#lb').innerHTML = ''; return; }
  let a;
  if ((a = $c('.pp'))) { const au = a.closest('.aud'); AU.cur && AU.cur.el === au ? stopAudio() : startAudio(au); }
  else if ((a = $c('.bar'))) {
    const au = a.closest('.aud'), r = a.getBoundingClientRect(), pos = Math.max(0, Math.min(.999, (e.clientX - r.left) / r.width)) * +au.dataset.dur;
    if (AU.cur && AU.cur.el === au) { AU.cur.pos = pos; AU.cur.ev = Math.ceil(pos / AU.cur.step); AU.cur.last = performance.now(); } else { au._pos = pos; setProg(au, pos, +au.dataset.dur); }
  } else if ((a = $c('.ph'))) openLB(a);
  else if ((a = $c('.lk'))) { const art = a.closest('.post'), id = art.dataset.pid + '-' + art.dataset.k, on = likedSet.has(id) ? (likedSet.delete(id), false) : (likedSet.add(id), true); a.classList.toggle('on', on); a.textContent = (on ? 'Liked' : 'Like') + ' \u00B7 ' + fmt(+a.dataset.n + (on ? 1 : 0)); }
  else if ((a = $c('.cm'))) { const art = a.closest('.post'), cl = art.querySelector('.cl'); if (cl.hidden) { const p = profile(BigInt(art.dataset.pid)); cl.innerHTML = commentsHTML(p, post(p, +art.dataset.k)); hydrate(cl); } cl.hidden = !cl.hidden; }
  else if ((a = $c('.sh'))) { const art = a.closest('.post'), url = location.href.split('#')[0] + '#/p/' + art.dataset.pid; if (navigator.share) navigator.share({ url }).catch(() => { }); else if (navigator.clipboard) navigator.clipboard.writeText(url).then(() => toast('Profile link copied'), () => toast('Could not copy link')); else toast(url); }
  else if ((a = $c('.qclear'))) { const f = a.closest('form'); f.querySelector('.qin').value = ''; f.querySelector('.qprev').hidden = true; a.hidden = true; f.querySelector('.qin').focus(); }
  else if (!$c('.qform')) document.querySelectorAll('.qprev').forEach(x => x.hidden = true);
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') { $('#lb').hidden = true; $('#lb').innerHTML = ''; } else if (e.key === 'Enter' && e.target.classList && e.target.classList.contains('ph')) openLB(e.target); });
document.addEventListener('input', e => {
  const t = e.target;
  if (t.classList.contains('vol')) { if (AU.cur && AU.cur.el === t.closest('.aud')) AU.cur.m.gain.value = +t.value; }
  else if (t.classList.contains('qin')) {
    const f = t.closest('form'), pv = f.querySelector('.qprev'), v = t.value.trim(); f.querySelector('.qclear').hidden = !v;
    if (!v) { pv.hidden = true; return; }
    const id = parseId(v); pv.hidden = false;
    if (f.dataset.go === 'search' && !id) pv.innerHTML = `<span class="bad ok">Press Enter to search people, places, interests and post history for “${esc(v)}”.</span>`;
    else if (id && (f.dataset.go === 'p' || f.dataset.go === 'search')) { const p = profile(id); pv.innerHTML = `<a href="#/p/${p.s}">${av(p, 56)}<span><b>${esc(p.name)}</b><small>@${esc(p.user)} \u00B7 ${esc(cap(p.job))} · Open exact ID</small></span></a>`; hydrate(pv); }
    else if (id) pv.innerHTML = `<span class="bad ok">Press Enter to list from #${esc(v.length > 30 ? v.slice(0, 30) + '\u2026' : v)}</span>`;
    else pv.innerHTML = '<span class="bad">Enter a valid ID or a text search.</span>';
  }
});
document.addEventListener('change', e => { if (e.target.classList.contains('spd') && AU.cur && AU.cur.el === e.target.closest('.aud')) AU.cur.sp = +e.target.value; });
document.addEventListener('submit', e => {
  const f = e.target.closest('.qform'); if (!f) return; e.preventDefault();
  const value = f.querySelector('.qin').value.trim();
  const id = parseId(value);
  if (f.dataset.go === 'search') {
    if (!value) { toast('Enter a name, keyword, or profile ID'); return; }
    // Numeric searches are direct ID lookups, not keyword-index searches.
    if (/^\d+$/.test(value)) {
      if (!id) {
        const pv = f.querySelector('.qprev');
        pv.hidden = false;
        pv.innerHTML = '<span class="bad">This ID is too long or invalid. Use up to 1,000 digits.</span>';
        return;
      }
      const target = '#/p/' + id.toString();
      if (location.hash === target) views.profile([id.toString()]);
      else location.hash = target;
      return;
    }
    location.hash = '#/search/' + encodeURIComponent(value);
    return;
  }
  if (!id) { const pv = f.querySelector('.qprev'); pv.hidden = false; pv.innerHTML = '<span class="bad">Invalid ID: enter a positive whole number using up to 1,000 digits.</span>'; f.classList.remove('shake'); void f.offsetWidth; f.classList.add('shake'); return; }
  location.hash = f.dataset.go === 'profiles' ? '#/profiles/' + id : '#/p/' + id;
});
document.addEventListener('play', e => { if (e.target.tagName === 'VIDEO') { stopAudio(); document.querySelectorAll('video').forEach(v => { if (v !== e.target) v.pause(); }); } }, true);
document.addEventListener('error', e => { const t = e.target; if (t && t.tagName === 'SOURCE' && t.parentNode.tagName === 'VIDEO') { const v = t.parentNode; if (!t.nextElementSibling) { const m = v.parentNode.querySelector('.verr'); if (m) m.hidden = false; } } }, true);
addEventListener('hashchange', route);
route();
})();
