// Everything heard, made here note by note: every era has its own tune, instruments, maqam, metre and street.
import { N } from './time.js';

const ROOT = 293.66, TAU = Math.PI * 2; // D4, the home note
// Cents above the home note. Bayati and rast have the quarter tones a piano cannot play.
const MAQAM = { bayati: [0, 150, 300, 500, 700, 800, 1000], hijaz: [0, 100, 400, 500, 700, 800, 1000], rast: [0, 200, 350, 500, 700, 900, 1050], nahawand: [0, 200, 300, 500, 700, 800, 1100], ajam: [0, 200, 400, 500, 700, 900, 1100], kurd: [0, 100, 300, 500, 700, 800, 1000] };
const hz = (scale, deg, oct = 0) => { const o = Math.floor(deg / 7); return ROOT * 2 ** ((MAQAM[scale][deg - o * 7] + 1200 * (o + oct)) / 1200); };
/** A tune as text: bars split by |, notes as step.eighths, - for a rest. Steps count from the home note. */
const tune = t => t.trim().split('|').map(b => b.trim().split(/\s+/).map(n => { const [d, l = '1', f] = n.split('.'); return [d === '-' ? null : +d, f ? +`${l}.${f}` : l === 'h' ? .5 : +l]; }));
// Drums, two strokes to an eighth: D dum, T tak, k ka, S snare, K kick, C clap, B great drum
// len: eighths in a bar. lead, alt: [instrument, octave, loudness], who sings first and who takes the repeat. bass: the root under every bar.
const ERAS = [
  { len: 8, m: 'bayati', bpm: 58, tune: tune('4.6 3.2 | 2.3 3.1 1.4 | 0.8 | -.4 -1.2 1.2 | 4.4 7.4 | 6.2 5.2 4.4 | 3.2 4.1 3.1 2.2 1.2 | 0.8'), roots: [0, 0, 0, 3, 4, 4, 3, 0], lead: ['ney', 0, .52], alt: ['ney', -1, .5], drone: .6, beat: 'B...............', air: { water: .5, wind: .6, birds: .6 } }, // a shepherd's flute, almost alone
  { len: 10, m: 'bayati', bpm: 108, tune: tune('0.3 1 2.2 3.4 | 4.3 3 2 1 2.4 | 3.2 2 1 0.2 -1.2 0.2 | 1.3 2 1 0 0.4 | 4.3 5 4.2 3.4 | 6.2 5 4 5.2 4.4 | 3 4 3 2 3.2 2 1 0.2 | 1 2 1.2 0.6'), roots: [0, 0, 3, 0, 4, 4, 3, 0], lead: ['oud', 0, .62], alt: ['oud', 0, .6], under: ['ney', 1, .1], pluck: ['oud', -1, .26], drone: .2, beat: 'D.....T...D.D.T.....', riq: .16, air: { water: .35, birds: .7 } }, // samai, ten beats to the bar
  { len: 8, m: 'rast', bpm: 116, tune: tune('0 2 4 2 7.2 4.2 | 5.h 4.h 3 4 2 3.h 2.h 1 2.2 | 4 4 5 4 3 2 3.2 | 1.h 2.h 3 2 1 0.4 | 7 7 8 7 6 5 6.2 | 5.h 6.h 7 6 5 4.4 | 4 3 2 3 4 5 4 2 | 1 2 1 -1 0.4'), roots: [0, 3, 0, 4, 0, 4, 3, 0], lead: ['qanun', 0, .56], alt: ['ney', 1, .3], under: ['oud', -1, .3], pluck: ['oud', -1, .3], beat: 'D.T...T.D...T...', riq: .4, air: { water: .2, birds: .5, crowd: .4 } }, // a festive procession
  { len: 6, m: 'kurd', bpm: 132, tune: tune('0.3 4.3 | 4.2 3 4.3 | 5.3 4.2 3 | 4.6 | 7.3 6.2 5 | 4.2 5 3.3 | 1.2 2 3.2 1 | 0.6'), roots: [0, 0, 5, 4, 0, 3, 1, 0], lead: ['horn', -1, .4], alt: ['horn', 0, .3], under: ['strings', -1, .24], drone: .5, beat: 'B..k.kB.B.B.', air: { wind: .7, crowd: .25 } }, // war drums in six
  { len: 8, m: 'hijaz', bpm: 94, tune: tune('4.3 3 2.2 1 2 | 3.3 2 1.2 0.2 | 2.3 1 0.2 -1 0 | 1.2 0.6 | 4.2 5 4 7.3 6 | 5.2 4 5 4.4 | 3 4 3 2 2.2 1 2 | 1.2 0.6'), roots: [0, 3, 0, 0, 4, 3, 4, 0], lead: ['qanun', 0, .5], alt: ['oud', 0, .6], under: ['oud', 0, .3], pluck: ['oud', -1, .34], drone: .2, beat: 'D.T...T.D...T.k.', riq: .4, air: { crowd: .6, birds: .2 } }, // the market street
  { len: 6, m: 'nahawand', bpm: 96, tune: tune('0 2 4 7.3 | 6.2 5 4.3 | 3 5 7 8.3 | 7.6 | 9.2 8 7.2 6 | 5 6 7 4.3 | 3 4 5 2.2 1 | 0.6'), roots: [0, 5, 3, 0, 2, 5, 4, 0], lead: ['ney', 0, .44], alt: ['violin', 0, .3], pluck: ['harp', 0, .34], drone: .15, beat: 'D.....k.T...', riq: .06, air: { water: 1, birds: .5 } }, // rocking water, in six
  { len: 7, m: 'hijaz', bpm: 126, tune: tune('0 1 2 1.2 2.2 | 3 2 1 2.4 | 4 5 4 3.2 2.2 | 1 2 1 0.4 | 4 4 5 7.2 5.2 | 6 5 4 5.2 4.2 | 3 4 3 2 1 2 3 | 1 0 -1 0.4'), roots: [0, 0, 3, 0, 4, 3, 0, 0], lead: ['oud', 0, .6], alt: ['qanun', 1, .4], under: ['qanun', 0, .16], pluck: ['oud', -1, .28], drone: .2, beat: 'D..k..T...T.k.', riq: .34, air: { water: .4, crowd: .4, birds: .3 } }, // a limping seven, from Istanbul
  { len: 8, m: 'ajam', bpm: 112, tune: tune('0 0 0 2 4.2 4.2 | 5 4 3 5 4.4 | 7.2 6 5 4.2 2.2 | 3 2 1 3 2.4 | 4 4 4 5 7.2 7.2 | 8 7 6 8 7.4 | 5 7 5 4 3 2 1 4 | 0.2 -1 1 0.4'), roots: [0, 3, 0, 4, 0, 3, 4, 0], lead: ['horn', 0, .34], alt: ['strings', 0, .36], under: ['horn', -1, .2], pluck: ['strings', -1, .1], beat: 'B.S.SSS.B.S.SSSS', air: { crowd: .35, wind: .2 } }, // the new army's band
  { len: 6, m: 'nahawand', bpm: 156, tune: tune('4.4 6.2 | 7.4 9.2 | 8.2 7.2 6.2 | 7.6 | 5.4 7.2 | 4.4 2.2 | 3.2 2.2 1.2 | 0.6 | 9.4 8 9 | 11.4 9.2 | 8.2 9.2 7.2 | 6.6 | 5.2 6.2 7.2 | 4.4 7.2 | 6.2 1.2 3.2 | 0.6'), roots: [0, 0, 4, 0, 3, 0, 4, 0, 2, 2, 5, 4, 3, 0, 4, 0], lead: ['violin', 0, .34], alt: ['piano', 1, .5], pluck: ['piano', -1, .42], waltz: true, air: { hooves: .9, crowd: .3 } }, // a waltz by gaslight
  { len: 8, m: 'rast', bpm: 124, tune: tune('4.2 4 5 4 2 3.2 | - 3 2 3 4.2 2.2 | 1.2 1 2 3 2 1.2 | 0 1 2 4 2.4 | 7.2 7 8 7 5 6.2 | - 6 5 6 7.2 4.2 | 5 4 3 4 5 4 3 2 | 1 2 -1 1 0.4'), roots: [0, 3, 4, 0, 0, 4, 3, 0], lead: ['accordion', 0, .28], alt: ['violin', 0, .26], under: ['oud', 0, .34], pluck: ['oud', -1, .36], beat: 'D.D.k.T.D...T.k.', riq: .34, old: true, air: { tram: .8, crowd: .4 } }, // a record of the thirties, heard through a horn
  { len: 8, m: 'kurd', bpm: 104, tune: tune('7.4 6 5 4.2 | 5.h 6.h 5.h 4.h 3.2 4.4 | -.2 4 5 7.2 8 7 | 6.8 | 9.4 8 7 6.2 | 8.h 7.h 6 5.2 4.4 | -.2 3 4 5 4 3 2 | 1.2 0.6'), roots: [0, 3, 0, 4, 5, 3, 1, 0], lead: ['strings', 0, .42], alt: ['ney', 0, .4], under: ['accordion', 0, .12], pluck: ['qanun', 0, .24], beat: 'D.TkT.TkD.k.T.kk', riq: .44, bass: .5, fall: true, air: { traffic: .5, horns: .35 } }, // the great orchestra of the radio, first Thursday of the month
  { len: 8, m: 'hijaz', bpm: 100, tune: [], roots: [], lead: ['qanun', 0, 1.3], alt: ['qanun', 0, 1.3], trap: true, beat: 'K...C.K.K...C...', beat2: 'K...C.K.K...C.K.', tabla: 'D.D.k.T.D...T.k.', tabla2: 'D.D.k.TkD.kkT.kk', air: { traffic: .5, horns: .3 } }, // the tune of the old market, sampled into a rap beat, with the tabla and riq of 1930 on top
];
/** Tonight samples the Mamluk market tune. Its notes fall on 0, 6 and 8 of the sixteen steps, and so do the kicks. */
{ const now = ERAS[11], old = ERAS[4]; now.roots = [...old.roots, ...old.roots]; now.tune = [...old.tune, ...old.tune.slice(0, 7), [[0, 8]]]; }

