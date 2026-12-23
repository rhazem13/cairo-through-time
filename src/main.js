import './style.css';
import { CHAPTERS } from './data/history.js';
import { N } from './time.js';
import { T } from './i18n.js';
import { createBank } from './bank/bank.js';
import { createUI } from './ui/ui.js';
import { createSound } from './sound.js';

const canvas = document.getElementById('river'), veil = document.getElementById('veil'), calmMotion = matchMedia('(prefers-reduced-motion: reduce)'), clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const small = matchMedia('(pointer: coarse)').matches && Math.min(screen.width, screen.height) < 820, STAY = 8; // seconds the story waits in every era
const app = {
  lang: document.documentElement.lang === 'en' ? 'en' : 'ar', u: N - 1, goal: N - 1, chapter: N - 1, intro: true, playing: false, moving: false, focus: null, trip: null, wait: 0, held: false,
  /** Sail to an era. Neighbours pass along the bank, a far one comes in at once while the years run by. */
  go(i, byHand = true) {
    i = clamp(i, 0, N - 1); if (byHand) this.pause(); this.intro = false; ui.close(); const from = this.trip ? (this.trip.t < .5 ? this.trip.a : this.trip.b) : Math.round(this.u); if (from === i && !this.trip) { this.goal = i; ui.render(); return; }
    this.trip = { a: from, b: i, t: 0, secs: calmMotion.matches ? .01 : from === i ? .01 : 2.1 + Math.min(1.4, Math.abs(i - from) * .14) }; this.goal = i; bank.keep([i, from]);
  },
  /** The hand on the little boat. */
  drag(u) { this.intro = false; this.pause(); ui.close(); if (this.trip) { this.u = this.trip.t < .5 ? this.trip.a : this.trip.b; this.trip = null; } this.goal = clamp(u, 0, N - 1); this.held = true; },
  drop() { if (!this.held) return; this.held = false; this.goal = Math.round(this.goal); },
  play() { const start = this.intro || this.u > N - 1.01; this.playing = true; this.wait = 0; if (start) this.go(0, false); else ui.close(); ui.buttons(); },
  pause() { if (this.playing) { this.playing = false; ui.buttons(); } },
  open(id) { this.pause(); this.focus = id; this.sound.open(); ui.open(id); },
  shut() { if (this.focus) { this.focus = null; this.sound.close(); ui.render(); } },
  setLang(l) { this.lang = l; try { localStorage.setItem('cairo-lang', l); } catch { /* private mode */ } ui.words(); fit(); },
};
let bank; try { bank = app.bank = createBank(canvas, { small }); } catch (e) { console.error(e); veil.innerHTML = `<p>${T[app.lang].noGl}</p>`; throw e; }
app.sound = createSound(app); const ui = createUI(app);
canvas.addEventListener('webglcontextrestored', () => location.reload()); canvas.addEventListener('webglcontextlost', e => e.preventDefault());

// ---- the hand on the river: pull sideways to sail, the wheel and the arrow keys go one era on
let pull = null, wheel = 0, mouse = 0, lean = 0;
canvas.addEventListener('pointerdown', e => { if (app.intro) return; pull = { x: e.clientX, u: app.goal, live: false }; canvas.setPointerCapture(e.pointerId); });
canvas.addEventListener('pointermove', e => { mouse = e.pointerType === 'mouse' ? e.clientX / innerWidth - .5 : 0; if (!pull) return; const dx = e.clientX - pull.x; if (!pull.live) { if (Math.abs(dx) < 9) return; pull.live = true; pull.u = app.trip ? app.goal : app.u; canvas.classList.add('held'); } app.drag(pull.u + dx * (app.lang === 'ar' ? 1 : -1) / Math.min(innerWidth * .8, 760)); });
const lift = () => { if (pull?.live) { const d = app.goal - pull.u, base = Math.round(pull.u); app.held = false; app.goal = clamp(Math.abs(d) > .12 && Math.round(app.goal) === base ? base + Math.sign(d) : Math.round(app.goal), 0, N - 1); } else if (pull && app.focus) app.shut(); pull = null; canvas.classList.remove('held'); };
canvas.addEventListener('pointerup', lift); canvas.addEventListener('pointercancel', lift);
addEventListener('wheel', e => { if (e.target.closest('dialog,.words') || app.intro) return; const now = performance.now(); if (now - wheel < 900 || Math.abs(e.deltaY) + Math.abs(e.deltaX) < 12) return; wheel = now; app.go((app.trip ? app.goal : Math.round(app.u)) + Math.sign(e.deltaY || e.deltaX)); }, { passive: true });
addEventListener('keydown', e => {
  if (e.target.closest?.('dialog')) return; const on = app.lang === 'ar' ? { ArrowLeft: 1, ArrowRight: -1 } : { ArrowRight: 1, ArrowLeft: -1 }, step = { ...on, ArrowDown: -1, ArrowUp: 1, PageUp: 1, PageDown: -1 }[e.key], cur = Math.round(app.goal);
  if (e.key === 'Escape') app.shut(); else if (/^[mM]$/.test(e.key)) { app.sound.toggle(); ui.buttons(); } else if (e.key === ' ' && !e.target.closest('button,[role=slider]')) { e.preventDefault(); app.playing ? app.pause() : app.play(); } else if (step) { e.preventDefault(); app.go(app.intro ? 0 : cur + step); } else if (e.key === 'Home') app.go(0); else if (e.key === 'End') app.go(N - 1);
});

