/** The journey: twelve painted scenes, one river, and a boat that sails from one to the next. */
import { Brush, mix } from './brush.js';
import { G, H, W } from './kit.js';
import { Stage } from './stage.js';
import { fustat, qahira, qatai, river, saladin } from './early.js';
import mamluk from './mamluk.js';
import { heliopolis, ismail, muhammadAli, nasr, ottoman, today } from './late.js';
import { car, carriage, tram } from './kit.js';
const camel = (...cloths) => b => cloths.forEach((c, i) => { b.camel(60 + i * 84, 116, 60, { cloth: c }); if (!i) b.person(18, 117, 33, '#e8dcc3', { load: 'staff' }); });
const cart = c => b => carriage(b, 60, 116, c), auto = (age, ...cs) => b => cs.forEach((c, i) => car(b, 50 + i * 120, 116, c, age, 1, age === 26));
export const SCENES = [fustat, qatai, qahira, saladin, mamluk, river, ottoman, muhammadAli, ismail, heliopolis, nasr, today];
const PASS = [camel('#a33a35', '#2f6d7a'), camel('#2f7680'), camel('#c98a2e', '#2f6d7a'), camel('#5b3f73'), camel('#b63a2b', '#2f7680'), camel('#2f7680', '#c98a2e'), camel('#c4452f'), camel('#7a4a78', '#a8485a'), cart('#2f4a5e'), b => tram(b, 20, 116, '#2f6d7a'), auto(70, '#f3ead2', '#c0452f'), auto(26, '#f3f3f8', '#b23a4a')]; // what goes by along the bank
const SPEED = [16, 14, 16, 13, 16, 15, 14, 14, 34, 44, 62, 78];

