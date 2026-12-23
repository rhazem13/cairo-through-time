// The time logic and the data behind it: node --test
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { CHAPTERS, DISTRICTS, LANDMARKS, POPULATION, RIVER, ROADS, SOURCES, WALLS, WATERS } from '../src/data/history.js';
import { PLACES } from '../src/data/images.js';
import { T } from '../src/i18n.js';
import { FIRST, LAST, N, chapterIndex, pOf, populationAt, restP, stands, yearOf } from '../src/time.js';

const find = id => LANDMARKS.find(l => l.id === id) ?? assert.fail(`no landmark ${id}`);
const groups = { CHAPTERS, LANDMARKS, DISTRICTS, WATERS, WALLS, ROADS, POPULATION, keyframes: RIVER.keyframes, places: RIVER.places };

test('chapters run from 641 to 2026 in order, with no gap and no overlap', () => {
  assert.equal(FIRST, 641); assert.equal(LAST, 2026); assert.ok(N >= 10 && N <= 12);
  CHAPTERS.forEach((c, i) => {
    assert.ok(c.from < c.to, c.id); assert.ok(c.year >= c.from && c.year <= c.to, `${c.id} rests outside itself`);
    if (i) assert.equal(c.from, CHAPTERS[i - 1].to, `gap before ${c.id}`);
  });
});

test('slider position and year are the same thing seen from two sides', () => {
  for (let y = FIRST; y <= LAST; y++) assert.ok(Math.abs(yearOf(pOf(y)) - y) < 1e-6, `year ${y}`);
  for (let i = 1; i <= 2000; i++) assert.ok(yearOf(i / 2000) > yearOf((i - 1) / 2000), 'time never runs backwards');
  assert.equal(pOf(300), -1); assert.equal(pOf(3000), 2);
  assert.equal(yearOf(-1), FIRST); assert.equal(yearOf(9), LAST);
});

test('every resting year opens its own chapter', () => {
  restP.forEach((p, i) => assert.equal(chapterIndex(Math.min(p, 1 - 1e-9)), i, CHAPTERS[i].id));
  assert.equal(chapterIndex(0), 0); assert.equal(chapterIndex(1), N - 1);
});

test('what stands in a given year', () => {
  const at = (id, y) => stands(find(id), y);
  assert.deepEqual([at('amr', 641), at('amr', 642)], [false, true]);
  assert.deepEqual([at('ibn-tulun', 870), at('ibn-tulun', 879)], [false, true]);
  assert.deepEqual([at('muhammad-ali', 1840), at('muhammad-ali', 1848)], [false, true]);
  assert.deepEqual([at('opera', 1868), at('opera', 1970), at('opera', 1971)], [false, true, false]);
  assert.deepEqual([at('cairo-tower', 1960), at('cairo-tower', 1961), at('cairo-tower', 2026)], [false, true, true]);
  assert.ok(at('pyramids', 641) && at('babylon', 641));
  const azbakiyya = WATERS.find(w => w.id === 'azbakiyya'); assert.ok(stands(azbakiyya, 1798) && !stands(azbakiyya, 1900));
});

