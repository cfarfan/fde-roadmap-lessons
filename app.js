/* Field Ready — a static, offline, step-by-step lesson player.
 * Data: window.ROADMAP (generated from the roadmap README) and window.LESSONS
 * (one file per roadmap step under content/lessons). Lesson schema: see CONTENT.md.
 */
(() => {
  'use strict';
  const R = window.ROADMAP, L = window.LESSONS || [];
  const $ = (s, el = document) => el.querySelector(s);
  const main = $('#main'), nav = $('#nav'), search = $('#search');
  const SVGNS = 'http://www.w3.org/2000/svg';
  const KIND = {               // stripe color + tag per node kind
    user: ['--info', 'user'], client: ['--info', 'client'], app: ['--accent', 'app'], service: ['--accent', 'service'],
    model: ['--warn', 'model'], agent: ['--accent', 'agent'], tool: ['--good', 'tool'], data: ['--good', 'data'],
    infra: ['--ink-3', 'infra'], external: ['--ink-3', 'external'], metric: ['--info', 'metric'], note: ['--ink-3', ''],
    customer: ['--info', 'customer'], human: ['--info', 'human'],
  };
  const TONE = { accent: '--accent', good: '--good', bad: '--bad', info: '--info', warn: '--warn' };

  // ---------- data indexes ----------
  const steps = R.steps;
  const byStep = new Map(steps.map(s => [s.number, []]));
  L.forEach(l => { if (!byStep.has(l.step)) byStep.set(l.step, []); byStep.get(l.step).push(l); });
  const ordered = steps.flatMap(s => byStep.get(s.number));
  const lessonById = new Map(ordered.map(l => [l.id, l]));

  // ---------- storage ----------
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
    set(k, v) { localStorage.setItem(k, JSON.stringify(v)); },
  };
  let progress = store.get('fr.progress', {});
  let read = store.get('fr.read', {});
  const lessonState = id => progress[id] || { seen: -1, done: false };
  function markSeen(l, i) {
    const p = lessonState(l.id);
    p.seen = Math.max(p.seen, i);
    if (i >= l.steps.length - 1) p.done = true;
    progress[l.id] = p; store.set('fr.progress', progress); store.set('fr.last', l.id);
  }
  const stepDone = s => { const ls = byStep.get(s.number); return ls.filter(l => lessonState(l.id).done).length; };

  // ---------- helpers ----------
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const md = s => esc(s).replace(/\[([^\]]+)\]\((https?:[^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/`([^`]+)`/g, '<code>$1</code>');
  const para = t => (Array.isArray(t) ? t : [t]).map(p => `<p>${p}</p>`).join(''); // lesson text is trusted, authored HTML
  const css = v => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
  const el = (tag, attrs = {}, parent) => {
    const n = document.createElementNS(SVGNS, tag);
    for (const [k, v] of Object.entries(attrs)) if (v != null) n.setAttribute(k, v);
    if (parent) parent.appendChild(n);
    return n;
  };
  const stepLabel = s => `Step ${s.number}`;

  // ---------- sidebar ----------
  function renderNav(route) {
    const q = search.value.trim().toLowerCase();
    const curStep = route.lesson ? route.lesson.step : route.step ? route.step.number : null;
    let html = '';
    for (const s of steps) {
      const ls = byStep.get(s.number);
      const hits = q ? ls.filter(l => (l.title + ' ' + (l.summary || '') + ' ' + l.steps.map(x => x.title).join(' ')).toLowerCase().includes(q)) : ls;
      const modHit = q && (s.title.toLowerCase().includes(q) || s.links.some(k => k.title.toLowerCase().includes(q)));
      if (q && !hits.length && !modHit) continue;
      const open = q || curStep === s.number;
      html += `<div class="nav-mod"><a href="#/m/${s.id}" class="${route.step && route.step.number === s.number ? 'on' : ''}">
        <span class="num">${String(s.number).padStart(2, '0')}</span><span>${esc(s.title)}</span>
        <span class="cnt">${stepDone(s)}/${ls.length}</span></a>`;
      if (open && hits.length) {
        html += '<ul class="nav-les">' + hits.map(l => {
          const p = lessonState(l.id), cls = p.done ? 'done' : p.seen >= 0 ? 'part' : '';
          const on = route.lesson && route.lesson.id === l.id ? 'on' : '';
          return `<li><a class="${on}" href="#/l/${l.id}/1"><span class="dot ${cls}"></span>${esc(l.title)}</a></li>`;
        }).join('') + '</ul>';
      }
      html += '</div>';
    }
    nav.innerHTML = html || '<p class="empty">No lessons match.</p>';
    const total = ordered.length, done = ordered.filter(l => lessonState(l.id).done).length;
    $('#overall').innerHTML = `${done} of ${total} lessons complete<div class="bar"><i style="width:${total ? done / total * 100 : 0}%"></i></div>`;
    const on = nav.querySelector('.nav-les a.on');
    if (on && !q) on.scrollIntoView({ block: 'nearest' });
  }

  // ---------- views ----------
  function viewHome() {
    const last = lessonById.get(store.get('fr.last', null));
    const first = ordered[0];
    const phases = [];
    steps.forEach(s => { const p = phases.find(x => x.name === s.phase); p ? p.steps.push(s.number) : phases.push({ name: s.phase, steps: [s.number] }); });
    main.innerHTML = `
      <section class="hero">
        <h1>The Forward Deployed Engineer roadmap, one animated step at a time</h1>
        <p class="lede">A Forward Deployed Engineer takes an AI product from demo to production inside one customer's real systems, data, and workflows.
        These ${ordered.length} lessons follow the 15 steps of the <a href="${R.source}" target="_blank" rel="noopener">FDE Roadmap</a>.
        Each lesson is a diagram you step through: watch requests, tokens, and documents move, then check yourself with a quick question.
        The roadmap's ${steps.reduce((a, s) => a + s.links.length, 0)} blog posts and videos are listed on every step page for deeper reading.</p>
        <div class="cta">
          ${last ? `<a class="btn primary" href="#/l/${last.id}/${Math.max(1, lessonState(last.id).seen + 1)}">Continue: ${esc(last.title)} →</a>` : ''}
          ${first ? `<a class="btn ${last ? '' : 'primary'}" href="#/l/${first.id}/1">Start from the beginning</a>` : ''}
        </div>
        <div class="lifecycle">${phases.map(p => `<div><b>${esc(p.name)}</b>Step ${p.steps.join(', ')}</div>`).join('')}</div>
      </section>
      <h2>Modules</h2>
      <div class="grid">${steps.map(s => {
        const ls = byStep.get(s.number), d = stepDone(s);
        return `<a class="card" href="#/m/${s.id}"><span class="num">${stepLabel(s)} · ${esc(s.phase)}</span><h3>${esc(s.title)}</h3>
          <p>${ls.length} lesson${ls.length === 1 ? '' : 's'} · ${s.links.length} readings</p>
          <div class="bar"><i style="width:${ls.length ? d / ls.length * 100 : 0}%"></i></div></a>`;
      }).join('')}</div>
      <p class="lede" style="margin-top:24px;font-size:13px">Keyboard: <span class="kbd">←</span> / <span class="kbd">→</span> move through a lesson,
      <span class="kbd">/</span> searches. Progress is saved in this browser only.</p>`;
  }

  function viewStep(s) {
    const ls = byStep.get(s.number);
    main.innerHTML = `
      <div class="crumbs"><a href="#/">Home</a> / ${stepLabel(s)}</div>
      <h1>${stepLabel(s)}: ${esc(s.title)}</h1>
      <p><span class="chip phase">${esc(s.phase)}</span><span class="chip">${ls.length} lessons</span><span class="chip">${s.links.length} readings</span></p>
      <div class="intro">${s.intro.filter(x => !x.startsWith('•')).map(x => `<p>${md(x)}</p>`).join('')}
        ${s.intro.some(x => x.startsWith('•')) ? '<ul>' + s.intro.filter(x => x.startsWith('•')).map(x => `<li>${md(x.slice(2))}</li>`).join('') + '</ul>' : ''}</div>
      <h2>Lessons</h2>
      ${ls.length ? `<ol class="lesson-list">${ls.map((l, i) => {
        const p = lessonState(l.id), cls = p.done ? 'done' : p.seen >= 0 ? 'part' : '';
        return `<li><a href="#/l/${l.id}/1"><span class="dot ${cls}"></span><span><b>${i + 1}. ${esc(l.title)}</b>
          <small>${esc(l.summary || '')} · ${l.steps.length} steps</small></span></a></li>`;
      }).join('')}</ol>` : '<p class="empty">No lessons yet.</p>'}
      ${s.links.length ? `<h2>Reading list from the roadmap</h2>
      <p class="lede" style="font-size:13px">Tick what you've read. Links open the original posts and videos online.</p>
      <ul class="reading">${s.links.map(k => `<li class="${read[k.url] ? 'read' : ''}"><input type="checkbox" data-url="${esc(k.url)}" ${read[k.url] ? 'checked' : ''} aria-label="Mark read">
        <span><a href="${esc(k.url)}" target="_blank" rel="noopener">${esc(k.title)}</a>${k.video ? '<span class="vid">VIDEO</span>' : ''}</span></li>`).join('')}</ul>` : ''}`;
    main.querySelectorAll('.reading input').forEach(cb => cb.addEventListener('change', () => {
      if (cb.checked) read[cb.dataset.url] = true; else delete read[cb.dataset.url];
      store.set('fr.read', read); cb.closest('li').classList.toggle('read', cb.checked);
    }));
  }

  // ---------- diagram ----------
  let anim = null;
  function geometry(l) {
    const nodes = new Map();
    (l.nodes || []).forEach(n => {
      const g = { w: 150, h: 58, ...n };
      // grow the box so the tag, label and widest sub text that this node ever shows all fit
      const subs = [g.sub || '', ...(l.steps || []).map(s => (s.subs || {})[n.id]).filter(Boolean)];
      const subLines = Math.max(...subs.map(t => t ? wrap(t, Math.max(14, Math.floor(g.w / 6.6))).length : 0));
      const need = (n.kind !== 'note' ? 13 : 0) + wrap(g.label, Math.max(10, Math.floor(g.w / 8.2))).length * 17 + subLines * 15 + 16;
      g.h = Math.max(g.h, need);
      nodes.set(n.id, g);
    });
    return nodes;
  }
  function borderPoint(n, tx, ty) {          // where the ray from n's center toward (tx,ty) leaves its box
    const dx = tx - n.x, dy = ty - n.y;
    if (!dx && !dy) return [n.x, n.y];
    const sx = (n.w / 2 + 4) / Math.abs(dx || 1e-9), sy = (n.h / 2 + 4) / Math.abs(dy || 1e-9);
    const s = Math.min(sx, sy);
    return [n.x + dx * s, n.y + dy * s];
  }
  function edgePath(e, nodes) {
    const a = nodes.get(e.from), b = nodes.get(e.to);
    if (!a || !b) { console.warn('edge with unknown node', e); return null; }
    const bend = e.bend || 0;
    const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, len = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    const cx = mx + (-(b.y - a.y) / len) * bend, cy = my + ((b.x - a.x) / len) * bend;
    const [x1, y1] = borderPoint(a, bend ? cx : b.x, bend ? cy : b.y);
    const [x2, y2] = borderPoint(b, bend ? cx : a.x, bend ? cy : a.y);
    const d = bend ? `M${x1},${y1} Q${cx},${cy} ${x2},${y2}` : `M${x1},${y1} L${x2},${y2}`;
    const lx = bend ? (x1 + 2 * cx + x2) / 4 : (x1 + x2) / 2, ly = bend ? (y1 + 2 * cy + y2) / 4 : (y1 + y2) / 2;
    return { d, lx, ly };
  }
  function wrap(text, max) {                  // naive word wrap for SVG text
    const words = String(text).split(/\s+/), lines = []; let cur = '';
    for (const w of words) { if ((cur + ' ' + w).trim().length > max && cur) { lines.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); }
    if (cur) lines.push(cur);
    return lines;
  }

  function buildDiagram(l) {
    const W = l.width || 960, H = l.height || 540;
    const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': `Diagram: ${l.title}` });
    const defs = el('defs', {}, svg);
    for (const [id, v] of [['arrow', '--ink-3'], ['arrow-on', '--accent']]) {
      const m = el('marker', { id: `${id}-${l.id}`, viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' }, defs);
      el('path', { d: 'M0,0 L10,5 L0,10 z', fill: css(v) }, m);
    }
    const nodes = geometry(l), parts = { nodes: new Map(), edges: new Map(), groups: new Map(), paths: new Map() };
    const gGroups = el('g', {}, svg), gEdges = el('g', {}, svg), gNodes = el('g', {}, svg);
    const gTokens = el('g', {}, svg), gCall = el('g', {}, svg);
    (l.groups || []).forEach(g => {
      const gg = el('g', { class: 'd-group' }, gGroups);
      el('rect', { x: g.x, y: g.y, width: g.w, height: g.h, rx: 14 }, gg);
      const t = el('text', { x: g.x + 12, y: g.y + 18 }, gg); t.textContent = g.label || '';
      parts.groups.set(g.id, { el: gg, def: g });
    });
    (l.edges || []).forEach(e => {
      const p = edgePath(e, nodes); if (!p) return;
      const g = el('g', { class: 'd-edge' + (e.dashed ? ' dashed' : '') }, gEdges);
      const path = el('path', { d: p.d, 'marker-end': e.oneway === false ? null : `url(#arrow-${l.id})`,
        'marker-start': e.both ? `url(#arrow-${l.id})` : null }, g);
      const t = el('text', { x: p.lx, y: p.ly - 6, 'text-anchor': 'middle' }, g); t.textContent = e.label || '';
      parts.edges.set(e.id, { el: g, path, label: t, def: e });
      parts.paths.set(e.id, path);
    });
    nodes.forEach(n => {
      const [color, tag] = KIND[n.kind] || KIND.app;
      const g = el('g', { class: 'd-node', transform: `translate(${n.x - n.w / 2},${n.y - n.h / 2})` }, gNodes);
      el('rect', { class: 'box', width: n.w, height: n.h, rx: 10 }, g);
      if (n.kind !== 'note') el('rect', { class: 'stripe', width: 4, height: n.h - 16, x: 0, y: 8, rx: 2, fill: css(color) }, g);
      const hasTag = n.kind !== 'note' && (n.tag ?? tag);
      const sub = n.sub ? wrap(n.sub, Math.max(14, Math.floor(n.w / 6.6))) : [];
      const lines = wrap(n.label, Math.max(10, Math.floor(n.w / 8.2)));
      const blockH = (hasTag ? 13 : 0) + lines.length * 17 + sub.length * 15;
      let y = n.h / 2 - blockH / 2 + 11;
      if (hasTag) { const t = el('text', { class: 'tag', x: n.w / 2, y, 'text-anchor': 'middle' }, g); t.textContent = n.tag ?? tag; y += 15; }
      lines.forEach(line => { const t = el('text', { x: n.w / 2, y: y + 1, 'text-anchor': 'middle' }, g); t.textContent = line; y += 17; });
      const subEls = sub.map(line => { const t = el('text', { class: 'sub', x: n.w / 2, y, 'text-anchor': 'middle' }, g); t.textContent = line; y += 15; return t; });
      parts.nodes.set(n.id, { el: g, def: n, subEls, subG: g });
    });
    return { svg, parts, nodes, gTokens, gCall };
  }

  function setSub(part, text) {                // replace a node's sub text for one step
    part.subEls.forEach(t => t.remove());
    const n = part.def, lines = text ? wrap(text, Math.max(14, Math.floor(n.w / 6.6))) : [];
    const [, tag] = KIND[n.kind] || KIND.app;
    const hasTag = n.kind !== 'note' && (n.tag ?? tag);
    const nameLines = wrap(n.label, Math.max(10, Math.floor(n.w / 8.2)));
    const blockH = (hasTag ? 13 : 0) + nameLines.length * 17 + lines.length * 15;
    // re-layout every text line so the block stays centered
    const texts = [...part.el.querySelectorAll('text')];
    let y = n.h / 2 - blockH / 2 + 11;
    texts.forEach(t => { t.setAttribute('y', t.classList.contains('tag') ? y : y + 1); y += t.classList.contains('tag') ? 15 : 17; });
    part.subEls = lines.map(line => { const t = el('text', { class: 'sub', x: n.w / 2, y, 'text-anchor': 'middle' }, part.el); t.textContent = line; y += 15; return t; });
  }

  function applyStep(D, l, i) {
    const st = l.steps[i], focus = new Set(st.focus || []), states = st.states || {};
    const subs = {}; // carry sub-text overrides forward until changed
    for (let k = 0; k <= i; k++) Object.assign(subs, l.steps[k].subs || {});
    const labels = {};
    for (let k = 0; k <= i; k++) Object.assign(labels, l.steps[k].labels || {});
    const flowEdges = new Set((st.flows || []).map(f => f.edge));
    const visible = def => (def.appear ?? 0) <= i && (def.hide == null || i < def.hide);
    D.parts.groups.forEach(p => p.el.classList.toggle('hidden', !visible(p.def)));
    D.parts.nodes.forEach((p, id) => {
      const c = p.el.classList;
      c.toggle('hidden', !visible(p.def));
      c.toggle('active', focus.has(id));
      c.toggle('dim', focus.size > 0 && !focus.has(id) && !states[id]);
      ['good', 'bad', 'warn', 'pulse'].forEach(s => c.toggle(s, states[id] === s || (Array.isArray(states[id]) && states[id].includes(s))));
      const want = id in subs ? subs[id] : p.def.sub || '';
      if (p.cur !== want) { setSub(p, want); p.cur = want; }
    });
    D.parts.edges.forEach((p, id) => {
      const from = D.parts.nodes.get(p.def.from), to = D.parts.nodes.get(p.def.to);
      const vis = visible(p.def) && from && to && visible(from.def) && visible(to.def);
      const on = focus.has(id) || flowEdges.has(id);
      p.el.classList.toggle('hidden', !vis);
      p.el.classList.toggle('active', on);
      p.el.classList.toggle('dim', (focus.size > 0 || flowEdges.size > 0) && !on && !(focus.has(p.def.from) && focus.has(p.def.to)));
      p.path.setAttribute('marker-end', p.def.oneway === false ? '' : `url(#${on ? 'arrow-on' : 'arrow'}-${l.id})`);
      p.label.textContent = id in labels ? labels[id] : p.def.label || '';
    });
    // callouts
    D.gCall.innerHTML = '';
    [].concat(st.callout || []).forEach(c => {
      const n = D.nodes.get(c.node); if (!n) return;
      const lines = wrap(c.text, 34), w = Math.min(260, Math.max(...lines.map(s => s.length)) * 6.6 + 20), h = lines.length * 16 + 12;
      const W = l.width || 960;
      let x = n.x - w / 2, y = c.below ? n.y + n.h / 2 + 10 : n.y - n.h / 2 - h - 10;
      x = Math.max(6, Math.min(W - w - 6, x)); if (y < 4) y = n.y + n.h / 2 + 10;
      const g = el('g', { class: 'd-callout' }, D.gCall);
      el('rect', { x, y, width: w, height: h, rx: 8 }, g);
      lines.forEach((s, k) => { const t = el('text', { x: x + 10, y: y + 19 + k * 16 }, g); t.textContent = s; });
    });
    startFlows(D, st.flows || []);
  }

  function startFlows(D, flows) {
    if (anim) cancelAnimationFrame(anim.raf);
    D.gTokens.innerHTML = '';
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const toks = [];
    flows.forEach((f, idx) => {
      const path = D.parts.paths.get(f.edge); if (!path) { console.warn('flow on unknown edge', f); return; }
      const len = path.getTotalLength();
      const color = css(TONE[f.tone || 'accent']);
      const count = f.count || 1;
      for (let k = 0; k < count; k++) {
        const g = el('g', { class: 'd-token' }, D.gTokens);
        el('circle', { r: f.size || 6, fill: color }, g);
        let t = null;
        if (f.label) { t = el('text', { y: -10, 'text-anchor': 'middle' }, g); t.textContent = f.label; }
        toks.push({ g, path, len, f, offset: (f.delay ?? idx * 0.35) + k * ((f.duration || 1.6) / count) });
      }
    });
    if (!toks.length) return;
    const t0 = performance.now();
    const frame = now => {
      const s = (now - t0) / 1000;
      for (const tk of toks) {
        const dur = tk.f.duration || 1.6, cycle = dur + (tk.f.pause ?? 0.6);
        let u = reduce ? 0.5 : ((s - tk.offset) % cycle + cycle) % cycle / dur;
        const before = !reduce && s < tk.offset;
        if (u > 1 || before) { tk.g.style.opacity = 0; continue; }
        if (tk.f.reverse) u = 1 - u;
        const p = tk.path.getPointAtLength(u * tk.len);
        tk.g.setAttribute('transform', `translate(${p.x},${p.y})`);
        tk.g.style.opacity = tk.f.once && s - tk.offset > dur ? 0 : 1;
      }
      anim.raf = requestAnimationFrame(frame);
    };
    anim = { raf: requestAnimationFrame(frame) };
  }

  // ---------- lesson view ----------
  let current = null;
  function viewLesson(l, i) {
    const s = steps.find(x => x.number === l.step);
    const idx = ordered.indexOf(l), prev = ordered[idx - 1], next = ordered[idx + 1];
    if (!current || current.l !== l) {
      main.innerHTML = `
        <div class="crumbs"><a href="#/">Home</a> / <a href="#/m/${s.id}">${stepLabel(s)}: ${esc(s.title)}</a></div>
        <h1>${esc(l.title)}</h1>
        <p class="lede">${esc(l.summary || '')}</p>
        <div class="player">
          <div class="stage" id="stage"></div>
          <div class="panel" aria-live="polite">
            <div class="step-count" id="count"></div>
            <h2 id="stitle"></h2>
            <div class="text" id="stext"></div>
            <div class="metrics" id="smetrics"></div>
            <div id="stake"></div>
            <div class="pips" id="pips"></div>
            <div class="controls">
              <button class="btn" id="back" type="button">← Back</button>
              <button class="btn" id="replay" type="button" title="Replay this step">↻</button>
              <span class="spacer"></span>
              <button class="btn primary" id="next" type="button">Next →</button>
            </div>
          </div>
        </div>
        <div id="after"></div>`;
      const D = buildDiagram(l);
      $('#stage').appendChild(D.svg);
      current = { l, D, i: -1 };
      $('#back').onclick = () => go(l, current.i - 1);
      $('#next').onclick = () => go(l, current.i + 1);
      $('#replay').onclick = () => applyStep(current.D, l, current.i);
    }
    current.i = i;
    const st = l.steps[i];
    markSeen(l, i);
    $('#count').textContent = `Step ${i + 1} of ${l.steps.length}`;
    $('#stitle').textContent = st.title;
    $('#stext').innerHTML = para(st.text || '');
    $('#smetrics').innerHTML = (st.metrics || []).map(m => `<div class="metric ${m.tone || ''}"><span>${esc(m.label)}</span><b>${esc(m.value)}</b></div>`).join('');
    $('#stake').innerHTML = st.takeaway ? `<div class="takeaway">${st.takeaway}</div>` : '';
    $('#pips').innerHTML = l.steps.map((_, k) => `<button type="button" class="${k === i ? 'on' : k <= lessonState(l.id).seen ? 'seen' : ''}" aria-label="Go to step ${k + 1}" data-k="${k}"></button>`).join('');
    $('#pips').querySelectorAll('button').forEach(b => b.onclick = () => go(l, +b.dataset.k));
    $('#back').disabled = i === 0;
    const last = i === l.steps.length - 1;
    $('#next').textContent = last ? (next ? 'Next lesson →' : 'Finish') : 'Next →';
    $('#next').onclick = last ? () => { location.hash = next ? `#/l/${next.id}/1` : `#/m/${s.id}`; } : () => go(l, current.i + 1);
    applyStep(current.D, l, i);
    $('#after').innerHTML = last ? afterLesson(l, prev, next) : '';
    if (last) wireQuiz(l);
    renderNav({ lesson: l });
  }
  function go(l, i) { if (i >= 0 && i < l.steps.length) location.hash = `#/l/${l.id}/${i + 1}`; }

  function afterLesson(l, prev, next) {
    const q = (l.quiz || []).map((qq, n) => `<div class="quiz" data-n="${n}"><h3>Check yourself: ${esc(qq.q)}</h3>
      <ol>${qq.options.map((o, k) => `<li><button class="opt" type="button" data-k="${k}">${esc(o)}</button></li>`).join('')}</ol>
      <div class="why" hidden></div></div>`).join('');
    const more = (l.readMore || []).length ? `<div class="more"><h2>Go deeper</h2><ul>${l.readMore.map(r =>
      `<li><a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.title)}</a></li>`).join('')}</ul></div>` : '';
    return q + more + `<div class="next-lesson">
      ${prev ? `<a class="btn" href="#/l/${prev.id}/1">← ${esc(prev.title)}</a>` : '<span></span>'}
      ${next ? `<a class="btn primary" href="#/l/${next.id}/1">${esc(next.title)} →</a>` : '<a class="btn primary" href="#/">Back to all modules</a>'}</div>`;
  }
  function wireQuiz(l) {
    main.querySelectorAll('.quiz').forEach(box => {
      const qq = l.quiz[+box.dataset.n];
      box.querySelectorAll('button.opt').forEach(b => b.onclick = () => {
        const k = +b.dataset.k, ok = k === qq.answer;
        b.classList.add(ok ? 'right' : 'wrong');
        if (ok) box.querySelectorAll('button.opt').forEach(x => x.disabled = true);
        const why = box.querySelector('.why'); why.hidden = false;
        why.innerHTML = ok ? `<b>Right.</b> ${esc(qq.why || '')}` : 'Not quite. Try another answer.';
      });
    });
  }

  // ---------- router ----------
  function route() {
    const h = location.hash.replace(/^#\/?/, '').split('/');
    if (h[0] === 'l' && lessonById.has(h[1])) {
      const l = lessonById.get(h[1]);
      const i = Math.min(Math.max(0, (parseInt(h[2], 10) || 1) - 1), l.steps.length - 1);
      const same = current && current.l === l;
      viewLesson(l, i);
      if (!same) { document.title = `${l.title} · Field Ready`; main.focus({ preventScroll: true }); window.scrollTo(0, 0); }
      return;
    }
    current = null; if (anim) cancelAnimationFrame(anim.raf);
    const s = h[0] === 'm' && steps.find(x => x.id === h[1]);
    if (s) { viewStep(s); renderNav({ step: s }); document.title = `${stepLabel(s)}: ${s.title} · Field Ready`; }
    else { viewHome(); renderNav({}); document.title = 'Field Ready · The FDE Roadmap in Animated Lessons'; }
    window.scrollTo(0, 0);
    $('#sidebar').classList.remove('open');
  }

  window.addEventListener('hashchange', route);
  search.addEventListener('input', () => renderNav(current ? { lesson: current.l } : {}));
  document.addEventListener('keydown', e => {
    const typing = /INPUT|TEXTAREA/.test(document.activeElement.tagName);
    if (e.key === '/' && !typing) { e.preventDefault(); search.focus(); return; }
    if (e.key === 'Escape' && document.activeElement === search) { search.value = ''; search.blur(); renderNav(current ? { lesson: current.l } : {}); return; }
    if (typing || !current || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); $('#next').click(); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(current.l, current.i - 1); }
  });
  $('#themeBtn').onclick = () => {
    const dark = document.documentElement.dataset.theme ? document.documentElement.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.dataset.theme = dark ? 'light' : 'dark';
    localStorage.setItem('fr.theme', document.documentElement.dataset.theme);
    if (current) { const { l, i } = current; current = null; viewLesson(l, i); } // rebuild so marker colors follow the theme
  };
  let resetArmed = null;                     // two clicks to reset, no blocking dialog
  $('#resetBtn').onclick = e => {
    const b = e.currentTarget;
    if (!resetArmed) { b.textContent = 'Click again to reset'; resetArmed = setTimeout(() => { resetArmed = null; b.textContent = 'Reset progress'; }, 3000); return; }
    clearTimeout(resetArmed); resetArmed = null; b.textContent = 'Reset progress';
    progress = {}; read = {}; store.set('fr.progress', progress); store.set('fr.read', read); localStorage.removeItem('fr.last'); route();
  };
  $('#navToggle').onclick = () => $('#sidebar').classList.toggle('open');
  route();
})();