// ---- size and sharpness: fewer pixels when the machine cannot keep up
const maxDpr = Math.min(devicePixelRatio || 1, 2); let scale = 1, slow = 0, count = 0, last = performance.now(), near = 0, look = null, first = true;
const fit = () => { bank.size(innerWidth, innerHeight, maxDpr * scale, app.lang === 'ar'); ui.fit(); }; fit(); addEventListener('resize', fit);
function pace(ms) { slow += ms; if (++count < 60) return; const a = slow / count; slow = count = 0; const s = a > 24 ? Math.max(.55, scale * .85) : a < 12 ? Math.min(1, scale * 1.08) : scale; if (Math.abs(s - scale) > .02) { scale = s; bank.size(innerWidth, innerHeight, maxDpr * scale, app.lang === 'ar'); } }
const ease = t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
const probe = window.cairo = { app, bank, ui, frames: 0, get scale() { return scale; } };

function frame(now) {
  requestAnimationFrame(frame); const ms = now - last, dt = Math.min(.05, ms / 1000), calm = calmMotion.matches, time = calm ? 0 : now / 1000; last = now; let a, b, t; const was = app.u;
  if (app.trip) { const q = app.trip; q.t = Math.min(1, q.t + dt / q.secs); const e = ease(q.t); a = q.a; b = q.b; t = e; app.u = q.a + (q.b - q.a) * e; if (q.t >= 1) { app.trip = null; app.u = q.b; a = b; t = 0; } }
  else { app.u += (app.goal - app.u) * (calm ? 1 : 1 - Math.exp(-dt * (app.held ? 14 : 4.5))); if (Math.abs(app.goal - app.u) < 1e-3) app.u = app.goal; a = Math.floor(app.u); t = app.u - a; b = Math.min(N - 1, a + 1); }
  app.moving = !!app.trip || Math.abs(app.u - was) > 1e-4 || app.u !== Math.round(app.u); const c = t < .5 ? a : b; if (c !== app.chapter) { app.chapter = c; } ui.settle(!app.moving || (!app.held && !app.trip && Math.abs(app.u - Math.round(app.u)) < .06));
  if (app.playing && !app.moving) { app.wait += dt; if (app.wait > STAY) { app.wait = 0; if (app.chapter < N - 1) app.go(app.chapter + 1, false); else app.pause(); } } if (app.moving) app.wait = 0;
  const i = app.chapter; if (!app.moving) { bank.keep([i, Math.min(N - 1, i + 1), Math.max(0, i - 1)]); bank.work(); } else if (!app.held && !bank.ready(app.goal) && app.trip?.t < .1) bank.work();
  if (app.focus) look = bank.look(i, app.focus); near += ((app.focus ? 1 : 0) - near) * (calm ? 1 : 1 - Math.exp(-dt * 3.4)); if (near < .001) look = null; lean += (mouse - lean) * (1 - Math.exp(-dt * 3));
  bank.draw(a, b, t, time, look, near, calm ? 0 : Math.sin(time * .09) * 14 + lean * 46); app.sound.years(app.u / (N - 1), app.held); ui.frame(time); probe.frames++;
  if (ms < 200 && !document.hidden && !first) pace(ms); first = false;
}
const q = new URLSearchParams(location.search).get('era'); if (q != null) { app.intro = false; app.u = app.goal = app.chapter = clamp(+q || 0, 0, N - 1); }
ui.words(); bank.keep([app.chapter]); while (!bank.ready(app.chapter)) bank.work();
veil.classList.add('off'); setTimeout(() => veil.remove(), 900); requestAnimationFrame(t => { last = t; frame(t); });
