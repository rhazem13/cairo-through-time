// The words in the sky, the names over the buildings, and the line of years with its little boat.
import { CHAPTERS, LANDMARKS, SOURCES } from '../data/history.js';
import { PLACES } from '../data/images.js';
import { T, digits, people, say } from '../i18n.js';
import { SCENES } from '../bank/bank.js';
import { N, populationAt } from '../time.js';
const $ = s => document.querySelector(s), YEARS = CHAPTERS.map(c => c.year), find = id => LANDMARKS.find(l => l.id === id);
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids.filter(k => k != null && k !== '')); return e; };
/** The year between two eras, for the counter that runs while the boat sails. */
export const yearAt = u => { const i = Math.min(N - 2, Math.max(0, Math.floor(u))); return Math.round(YEARS[i] + (YEARS[i + 1] - YEARS[i]) * (u - i)); };

export function createUI(app) {
  const t = k => T[app.lang][k], root = document.documentElement, words = $('.words'), year = $('#year'), pins = $('#pins'), line = $('#years'), handle = $('#handle'); let shown = '', calm = false, lastYear = '', tags = [], tint = -1, tail = 0; const tallScreen = () => app.bank.view.tall;
  /** Every word comes up on its own, one after the other. */
  const rise = (tag, cls, text, from, gap) => { const e = el(tag, { className: cls, ariaLabel: text }); text.split(' ').forEach((w, i) => { const s = el('span', { textContent: w, ariaHidden: 'true' }); s.style.setProperty('--d', `${from + i * gap}ms`); e.append(s, ' '); }); return e; };
  function render() {
    const key = `${app.intro}${app.chapter}${app.focus}${app.lang}`; if (key === shown) return; shown = key; const L = app.lang, c = CHAPTERS[app.chapter], box = el('div', { className: 'page' });
    if (app.intro) box.append(rise('h2', 'name', t('title'), 150, 130), rise('p', 'text', t('lead'), 500, 26), el('button', { className: 'start', onclick: () => app.play(), textContent: t('play') }), el('p', { className: 'note', textContent: t('gathered') }));
    else if (app.focus) { const l = find(app.focus), pl = PLACES.find(q => q.landmark === l.id); box.append(rise('h2', '', say(l.name, L), 0, 60), rise('p', 'text', say(l.text, L), 160, 22)); if (l.builder) box.append(el('p', { className: 'by', textContent: say(l.builder, L) })); const row = el('div', { className: 'row' }); if (pl) row.append(el('button', { className: 'photo', onclick: () => plate(pl) }, el('img', { src: pl.then.src, alt: '' }), t('compare'))); row.append(el('button', { className: 'back', textContent: t('back'), onclick: () => app.shut() })); box.append(row); }
    else { const text = c.text[L].map(s => digits(s, L)).join(' '), n = text.split(' ').length; box.append(rise('h2', '', say(c.title, L), 60, 90), rise('p', 'text', text, 220, 15), el('p', { className: 'people', textContent: digits(t('people')(people(populationAt(c.year), L)), L) })); box.lastChild.style.setProperty('--d', `${320 + n * 15}ms`); const row = el('div', { className: 'see' }); for (const id of Object.keys(SCENES[app.chapter].marks)) row.append(el('button', { textContent: say(find(id).name, L), onclick: () => app.open(id) })); box.append(row); }
    document.body.dataset.mode = app.intro ? 'intro' : app.focus ? 'near' : 'era'; words.replaceChildren(box); words.scrollTop = 0; fitWords(); names(); buttons();
  }
  /** Long stories are set a little smaller rather than cut. */
  function fitWords() { const p = words.firstElementChild; if (!p) return; let k = 1; words.style.setProperty('--k', 1); while (k > .62 && p.scrollHeight > words.clientHeight + 1) words.style.setProperty('--k', k = +(k - .03).toFixed(2)); }
  function names() { pins.replaceChildren(); tags = app.intro ? [] : Object.keys(SCENES[app.chapter].marks).map((id, i) => { const b = el('button', { className: 'pin', onclick: () => app.focus === id ? app.shut() : app.open(id) }, el('span', { textContent: say(find(id).name, app.lang) }), el('i')); b.style.setProperty('--d', `${700 + i * 160}ms`); b.classList.toggle('on', app.focus === id); pins.append(b); return { id, b }; }); }

  // ---- the line of years
  const nodes = YEARS.map((y, i) => { const b = el('button', { tabIndex: -1, onclick: () => app.go(i) }); b.style.setProperty('--p', i / (N - 1)); line.append(b); return b; });
  const ripple = () => { const n = Math.max(4, Math.round(line.clientWidth / 44)), k = 1200 / n / 2; let d = 'M0 10'; for (let i = 0; i < n; i++) d += `q${k / 2} -7 ${k} 0t${k} 0`; $('#wave path').setAttribute('d', d); };
  let grab = null; const spot = x => { const r = line.getBoundingClientRect(), f = (x - r.left) / r.width; return (app.lang === 'ar' ? 1 - f : f) * (N - 1); };
  line.addEventListener('pointerdown', e => { if (e.button) return; grab = { x: e.clientX, live: false }; });
  addEventListener('pointermove', e => { if (!grab) return; if (!grab.live && Math.abs(e.clientX - grab.x) < 6) return; grab.live = true; line.classList.add('held'); app.drag(spot(e.clientX)); });
  addEventListener('pointerup', e => { if (!grab) return; const live = grab.live; grab = null; line.classList.remove('held'); if (live) app.drop(); else if (!e.target.closest('#years button')) app.go(Math.round(spot(e.clientX))); }); addEventListener('pointercancel', () => { grab = null; line.classList.remove('held'); app.drop(); });

  // ---- then and now, sources
  const dlg = $('#plate'), src = $('#sources'), closer = d => el('button', { className: 'close', ariaLabel: t('close'), textContent: '×', onclick: () => d.close() });
  const when = im => (im.caption.ar.includes('حوالي') ? (app.lang === 'ar' ? 'حوالي ' : 'about ') : '') + digits(im.date.match(/\d{4}/g).join(' – '), app.lang);
  function plate(pl) {
    const L = app.lang, frame = el('div', { className: 'wipe' }), range = el('input', { type: 'range', min: 0, max: 100, value: 50, ariaLabel: t('wipe') }); frame.style.setProperty('--ar', pl.then.w / pl.then.h); frame.style.setProperty('--x', '50%'); range.oninput = () => frame.style.setProperty('--x', range.value + '%');
    frame.append(el('img', { src: pl.now.src, alt: say(pl.now.caption, L), draggable: false }), el('img', { src: pl.then.src, alt: say(pl.then.caption, L), className: 'then', draggable: false }), el('i'), el('span', { className: 'tag a', textContent: `${t('then')} ${when(pl.then)}` }), el('span', { className: 'tag b', textContent: t('now') }), range);
    const credit = im => el('p', {}, el('span', { textContent: say(im.caption, L) + ' ' }), el('a', { href: im.page, target: '_blank', rel: 'noopener', textContent: [im.author, im.licence, im.changes?.[L]].filter(Boolean).join(L === 'ar' ? '، ' : ', ') }));
    const list = el('div', { className: 'places' }); for (const q of PLACES) list.append(el('button', { textContent: say(q.title, L), ariaCurrent: q === pl ? 'true' : null, onclick: () => plate(q) }));
    dlg.replaceChildren(el('div', { className: 'bar' }, el('h2', { textContent: say(pl.title, L) }), closer(dlg)), frame, el('div', { className: 'notes' }, credit(pl.then), credit(pl.now)), list); if (!dlg.open) dlg.showModal(); range.focus();
  }
  function sources() {
    const L = app.lang, comma = L === 'ar' ? '، ' : ', ', ref = id => { const s = SOURCES[id]; return s && el('li', {}, el('a', { href: s.url, target: '_blank', rel: 'noopener', textContent: s.title }), el('span', { textContent: [s.author, s.year].filter(Boolean).join(comma) })); }, body = el('div', { className: 'sheet' }, el('div', { className: 'bar' }, el('h2', { textContent: t('credits') }), closer(src)), el('p', { textContent: t('gathered') }), el('h3', { textContent: t('facts') }));
    CHAPTERS.forEach((c, i) => { const ids = new Set(c.sources); for (const id of new Set([...c.landmarks, ...Object.keys(SCENES[i].marks)])) (find(id).sources || []).forEach(s => ids.add(s)); body.append(el('details', {}, el('summary', { textContent: say(c.title, L) }), el('ul', {}, ...[...ids].filter(id => id !== 'osm').map(ref).filter(Boolean)))); });
    const im = el('ul', {}); for (const p of PLACES) for (const k of ['then', 'now']) { const q = p[k]; im.append(el('li', {}, el('a', { href: q.page, target: '_blank', rel: 'noopener', textContent: q.title }), el('span', {}, `${q.author}${comma}${when(q)}${comma}`, el('a', { href: q.licenceUrl || q.page, target: '_blank', rel: 'noopener', textContent: q.licence }), q.changes ? comma + q.changes[L] : ''))); }
    body.append(el('h3', { textContent: t('images') }), im, el('h3', { textContent: t('type') }), el('ul', {}, ...CODE[L].map(([a, u, n]) => el('li', {}, el('a', { href: u, target: '_blank', rel: 'noopener', textContent: a }), el('span', { textContent: n }))))); src.replaceChildren(body); src.showModal();
  }
  for (const d of [dlg, src]) d.addEventListener('click', e => { if (e.target === d) d.close(); });

  function buttons() {
    const b = $('#btn-play'); b.ariaLabel = b.title = t(app.playing ? 'pause' : 'play'); b.querySelector('path').setAttribute('d', app.playing ? 'M6 4h4.500v16H6zM13.500 4H18v16h-4.500z' : app.lang === 'ar' ? 'M18 3v18L4 12z' : 'M6 3v18l14-9z'); b.classList.toggle('on', app.playing);
    const m = $('#btn-sound'), on = app.sound?.on ?? true; m.ariaPressed = on; m.ariaLabel = m.title = t(on ? 'mute' : 'unmute'); m.classList.toggle('off', !on);
  }
  $('#btn-play').onclick = () => app.playing ? app.pause() : app.play(); $('#btn-sources').onclick = sources; $('#btn-sound').onclick = () => { app.sound.toggle(); buttons(); }; $('#btn-lang').onclick = () => app.setLang(app.lang === 'ar' ? 'en' : 'ar');
  document.addEventListener('click', e => { if (e.target.closest('nav button, dialog button, #btn-play')) app.sound?.tap(); });
  document.fonts?.ready.then(fitWords); document.fonts?.addEventListener('loadingdone', fitWords); // again when its own lettering has arrived

  return {
    render, buttons, plate, close() { if (app.focus) { app.focus = null; } },
    open() { render(); },
    /** Words leave while the boat sails and come back when it arrives. */
    settle(v) { if (v !== calm) { calm = v; document.body.classList.toggle('sailing', !v); if (v) { shown = ''; render(); } } },
    words() {
      root.lang = app.lang; root.dir = app.lang === 'ar' ? 'rtl' : 'ltr'; document.title = t('title'); $('h1').textContent = t('title'); $('#btn-sources').textContent = t('sources'); const l = $('#btn-lang'); l.textContent = t('lang'); l.lang = app.lang === 'ar' ? 'en' : 'ar'; l.ariaLabel = t('langLabel'); handle.ariaLabel = t('slider'); nodes.forEach((b, i) => { b.textContent = digits(YEARS[i], app.lang); b.ariaLabel = `${digits(YEARS[i], app.lang)}, ${say(CHAPTERS[i].title, app.lang)}`; }); shown = lastYear = ''; render(); buttons();
    },
    fit() { fitWords(); ripple(); },
    frame() {
      const y = digits(yearAt(app.u), app.lang); if (y !== lastYear) { lastYear = y; year.textContent = y; handle.ariaValueNow = yearAt(app.u); handle.ariaValueText = `${y}, ${say(CHAPTERS[app.chapter].title, app.lang)}`; }
      handle.style.setProperty('--p', (app.u / (N - 1)).toFixed(5)); if (tint !== app.chapter) { tint = app.chapter; const s = SCENES[tint]; for (const k of ['shade', 'ink', 'num']) root.style.setProperty(`--${k}`, s[k]); nodes.forEach((b, i) => b.classList.toggle('on', i === tint)); }
      if (calm) { const placed = [], r = words.firstElementChild?.getBoundingClientRect() ?? { left: 0, right: 0, bottom: 0 }; tail = Math.min(r.bottom, words.getBoundingClientRect().bottom); for (const q of tags) { const p = app.bank.point(app.chapter, q.id); if (!p) continue; const w = q.w ||= q.b.offsetWidth, h = 30; let y = Math.max(p.y, tallScreen() ? tail + 46 : 96), x = p.x; for (const o of placed) if (Math.abs(o.x - x) < (o.w + w) / 2 + 6 && Math.abs(o.y - y) < h) y = o.y - h - 4; placed.push({ x, y, w }); q.b.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-100%)`; const off = x < w / 2 || x > innerWidth - w / 2 || (app.focus !== q.id && x + w / 2 > r.left + 4 && x - w / 2 < r.right - 4 && y - 34 < tail && !tallScreen()); if (off !== q.off) { q.off = off; q.b.classList.toggle('away', off); } } }
    },
  };
}
const CODE = {
  ar: [['Fustat', 'https://github.com/Kief-Type-Foundry/Fustat', 'النصوص، محمد جابر، SIL OFL'], ['Lalezar', 'https://github.com/BornaIz/Lalezar', 'العناوين والسنين، من خطوط أفيشات السينما، برنا إيزدبناه، SIL OFL']],
  en: [['Fustat', 'https://github.com/Kief-Type-Foundry/Fustat', 'text, Mohamed Gaber, SIL OFL'], ['Lalezar', 'https://github.com/BornaIz/Lalezar', 'headings and years, after the lettering of film posters, Borna Izadpanah, SIL OFL']],
};