test('every item has a source that exists, and every source has an address', () => {
  for (const [name, list] of Object.entries(groups)) for (const o of list) {
    assert.ok(o.sources?.length, `${name} ${o.id ?? o.year} has no source`);
    for (const s of o.sources) assert.ok(SOURCES[s], `${name} ${o.id ?? o.year}: unknown source ${s}`);
  }
  for (const [id, s] of Object.entries(SOURCES)) { assert.match(s.url, /^https?:\/\//, id); assert.ok(s.title, id); }
});

test('landmarks of the chapters exist, and every name over a building has its story', () => {
  for (const c of CHAPTERS) for (const id of c.landmarks) find(id);
  const drawn = ['early', 'mamluk', 'late'].map(f => readFileSync(new URL(`../src/bank/${f}.js`, import.meta.url), 'utf8')).join('\n'), marks = [...drawn.matchAll(/marks: \{([^}]*)\}/g)];
  assert.equal(marks.length, N, 'one set of names for every scene');
  for (const m of marks) { const ids = [...m[1].matchAll(/'?([a-z][a-z0-9-]*)'?: \[/g)].map(q => q[1]); assert.ok(ids.length, 'a scene with no names'); for (const id of ids) { const l = find(id); assert.ok(l.name.ar && l.name.en && l.text.ar && l.text.en, id); } }
  assert.equal(new Set(LANDMARKS.map(l => l.id)).size, LANDMARKS.length);
});

test('both languages are complete and carry no long dashes', () => {
  assert.deepEqual(Object.keys(T.ar).sort(), Object.keys(T.en).sort());
  const walk = (o, path) => {
    if (typeof o === 'string') { assert.doesNotMatch(o, /[—]/, path); return; }
    if (!o || typeof o !== 'object') return;
    if ('ar' in o || 'en' in o) { for (const l of ['ar', 'en']) assert.ok(o[l] && o[l].length !== 0, `${path} ${l}`); }
    for (const k in o) walk(o[k], `${path}.${k}`);
  };
  walk({ CHAPTERS, LANDMARKS, DISTRICTS, WATERS, RIVER, T }, 'data');
  for (const c of CHAPTERS) for (const l of ['ar', 'en']) assert.ok(c.text[l].length >= 2 && c.text[l].length <= 3, `${c.id} ${l}`);
});

test('population points are in order and the readout never jumps', () => {
  POPULATION.forEach((p, i) => i && assert.ok(p.year > POPULATION[i - 1].year));
  for (const p of POPULATION) if (p.year >= FIRST) assert.ok(Math.abs(populationAt(p.year) / p.value - 1) < .2, `${p.year}`);
  for (let y = FIRST + 1; y <= LAST; y++) assert.ok(Math.abs(Math.log(populationAt(y) / populationAt(y - 1))) < .35, `jump at ${y}`);
});

test('the river moved west: in 641 it ran over the ground of today’s Tahrir Square', () => {
  const years = RIVER.keyframes.map(k => k.year); assert.deepEqual(years, [...years].sort((a, b) => a - b));
  assert.equal(years[0], 641); assert.equal(years.at(-1), 2026);
  const east = (k, lat) => { const i = k.east.findIndex(q => q[0] <= lat), a = k.east[i - 1], b = k.east[i]; return a[1] + (b[1] - a[1]) * (a[0] - lat) / (a[0] - b[0]); };
  const tahrir = [30.0444, 31.2358];
  assert.ok(east(RIVER.keyframes[0], tahrir[0]) > tahrir[1]); assert.ok(east(RIVER.keyframes.at(-1), tahrir[0]) < tahrir[1]);
  for (const k of RIVER.keyframes) k.east.forEach((q, i) => assert.ok(q[1] > k.west[i][1], `${k.year}: banks crossed at ${q[0]}`));
});

test('then and now: files are here and every picture is credited', () => {
  assert.ok(PLACES.length >= 4 && PLACES.length <= 6);
  for (const p of PLACES) {
    find(p.landmark);
    for (const im of [p.then, p.now]) {
      assert.ok(existsSync(new URL(`../public/${im.src}`, import.meta.url)), im.src);
      for (const k of ['author', 'date', 'licence', 'title']) assert.ok(im[k], `${im.src} ${k}`);
      assert.match(im.page, /^https:\/\/commons\.wikimedia\.org\/wiki\/File:/); assert.match(im.licence, /^(Public domain|CC0|CC BY)/);
      const d = readFileSync(new URL(`../public/${im.src}`, import.meta.url)); assert.equal(d.readUInt16BE(0), 0xffd8, 'a real JPEG');
    }
    assert.ok(Math.abs(p.then.w / p.then.h - p.now.w / p.now.h) < .01, `${p.id}: frames differ`);
  }
});

test('every era has a tune of its own, and every bar of it is full', () => {
  const src = readFileSync(new URL('../src/sound.js', import.meta.url), 'utf8'), eras = new Function(`${src.slice(src.indexOf('const tune ='), src.indexOf('const LEVEL'))}; return ERAS`)();
  assert.equal(eras.length, N); assert.equal(new Set(eras.map(e => JSON.stringify(e.tune))).size, N); assert.equal(new Set(eras.map(e => e.beat ?? 'waltz')).size, N);
  eras.forEach((e, i) => { assert.equal(e.roots.length, e.tune.length, `era ${i}`); if (e.beat) assert.equal(e.beat.length, e.len * 2, `era ${i} drums`); e.tune.forEach((b, k) => assert.ok(Math.abs(b.reduce((a, n) => a + n[1], 0) - e.len) < 1e-9, `era ${i} bar ${k}`)); });
});

test('tonight: the kicks fall where the tune falls', () => {
  const src = readFileSync(new URL('../src/sound.js', import.meta.url), 'utf8'), now = new Function(`${src.slice(src.indexOf('const tune ='), src.indexOf('const LEVEL'))}; return ERAS`)()[11], hits = new Map();
  for (const b of now.tune) { let at = 0; for (const [d, l] of b) { if (d !== null) hits.set(at * 2, (hits.get(at * 2) ?? 0) + 1); at += l; } }
  for (const k of [0, 8]) { assert.equal(now.beat[k], 'K'); assert.ok(hits.get(k) >= now.tune.length / 2, `step ${k}`); } assert.equal(now.beat[4] + now.beat[12], 'CC');
});
