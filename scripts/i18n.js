#!/usr/bin/env node
// Translation tooling. Run from the repo root.
//   node scripts/i18n.js source step05     English text of one lesson file, in the shape a translation uses
//   node scripts/i18n.js source roadmap    English step titles, phases and intros
//   node scripts/i18n.js check [lang]      check translations: every lesson and step present, same shape as English,
//                                           same HTML tags, links and placeholders; warns on text left in English
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');

// lesson files reference window.LESSONS / window.ROADMAP; core.js writes FR_I18N onto the global object
function load() {
  const ctx = {}; ctx.window = ctx; vm.createContext(ctx);
  const run = f => vm.runInContext(read(f), ctx, { filename: f });
  run('i18n/core.js'); run('i18n/ui.js'); run('content/roadmap.js');
  ctx.LESSONS = [];
  const byFile = {};
  for (let n = 0; n < 15; n++) {
    const f = `step${String(n).padStart(2, '0')}`, before = ctx.LESSONS.length;
    run(`content/lessons/${f}.js`);
    byFile[f] = ctx.LESSONS.slice(before);
  }
  return { ctx, I: ctx.FR_I18N, R: ctx.ROADMAP, byFile };
}

const [cmd, arg] = process.argv.slice(2);
const { ctx, I, R, byFile } = load();

if (cmd === 'source') {
  if (arg === 'roadmap') { console.log(JSON.stringify(I.extractRoadmap(R), null, 2)); process.exit(0); }
  const ls = byFile[arg];
  if (!ls) { console.error('usage: node scripts/i18n.js source step00..step14 | roadmap'); process.exit(2); }
  const out = {}; ls.forEach(l => { out[l.id] = I.extractLesson(l); });
  console.log(JSON.stringify(out, null, 2));
  process.exit(0);
}

if (cmd !== 'check') { console.error('usage: node scripts/i18n.js source <step00..step14|roadmap> | check [lang]'); process.exit(2); }

const langs = arg ? [arg] : I.LANGS.map(l => l.code).filter(c => c !== 'en');
let errors = 0, warnings = 0;
const tags = s => (String(s).match(/<\/?[a-z]+[^>]*>/gi) || []).map(x => x.replace(/\s.*?>/, '>').toLowerCase()).sort().join(' ');
const urls = s => (String(s).match(/\]\((https?:[^)]+)\)/g) || []).sort().join(' ');
const holders = s => (String(s).match(/\{\w+\}/g) || []).sort().join(' ');
// Compare a translation value with its English source, recursively.
function compare(en, tr, where, err, warn) {
  if (tr === undefined || tr === null) { if (en !== null && en !== '') err(`${where}: missing`); return; }
  if (Array.isArray(en)) {
    if (!Array.isArray(tr)) return err(`${where}: should be a list`);
    if (tr.length !== en.length) return err(`${where}: has ${tr.length} items, English has ${en.length}`);
    en.forEach((x, i) => compare(x, tr[i], `${where}[${i}]`, err, warn));
    return;
  }
  if (en && typeof en === 'object') {
    if (typeof tr !== 'object' || Array.isArray(tr)) return err(`${where}: should be an object`);
    for (const k of Object.keys(en)) compare(en[k], tr[k], `${where}.${k}`, err, warn);
    for (const k of Object.keys(tr)) if (!(k in en)) err(`${where}.${k}: not in English (unknown id or field)`);
    return;
  }
  if (typeof en === 'string') {
    if (typeof tr !== 'string') return err(`${where}: should be text`);
    if (en && !tr.trim()) return err(`${where}: empty`);
    if (tags(en) !== tags(tr)) err(`${where}: HTML tags differ (English: ${tags(en) || 'none'} / here: ${tags(tr) || 'none'})`);
    if (urls(en) !== urls(tr)) err(`${where}: links differ from English`);
    if (holders(en) !== holders(tr)) err(`${where}: placeholders differ`);
    if (en.length > 24 && en === tr && !/^https?:/.test(en)) warn(`${where}: same as English`);
  }
}

for (const lang of langs) {
  const dir = path.join(root, 'content/i18n', lang);
  const err = m => { errors++; console.log(`ERROR  [${lang}] ${m}`); };
  const warn = m => { warnings++; console.log(`warn   [${lang}] ${m}`); };
  if (!fs.existsSync(dir)) { err(`no folder content/i18n/${lang}`); continue; }
  // a fresh, empty translation table for this language
  I.roadmap = {}; I.lessons = {};
  const run = f => { try { vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8'), ctx, { filename: `${lang}/${f}` }); return true; } catch (e) { err(`${f} does not load: ${e.message}`); return false; } };
  if (!fs.existsSync(path.join(dir, 'roadmap.js'))) err('roadmap.js missing');
  else if (run('roadmap.js')) compare(I.extractRoadmap(R), I.roadmap, 'roadmap', err, warn);
  for (const [f, ls] of Object.entries(byFile)) {
    if (!fs.existsSync(path.join(dir, f + '.js'))) { if (ls.length) err(`${f}.js missing`); continue; }
    const before = new Set(Object.keys(I.lessons));
    if (!run(f + '.js')) continue;
    const added = Object.keys(I.lessons).filter(k => !before.has(k));
    for (const k of added) if (!ls.some(l => l.id === k)) err(`${f}.js: lesson ${k} does not belong to this file`);
    for (const l of ls) compare(I.extractLesson(l), I.lessons[l.id], `${f}/${l.id}`, err, warn);
  }
  // interface strings
  const ui = I.ui[lang] || {}, en = I.ui.en || {};
  for (const k of Object.keys(en)) if (!(k in ui)) err(`ui: missing ${k}`);
}
console.log(`\ntranslations ${langs.join(', ')} · ${errors} errors · ${warnings} warnings`);
process.exit(errors ? 1 : 0);
