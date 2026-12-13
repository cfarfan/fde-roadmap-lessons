// Step 8: Evaluation and Observability: Proving Value to the Customer
window.LESSONS.push({
  id: 'eval-set-baseline',
  step: 8,
  title: 'Build the eval set before you change anything',
  summary: 'Turn "make the bot better" into a fixed test set, a baseline score, and a measured improvement the customer signs off on.',
  nodes: [
    { id: 'tickets', label: 'Real tickets', sub: '3 months, 48,000', kind: 'data', tag: 'customer data', x: 110, y: 95, w: 160 },
    { id: 'golden', label: 'Eval set', sub: '150 questions + expected answers', kind: 'data', x: 380, y: 95, w: 190, appear: 1 },
    { id: 'lead', label: 'Support lead', sub: 'writes expected answers', kind: 'human', x: 110, y: 300, w: 160, appear: 1 },
    { id: 'v1', label: 'Bot v1', sub: 'what runs today', kind: 'app', x: 660, y: 95, w: 160, appear: 3 },
    { id: 'scorer', label: 'Scorer', sub: 'key facts, no wrong policy, cites source', kind: 'service', x: 845, y: 290, w: 170, appear: 2 },
    { id: 'v2', label: 'Bot v2', sub: '+ reranker, new prompt', kind: 'app', x: 590, y: 290, w: 160, appear: 4 },
    { id: 'board', label: 'Scoreboard', sub: 'v1: 62%', kind: 'metric', x: 590, y: 465, w: 200, appear: 3 },
  ],
  edges: [
    { id: 't-g', from: 'tickets', to: 'golden', label: 'sample 150', appear: 1 },
    { id: 'l-g', from: 'lead', to: 'golden', label: 'expected answers', appear: 1 },
    { id: 'g-v1', from: 'golden', to: 'v1', label: 'questions', appear: 3 },
    { id: 'v1-s', from: 'v1', to: 'scorer', label: 'answers', appear: 3 },
    { id: 'g-v2', from: 'golden', to: 'v2', label: 'same 150', appear: 4 },
    { id: 'v2-s', from: 'v2', to: 'scorer', label: 'answers', appear: 4 },
    { id: 's-b', from: 'scorer', to: 'board', label: 'scores', appear: 3 },
  ],
  steps: [
    {
      title: '"Make it better" is not a target',
      text: [
        'A telecom\'s support bot is live, and the customer says it "feels wrong a lot". You could start tweaking prompts, but then nobody can tell whether a change helped or hurt.',
        'The first thing an FDE builds is not a feature. It is a way to measure.',
      ],
      focus: ['tickets'],
      states: { tickets: 'pulse' },
      takeaway: 'No baseline, no proof. Measure before you change anything.',
    },
    {
      title: 'Sample real questions, label the right answers',
      text: [
        'Pull 150 questions from real tickets, in the same mix as production: 40% billing, 35% plans, 25% outages, plus 20 known hard cases.',
        'The customer\'s support lead writes what a correct answer must contain. Their names on the answer key are what make the final number credible to the customer.',
      ],
      focus: ['tickets', 'golden', 'lead', 't-g', 'l-g'],
      flows: [{ edge: 't-g', label: 'Q', count: 3 }, { edge: 'l-g', label: 'A', tone: 'good', delay: 0.5, count: 2 }],
      metrics: [{ label: 'Billing', value: '60' }, { label: 'Plans', value: '52' }, { label: 'Outages', value: '38' }],
    },
    {
      title: 'Decide what "correct" means, in writing',
      text: [
        'The scorer checks each answer against the key: are the required facts there, does it state any wrong policy, does it cite a source?',
        'Simple checks (does the answer mention the right plan price?) run as code. Fuzzier ones use a rubric, which the next lesson grades with an LLM judge.',
      ],
      focus: ['scorer'],
      states: { scorer: 'pulse' },
    },
    {
      title: 'Run today\'s bot: the baseline',
      text: [
        'Run the current bot on all 150 questions and score it. It gets 93 right: <b>62%</b>. Outage questions are worst at 39%, because outage status changes hourly and the bot only sees a weekly export.',
        'Now you have a number the customer agrees is true, and you know where to aim.',
      ],
      focus: ['golden', 'v1', 'scorer', 'board', 'g-v1', 'v1-s', 's-b'],
      flows: [
        { edge: 'g-v1', label: '150' },
        { edge: 'v1-s', label: 'ans', delay: 0.7 },
        { edge: 's-b', label: '62%', tone: 'warn', delay: 1.4 },
      ],
      states: { board: 'warn' },
      metrics: [{ label: 'Overall', value: '62%', tone: 'warn' }, { label: 'Outages', value: '39%', tone: 'bad' }],
    },
    {
      title: 'Change things, rerun the same set',
      text: [
        'v2 adds a live outage-status tool and a reranker. Run it on the <b>same</b> 150 questions with the same scorer: 81% overall, outages up to 79%.',
        'Look per category, not just the total. Plans slipped from 74% to 71%: the new prompt made answers shorter and dropped contract terms. You catch that now, not after launch.',
      ],
      focus: ['golden', 'v2', 'scorer', 'board', 'g-v2', 'v2-s', 's-b'],
      flows: [
        { edge: 'g-v2', label: '150' },
        { edge: 'v2-s', label: 'ans', delay: 0.7 },
        { edge: 's-b', label: '81%', tone: 'good', delay: 1.4 },
      ],
      states: { board: 'good', v1: 'warn' },
      subs: { board: 'v1: 62% → v2: 81%' },
      metrics: [{ label: 'Overall', value: '81%', tone: 'good' }, { label: 'Outages', value: '79%', tone: 'good' }, { label: 'Plans', value: '74→71%', tone: 'warn' }],
    },
    {
      title: 'Agree the bar up front, then keep running it',
      text: [
        'Before any of this, you and the customer agreed on a go-live bar: at least 80% overall and no category under 75%. v3 fixes the plans prompt and clears it at 84%.',
        'The eval set then runs on every change, like unit tests. Every new production failure becomes a new test case, so the set grows with the product.',
      ],
      focus: ['board', 'scorer', 'golden'],
      states: { board: 'good', golden: 'good' },
      subs: { board: 'v3: 84%, all ≥ 75%', golden: '150 → 190 cases, runs in CI' },
      metrics: [{ label: 'Go-live bar', value: '80% / 75%', tone: 'info' }, { label: 'v3', value: '84%', tone: 'good' }],
      takeaway: 'A fixed eval set turns opinions into numbers the customer can sign off on.',
    },
  ],
  quiz: [
    {
      q: 'v2 scores 81% vs. v1 at 62%, but on a different set of 150 questions. What can you conclude?',
      options: ['v2 is clearly better', 'Very little, because the scores are not comparable', 'v1 is better, because its set was harder', 'v2 is better only if both sets have 150 questions'],
      answer: 1,
      why: 'A before/after comparison only means something if both versions are run on the same questions with the same scorer.',
    },
    {
      q: 'Who should write the expected answers in the eval set?',
      options: ['The LLM, to save time', 'The FDE alone, since they built the system', 'A domain expert on the customer side', 'Whoever has spare time'],
      answer: 2,
      why: 'The customer\'s own experts know what "correct" means for their business, and their sign-off makes the scores credible.',
    },
  ],
  readMore: [
    { title: 'What is LLM Evaluation? Metrics, Benchmarks, and Methods Explained', url: 'https://outcomeschool.com/blog/llm-evaluation' },
    { title: 'How to Evaluate AI Agents? Metrics, Methods, and Best Practices', url: 'https://outcomeschool.com/blog/ai-agent-evaluation' },
  ],
});

