// Step 14: Prepare for Forward Deployed Engineer Interviews
window.LESSONS.push({
  id: 'interview-customer-scenario',
  step: 14,
  title: 'Answering a vague customer scenario',
  summary: 'Turn "our support team is drowning" into questions, a success metric, an approach and a plan.',
  nodes: [
    { id: 'prompt', label: 'The interview prompt', sub: '"A logistics company\'s support team is overwhelmed. What do you do?"', kind: 'customer', tag: 'interviewer', x: 140, y: 120, w: 210 },
    { id: 'clarify', label: 'Clarify', sub: 'ask before you build', kind: 'human', tag: 'step 1', x: 450, y: 120, w: 220, appear: 1 },
    { id: 'success', label: 'Define success', sub: 'numbers, not vibes', kind: 'metric', tag: 'step 2', x: 780, y: 120, w: 220, appear: 2 },
    { id: 'approach', label: 'Pick an approach', sub: '"I\'d build a RAG chatbot over everything"', kind: 'service', tag: 'step 3', x: 780, y: 410, w: 220 },
    { id: 'trade', label: 'Explain trade-offs', sub: 'quality · latency · cost · risk', kind: 'service', tag: 'step 4', x: 450, y: 410, w: 220, appear: 4 },
    { id: 'plan', label: 'Plan + close', sub: 'pilot, measure, expand', kind: 'app', tag: 'step 5', x: 140, y: 410, w: 210, appear: 5 },
  ],
  edges: [
    { id: 'jump', from: 'prompt', to: 'approach', label: 'jump straight to a solution', dashed: true, hide: 1 },
    { id: 'p-c', from: 'prompt', to: 'clarify', appear: 1 },
    { id: 'c-s', from: 'clarify', to: 'success', appear: 2 },
    { id: 's-a', from: 'success', to: 'approach', appear: 3 },
    { id: 'a-t', from: 'approach', to: 'trade', appear: 4 },
    { id: 't-p', from: 'trade', to: 'plan', appear: 5 },
  ],
  steps: [
    {
      title: 'The trap: answering too fast',
      text: [
        'The interviewer says: "A logistics company tells you their support team is overwhelmed. What would you do?" It is vague on purpose.',
        'The most common failure is to jump straight to "I\'d build a RAG chatbot." That skips the part the interview is actually testing: how you find the real problem.',
      ],
      focus: ['prompt', 'approach', 'jump'],
      flows: [{ edge: 'jump', label: 'RAG!', tone: 'bad' }],
      states: { approach: 'bad' },
      takeaway: 'Vague prompts are a test of your questions, not your favorite architecture.',
    },
    {
      title: 'Step 1: clarify with a few sharp questions',
      text: [
        'Ask about volume, the mix of requests, channels, systems and constraints. "How many tickets a week? What are the top three reasons people write in? Email, chat or phone? Where does the answer live today?"',
        'Here the interviewer answers: 12,000 tickets a week, 62% are "where is my parcel?", answers come from a tracking system with an API. If they say "you decide", state your assumption out loud.',
      ],
      focus: ['prompt', 'clarify', 'p-c'],
      flows: [{ edge: 'p-c', label: '?', count: 3 }],
      subs: { clarify: '12k tickets/wk · 62% "where is my parcel?"', approach: 'not yet' },
      states: { clarify: 'good' },
    },
    {
      title: 'Step 2: define what success means',
      text: [
        'Turn "overwhelmed" into numbers you can measure. Today the first reply takes 9 hours on average.',
        'Proposed goals: answer parcel-status questions in under 1 minute, resolve 40% of them without a human, keep satisfaction at or above today\'s 4.2 out of 5, and quote a wrong delivery date less than 1% of the time.',
      ],
      focus: ['clarify', 'success', 'c-s'],
      flows: [{ edge: 'c-s', label: 'facts' }],
      subs: { success: '< 1 min reply · 40% resolved · CSAT ≥ 4.2' },
      states: { success: 'good' },
      metrics: [{ label: 'First reply today', value: '9 h', tone: 'bad' }, { label: 'Target', value: '< 1 min', tone: 'good' }],
    },
    {
      title: 'Step 3: the simplest approach that hits the goal',
      text: [
        'Most of the volume is one question whose answer sits in a system of record. So propose an agent with <b>one tool</b>, the tracking API, for parcel-status questions, and a clean handoff to humans for everything else.',
        'A RAG assistant over policies can come later. Starting narrow means a pilot in weeks, not months.',
      ],
      focus: ['success', 'approach', 's-a'],
      flows: [{ edge: 's-a', label: 'goal' }],
      subs: { approach: 'agent + tracking API tool, humans for the rest' },
      states: { approach: 'good' },
    },
    {
      title: 'Step 4: say the trade-offs before they ask',
      text: [
        'Quality: the answer comes from structured data, so a small, cheap model is enough, about $0.002 per ticket. Risk: never let the model invent a date, only repeat what the API returns.',
        'Security: verify the order number and email before revealing an address. What you would <em>not</em> do: fine-tune, because nothing here needs it.',
      ],
      focus: ['approach', 'trade', 'a-t'],
      flows: [{ edge: 'a-t', label: 'why' }],
      states: { trade: 'good' },
      metrics: [{ label: 'Cost / ticket', value: '≈ $0.002', tone: 'good' }, { label: 'Invented dates', value: 'blocked', tone: 'good' }],
    },
    {
      title: 'Step 5: a plan, then a one-breath summary',
      text: [
        'Pilot on 10% of email tickets for two weeks. Build an eval set from 500 past parcel tickets before launch. Review failures weekly, then expand to chat.',
        'Close with a summary a non-technical executive could repeat: "We answer the 62% of tickets about parcel status instantly from your tracking system, and hand everything else to your team."',
      ],
      focus: ['clarify', 'success', 'approach', 'trade', 'plan', 't-p'],
      flows: [{ edge: 't-p', label: 'plan', tone: 'good' }],
      states: { plan: 'good' },
      takeaway: 'Clarify → define success → simplest approach → trade-offs → plan. Out loud, in that order.',
    },
  ],
  quiz: [
    {
      q: 'The interviewer gives a vague business problem. What should your first move be?',
      options: ['Sketch the architecture you know best', 'Ask a few questions about volume, request types, systems and constraints', 'Recommend fine-tuning a model on their data', 'Ask what budget they have for GPUs'],
      answer: 1,
      why: 'The scenario round tests discovery. A good answer starts by finding out what the problem actually is.',
    },
    {
      q: 'Which is the best success definition for this scenario?',
      options: ['Customers are happier', 'Use the latest model', 'Parcel-status questions answered in under 1 minute, 40% resolved without a human, CSAT at or above 4.2', 'Build a chatbot by next quarter'],
      answer: 2,
      why: 'Good success criteria are measurable, tied to the business problem, and include a guardrail metric so quality does not drop.',
    },
  ],
});

