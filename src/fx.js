// Fire, sparks and sound. Everything here is decoration: the page works without it.
const CALM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FX = (() => {
  const cv = document.getElementById('fx'), g = cv.getContext('2d'), P = [], E = []; let on = false, D = 1, last = 0;
  const size = () => { D = Math.min(1.5, devicePixelRatio || 1); cv.width = innerWidth * D; cv.height = innerHeight * D; };
  const R = (a, b) => a + Math.random() * (b - a), COL = ['#e6391e', '#ffc93c', '#ff9dc0', '#8fd3ee', '#2f9e44', '#ffffff'];
  const add = p => { if (P.length < 900) P.push(p); };
  const fire = (x, y, n = 3, k = 1) => { for (let i = 0; i < n; i++) add({ t: 'f', x: x + R(-9, 9) * k, y: y + R(-6, 6) * k, vx: R(-.5, .5) * k, vy: R(-3.4, -1.2) * k, r: R(9, 22) * k, l: 1, d: R(.022, .045) }); if (Math.random() < .3) spark(x, y, 1, 3 * k); };
  const spark = (x, y, n = 8, v = 7) => { for (let i = 0; i < n; i++) { const a = R(0, 6.28); add({ t: 's', x, y, vx: Math.cos(a) * R(.3, 1) * v, vy: Math.sin(a) * R(.3, 1) * v - 2, l: 1, d: R(.02, .05) }); } };
  const party = (x, y, n = 90) => { for (let i = 0; i < n; i++) { const a = R(-2.9, -.25), v = R(7, 21); add({ t: i % 2 ? 'm' : 'c', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, a: R(0, 6), w: R(-.3, .3), c: COL[i % 6], l: 1, d: R(.005, .009) }); } };
  function step(now) {
    const dt = Math.min(2.2, (now - last) / 16.7 || 1); last = now; g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, innerWidth, innerHeight);
    for (let i = E.length; i--;) { const e = E[i]; if (now > e.to) { E.splice(i, 1); continue; } if (now >= e.from) e.go((now - e.from) / (e.to - e.from)); }
    for (const p of P) if (p.t !== 'f') draw(p, dt); for (const k of [2, 1, 0]) for (const p of P) if (p.t === 'f') flame(p, k, dt);
    for (let i = P.length; i--;) if (P[i].l <= 0 || P[i].y > innerHeight + 60) P.splice(i, 1);
    if (P.length || E.length) requestAnimationFrame(step); else { on = false; g.clearRect(0, 0, innerWidth, innerHeight); }
  }
  // Flat flames in three layers, like the card drawings: red outside, orange, then a yellow heart.
  function flame(p, k, dt) {
    if (k === 2) { p.x += p.vx * dt; p.y += p.vy * dt; p.l -= p.d * dt; } if (p.l <= 0) return;
    const r = p.r * Math.min(1, p.l * 1.5) * [.42, .74, 1.08][k], up = (2 - k) * -p.r * .1; g.fillStyle = ['#fff0a8', '#ffa52e', '#e6391e'][k];
    g.beginPath(); g.moveTo(p.x, p.y - r * 1.9 - up); g.quadraticCurveTo(p.x + r * 1.15, p.y - r * .2, p.x + r * .72, p.y + r * .45); g.quadraticCurveTo(p.x, p.y + r * 1.25, p.x - r * .72, p.y + r * .45); g.quadraticCurveTo(p.x - r * 1.15, p.y - r * .2, p.x, p.y - r * 1.9 - up); g.fill();
  }
  function draw(p, dt) {
    p.x += p.vx * dt; p.y += p.vy * dt; p.l -= p.d * dt; if (p.l <= 0) return; const l = p.l;
        p.vy += (p.t === 's' ? .22 : .42) * dt;
    if (p.t === 's') { g.globalAlpha = l; g.strokeStyle = l > .5 ? '#fff0b8' : '#ff9a2e'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x - p.vx * 2, p.y - p.vy * 2); g.stroke(); g.globalAlpha = 1; return; }
    p.vx *= .985; p.vy = Math.min(p.vy, 7); p.a += p.w * dt; g.save(); g.translate(p.x, p.y); g.rotate(p.a); g.globalAlpha = Math.min(1, l * 4);
    if (p.t === 'm') { g.fillStyle = '#f0c98a'; g.fillRect(-14, -2.5, 28, 5); g.fillStyle = p.c; g.beginPath(); g.arc(14, 0, 5.5, 0, 6.3); g.fill(); } else { g.fillStyle = p.c; g.fillRect(-7, -5, 14, 10 * Math.abs(Math.cos(p.a * 2)) + 1); }
    g.restore();
  }
  const run = () => { if (!on && !CALM) { on = true; last = performance.now(); requestAnimationFrame(step); } };
  const wrap = f => (...a) => { if (CALM) return; f(...a); run(); };
  // Keep calling go(progress) between two moments, in milliseconds from now.
  const during = wrap((from, len, go) => { const n = performance.now(); E.push({ from: n + from, to: n + from + len, go }); });
  size(); addEventListener('resize', size);
  const burn = (el, from, len, k = 1) => during(from, len, () => { const b = el.getBoundingClientRect(); if (b.width) fire(b.left + R(.12, .88) * b.width, b.top + R(.3, .95) * b.height, 3, k); });
  return { fire: wrap(fire), spark: wrap(spark), party: wrap(party), during, burn };
})();
const SND = (() => {
  let on = false, c = null, out;
  const t = () => c.currentTime, env = (n, at, len, v) => { n.gain.setValueAtTime(.0001, at); n.gain.exponentialRampToValueAtTime(v, at + .008); n.gain.exponentialRampToValueAtTime(.0001, at + len); };
  const tone = (f, at = 0, len = .2, type = 'sine', v = .3, to) => { const o = c.createOscillator(), n = c.createGain(), s = t() + at; o.type = type; o.frequency.setValueAtTime(f, s); if (to) o.frequency.exponentialRampToValueAtTime(to, s + len); env(n, s, len, v); o.connect(n).connect(out); o.start(s); o.stop(s + len + .02); };
  const hiss = (at = 0, len = .3, f = 2500, v = .3, q = .7) => { const b = c.createBuffer(1, c.sampleRate * len, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; const s = c.createBufferSource(), l = c.createBiquadFilter(), n = c.createGain(); s.buffer = b; l.type = 'bandpass'; l.frequency.value = f; l.Q.value = q; env(n, t() + at, len, v); s.connect(l).connect(n).connect(out); s.start(t() + at); };
  const S = {
    strike: () => { hiss(0, .18, 5200, .5); hiss(.14, .8, 1300, .6); }, burn: () => { hiss(0, .9, 900, .5); hiss(.1, .5, 3000, .2); }, tick: () => tone(1500, 0, .04, 'square', .05), pop: () => tone(300, 0, .12, 'sine', .3, 760),
    win: () => { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * .09, .35, 'triangle', .3)); [0, .12, .24].forEach(a => S.dha(a + .36)); hiss(.36, .6, 2400, .35); },
    dha: (a = 0) => { tone(170, a, .3, 'sine', .7, 78); tone(420, a, .1, 'triangle', .3, 300); }, horn: () => { tone(330, 0, .16, 'sawtooth', .16); tone(415, 0, .16, 'sawtooth', .12); tone(330, .22, .28, 'sawtooth', .16); tone(415, .22, .28, 'sawtooth', .12); },
    bell: () => [0, .16].forEach(a => { tone(2100, a, .5, 'sine', .2); tone(3150, a, .3, 'sine', .1); }), coins: () => [0, .08, .17].forEach((a, i) => { tone(1318 + i * 260, a, .3, 'triangle', .2); }), wind: () => hiss(0, .7, 700, .5, 2), boom: () => { tone(120, 0, .5, 'sine', .7, 38); for (let i = 0; i < 9; i++) hiss(.15 + i * .06, .05, 4200, .35); },
    bat: () => { hiss(0, .05, 1700, .9, 2); tone(520, 0, .07, 'square', .2, 200); }, clink: () => [2600, 3900].forEach(f => tone(f, 0, .5, 'sine', .16)), low: () => tone(220, 0, .5, 'sine', .3, 150), plop: () => tone(500, 0, .16, 'sine', .4, 140),
  };
  const OF = { super: 'horn', wish: 'burn', ksm: 'wind', sury: 'win', earn: 'coins', kotak: 'low', go: 'bell', one: 'bat', wow: 'boom', nomo: 'wind', axis: 'dha', prime: 'plop', icici: 'clink', slice: 'plop' };
  const play = k => { if (!on) return; try { (S[k] || S[OF[k]])(); } catch (e) {} };
  const set = v => { on = v; if (v && !c) { try { c = new (window.AudioContext || window.webkitAudioContext)(); out = c.createGain(); out.gain.value = .55; out.connect(c.destination); } catch (e) { on = false; } } if (on && c.state === 'suspended') c.resume(); return on; };
  return { play, set, get on() { return on; } };
})();
