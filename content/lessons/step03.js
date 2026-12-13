// Step 3: Choosing the Right Model for the Customer
window.LESSONS.push({
  id: 'slm-frontier-reasoning',
  step: 3,
  title: 'Small, frontier or reasoning model?',
  summary: 'One retailer, three workloads, three different right answers on cost, speed and quality.',
  nodes: [
    { id: 'tag', label: 'Review tagging', sub: '2M reviews/day · sentiment + topic', kind: 'app', tag: 'workload', x: 150, y: 110, w: 210 },
    { id: 'chat', label: 'Shopping assistant', sub: '40k open-ended chats/day', kind: 'app', tag: 'workload', x: 150, y: 270, w: 210 },
    { id: 'con', label: 'Contract risk review', sub: '300 supplier contracts/month', kind: 'app', tag: 'workload', x: 150, y: 430, w: 210 },
    { id: 'slm', label: 'Small model (SLM)', sub: '8B params · runs on 2 GPUs', kind: 'model', x: 730, y: 110, w: 230 },
    { id: 'fr', label: 'Frontier model', sub: 'largest general model · via API', kind: 'model', x: 730, y: 270, w: 230 },
    { id: 'rs', label: 'Reasoning model', sub: 'thinks step by step before answering', kind: 'model', x: 730, y: 430, w: 230 },
  ],
  edges: [
    { id: 'tag-fr', from: 'tag', to: 'fr', appear: 1, hide: 2 },
    { id: 'chat-fr', from: 'chat', to: 'fr', appear: 1 },
    { id: 'con-fr', from: 'con', to: 'fr', appear: 1, hide: 4 },
    { id: 'tag-slm', from: 'tag', to: 'slm', label: 'fine-tuned SLM', appear: 2 },
    { id: 'con-rs', from: 'con', to: 'rs', label: 'deep analysis', appear: 4 },
  ],
  steps: [
    {
      title: 'Three jobs, very different shapes',
      text: [
        'An online retailer wants AI in three places: tag every product review, run a shopping assistant, and flag risky clauses in supplier contracts.',
        'Look at the shape of each job before you look at models: how many calls, how open-ended, how costly a mistake is, and how fast the answer must be.',
      ],
      focus: ['tag', 'chat', 'con'],
      metrics: [{ label: 'Reviews', value: '2M / day' }, { label: 'Chats', value: '40k / day' }, { label: 'Contracts', value: '300 / month' }],
      takeaway: 'Choose a model per workload, not per company.',
    },
    {
      title: 'The default: one frontier model for everything',
      text: [
        'The easy start is the biggest general model for all three. It works well in the demo.',
        'Then you do the math. 2 million reviews × 300 tokens is 600 million tokens a day. At $3 per million tokens, reviews alone cost about $54,000 a month, for a task with fixed labels.',
      ],
      focus: ['tag', 'chat', 'con', 'fr', 'tag-fr', 'chat-fr', 'con-fr'],
      flows: [{ edge: 'tag-fr', label: '2M', count: 3, tone: 'warn' }, { edge: 'chat-fr', label: '40k', delay: 0.4 }, { edge: 'con-fr', label: '300', delay: 0.8 }],
      states: { fr: 'warn' },
      metrics: [{ label: 'Monthly bill', value: '≈ $65k', tone: 'bad' }, { label: 'Of which reviews', value: '$54k', tone: 'bad' }],
    },
    {
      title: 'High volume, narrow task: a small model',
      text: [
        'Review tagging is narrow and repetitive: read a few sentences, pick from fixed labels. A <b>small language model</b> (a few billion parameters), fine-tuned on 5,000 labeled reviews, scores 94% on the eval set against 95% for the frontier model.',
        'It runs on two of the retailer\'s own GPUs in 30 ms per review, and the data never leaves their cloud.',
      ],
      focus: ['tag', 'slm', 'tag-slm'],
      flows: [{ edge: 'tag-slm', label: 'review', count: 3, tone: 'good' }],
      states: { slm: 'good' },
      subs: { slm: '8B params · 94% on eval · 30 ms' },
      metrics: [{ label: 'Review cost', value: '$54k → $3k / mo', tone: 'good' }, { label: 'Accuracy', value: '95% → 94%', tone: 'warn' }],
      takeaway: 'Narrow, high-volume tasks are where small models shine.',
    },
    {
      title: 'Open-ended conversation: frontier',
      text: [
        'The shopping assistant gets any question a shopper can think of, uses tools to check stock, and must sound like the brand. That needs broad knowledge and strong instruction-following: frontier territory.',
        'At 40k chats a day it costs about $11,000 a month, and a 1.5 s reply is fine for chat.',
      ],
      focus: ['chat', 'fr', 'chat-fr'],
      flows: [{ edge: 'chat-fr', label: 'chat', count: 2 }],
      states: { fr: 'good' },
      subs: { fr: 'broad skills · tools · 1.5 s' },
      metrics: [{ label: 'Chat cost', value: '≈ $11k / mo' }, { label: 'Latency', value: '1.5 s', tone: 'good' }],
      takeaway: 'Unpredictable inputs justify a bigger, more general model.',
    },
    {
      title: 'Rare, hard, expensive mistakes: a reasoning model',
      text: [
        'A contract clause can be harmless alone and risky combined with an indemnity clause 40 pages later. A <b>reasoning model</b> spends thousands of hidden "thinking" tokens planning and checking before it answers.',
        'Each review takes about a minute and costs 5× more, but there are only 300 a month. On 12 known risky contracts it catches 11; the frontier model caught 7.',
      ],
      focus: ['con', 'rs', 'con-rs'],
      flows: [{ edge: 'con-rs', label: 'contract', tone: 'info', duration: 3 }],
      states: { rs: 'good' },
      subs: { rs: 'thinks first · ~60 s · catches 11 of 12' },
      metrics: [{ label: 'Contract cost', value: '≈ $250 / mo' }, { label: 'Latency', value: '≈ 60 s', tone: 'warn' }, { label: 'Risks caught', value: '11 / 12', tone: 'good' }],
      takeaway: 'Pay for thinking only where reasoning errors are expensive.',
    },
    {
      title: 'The pattern to bring to every customer',
      text: [
        'Same retailer, three models, and the bill drops from about $65k to $14k a month while contract quality goes up.',
        'The rule: start with the smallest model that passes your evaluation for that task, and move up only when the eval says so. Models change every few months; the eval set is what lets you switch safely.',
      ],
      focus: ['tag', 'chat', 'con', 'slm', 'fr', 'rs', 'tag-slm', 'chat-fr', 'con-rs'],
      flows: [{ edge: 'tag-slm', tone: 'good' }, { edge: 'chat-fr', tone: 'good', delay: 0.3 }, { edge: 'con-rs', tone: 'good', delay: 0.6 }],
      states: { slm: 'good', fr: 'good', rs: 'good' },
      metrics: [{ label: 'Monthly bill', value: '$65k → $14k', tone: 'good' }, { label: 'Contract risks caught', value: '7 → 11', tone: 'good' }],
      takeaway: 'Smallest model that passes the eval, per workload.',
    },
  ],
  quiz: [
    {
      q: 'A bank needs to classify 5 million transactions a day into 20 categories, on its own servers. Best first candidate?',
      options: ['A reasoning model', 'The largest frontier model via API', 'A fine-tuned small language model', 'A vision-language model'],
      answer: 2,
      why: 'Narrow, high-volume, on-premises: an SLM is cheap, fast and can be hosted locally. Check it against an eval set first.',
    },
    {
      q: 'When does a reasoning model\'s extra latency and cost pay off?',
      options: ['Live chat greetings', 'Multi-step analysis where a mistake is costly and volume is low', 'Tagging millions of short texts', 'Autocomplete while typing'],
      answer: 1,
      why: 'Reasoning models trade speed and tokens for better multi-step answers. That fits rare, high-stakes tasks, not high-volume or real-time ones.',
    },
  ],
  readMore: [
    { title: 'What are Small Language Models (SLMs)?', url: 'https://outcomeschool.com/blog/small-language-models-slms' },
    { title: 'What are Large Reasoning Models (LRMs)?', url: 'https://outcomeschool.com/blog/large-reasoning-models' },
  ],
});