const LEVEL = [0.65, 1.37, 1.38, 0.87, 1.59, 0.95, 1.47, 1.19, 1.68, 1.38, 0.77, 1.0]; // measured, so that no era is louder than its neighbour

/** The instruments, on any audio context: the live one, or one that renders ahead for a test. */
function band(ctx) {
  const rate = ctx.sampleRate, noise = ctx.createBuffer(1, rate * 3, rate), nd = noise.getChannelData(0); for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
  const strings = new Map(), env = (t, a, peak, hold, rel) => { const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.setValueAtTime(peak, t + Math.max(a, hold)); g.gain.exponentialRampToValueAtTime(.0004, t + Math.max(a, hold) + rel); return g; };
  const osc = (type, f, t, end, to, detune = 0) => { const o = ctx.createOscillator(); if (typeof type === 'string') o.type = type; else o.setPeriodicWave(type); o.frequency.value = f; o.detune.value = detune; o.connect(to); o.start(t); o.stop(end); return o; };
  const hiss = (t, dur, to, speed = 1) => { const s = ctx.createBufferSource(); s.buffer = noise; s.loop = true; s.playbackRate.value = speed; s.connect(to); s.start(t, Math.random() * 2); s.stop(t + dur); return s; };
  const filt = (type, f, q, to) => { const b = ctx.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; b.connect(to); return b; };
  const wave = parts => ctx.createPeriodicWave(new Float32Array(parts.length + 1), Float32Array.from([0, ...parts])), REED = wave([1, .75, .5, .55, .3, .32, .18, .2, .1, .1]);
  /** A plucked string: a burst of noise going round a loop that loses its brightness. */
  function string(f, kind) {
    const key = kind + Math.round(1200 * Math.log2(f / 20)); if (strings.has(key)) return strings.get(key); const K = { oud: [2.2, .42, .16], qanun: [2.4, .86, .07], harp: [3, .7, .5], piano: [3, .6, .3] }[kind], len = Math.floor(rate * K[0]), out = ctx.createBuffer(1, len, rate), d = out.getChannelData(0), P = rate / f, n = Math.floor(P - .5), frac = P - .5 - n, line = new Float32Array(n + 1); let lp = 0, i;
    for (i = 0; i <= n; i++) { lp += (Math.random() * 2 - 1 - lp) * K[1]; line[i] = lp; } const at = Math.max(1, Math.round(n * K[2])), ex = line.slice(); for (i = 0; i <= n; i++) line[i] = ex[i] - ex[(i + n + 1 - at) % (n + 1)] * .9; // where the string is struck
    const loss = Math.pow(.001, 1 / (f * K[0] * (kind === 'oud' ? .62 : .95))); let p = 0, prev = 0; for (i = 0; i < len; i++) { const a = line[p], b = line[(p + 1) % (n + 1)], v = a + (b - a) * frac, y = (v + prev) * .5 * loss; prev = v; d[i] = v; line[p] = y; p = (p + 1) % (n + 1); }
    let top = 0; for (i = 0; i < len; i++) top = Math.max(top, Math.abs(d[i])); const fade = rate * .25; for (i = 0; i < len; i++) d[i] = d[i] / top * Math.min(1, (len - i) / fade, (i + 1) / 24); strings.set(key, out); return out;
  }
  const pluck = kind => (to, t, f, dur, v) => { const s = ctx.createBufferSource(), g = ctx.createGain(), o = Math.max(dur * 1.6, .5); s.buffer = string(f, kind); g.gain.setValueAtTime(v * (kind === 'oud' ? 1.15 : .8), t); g.gain.setValueAtTime(v, t + o); g.gain.linearRampToValueAtTime(0, t + o + .25); const body = filt('peaking', kind === 'oud' ? 230 : 900, 1, g); body.gain.value = kind === 'oud' ? 7 : 3; s.connect(body); g.connect(to); s.start(t); s.stop(t + o + .3); };
  const bow = (n, cut, spread) => (to, t, f, dur, v) => { const g = env(t, .09, v * .34, dur * .94, .22), low = filt('lowpass', cut, .4, g), end = t + dur + .5, vib = ctx.createOscillator(), vg = ctx.createGain(); vib.frequency.value = 5.4; vg.gain.setValueAtTime(0, t); vg.gain.linearRampToValueAtTime(11, t + Math.min(.5, dur * .6)); vib.connect(vg); vib.start(t); vib.stop(end); for (let i = 0; i < n; i++) { const o = osc('sawtooth', f * (n > 3 && i % 3 === 2 ? 2 : 1), t, end, low, (i - (n - 1) / 2) * spread); vg.connect(o.detune); } g.connect(to); };
  const play = {
    oud: pluck('oud'), qanun: pluck('qanun'), harp: pluck('harp'), piano: pluck('piano'), strings: bow(6, 2300, 7), violin: bow(2, 3000, 4),
    ney(to, t, f, dur, v) { const g = env(t, .1, v, dur * .92, .2), end = t + dur + .4, vib = ctx.createOscillator(), vg = ctx.createGain(); vib.frequency.value = 4.8; vg.gain.setValueAtTime(0, t); vg.gain.linearRampToValueAtTime(16, t + Math.min(.7, dur * .7)); vib.connect(vg); vib.start(t); vib.stop(end); for (const [k, a] of [[1, .62], [2, .2], [3, .12], [4, .03]]) { const q = ctx.createGain(); q.gain.value = a; q.connect(g); const o = osc('sine', f * k, t, end, q); o.detune.setValueAtTime(-55, t); o.detune.linearRampToValueAtTime(0, t + .09); vg.connect(o.detune); } const b = ctx.createGain(); b.gain.value = .5; b.connect(g); hiss(t, dur + .3, filt('bandpass', f * 2, 5, b)); g.connect(to); },
    horn(to, t, f, dur, v) { const g = env(t, .05, v * .5, dur * .8, .16), low = filt('lowpass', 500, .8, g), end = t + dur + .3; low.frequency.setValueAtTime(420, t); low.frequency.linearRampToValueAtTime(2100, t + .08); low.frequency.linearRampToValueAtTime(1200, t + dur); for (const d of [-5, 5]) osc('sawtooth', f, t, end, low, d); g.connect(to); },
    accordion(to, t, f, dur, v) { const g = env(t, .04, v * .42, dur * .9, .08), low = filt('lowpass', 3200, .3, g), end = t + dur + .2; for (const d of [-9, 0, 9]) osc(REED, f, t, end, low, d); g.connect(to); },
    bass(to, t, f, dur, v) { const g = env(t, .01, v * .7, dur * .7, .14); osc('triangle', f, t, t + dur + .3, g); g.connect(to); },
  };
  const boom = (to, t, v, f0, f1, len) => { const g = env(t, .002, v, .01, len), o = osc('sine', f0, t, t + len + .1, g); o.frequency.exponentialRampToValueAtTime(f1, t + len * .35); g.connect(to); }, skin = (to, t, v, f, q, len) => { const g = env(t, .001, v, .004, len); hiss(t, len + .1, filt('bandpass', f, q, g)); g.connect(to); };
  const hit = {
    D: (to, t, v) => { boom(to, t, v * .9, 150, 74, .32); skin(to, t, v * .22, 700, 1, .04); }, T: (to, t, v) => { skin(to, t, v * .9, 2300, 1.6, .07); boom(to, t, v * .28, 420, 330, .06); }, k: (to, t, v) => skin(to, t, v * .4, 2900, 2, .05),
    S: (to, t, v) => { skin(to, t, v * .5, 3200, .5, .12); boom(to, t, v * .25, 230, 170, .08); }, K: (to, t, v) => boom(to, t, v * 1.1, 170, 46, .34), C: (to, t, v) => { for (const o of [0, .012, .026]) skin(to, t + o, v * .5, 1600, 1.1, .09); }, B: (to, t, v) => { boom(to, t, v * 1.05, 105, 52, .6); skin(to, t, v * .2, 380, .8, .09); },
  };
  const curve = Float32Array.from({ length: 257 }, (_, i) => Math.tanh((i / 128 - 1) * 2.6)), shape = to => { const w = ctx.createWaveShaper(); w.curve = curve; w.connect(to); return w; }; // warms a low note so that small speakers carry it
  const riq = (to, t, v) => { const g = env(t, .001, v * .3, .005, .09); hiss(t, .2, filt('highpass', 7200, .7, g)); g.connect(to); };
  return { play, hit, riq, shape, env, osc, hiss, filt, noise, skin, boom };
}

