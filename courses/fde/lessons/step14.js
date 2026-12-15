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
        'Ask <b>clarifying questions</b> about volume, request mix, channels, systems and constraints: "How many tickets a week? Top three reasons? Email, chat or phone? Where does the answer live today?"',
        'The interviewer answers: 12,000 tickets a week, 62% are "where is my parcel?", and answers come from a tracking API. If they say "you decide", state your assumption aloud.',
      ],
      focus: ['prompt', 'clarify', 'p-c'],
      flows: [{ edge: 'p-c', label: '?', count: 3 }],
      subs: { clarify: '12k tickets/wk · 62% "where is my parcel?"', approach: 'not yet' },
      states: { clarify: 'good' },
    },
    {
      title: 'Step 2: define what success means',
      text: [
        'Turn "overwhelmed" into <b>numbers you can measure</b>. Today the first reply takes 9 hours on average.',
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
        'Close with a <b>summary</b> a non-technical executive could repeat: "We answer the 62% of tickets about parcel status instantly from your tracking system, and hand everything else to your team."',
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
      options: ['Customers rate support higher and wait less than today', 'Every ticket gets an AI-drafted reply within an hour', 'Parcel-status questions answered in under 1 minute, 40% resolved without a human, CSAT at or above 4.2', 'A chatbot covering all request types live by next quarter'],
      answer: 2,
      why: 'Good success criteria are measurable, tied to the business problem, and include a guardrail metric so quality does not drop.',
    },
  ],
});

