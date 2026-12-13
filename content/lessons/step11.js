// Step 11: Fine-Tuning and Customizing Models
window.LESSONS.push({
  id: 'fine-tune-decision-ladder',
  step: 11,
  title: 'Prompt, RAG, or fine-tune?',
  summary: 'Climb the customization ladder one rung at a time and learn when fine-tuning is the right call.',
  nodes: [
    { id: 'cust', label: 'Claims ops lead', sub: '"Fine-tune a model on our 40k letters"', kind: 'customer', x: 130, y: 270, w: 180 },
    { id: 'r1', label: 'Rung 1: Prompting', sub: 'instructions + 5 example letters', kind: 'app', tag: 'hours', x: 440, y: 110, w: 210, appear: 1 },
    { id: 'r2', label: 'Rung 2: RAG', sub: 'fetch current policy clauses', kind: 'service', tag: 'days', x: 440, y: 270, w: 210, appear: 2 },
    { id: 'r3', label: 'Rung 3: Fine-tune', sub: 'teach the house style', kind: 'model', tag: 'weeks', x: 440, y: 430, w: 210, appear: 3 },
    { id: 'out', label: 'Denial letter draft', sub: 'right format 78%', kind: 'app', tag: 'output', x: 800, y: 270, w: 190, appear: 1 },
    { id: 'data', label: 'Training pairs', sub: '3,000 curated, 300 held out', kind: 'data', x: 130, y: 440, w: 180, appear: 4 },
    { id: 'evals', label: 'Regression evals', sub: 'letters + general tasks', kind: 'metric', x: 800, y: 440, w: 190, appear: 5 },
  ],
  edges: [
    { id: 'c-r1', from: 'cust', to: 'r1', label: 'start here', appear: 1 },
    { id: 'r1-out', from: 'r1', to: 'out', appear: 1 },
    { id: 'r1-r2', from: 'r1', to: 'r2', label: 'wrong facts?', appear: 2 },
    { id: 'r2-out', from: 'r2', to: 'out', appear: 2 },
    { id: 'r2-r3', from: 'r2', to: 'r3', label: 'wrong behavior?', appear: 3 },
    { id: 'r3-out', from: 'r3', to: 'out', appear: 3 },
    { id: 'd-r3', from: 'data', to: 'r3', label: 'train', appear: 4 },
    { id: 'r3-ev', from: 'r3', to: 'evals', label: 'test', appear: 5 },
  ],
  steps: [
    {
      title: 'The customer asks for fine-tuning',
      text: [
        'A health insurer drafts claim-denial letters by hand. The claims lead says: "We have 40,000 old letters. Fine-tune a model on them."',
        'Fine-tuning is often the first thing customers ask for and the last thing you should reach for. Your job is to find out which problem they actually have.',
      ],
      focus: ['cust'],
      metrics: [{ label: 'Letters on file', value: '40,000' }, { label: 'Policy updates', value: 'monthly', tone: 'warn' }],
      takeaway: 'Treat "fine-tune it" as a symptom to diagnose, not a spec.',
    },
    {
      title: 'Rung 1: a good prompt with examples',
      text: [
        'Start with the cheapest rung: clear instructions plus five example letters in the prompt (few-shot). It takes an afternoon and nothing has to be trained.',
        'On 200 test claims, 78% of drafts have the right sections and codes. Not bad, but the prompt is 1,800 tokens long and the misses are expensive to fix by hand.',
      ],
      focus: ['cust', 'r1', 'out', 'c-r1', 'r1-out'],
      flows: [{ edge: 'c-r1', label: 'claim' }, { edge: 'r1-out', label: 'draft', delay: 0.8 }],
      states: { out: 'warn' },
      metrics: [{ label: 'Right format', value: '78%', tone: 'warn' }, { label: 'Prompt size', value: '1,800 tok', tone: 'warn' }],
    },
    {
      title: 'Rung 2: wrong facts are a RAG problem',
      text: [
        'Sort the failures. Some letters cite a policy clause that changed last month. That is missing <em>knowledge</em>, and fine-tuning is a poor fix: facts baked into weights go stale at the next policy update.',
        'Retrieve the current clauses at request time instead. Now the facts are right, but the house style is still hit-and-miss.',
      ],
      focus: ['r1', 'r2', 'out', 'r1-r2', 'r2-out'],
      flows: [{ edge: 'r1-r2', label: '?' }, { edge: 'r2-out', label: 'clauses', tone: 'good', delay: 0.8 }],
      subs: { out: 'facts right, format 81%' },
      states: { out: 'warn' },
      metrics: [{ label: 'Wrong clause cited', value: '9% → 1%', tone: 'good' }, { label: 'Right format', value: '81%', tone: 'warn' }],
    },
    {
      title: 'Rung 3: fine-tune for behavior',
      text: [
        'The remaining errors are about <em>behavior</em>: tone, section order, the exact denial codes. That is what fine-tuning is good at, because it changes how the model writes, not what it knows.',
        'After fine-tuning, the model follows the format without the long prompt, which also cuts cost and latency on every request.',
      ],
      focus: ['r2', 'r3', 'out', 'r2-r3', 'r3-out'],
      flows: [{ edge: 'r2-r3', label: '?' }, { edge: 'r3-out', label: 'draft', tone: 'good', delay: 0.8 }],
      subs: { out: 'facts + format right 97%' },
      states: { out: 'good' },
      metrics: [{ label: 'Right format', value: '97%', tone: 'good' }, { label: 'Prompt size', value: '250 tok', tone: 'good' }],
    },
    {
      title: 'The data decides the result',
      text: [
        'Fine-tuning here is instruction tuning: pairs of <em>input</em> (claim facts + retrieved clauses) and the <em>ideal letter</em>. Of the 40,000 old letters, many are outdated or inconsistent, so the team curates 3,000 good ones.',
        '300 pairs are held out and never trained on. They are how you will prove the model got better.',
      ],
      focus: ['data', 'r3', 'd-r3'],
      flows: [{ edge: 'd-r3', label: 'pairs', count: 3 }],
      callout: { node: 'data', text: '3,000 clean examples beat 40,000 messy ones', below: false },
    },
    {
      title: 'Check what the model forgot',
      text: [
        'Training on one narrow task can erode others. This is <b>catastrophic forgetting</b>: the tuned model now writes Spanish letters badly and ignores unusual instructions.',
        'Run general evals next to the task evals, mix about 10% general examples into training, and re-check every time you retrain. Continual learning is a process, not a one-off job.',
      ],
      focus: ['r3', 'evals', 'r3-ev'],
      flows: [{ edge: 'r3-ev', label: 'run', tone: 'warn' }],
      states: { evals: 'warn' },
      metrics: [{ label: 'Task evals', value: '97%', tone: 'good' }, { label: 'Spanish letters', value: '88% → 71%', tone: 'bad' }],
    },
    {
      title: 'The final shape: RAG + a tuned model',
      text: [
        'The shipped system uses both: RAG supplies current facts, the fine-tuned model supplies the behavior. Each rung solved a different problem.',
        'Fine-tune when you need consistent style or format, a shorter prompt at high volume, or a small model to match a big one. Do not fine-tune to add facts that change.',
      ],
      focus: ['r2', 'r3', 'out', 'evals', 'r2-out', 'r3-out'],
      flows: [{ edge: 'r2-out', label: 'facts', tone: 'good' }, { edge: 'r3-out', label: 'style', tone: 'good', delay: 0.6 }],
      states: { out: 'good', evals: 'good' },
      takeaway: 'Facts → RAG. Behavior → fine-tuning. Always try the prompt first.',
    },
  ],
  quiz: [
    {
      q: 'A retailer says: "Prices change weekly. Fine-tune the model so it knows our prices." What do you recommend?',
      options: ['Fine-tune weekly on the new price list', 'Retrieve prices from the catalog at request time (RAG or a tool call)', 'Fine-tune once with a larger learning rate', 'Use a bigger model, it will know the prices'],
      answer: 1,
      why: 'Prices are changing facts. Fetch them when needed; weights trained last week are already stale.',
    },
    {
      q: 'Which situation makes fine-tuning most worth it?',
      options: ['The model lacks last month\'s policy changes', 'Users want citations to source documents', 'A strict output format is hit 80% of the time with a 2,000-token prompt, at 50,000 requests a day, and thousands of good examples exist', 'The customer has 40,000 documents'],
      answer: 2,
      why: 'Consistent behavior at high volume, with good examples available, is the classic case. The other options are knowledge or citation problems.',
    },
  ],
  readMore: [
    { title: 'How does Fine-Tuning work?', url: 'https://outcomeschool.com/blog/how-does-fine-tuning-work' },
    { title: 'How does Instruction Tuning work?', url: 'https://outcomeschool.com/blog/instruction-tuning' },
    { title: 'What is Continual Learning in LLMs? Solving Catastrophic Forgetting', url: 'https://outcomeschool.com/blog/continual-learning-in-llms' },
  ],
});