const PLUCKED = /oud|qanun|piano|harp/, BARS = e => e.tune.length;
/** One bar of an era, counted from its beginning. The tune comes first, the drums join it, and a second voice takes the repeat. */
function bar(b, era, n, t, to, change) {
  const e = { ...ERAS[era], ...change }, q = 30 / e.bpm, i = n % BARS(e), pass = Math.floor(n / BARS(e)) % 4, m = e.m, U = e.len, wob = () => (Math.random() - .5) * .012; const both = pass === 3 && e.alt[0] !== e.lead[0], [lead, oct, lv] = pass === 1 ? e.alt : e.lead;
  if (e.trap) { trap(b, e, n, i, t, to, q); return q * U; }
  const sing = (who, o, v, off = 0) => { let at = t + off; e.tune[i].forEach(([deg, len], k) => { if (deg != null) { const f = hz(m, deg, o), w = v * (k ? .86 : 1) * (.94 + Math.random() * .1);
    if (PLUCKED.test(who) && who !== 'piano' && len * q >= .75) { b.play[who](to, at + wob() + .006, f, len * q * .4, w); const step = .11 / q; for (let r = len * .4; r < len; r += step) b.play[who](to, at + r * q + wob(), f, q * .3, w * (.34 + .22 * r / len)); } // long notes on a string are held by tremolo
    else { b.play[who](to, at + .006, f, len * q, w); if (pass > 1 && len >= 2 && k === 0 && who !== 'horn') b.play[who](to, at - Math.min(.09, q * .3) + .01, hz(m, deg + 1, o), .08, w * .45); } } // a small turn before the note, later on
    at += len * q; }); };
  sing(lead, oct, lv); if (both) sing(e.alt[0], e.alt[1], e.alt[2] * .55, .012); if (e.under && n > 3 && e.under[0] !== lead) sing(e.under[0], e.under[1], e.under[2], .02);
  if (e.fall && i % 2) [7, 6, 5, 4].forEach((d, k) => b.play.strings(to, t + (U - 2 + k / 2) * q, hz(m, d, 1), q * .45, .16)); // the violins answer
  const root = e.roots[i];
  if (e.pluck) { const [p, po, pv] = e.pluck; let fig;
    if (e.waltz) { b.play.piano(to, t + .006, hz(m, root, -2), q * 2, pv * 1.1); for (const k of [2, 4]) for (const d of [0, 2, 4]) b.play.piano(to, t + k * q + wob() + .008, hz(m, root + d, -1), q * 1.3, pv * .42); fig = []; }
    else if (p === 'strings') fig = Array.from({ length: U }, (_, k) => k % 4 ? null : k ? 4 : 0); else if (p === 'harp') fig = [0, 4, 7, 9, 7, 4]; else fig = { 6: [0, null, 4, 7, 4, null], 7: [0, null, 4, null, 7, 4, null], 10: [0, null, 4, null, 7, null, 4, 7, 4, null] }[U] || [[0, null, 4, 7, null, 7, 4, null], [0, 4, null, 7, 4, null, 7, 4]][pass % 2];
    fig.forEach((d, k) => { if (d !== null) b.play[p](to, t + k * q + wob() + .008, hz(m, root + d, po), p === 'strings' ? q * 3.6 : q * 1.6, pv * (k ? .72 : 1)); }); }
  if (e.drone) for (const [o, v] of [[-2, .2], [-1, .1]]) { const g = b.env(t, Math.min(.6, q * 1.5), v * e.drone, q * (U - 1), q * 2), l = b.filt('lowpass', 620, .5, g); b.osc('sawtooth', hz(m, 0, o), t, t + q * (U + 2), l, 3); b.osc('sawtooth', hz(m, 4, o), t, t + q * (U + 2), l, -3); g.connect(to); }
  if (e.bass) for (const k of [0, 3, 4, 6].slice(0, 2 + n % 3)) b.play.bass(to, t + k * q, hz(m, k === 6 ? root + 4 : root, -2), q * 1.4, e.bass);
  const s = q / 2, fill = n > 0 && i === BARS(e) - 1; if (e.beat && (n > 0 || e.beat[0] === 'B')) [...e.beat].forEach((c, k) => { if (fill && c === '.' && k > U && k % 2 === 0) c = /[BSK]/.test(e.beat) ? 'S' : 'k'; if (c !== '.') b.hit[c](to, t + k * s + wob() * .4 + .005, .5 * (k ? .8 : 1) * (.9 + Math.random() * .15)); }); if (e.riq && n > 1) for (let k = 0; k < U * 2; k += 2) b.riq(to, t + k * s + .005, e.riq * (k % 8 === 4 ? 1.5 : k % 4 ? .55 : .9));
  return q * U;
}
/** A rap beat, every sound exactly on the grid: kick and bass together, clap on two and four, hats on the eighths, and the old tune cut short and dry like a sample. */
function trap(b, e, n, i, t, to, q) {
  const s = q / 2, turn = i % 8 === 7, hat = (at, v, len = .03) => { const g = b.env(at, .001, v, .002, len); b.hiss(at, len + .05, b.filt('highpass', 8200, .8, g)); g.connect(to); };
  const punch = at => { b.boom(to, at, .95, 210, 58, .26); b.skin(to, at, .4, 1500, .7, .018); b.skin(to, at, .35, 190, .8, .07); }; // a kick with a knock that a laptop can play
  let at = 0; if (e.lead) for (const [deg, len] of e.tune[i]) { if (deg !== null) { const hold = Math.min(len, 3) * q * .9; b.play[e.lead[0]](to, t + at * q, hz(e.m, deg, 0), hold, e.lead[2] * (at ? .9 : 1)); if (n > 3) b.play.oud(to, t + at * q, hz(e.m, deg, -1), hold, e.lead[2] * .6); } at += len; }
  if (!e.beat) return;
  [...(i % 2 ? e.tabla2 : e.tabla)].forEach((c, k) => { if (c !== '.') b.hit[c](to, t + k * s, (c === 'k' ? .62 : .8) * (k ? .88 : 1)); }); for (let k = 0; k < 16; k += 2) b.riq(to, t + k * s, .5 * (k % 8 === 4 ? 1.5 : k % 4 ? .55 : .9)); // the tabla opens alone with the tune
  if (!n) { for (const [k, v] of [[12, .4], [13, .45], [14, .6], [15, .7]]) b.hit.S(to, t + k * s, v); return; }
  [...(i % 2 ? e.beat2 : e.beat)].forEach((c, k) => { if (c === '.' || (turn && k > 11)) return; c === 'K' ? punch(t + k * s) : b.hit.C(to, t + k * s, .85); if (c === 'C') b.hit.S(to, t + k * s, .7);
    if (c === 'K' && k < 14) { const f = hz(e.m, e.roots[i], -2), len = (k === 0 ? 5 : k === 6 ? 1.6 : 6) * s, g = b.env(t + k * s, .004, .28, len * .75, .06); b.osc('sine', f, t + k * s, t + k * s + len + .1, b.shape(g)); g.connect(to); } });
  for (let k = 0; k < 8; k++) if (!turn || k < 6) hat(t + k * q, k % 2 ? .13 : .19, k === 7 ? .12 : .03);
}
function room(ctx, secs) { const n = ctx.sampleRate * secs, b = ctx.createBuffer(2, n, ctx.sampleRate); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); let lp = 0; for (let i = 0; i < n; i++) { lp += ((Math.random() * 2 - 1) - lp) * (.55 - .4 * i / n); d[i] = lp * (1 - i / n) ** 3.2; } } const v = ctx.createConvolver(); v.buffer = b; return v; }
function desk(ctx) {
  const out = ctx.createGain(), squeeze = ctx.createDynamicsCompressor(), music = ctx.createGain(), fx = ctx.createGain(), air = ctx.createGain(), send = ctx.createGain(), hall = room(ctx, 2.2);
  squeeze.threshold.value = -16; squeeze.ratio.value = 3; squeeze.attack.value = .008; squeeze.release.value = .2; out.connect(squeeze); squeeze.connect(ctx.destination); music.gain.value = .62; fx.gain.value = .7; air.gain.value = .5; send.gain.value = .3; music.connect(out); fx.connect(out); air.connect(out); music.connect(send); fx.connect(send); send.connect(hall); hall.connect(out); const dry = ctx.createGain(), touch = ctx.createGain(); dry.gain.value = .62; touch.gain.value = .06; const press = ctx.createWaveShaper(); press.curve = Float32Array.from({ length: 1025 }, (_, i) => Math.tanh((i / 512 - 1) * 1.5) / 1.1); dry.connect(press); press.connect(out); dry.connect(touch); touch.connect(hall); return { out, music, dry, fx, air }; // drums of today stay out of the big hall
}
function gramophone(ctx, b, to) { const hp = b.filt('highpass', 260, .7, to); return b.filt('lowpass', 3600, .9, hp); } // 1930: heard through a horn