export function createBank(canvas, { small }) {
  const st = new Stage(canvas), max = st.g.getParameter(st.g.MAX_TEXTURE_SIZE), kept = SCENES.map(() => ({ hi: null, lo: null })), view = { w: 1, h: 1, VH: 940, vw: 1600, line: .245, f: .36, rtl: true, tall: false }; let want = [], jobs = null, sharp = 1.4;
  const art = (i, k, S) => { const s = SCENES[i]; if (k < s.layers.length) return s.layers[k][0](S); if (k === s.layers.length) return s.sky(Math.min(S, 1.2)); const b = new Brush(k === s.layers.length + 1 ? 420 : 260, k === s.layers.length + 1 ? 420 : 130, Math.max(S, .8), s.boat.pal, 3); const p = s.boat.pal; k === s.layers.length + 1 ? b.boat(196, 384, 1.65, { crew: 2, sail: mix('#fbeccd', p.stone, i === 11 ? .55 : .12), hull: mix('#7a3b2c', p.ink, i === 11 ? .4 : .1) }) : PASS[i](b); return b.c; };
  const COUNT = 7; // four layers, the sky, the near boat, the passer-by
  const paint = (i, S) => { const t = []; for (let k = 0; k < COUNT; k++) t.push(st.load(art(i, k, S))); return t; };
  const free = (i, k) => { if (kept[i][k]) { kept[i][k].forEach(t => st.drop(t)); kept[i][k] = null; } };
  /** One small piece of painting per call, so the picture never stops moving for long. */
  function work() {
    const i = want.find(j => !kept[j].hi); if (i != null) { if (jobs?.i !== i) { jobs?.t.forEach(t => st.drop(t)); jobs = { i, t: [] }; } jobs.t.push(st.load(art(i, jobs.t.length, sharp))); if (jobs.t.length === COUNT) { kept[i].hi = jobs.t; jobs = null; kept.forEach((_, j) => { if (!want.includes(j)) free(j, 'hi'); }); } return; }
    const l = kept.findIndex(q => !q.lo); if (l >= 0) kept[l].lo = paint(l, small ? .34 : .45);
  }
  const at = (i, k) => { const q = kept[i]; return (q.hi || (q.lo ||= paint(i, small ? .34 : .45)))[k]; };
  function place(i, X, z, time) {
    const s = SCENES[i], { line } = view, vh = view.VH / z, vw = view.vw / z, n = s.layers.length, sw = 1700, hh = view.VH * (1.02 - line), c = Math.max(view.vw / sw, hh / 700), w = sw * c / view.vw, h = 700 * c / view.VH, sx = view.rtl ? 0 : 1 - w, quads = [{ tex: at(i, n), x: sx, y: line - .02, w, h }];
    s.layers.forEach(([, k], j) => quads.push({ tex: at(i, j), x: -X * k / vw, y: line - (H - G) / vh, w: W / vw, h: H / vh }));
    const run = W + 700, go = (time * SPEED[i] + i * 700 + 900) % run - 350; quads.push({ tex: at(i, n + 2), x: (go - X * 1.06) / vw, y: line - 6 / vh, w: 260 / vw, h: 130 / vh });
    return { quads, deep: s.deep, shine: s.shine, sun: [sx + s.sun[0] * w, 0], boat: at(i, n + 1) };
  }
  const rest = i => SCENES[i].hero - view.vw * view.f, hold = (X, vw = view.vw) => Math.min(Math.max(X, 0), W / 1.06 - vw);
  return {
    view, stage: st, kept, work, marks: i => SCENES[i].marks,
    ready(i) { return !!kept[i].hi; },
    keep(list) { want = list; },
    size(w, h, dpr, rtl) { view.w = w; view.h = h; view.rtl = rtl; view.tall = w / h < .85; view.VH = view.tall ? 780 / w * h : Math.min(940, 1980 / w * h); view.vw = view.VH * w / h; view.line = view.tall ? .3 : .245; view.f = view.tall ? .5 : rtl ? .37 : .63; st.size(Math.round(w * dpr), Math.round(h * dpr)); sharp = Math.min(small ? 1.3 : 2, Math.max(.9, h / view.VH * dpr * 1.25), max / W); },
    /** a, b: scene numbers; t: 0 at a, 1 at b; look: { x, z } of a building to lean in on, 0..1 by near. */
    draw(a, b, t, time, look, near, sway) {
      const { rtl, line } = view, way = (b > a ? 1 : -1) * (rtl ? -1 : 1), T = view.tall ? 200 : 260, z = 1 + (look ? (look.z - 1) * near : 0), vw = view.vw / z;
      const X = i => { const home = hold(rest(i)); let x = home; if (look) { const aim = look.x - vw * view.f; x = home + (Math.min(Math.max(aim, 0), W / 1.06 - vw) - home) * near; } return x; }, xa = X(a) + way * T * t + sway, xb = X(b) - way * T * (1 - t) + sway;
      this.X = hold(t < .5 ? xa : xb, vw); this.z = z; const cut = Math.min(1, Math.max(0, (t - .12) / .76)), bw = view.tall ? 330 : 380;
      const boat = { x: (rtl ? .02 : .98 - bw / view.vw) + (view.tall ? 0 : Math.sin(time * .05) * .012), y: line * (view.tall ? .58 : .36) + Math.sin(time * 1.1) * .003, w: bw / view.vw, h: bw / view.VH }; if (view.tall) boat.x = rtl ? -.02 : .6; this.boat = boat;
      st.draw(place(a, hold(xa, vw), z, time), t > 0 ? place(b, hold(xb, vw), z, time) : null, { cut, from: way > 0 ? -1 : 1, line, time, boat });
    },
    /** Where a building of scene i is on the screen, in pixels. */
    point(i, id) { const m = SCENES[i].marks[id]; if (!m) return null; const [x, y, k = 1] = m, z = this.z, u = view.h / view.VH * z; return { x: (x - this.X * k) * u, y: view.h * (1 - view.line) - (G - y) * u }; },
    look(i, id) { const [x, y, k = 1] = SCENES[i].marks[id], X0 = hold(rest(i)); return { x: x + (1 - k) * X0, z: Math.min(1.55, Math.max(1.12, (view.tall ? 300 : 560) / (G - y))) }; },
  };
}
