/* Node text layout shared by the app (app.js) and the validator (scripts/validate.js).
 * A node with an icon has a 38px icon tile on the left and left-aligned text beside it;
 * a note has centered text and no icon. The box grows taller until all text fits. */
(function (root) {
  'use strict';
  const TILE = 38, PAD = 10;                 // icon tile size and inner padding
  const KIND_TAG = { user: 'user', client: 'client', customer: 'customer', human: 'human', app: 'app', service: 'service', agent: 'agent',
    model: 'model', tool: 'tool', data: 'data', infra: 'infra', external: 'external', metric: 'metric', note: '' };
  function wrap(text, max) {                  // naive word wrap by character count
    const words = String(text).split(/\s+/), lines = []; let cur = '';
    for (const w of words) { if ((cur + ' ' + w).trim().length > max && cur) { lines.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); }
    if (cur) lines.push(cur);
    return lines;
  }
  function frame(n) {                         // where the text column sits inside the box
    const w = n.w || 150, icon = n.kind !== 'note';
    const x0 = icon ? PAD + TILE + 10 : 0, tw = icon ? w - x0 - PAD : w;
    return { w, icon, x0, tw, anchor: icon ? 'start' : 'middle', tx: icon ? x0 : w / 2,
      tagChars: Math.max(8, Math.floor(tw / 6.6)), labelChars: Math.max(6, Math.floor(tw / (icon ? 7.7 : 8.2))),
      subChars: Math.max(8, Math.floor(tw / 6.5)) };
  }
  function lines(n, sub) {                    // the text lines a node shows for a given sub text
    const f = frame(n), tag = n.kind === 'note' ? '' : (n.tag ?? KIND_TAG[n.kind] ?? 'app');
    return { f, tag: tag ? wrap(tag, f.tagChars) : [], label: wrap(n.label, f.labelChars), sub: sub ? wrap(sub, f.subChars) : [] };
  }
  const blockH = t => t.tag.length * 12 + (t.tag.length ? 2 : 0) + t.label.length * 17 + t.sub.length * 15;
  function height(n, subs) {                  // box height that fits the tag, label and the longest sub text it ever shows
    const f = frame(n);
    const need = Math.max(...(subs.length ? subs : ['']).map(s => blockH(lines(n, s)))) + 18;
    return Math.max(n.h || 58, need, f.icon ? TILE + 2 * PAD : 0);
  }
  root.FRLayout = { TILE, PAD, wrap, frame, lines, blockH, height };
})(typeof window !== 'undefined' ? window : globalThis);