/** Renders the first bars of an era without playing them. For tests. */
export async function render(era, bars = 4, change) { const rate = 32000, e = ERAS[era], secs = bars * e.len * 30 / e.bpm + 1, ctx = new OfflineAudioContext(1, Math.ceil(rate * secs), rate), b = band(ctx), d = desk(ctx), to = ctx.createGain(); d.out.gain.value = .8; to.gain.value = LEVEL[era]; to.connect(e.old ? gramophone(ctx, b, d.music) : e.trap ? d.dry : d.music); let t = .05; for (let n = 0; n < bars; n++) t += bar(b, era, n, t, to, change); return ctx.startRendering(); }

export function createSound(app) {
  let ctx = null, b, d, era = -1, lane = null, n = 0, next = 0, timer = 0, on = true, airs = [], lastYear = 0, lastTick = 0, lastTap = 0, event = 0; try { on = localStorage.getItem('cairo-sound') !== 'off'; } catch { /* private mode */ }
  function wake() { if (!on) return; if (!ctx) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return; ctx = new A(); b = band(ctx); d = desk(ctx); d.out.gain.value = 0; d.out.gain.linearRampToValueAtTime(.8, ctx.currentTime + 1.2); timer = setInterval(ahead, 70); } if (ctx.state === 'suspended' && !document.hidden) ctx.resume(); }
  for (const e of ['pointerdown', 'keydown']) addEventListener(e, wake, { capture: true }); // a browser lets a page sound only after a touch
  // the music plays on behind another tab; it stops only when the page itself is left
  document.addEventListener('visibilitychange', () => { if (!ctx) return; if (document.hidden) ahead(); else if (on && ctx.state !== 'running') ctx.resume(); });
  addEventListener('pagehide', () => ctx?.suspend()); addEventListener('pageshow', () => { if (ctx && on) ctx.resume(); });
  /** The new era takes the tune from its first note while the last one dies away. */
  function change(i) {
    const now = ctx.currentTime, first = era < 0; era = i; if (lane) { const g = lane.gain; g.cancelScheduledValues(now); g.setValueAtTime(g.value, now); g.linearRampToValueAtTime(0, now + 1.1); const old = lane; setTimeout(() => old.disconnect(), 5000); }
    lane = ctx.createGain(); lane.gain.setValueAtTime(first ? .3 : 0, now); lane.gain.linearRampToValueAtTime(LEVEL[i], now + .5); lane.connect(ERAS[i].old ? gramophone(ctx, b, d.music) : ERAS[i].trap ? d.dry : d.music); n = 0; next = now + (first ? .15 : .45); street(ERAS[i].air);
  }
  function ahead() {
    if (ctx.state !== 'running' || !on) return; const want = app.intro ? 0 : app.chapter; if (want !== era && !(app.moving && !app.playing)) change(want); if (era < 0) return; if (next < ctx.currentTime - .2) next = ctx.currentTime + .05; /* a hidden tab wakes only once a second, so write further ahead */ const far = document.hidden ? 3 : .6; while (next < ctx.currentTime + far) next += bar(b, era, n++, next, lane); passers();
  }
  // ---- the street: water, wind, a crowd, birds, hooves, trams, horns
  function street(a) {
    const now = ctx.currentTime; for (const g of airs) { g.gain.cancelScheduledValues(now); g.gain.setValueAtTime(g.gain.value, now); g.gain.linearRampToValueAtTime(0, now + 1.8); setTimeout(() => { g.src?.stop(); g.disconnect(); }, 2200); } airs = [];
    const bed = (v, type, f, q, sway, speed = 1) => { if (!v) return; const g = ctx.createGain(); g.gain.setValueAtTime(0, now); g.gain.linearRampToValueAtTime(v, now + 2); const w = b.filt(type, f, q, g); g.src = b.hiss(now, 36e3, w, speed); const l = ctx.createOscillator(), lg = ctx.createGain(); l.frequency.value = sway; lg.gain.value = f * .3; l.connect(lg); lg.connect(w.frequency); l.start(); l.stop(now + 36e3); g.connect(d.air); airs.push(g); };
    bed((a.water || 0) * .2, 'lowpass', 620, .6, .23); bed((a.wind || 0) * .16, 'bandpass', 420, 1.3, .09); bed((a.crowd || 0) * .13, 'bandpass', 560, 2.4, 1.7, .6); bed((a.traffic || 0) * .3, 'lowpass', 190, .7, .13);
  }
  function passers() {
    const t = ctx.currentTime; if (t < event) return; event = t + .5 + Math.random() * 1.6; const a = ERAS[era].air, pan = ctx.createStereoPanner(), r = Math.random(); pan.pan.value = Math.random() * 1.6 - .8; pan.connect(d.air);
    const kinds = ['birds', 'hooves', 'tram', 'horns'].filter(k => a[k] && Math.random() < a[k] * .6), k = kinds[r * kinds.length | 0]; if (!k) return;
    if (k === 'birds') { let q = t; for (let i = 0, c = 2 + r * 4 | 0; i < c; i++) { const f = 2600 + Math.random() * 1500, g = b.env(q, .015, .05, .03, .06), o = b.osc('sine', f, q, q + .16, g); o.frequency.linearRampToValueAtTime(f * (Math.random() < .5 ? 1.25 : .8), q + .08); g.connect(pan); q += .09 + Math.random() * .12; } }
    if (k === 'hooves') { for (let i = 0; i < 12; i++) b.skin(pan, t + i * .19 + (i % 2) * .03, .2 * Math.sin((i + 1) / 13 * Math.PI), i % 2 ? 820 : 1040, 5, .05); event = t + 3.4; }
    if (k === 'tram') { for (const o of [0, .26]) for (const [m, v] of [[1, .1], [2.76, .05], [5.4, .02]]) { const g = b.env(t + o, .002, v, .01, 1.1); b.osc('sine', 930 * m, t + o, t + o + 1.3, g); g.connect(pan); } event = t + 5; }
    if (k === 'horns') { const f = [370, 415, 466, 523][r * 4 | 0], dash = r < .5 ? [[0, .12], [.2, .3]] : [[0, .22]]; for (const [o, l] of dash) for (const m of [1, 1.26]) { const g = b.env(t + o, .01, .055, l, .05); b.osc('square', f * m, t + o, t + o + l + .1, b.filt('lowpass', 1500, .7, g)); g.connect(pan); } event = t + 2.4; }
  }
  // ---- answers to the hand
  const live = () => ctx && on && ctx.state === 'running';
  return {
    get on() { return on; }, get ctx() { return ctx; }, get era() { return era; }, render,
    toggle() { on = !on; try { localStorage.setItem('cairo-sound', on ? 'on' : 'off'); } catch { /* private mode */ } if (on) wake(); if (ctx) { const g = d.out.gain, t = ctx.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(on ? .8 : 0, t + .25); } },
    /** A cloth falls open, and the frame drum marks the new era. */
    cloth() { if (!live()) return; const t = ctx.currentTime + .01, g = b.env(t, .18, .3, .24, .4), f = b.filt('bandpass', 500, .8, g); f.frequency.linearRampToValueAtTime(2600, t + .3); f.frequency.linearRampToValueAtTime(700, t + .7); b.hiss(t, 1, f); g.connect(d.fx); b.hit.B(d.fx, t + .42, .5); },
    open() { if (!live()) return; const t = ctx.currentTime + .01, m = ERAS[Math.max(0, era)].m; [0, 2, 4, 7].forEach((s, i) => b.play.qanun(d.fx, t + i * .07, hz(m, s, 1), .5, .3 - i * .03)); },
    close() { if (live()) { const t = ctx.currentTime + .01, m = ERAS[Math.max(0, era)].m; [4, 0].forEach((s, i) => b.play.qanun(d.fx, t + i * .08, hz(m, s, 0), .4, .25)); } },
    tap() { if (live()) b.hit.k(d.fx, ctx.currentTime + .005, .6); },
    /** While years pass: the notches of the line of years under the hand, and builders tapping when the city grows. */
    years(p, held) {
      if (!live()) return; const now = ctx.currentTime, notch = Math.floor(p * N * 24); if (notch === lastYear) return; const up = notch > lastYear, big = Math.floor(notch / 24) !== Math.floor(lastYear / 24); lastYear = notch;
      if (held && now - lastTick > .035) { lastTick = now; b.skin(d.fx, now + .003, big ? .5 : .16, big ? 900 : 1500 + (notch % 6) * 70, 7, big ? .09 : .03); if (big) b.boom(d.fx, now + .003, .3, 190, 110, .14); }
      if (up && now - lastTap > .11) { lastTap = now; const pan = ctx.createStereoPanner(); pan.pan.value = Math.random() * 1.4 - .7; pan.connect(d.fx); b.skin(pan, now + .01, .1 + Math.random() * .1, 1900 + Math.random() * 1500, 9, .035); }
    },
  };
}
