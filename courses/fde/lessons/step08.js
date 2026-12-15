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
        'Pull 150 questions from real tickets, in the same mix as production: 40% billing, 35% plans, 25% outages, including 20 known hard cases.',
        'The customer\'s support lead writes what a correct answer must contain. Their names on the <b>answer key</b> are what make the final number credible to the customer.',
      ],
      focus: ['tickets', 'golden', 'lead', 't-g', 'l-g'],
      flows: [{ edge: 't-g', label: 'Q', count: 3 }, { edge: 'l-g', label: 'A', tone: 'good', delay: 0.5, count: 2 }],
      metrics: [{ label: 'Billing', value: '60' }, { label: 'Plans', value: '52' }, { label: 'Outages', value: '38' }],
    },
    {
      title: 'Decide what "correct" means, in writing',
      text: [
        'The scorer checks each answer against the key: are the required facts there, does it state any wrong policy, does it cite a source?',
        'Simple checks (does the answer mention the right plan price?) run as code. Fuzzier ones use a <b>rubric</b>, which the next lesson grades with an LLM judge.',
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
        'Look per category, not just the total. Plans slipped from 73% to 71%: the new prompt made answers shorter and dropped contract terms. You catch that now, not after launch.',
      ],
      focus: ['golden', 'v2', 'scorer', 'board', 'g-v2', 'v2-s', 's-b'],
      flows: [
        { edge: 'g-v2', label: '150' },
        { edge: 'v2-s', label: 'ans', delay: 0.7 },
        { edge: 's-b', label: '81%', tone: 'good', delay: 1.4 },
      ],
      states: { board: 'good', v1: 'warn' },
      subs: { board: 'v1: 62% → v2: 81%' },
      metrics: [{ label: 'Overall', value: '81%', tone: 'good' }, { label: 'Outages', value: '79%', tone: 'good' }, { label: 'Plans', value: '73→71%', tone: 'warn' }],
    },
    {
      title: 'Agree the bar up front, then keep running it',
      text: [
        'Before any of this, you and the customer agreed on a <b>go-live bar</b>: at least 80% overall and no category under 75%. v3 fixes the plans prompt and clears it at 84%.',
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
      options: ['The LLM, from the support documents', 'The FDE alone, since they built the system', 'A domain expert on the customer side', 'An outside labeling firm, paid per answer'],
      answer: 2,
      why: 'The customer\'s own experts know what "correct" means for their business, and their sign-off makes the scores credible.',
    },
  ],
  readMore: [
    { title: 'What is LLM Evaluation? Metrics, Benchmarks, and Methods Explained', url: 'https://outcomeschool.com/blog/llm-evaluation' },
    { title: 'How to Evaluate AI Agents? Metrics, Methods, and Best Practices', url: 'https://outcomeschool.com/blog/ai-agent-evaluation' },
  ],
});