window.LESSONS.push({
  id: 'interview-rag-system-design',
  step: 14,
  title: 'System design interview: a RAG support assistant',
  summary: 'Walk an AI system design question from requirements to trade-offs on quality, latency, cost and security.',
  nodes: [
    { id: 'user', label: 'Support agents', sub: '200 people', kind: 'user', x: 110, y: 270, w: 150 },
    { id: 'api', label: 'API + auth', sub: 'SSO, user roles', kind: 'service', x: 320, y: 270, w: 150, appear: 1 },
    { id: 'orch', label: 'Orchestrator', sub: 'builds the prompt', kind: 'app', x: 545, y: 270, w: 170, appear: 1 },
    { id: 'ret', label: 'Retriever', sub: 'keyword + vector + rerank', kind: 'service', x: 545, y: 95, w: 190, appear: 2 },
    { id: 'idx', label: 'Search index', sub: '50k docs, chunked', kind: 'data', x: 820, y: 95, w: 180, appear: 2 },
    { id: 'ingest', label: 'Ingestion', sub: 'nightly sync, chunk, embed', kind: 'service', x: 820, y: 270, w: 180, appear: 2 },
    { id: 'llm', label: 'LLM via gateway', sub: 'mid-size model, streaming', kind: 'model', x: 545, y: 445, w: 190, appear: 1 },
    { id: 'obs', label: 'Evals + traces', sub: 'offline set + live feedback', kind: 'metric', x: 820, y: 445, w: 180, appear: 6 },
  ],
  edges: [
    { id: 'u-a', from: 'user', to: 'api', appear: 1 },
    { id: 'a-o', from: 'api', to: 'orch', appear: 1 },
    { id: 'o-r', from: 'orch', to: 'ret', label: 'search', appear: 2 },
    { id: 'r-i', from: 'ret', to: 'idx', label: 'query', appear: 2 },
    { id: 'in-i', from: 'ingest', to: 'idx', label: 'update', appear: 2 },
    { id: 'o-l', from: 'orch', to: 'llm', label: 'prompt', appear: 1 },
    { id: 'l-ob', from: 'llm', to: 'obs', label: 'log', appear: 6 },
  ],
  steps: [
    {
      title: 'Start with requirements and numbers',
      text: [
        'Prompt: "Design an assistant that helps a SaaS company\'s 200 support agents answer tickets from 50,000 internal docs." Before drawing, <b>pin down the numbers</b>.',
        '200 agents × about 15 questions an hour ≈ 1 question a second, peaking at 3. First words within 1 second, full answer under 4. Some docs are internal runbooks that not every agent may see.',
      ],
      focus: ['user'],
      metrics: [{ label: 'Load', value: '≈ 1 q/s, peak 3', tone: 'info' }, { label: 'First token', value: '< 1 s', tone: 'info' }, { label: 'Docs', value: '50,000', tone: 'info' }],
      takeaway: 'Numbers first: they justify every box you draw next.',
    },
    {
      title: 'Draw the simple version first',
      text: [
        'Sketch the <b>request path</b> end to end: agents call an API that checks who they are, an orchestrator builds the prompt, and the LLM is reached through a gateway (routing, fallbacks, logging).',
        'Say out loud that you will go deeper on retrieval, latency, cost and security next. Interviewers like a clear map before the details.',
      ],
      focus: ['user', 'api', 'orch', 'llm', 'u-a', 'a-o', 'o-l'],
      flows: [{ edge: 'u-a', label: 'Q' }, { edge: 'a-o', label: 'Q', delay: 0.5 }, { edge: 'o-l', label: 'prompt', delay: 1 }],
    },
    {
      title: 'Deep dive: retrieval decides quality',
      text: [
        'An ingestion job syncs docs nightly, splits them into chunks and embeds them. At query time, the retriever combines <b>keyword search</b> (it catches exact error codes like <code>ERR_4032</code>) with vector search, then reranks the top 50 down to 5.',
        'Measure it: on 200 labeled questions, is the right chunk in the top 5? Target 90%.',
      ],
      focus: ['orch', 'ret', 'idx', 'ingest', 'o-r', 'r-i', 'in-i'],
      flows: [{ edge: 'in-i', label: 'chunks', tone: 'info' }, { edge: 'o-r', label: 'Q', delay: 0.4 }, { edge: 'r-i', label: 'query', delay: 0.9 }],
      metrics: [{ label: 'Right chunk in top 5', value: '90% target', tone: 'info' }],
    },
    {
      title: 'Latency: budget each hop',
      text: [
        '<b>Walk the budget</b>: auth 20 ms, retrieval 150 ms, rerank 120 ms, LLM first token about 600 ms. That is roughly 900 ms to the first word, and the rest is streamed.',
        'If the budget breaks, the reranker and the model size are the levers, and you say which you would pull first.',
      ],
      focus: ['api', 'orch', 'ret', 'llm', 'a-o', 'o-r', 'o-l'],
      flows: [{ edge: 'o-r', label: '150 ms' }, { edge: 'o-l', label: '600 ms', tone: 'warn', delay: 0.7 }],
      metrics: [{ label: 'Retrieval + rerank', value: '270 ms' }, { label: 'LLM first token', value: '600 ms', tone: 'warn' }, { label: 'First word', value: '≈ 900 ms', tone: 'good' }],
    },
    {
      title: 'Cost: estimate it, then cut it',
      text: [
        '24,000 questions a day × about 3,000 prompt tokens is 72 million tokens a day. On a mid-size model that is roughly $70 a day, about $2,100 a month.',
        'Cuts you can offer: cache answers to repeated questions, send simple lookups to a smaller model through the gateway, and cap the context at 5 chunks.',
      ],
      focus: ['orch', 'llm', 'o-l'],
      flows: [{ edge: 'o-l', label: '3k tok', count: 3 }],
      states: { llm: 'warn' },
      metrics: [{ label: 'Tokens / day', value: '72 M', tone: 'warn' }, { label: 'Cost / month', value: '≈ $2,100', tone: 'info' }],
    },
    {
      title: 'Security: filter before the model sees it',
      text: [
        'Each chunk carries the <b>access tags</b> of its source doc. The retriever filters by the agent\'s role <em>before</em> ranking, so restricted runbooks never reach the prompt. Never rely on the LLM to hide what it was given.',
        'Also: treat ticket text as untrusted (prompt injection), and mask customer data in logs.',
      ],
      focus: ['api', 'ret', 'idx', 'r-i', 'a-o'],
      flows: [{ edge: 'r-i', label: 'role = L1', tone: 'good' }],
      states: { ret: 'good', idx: 'good' },
      subs: { idx: '50k docs, chunks tagged with access', ret: 'filters by role, then ranks' },
    },
    {
      title: 'Close with evals and the trade-offs',
      text: [
        'Finish with how you will know it works: an offline eval set run on every prompt or index change, thumbs up/down from agents, and traces for each answer.',
        'Then summarize the trade-offs in one breath: hybrid search and reranking for quality, streaming for latency, routing and caching for cost, role filtering for security.',
      ],
      focus: ['llm', 'obs', 'l-ob', 'ret', 'api'],
      flows: [{ edge: 'l-ob', label: 'trace', tone: 'good', count: 2 }],
      states: { obs: 'good', llm: 'good', ret: 'good' },
      takeaway: 'Requirements → simple diagram → deep dives on quality, latency, cost, security → how you will measure it.',
    },
  ],
  quiz: [
    {
      q: 'Some docs are restricted to senior agents. Where should that be enforced?',
      options: ['In the system prompt: "do not reveal restricted docs"', 'In the retriever, filtering chunks by the user\'s role before they reach the prompt', 'In the UI, by hiding answers that cite restricted docs', 'By fine-tuning the model not to mention them'],
      answer: 1,
      why: 'Anything in the prompt can leak. Access control belongs in retrieval, where restricted text never reaches the model.',
    },
    {
      q: 'Why combine keyword search with vector search here?',
      options: ['Vector search cannot run at 3 queries a second', 'Keyword search catches exact strings like error codes and product names that embeddings can blur', 'Using both lets you drop the reranker and save latency', 'Keyword search keeps prompts shorter, which cuts token cost'],
      answer: 1,
      why: 'Embeddings capture meaning but can miss exact identifiers. Hybrid search gets both.',
    },
  ],
  readMore: [
    { title: 'AI System Design (step-by-step guide)', url: 'https://github.com/amitshekhariitbhu/ai-system-design' },
  ],
});
