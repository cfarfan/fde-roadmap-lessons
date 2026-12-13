// Step 12: AI System Design and Infrastructure
window.LESSONS.push({
  id: 'llm-gateway-routing',
  step: 12,
  title: 'An LLM gateway in front of every provider',
  summary: 'One front door for all model calls: routing, fallbacks, rate limits and a single log.',
  nodes: [
    { id: 'a1', label: 'Chat assistant', sub: 'branch staff, live', kind: 'app', x: 120, y: 110, w: 170 },
    { id: 'a2', label: 'Doc summarizer', sub: 'nightly batch', kind: 'app', x: 120, y: 270, w: 170 },
    { id: 'a3', label: 'KYC checker', sub: 'reads ID documents', kind: 'app', x: 120, y: 430, w: 170 },
    { id: 'gw', label: 'LLM gateway', sub: 'one API, keys held here', kind: 'service', tag: 'gateway', x: 450, y: 270, w: 190, appear: 1 },
    { id: 'pa', label: 'Provider A', sub: 'frontier model, $$$', kind: 'external', x: 810, y: 110, w: 180 },
    { id: 'pb', label: 'Provider B', sub: 'fast mid-size model, $', kind: 'external', x: 810, y: 270, w: 180 },
    { id: 'ps', label: 'Self-hosted model', sub: 'inside the bank\'s VPC', kind: 'infra', x: 810, y: 430, w: 180 },
    { id: 'logs', label: 'Logs + cost ledger', sub: 'every call, every team', kind: 'data', x: 450, y: 455, w: 190, appear: 5 },
  ],
  edges: [
    { id: 'd1', from: 'a1', to: 'pa', label: 'own API key', hide: 1 },
    { id: 'd2', from: 'a2', to: 'pb', label: 'own API key', hide: 1 },
    { id: 'd3', from: 'a3', to: 'ps', label: 'own client code', hide: 1 },
    { id: 'a1-gw', from: 'a1', to: 'gw', appear: 1 },
    { id: 'a2-gw', from: 'a2', to: 'gw', appear: 1 },
    { id: 'a3-gw', from: 'a3', to: 'gw', appear: 1 },
    { id: 'gw-pa', from: 'gw', to: 'pa', appear: 1 },
    { id: 'gw-pb', from: 'gw', to: 'pb', appear: 1 },
    { id: 'gw-ps', from: 'gw', to: 'ps', appear: 1 },
    { id: 'gw-l', from: 'gw', to: 'logs', label: 'log', appear: 5 },
  ],
  steps: [
    {
      title: 'Every app talks to models on its own',
      text: [
        'A bank has six AI apps; three are shown here. Each one calls its model provider directly, with its own API key pasted into config and its own retry code.',
        'Nobody can answer simple questions: what did we spend last month, which team spent it, and what happens when Provider A goes down?',
      ],
      focus: ['a1', 'a2', 'a3', 'd1', 'd2', 'd3'],
      flows: [{ edge: 'd1', label: 'call' }, { edge: 'd2', label: 'call', delay: 0.4 }, { edge: 'd3', label: 'call', delay: 0.8 }],
      metrics: [{ label: 'API keys in app configs', value: '14', tone: 'bad' }, { label: 'Spend visibility', value: 'none', tone: 'bad' }],
    },
    {
      title: 'Put one front door in the middle',
      text: [
        'An <b>LLM gateway</b> is a proxy every app calls instead of the providers. All apps use one request format, and the provider keys live only in the gateway.',
        'Switching an app from Provider A to Provider B becomes a config change in the gateway, not a code change in the app.',
      ],
      focus: ['gw', 'a1-gw', 'a2-gw', 'a3-gw'],
      flows: [{ edge: 'a1-gw', label: 'req' }, { edge: 'a2-gw', label: 'req', delay: 0.4 }, { edge: 'a3-gw', label: 'req', delay: 0.8 }],
      states: { gw: 'pulse' },
      metrics: [{ label: 'API keys in app configs', value: '0', tone: 'good' }],
    },
    {
      title: 'Route each request to the right model',
      text: [
        'The gateway reads who is calling and what they ask for, then applies rules. Hard reasoning goes to the frontier model, bulk summaries to the cheap fast one, and anything with customer ID data stays on the self-hosted model.',
        'Routing by task is often the biggest cost saving in the whole system.',
      ],
      focus: ['gw', 'pa', 'pb', 'ps', 'gw-pa', 'gw-pb', 'gw-ps'],
      flows: [{ edge: 'gw-pa', label: 'hard' }, { edge: 'gw-pb', label: 'bulk', delay: 0.4 }, { edge: 'gw-ps', label: 'PII', tone: 'good', delay: 0.8 }],
      labels: { 'gw-pa': 'hard reasoning', 'gw-pb': 'summaries', 'gw-ps': 'contains PII' },
      metrics: [{ label: 'Avg cost per call', value: '$0.011 → $0.004', tone: 'good' }],
    },
    {
      title: 'Fall back when a provider fails',
      text: [
        'At 10:40 Provider A starts timing out. The gateway gives each call 3 seconds, then retries it on Provider B. Branch staff see a slightly simpler answer instead of an error.',
        'After 5 failures in a minute, a circuit breaker stops sending traffic to A for 60 seconds, then tests it again.',
      ],
      focus: ['a1', 'gw', 'pa', 'pb', 'a1-gw', 'gw-pa', 'gw-pb'],
      flows: [{ edge: 'a1-gw', label: 'req' }, { edge: 'gw-pa', label: '✕', tone: 'bad', delay: 0.5 }, { edge: 'gw-pb', label: 'retry', tone: 'good', delay: 1.1 }],
      states: { pa: 'bad', pb: 'good' },
      subs: { pa: 'timeouts since 10:40' },
      metrics: [{ label: 'Chat errors seen by staff', value: '0.2%', tone: 'good' }],
    },
    {
      title: 'Rate limits and budgets per team',
      text: [
        'The nightly summarizer once fired 900 requests a minute and used up the bank\'s provider quota, so the live chat assistant failed too.',
        'Now each app has its own limit (300 a minute for the batch job) and a monthly budget. Extra batch requests wait in a queue; chat traffic is never starved.',
      ],
      focus: ['a1', 'a2', 'gw', 'a1-gw', 'a2-gw'],
      flows: [{ edge: 'a2-gw', label: '429', tone: 'warn', count: 3 }, { edge: 'a1-gw', label: 'ok', tone: 'good', delay: 0.6 }],
      states: { a2: 'warn', a1: 'good' },
      subs: { a2: 'capped at 300 / min', pa: 'frontier model, $$$' },
      metrics: [{ label: 'Batch limit', value: '300 / min', tone: 'warn' }, { label: 'Chat availability', value: '99.9%', tone: 'good' }],
    },
    {
      title: 'One log for cost, latency and audit',
      text: [
        'Because every call passes through it, the gateway can log app, model, tokens, latency and cost in one place, with customer data masked. Finance gets a per-team bill; security gets an audit trail.',
        'It can also cache repeated prompts: 12% of the KYC checker\'s calls are exact repeats and now cost nothing.',
      ],
      focus: ['gw', 'logs', 'gw-l'],
      flows: [{ edge: 'gw-l', label: 'record', tone: 'good', count: 3 }],
      states: { logs: 'good' },
      metrics: [{ label: 'Chat', value: '$3.1k / mo', tone: 'info' }, { label: 'Summarizer', value: '$1.4k / mo', tone: 'info' }, { label: 'Cache hits', value: '12%', tone: 'good' }],
      takeaway: 'A gateway turns many fragile point-to-point calls into one place for routing, failover, limits and logs.',
    },
  ],
  quiz: [
    {
      q: 'A batch job keeps exhausting the shared provider quota and breaking the live chat app. What gateway feature fixes this?',
      options: ['Response caching', 'Per-app rate limits and queues', 'Routing to a bigger model', 'Logging token counts'],
      answer: 1,
      why: 'Per-app limits keep one noisy client from starving the others; queued batch requests simply wait their turn.',
    },
    {
      q: 'Why route requests that contain customer ID data to the self-hosted model?',
      options: ['It is always the most accurate', 'It keeps sensitive data inside the bank\'s network', 'It has no rate limits', 'It makes caching possible'],
      answer: 1,
      why: 'Routing by data sensitivity is a common gateway rule: regulated data never leaves the customer\'s environment.',
    },
  ],
  readMore: [
    { title: 'How does an LLM Gateway work?', url: 'https://outcomeschool.com/blog/llm-gateway' },
    { title: 'How does Model Serving work?', url: 'https://outcomeschool.com/blog/model-serving' },
  ],
});