window.LESSONS.push({
  id: 'judge-and-rag-eval',
  step: 8,
  title: 'LLM-as-a-judge and grading RAG in two halves',
  summary: 'Score retrieval and generation separately, and use a calibrated LLM judge so you can grade hundreds of answers per run.',
  nodes: [
    { id: 'q', label: 'Test question', sub: '1 of 300', kind: 'note', x: 100, y: 95, w: 150 },
    { id: 'retr', label: 'Retriever', sub: 'top 5 chunks', kind: 'service', x: 330, y: 95, w: 150 },
    { id: 'gen', label: 'Generator LLM', sub: 'writes the answer', kind: 'model', x: 570, y: 95, w: 170 },
    { id: 'ans', label: 'Answer', sub: '"Notice period is 30 days"', kind: 'note', x: 820, y: 95, w: 180 },
    { id: 'rcheck', label: 'Retrieval check', sub: 'is the right clause in the top 5?', kind: 'metric', x: 330, y: 300, w: 180, appear: 2 },
    { id: 'judge', label: 'Judge LLM', sub: 'faithful? relevant?', kind: 'model', tag: 'judge', x: 700, y: 300, w: 180, appear: 3 },
    { id: 'human', label: 'Lawyer labels', sub: '50 answers graded by hand', kind: 'human', x: 700, y: 465, w: 180, appear: 4 },
    { id: 'card', label: 'Scorecard', sub: 'retrieval vs. generation', kind: 'metric', x: 330, y: 465, w: 180, appear: 5 },
  ],
  edges: [
    { id: 'q-r', from: 'q', to: 'retr', label: 'query' },
    { id: 'r-g', from: 'retr', to: 'gen', label: '5 chunks' },
    { id: 'g-a', from: 'gen', to: 'ans', label: 'text' },
    { id: 'r-rc', from: 'retr', to: 'rcheck', label: 'chunk ids', appear: 2 },
    { id: 'a-j', from: 'ans', to: 'judge', label: 'answer', appear: 3 },
    { id: 'r-j', from: 'retr', to: 'judge', label: 'chunks', dashed: true, appear: 3 },
    { id: 'h-j', from: 'human', to: 'judge', label: 'calibrate', appear: 4 },
    { id: 'rc-c', from: 'rcheck', to: 'card', label: 'recall@5', appear: 5 },
    { id: 'j-c', from: 'judge', to: 'card', label: 'faithfulness', appear: 5 },
  ],
  steps: [
    {
      title: '300 questions, nobody has time to grade them',
      text: [
        'A law firm\'s contract assistant answers questions from 40,000 contracts. The eval set has 300 questions, and grading one run by hand takes two lawyer-days.',
        'You want to rerun it after every change. That needs automatic grading you can trust.',
      ],
      focus: ['q', 'retr', 'gen', 'ans', 'q-r', 'r-g', 'g-a'],
      flows: [{ edge: 'q-r', label: 'Q' }, { edge: 'r-g', label: 'ctx', delay: 0.6 }, { edge: 'g-a', label: 'A', delay: 1.2 }],
      metrics: [{ label: 'Hand grading', value: '2 days / run', tone: 'bad' }],
    },
    {
      title: 'A wrong answer has two possible causes',
      text: [
        'The answer says the notice period is 30 days; the contract says 60. Either the retriever never found the notice clause, or it did and the generator misread it.',
        'Those need different fixes, so a single "accuracy" number is not enough. Grade the two halves separately.',
      ],
      focus: ['retr', 'gen', 'ans'],
      states: { ans: 'bad', retr: 'warn', gen: 'warn' },
      callout: { node: 'ans', text: 'Contract §12.3 says 60 days', below: true },
    },
    {
      title: 'Retrieval: compare ids, no LLM needed',
      text: [
        'For each test question, the lawyers marked which clause holds the answer. The check is simple: did that clause\'s id appear in the top 5 results? That rate is <b>recall@5</b>.',
        'It is cheap, exact and fast. Here it is only 71%: for 87 of 300 questions the generator never saw the right text.',
      ],
      focus: ['retr', 'rcheck', 'r-rc'],
      flows: [{ edge: 'r-rc', label: 'ids', count: 2 }],
      states: { rcheck: 'warn' },
      subs: { rcheck: 'recall@5 = 71%' },
    },
    {
      title: 'Generation: let a second LLM grade it',
      text: [
        'A judge LLM gets the question, the retrieved chunks and the answer, plus a strict rubric: is every claim supported by the chunks (<b>faithfulness</b>)? Does it answer what was asked (<b>relevance</b>)?',
        'Ask for a short reason before the pass/fail verdict, and use a different model from the generator so it does not favor its own style.',
      ],
      focus: ['ans', 'retr', 'judge', 'a-j', 'r-j'],
      flows: [{ edge: 'a-j', label: 'A' }, { edge: 'r-j', label: 'ctx', tone: 'info', delay: 0.5 }],
      states: { judge: 'pulse' },
      metrics: [{ label: 'Judge cost', value: '$1.80 / run', tone: 'good' }, { label: 'Time', value: '4 min', tone: 'good' }],
    },
    {
      title: 'Trust the judge only after checking it',
      text: [
        'Lawyers grade 50 answers by hand, and you compare. The first rubric agreed 78% of the time: the judge liked long, confident answers. A tighter rubric with examples reached 92%.',
        'Repeat the <b>spot check</b> every few weeks. A judge is a model too and can drift when you change its prompt or version.',
      ],
      focus: ['human', 'judge', 'h-j'],
      flows: [{ edge: 'h-j', label: '50', tone: 'info' }],
      states: { judge: 'good' },
      subs: { judge: 'agrees with lawyers 92%' },
      metrics: [{ label: 'Agreement v1', value: '78%', tone: 'warn' }, { label: 'Agreement v2', value: '92%', tone: 'good' }],
    },
    {
      title: 'The scorecard tells you where to work',
      text: [
        'Put both halves side by side. When the right clause was retrieved, answers were faithful 94% of the time. Most failures come from retrieval.',
        'So the next sprint goes to chunking and reranking, not a bigger generator. That is the conversation to have with the customer, backed by numbers.',
      ],
      focus: ['rcheck', 'judge', 'card', 'rc-c', 'j-c'],
      flows: [{ edge: 'rc-c', label: '71%', tone: 'warn' }, { edge: 'j-c', label: '94%', tone: 'good', delay: 0.6 }],
      states: { card: 'good', rcheck: 'bad' },
      subs: { card: 'fix retrieval first' },
      metrics: [{ label: 'Recall@5', value: '71%', tone: 'bad' }, { label: 'Faithfulness', value: '94%', tone: 'good' }],
      takeaway: 'Grade retrieval and generation separately, and calibrate the judge against humans.',
    },
  ],
  quiz: [
    {
      q: 'Recall@5 is 71% and faithfulness is 94%. Which change is most likely to raise end-to-end accuracy?',
      options: ['Swap in a larger generator model', 'Improve chunking and add a reranker', 'Make the judge rubric stricter', 'Raise the generator temperature'],
      answer: 1,
      why: 'The generator is already faithful when it gets the right text. The bottleneck is that the right text often never reaches it.',
    },
    {
      q: 'Why compare the judge LLM with human labels before relying on it?',
      options: ['To prove the judge is never wrong, so lawyers can stop grading for good', 'To measure whether its verdicts agree with experts, and fix the rubric if not', 'Because a judge must be fine-tuned on lawyer labels before it can grade', 'To train the generator on the lawyer labels, so it no longer needs a judge'],
      answer: 1,
      why: 'An uncalibrated judge can be confidently biased (for example toward long answers). Agreement with experts is what earns it trust.',
    },
  ],
  readMore: [
    { title: 'What is LLM as a Judge?', url: 'https://outcomeschool.com/blog/llm-as-a-judge' },
    { title: 'How do you evaluate a RAG system?', url: 'https://outcomeschool.com/blog/rag-evaluation' },
    { title: 'What is LLM Evaluation? Metrics, Benchmarks, and Methods Explained', url: 'https://outcomeschool.com/blog/llm-evaluation' },
  ],
});

