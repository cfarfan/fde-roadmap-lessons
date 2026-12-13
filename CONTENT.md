# Writing lessons

Each roadmap step has one file, `content/lessons/stepNN.js`, that pushes lesson objects onto
`window.LESSONS`. Files are plain scripts (no modules, no build) so the app runs from `file://`.

```js
window.LESSONS.push({
  id: 'rag-pipeline',            // unique, kebab-case; used in the URL (#/l/rag-pipeline/1)
  step: 5,                       // roadmap step number (0–14)
  title: 'How a RAG answer is built',
  summary: 'One sentence shown under the title and in lists.',
  width: 960, height: 540,       // optional diagram canvas (default 960×540)

  groups: [                      // optional dashed regions drawn behind nodes
    { id: 'offline', label: 'Indexing (offline)', x: 20, y: 20, w: 400, h: 200, appear: 0 },
  ],
  nodes: [                       // x,y = CENTER of the box; w,h default 150×58
    { id: 'user', label: 'Support agent', sub: 'asks a question', kind: 'user', x: 100, y: 270 },
  ],
  edges: [                       // arrows from → to; bend curves the arrow (px, +/-)
    { id: 'u-app', from: 'user', to: 'app', label: 'question', bend: 0, dashed: false, appear: 0 },
  ],
  steps: [
    {
      title: 'Short step title',
      text: ['Paragraph one (trusted HTML allowed: <b>, <code>, <em>).', 'Paragraph two.'],
      focus: ['user', 'u-app'],          // highlight these nodes/edges, dim the rest (optional)
      flows: [                           // animated tokens moving along edges, looping
        { edge: 'u-app', label: 'Q', tone: 'accent', reverse: false, delay: 0, duration: 1.6, count: 1 },
      ],
      states: { app: 'good' },           // per-node look: good | bad | warn | pulse
      subs: { app: 'new sub text' },     // change a node's sub text (carries forward to later steps)
      labels: { 'u-app': 'new label' },  // change an edge label (carries forward)
      metrics: [{ label: 'Latency', value: '420 ms', tone: 'warn' }], // shown as chips across the top of the diagram; tone: good|bad|warn|info
      callout: { node: 'app', text: 'Speech bubble near a node', below: false }, // or an array
      takeaway: 'One-line lesson to remember.',
    },
  ],
  quiz: [{ q: 'Question?', options: ['A', 'B', 'C'], answer: 1, why: 'Explanation shown when right.' }],
  readMore: [{ title: 'How does RAG work?', url: 'https://outcomeschool.com/blog/retrieval-augmented-generation-rag' }],
});
```

**Node kinds** set the slab color and the small tag above the label:
`user, client, customer, human, app, service, agent, model, tool, data, infra, external, metric, note`.

**Icons.** Every node except a `note` gets an icon tile on its left. `icons.js` picks the icon from the node's label
(then its tag, then its kind). To choose one yourself, add `icon: 'database'` to the node; the names are the keys of
`window.ICONS` in `icons.js`. Arrow labels place themselves where they cover no box, arrowhead or other label.
Override the tag text with `tag: 'vector db'` (or `tag: ''` to hide it).

**Appearing over time:** give a node, edge or group `appear: N` to show it from step index N
(0-based), and `hide: N` to remove it from step N on. Edges hide automatically when either end is hidden.

## Style guide

- Each lesson teaches one idea in 4–7 steps; the diagram changes visibly on every step.
- Use a concrete customer scenario (a bank, an insurer, a support team) and realistic numbers.
- Text per step: 2–4 short sentences. Plain words. Say what the FDE would say to the customer.
- Keep nodes inside the canvas with ≥ 20 px margins; leave ≥ 30 px between boxes.
- End with 1–2 quiz questions whose wrong answers are plausible.
- `readMore` links come from the roadmap's reading list for that step (`content/roadmap.js`).