window.LESSONS.push({
  id: 'agent-traces-drift',
  step: 8,
  title: 'Seeing inside a live agent: traces, spans and drift',
  summary: 'Use a trace to find where one slow, wrong answer went bad, then watch for inputs and rules that shift over time.',
  groups: [
    { id: 'trace', label: 'Trace 7f3a · one request', x: 225, y: 20, w: 715, h: 225, appear: 1 },
    { id: 'weeks', label: 'Production · over weeks', x: 20, y: 335, w: 920, h: 185, appear: 4 },
  ],
  nodes: [
    { id: 'user', label: 'Cardholder', sub: '"Dispute a $640 charge"', kind: 'user', x: 110, y: 130, w: 160 },
    { id: 'root', label: 'agent.run', sub: '6.9 s · 9.4k tokens · $0.04', kind: 'agent', tag: 'root span', x: 585, y: 85, w: 690, appear: 1 },
    { id: 'plan', label: 'llm.plan', sub: '0.9 s', kind: 'model', tag: 'span', x: 330, y: 190, w: 150, appear: 1 },
    { id: 'tool', label: 'tool.get_transactions', sub: '4.2 s', kind: 'tool', tag: 'span', x: 575, y: 190, w: 280, appear: 1 },
    { id: 'answer', label: 'llm.answer', sub: '1.6 s', kind: 'model', tag: 'span', x: 830, y: 190, w: 170, appear: 1 },
    { id: 'inputs', label: 'Live questions', sub: 'topic mix per week', kind: 'data', x: 120, y: 435, w: 170, appear: 4 },
    { id: 'monitor', label: 'Drift monitor', sub: 'compares to launch week', kind: 'metric', x: 370, y: 435, w: 170, appear: 4 },
    { id: 'oncall', label: 'On-call FDE', sub: 'gets the alert', kind: 'human', x: 615, y: 435, w: 160, appear: 5 },
    { id: 'evals', label: 'Eval set', sub: '220 cases', kind: 'data', x: 850, y: 435, w: 140, appear: 5 },
  ],
  edges: [
    { id: 'u-r', from: 'user', to: 'root', appear: 1 },
    { id: 'p-t', from: 'plan', to: 'tool', appear: 1 },
    { id: 't-a', from: 'tool', to: 'answer', appear: 1 },
    { id: 'i-m', from: 'inputs', to: 'monitor', label: 'topics', appear: 4 },
    { id: 'm-o', from: 'monitor', to: 'oncall', label: 'alert', appear: 5 },
    { id: 'o-e', from: 'oncall', to: 'evals', label: '+40', appear: 5 },
  ],
  steps: [
    {
      title: '"It was slow and wrong yesterday"',
      text: [
        'A bank\'s dispute agent has been live for a month. A branch manager reports that a customer waited seven seconds and then got a wrong answer.',
        'If all you logged was the final answer, you can only guess. <b>Observability</b> means recording what happened inside each request.',
      ],
      focus: ['user'],
      states: { user: 'bad' },
      takeaway: 'You cannot fix what you cannot see inside.',
    },
    {
      title: 'A trace is one request; spans are its steps',
      text: [
        'Each request produces a <b>trace</b>. Every step inside it (a model call, a tool call, a retrieval) is a <b>span</b> with a start time, a duration and attributes like model name, tokens and cost.',
        'Spans nest: the root span covers the whole run, and child spans show the order and length of each step, like a timeline.',
      ],
      focus: ['user', 'root', 'plan', 'tool', 'answer', 'u-r', 'trace'],
      flows: [{ edge: 'u-r', label: 'req' }, { edge: 'p-t', delay: 0.6 }, { edge: 't-a', delay: 1.2 }],
      metrics: [{ label: 'Total', value: '6.9 s', tone: 'warn' }, { label: 'Cost', value: '$0.04', tone: 'info' }],
    },
    {
      title: 'Where did the time go?',
      text: [
        'One span is 4.2 of the 6.9 seconds: the call to the core-banking transactions API. The model calls are fine.',
        'So the fix is not a faster model. You ask the bank\'s API team for an indexed query and cache the last 90 days per card for the session.',
      ],
      focus: ['tool'],
      states: { tool: 'bad' },
      metrics: [{ label: 'Tool share', value: '61%', tone: 'bad' }, { label: 'LLM share', value: '36%', tone: 'good' }],
    },
    {
      title: 'Why was it wrong?',
      text: [
        'Open the <code>llm.answer</code> span and read its input. The tool returned only the last 30 days of transactions, and the disputed charge was 45 days old. The model said "no such charge found".',
        'The model behaved sensibly on bad input. The trace points straight to the tool\'s default date range.',
      ],
      focus: ['tool', 'answer', 't-a'],
      flows: [{ edge: 't-a', label: '30 days', tone: 'warn' }],
      states: { answer: 'warn' },
      callout: { node: 'answer', text: 'input: 112 txns, none older than 30 days', below: true },
    },
    {
      title: 'Data drift: the questions change',
      text: [
        'Traces also add up to trends. A drift monitor tracks the topic mix of live questions against launch week.',
        'After the bank launched a "Flex Pay" card, Flex Pay questions went from 3% to 22% of traffic. The agent was never tested on them. That is <b>data drift</b>: the inputs moved away from what you evaluated.',
      ],
      focus: ['inputs', 'monitor', 'i-m'],
      flows: [{ edge: 'i-m', label: 'mix', count: 3 }],
      states: { monitor: 'warn' },
      subs: { monitor: 'Flex Pay: 3% → 22%' },
    },
    {
      title: 'Concept drift: the right answer changes',
      text: [
        'Then the bank extends the dispute window from 60 to 120 days. The questions look the same, but the correct answer is now different. That is <b>concept drift</b>, and old eval cases become wrong.',
        'Either kind of drift alerts the on-call FDE, who updates the documents and adds 40 new cases to the eval set.',
      ],
      focus: ['monitor', 'oncall', 'evals', 'm-o', 'o-e'],
      flows: [{ edge: 'm-o', label: '!', tone: 'bad' }, { edge: 'o-e', label: '+40', tone: 'good', delay: 0.8 }],
      states: { oncall: 'pulse', evals: 'good' },
      subs: { evals: '260 cases, new 120-day rule' },
      takeaway: 'Traces explain single failures; drift monitoring catches slow change across all of them.',
    },
  ],
  quiz: [
    {
      q: 'A trace shows 4.2 s in a tool span and 1.6 s in the final LLM span. What should you optimize first?',
      options: ['Switch to a smaller LLM', 'The slow tool call', 'Shorten the system prompt', 'Cache the LLM\'s answers'],
      answer: 1,
      why: 'The tool span is most of the latency. Speeding up the model would save at most a fraction of the 1.6 s.',
    },
    {
      q: 'The dispute window changed from 60 to 120 days, and the old answers are now wrong. What kind of drift is this?',
      options: ['Data drift', 'Concept drift', 'Latency drift', 'Not drift, a bug in the model'],
      answer: 1,
      why: 'The inputs look the same but the correct output changed. That is concept drift.',
    },
  ],
  readMore: [
    { title: 'What is AI Agent Observability? Traces, Spans, and Metrics Explained', url: 'https://outcomeschool.com/blog/ai-agent-observability' },
    { title: 'How do data drift and concept drift differ?', url: 'https://outcomeschool.com/blog/data-drift-vs-concept-drift' },
    { title: 'How to Evaluate AI Agents? Metrics, Methods, and Best Practices', url: 'https://outcomeschool.com/blog/ai-agent-evaluation' },
  ],
});
