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

window.LESSONS.push({
  id: 'where-models-run',
  step: 12,
  title: 'Cloud, customer GPUs, or on-device?',
  summary: 'Weigh the three places a model can run, and see what a model server does on the GPU.',
  nodes: [
    { id: 'app', label: 'Visit-notes app', sub: '3,000 clinicians, 40,000 notes a day', kind: 'client', x: 480, y: 90, w: 240 },
    { id: 'cloud', label: 'Cloud API', sub: 'hosted frontier model', kind: 'external', tag: 'option 1', x: 160, y: 265, w: 220, appear: 1 },
    { id: 'onprem', label: 'Hospital GPUs', sub: '4 GPUs in their data center', kind: 'infra', tag: 'option 2', x: 480, y: 265, w: 220, appear: 2 },
    { id: 'device', label: 'On the device', sub: 'small 3B model on laptops', kind: 'client', tag: 'option 3', x: 800, y: 265, w: 220, appear: 3 },
    { id: 'chips', label: 'GPU · TPU · LPU', sub: 'provider\'s accelerators', kind: 'infra', tag: 'hardware', x: 160, y: 440, w: 220, appear: 1 },
    { id: 'srv', label: 'Model server', sub: 'you run and patch it', kind: 'service', x: 480, y: 440, w: 220, appear: 2 },
    { id: 'npu', label: 'NPU', sub: 'low-power AI chip in the laptop', kind: 'infra', tag: 'hardware', x: 800, y: 440, w: 220, appear: 3 },
  ],
  edges: [
    { id: 'a-c', from: 'app', to: 'cloud', appear: 1 },
    { id: 'a-o', from: 'app', to: 'onprem', appear: 2 },
    { id: 'a-d', from: 'app', to: 'device', appear: 3 },
    { id: 'c-h', from: 'cloud', to: 'chips', label: 'runs on', appear: 1 },
    { id: 'o-s', from: 'onprem', to: 'srv', label: 'runs', appear: 2 },
    { id: 'd-n', from: 'device', to: 'npu', label: 'runs on', appear: 3 },
  ],
  steps: [
    {
      title: 'Where should the model live?',
      text: [
        'A hospital network wants an AI that turns each visit transcript into a clinical note. 3,000 clinicians, 40,000 notes a day, most of them between 9 and 11 am. The data is patient health information.',
        'The architects ask the FDE: should this run in the cloud, on our own hardware, or on the clinicians\' laptops?',
      ],
      focus: ['app'],
      metrics: [{ label: 'Notes / day', value: '40,000' }, { label: 'Peak', value: '≈ 8 / s', tone: 'warn' }, { label: 'Target', value: '< 5 s', tone: 'info' }],
    },
    {
      title: 'Option 1: a cloud API',
      text: [
        'Best model quality, no hardware, scales to any peak, live in a week. The provider runs it on GPUs (general parallel math), TPUs (Google\'s matrix chips) or LPUs (chips built for very fast token generation).',
        'The cost: patient data leaves the building, which needs a signed data agreement and an approved region, and you pay per token forever.',
      ],
      focus: ['app', 'cloud', 'chips', 'a-c', 'c-h'],
      flows: [{ edge: 'a-c', label: 'note' }, { edge: 'c-h', label: 'run', delay: 0.7 }],
      states: { cloud: 'warn' },
      metrics: [{ label: 'Quality', value: 'best', tone: 'good' }, { label: 'Cost', value: '≈ $6k / mo', tone: 'warn' }, { label: 'Data leaves', value: 'yes', tone: 'bad' }],
    },
    {
      title: 'Option 2: the customer\'s own GPUs',
      text: [
        'An open-weight 70B model, quantized, on four GPUs in the hospital\'s data center. Patient data never leaves, and the cost is mostly fixed hardware.',
        'But now the hospital owns a serving system: someone must size it for the 9 am peak, patch it, upgrade models and carry a pager.',
      ],
      focus: ['app', 'onprem', 'srv', 'a-o', 'o-s'],
      flows: [{ edge: 'a-o', label: 'note' }, { edge: 'o-s', label: 'run', delay: 0.7 }],
      states: { onprem: 'good', srv: 'warn' },
      metrics: [{ label: 'Quality', value: 'good', tone: 'info' }, { label: 'Hardware', value: '≈ $45k once', tone: 'warn' }, { label: 'Data leaves', value: 'no', tone: 'good' }],
    },
    {
      title: 'Option 3: on the device',
      text: [
        'New laptops include an NPU, a low-power chip for neural networks. A 3B model can run there: works offline, fully private, no per-note cost.',
        'But a small model writes weaker notes, drains battery on long transcripts, and the IT team must ship model updates to 3,000 machines.',
      ],
      focus: ['app', 'device', 'npu', 'a-d', 'd-n'],
      flows: [{ edge: 'a-d', label: 'note' }, { edge: 'd-n', label: 'run', delay: 0.7 }],
      states: { device: 'warn' },
      metrics: [{ label: 'Quality', value: 'fair', tone: 'warn' }, { label: 'Cost per note', value: '$0', tone: 'good' }, { label: 'Works offline', value: 'yes', tone: 'good' }],
    },
    {
      title: 'Inside the model server',
      text: [
        'If they host it, the model server is what turns GPUs into throughput. It loads the weights into GPU memory once, then uses <b>continuous batching</b>: new requests join the batch at every step, so the GPU does many notes at once.',
        'It keeps each request\'s attention state in a <b>KV cache</b> so earlier tokens are not recomputed, and streams tokens back. Underneath, CUDA kernels do the actual matrix math on thousands of GPU cores.',
      ],
      focus: ['onprem', 'srv', 'o-s'],
      flows: [{ edge: 'o-s', label: 'batch of 32', tone: 'good', count: 3 }],
      states: { srv: 'good' },
      subs: { srv: 'continuous batching + KV cache' },
      metrics: [{ label: 'Notes in flight', value: '1 → 32', tone: 'good' }, { label: 'GPU busy', value: '15% → 70%', tone: 'good' }],
    },
    {
      title: 'The recommendation: mix by data and task',
      text: [
        'The FDE proposes: note-writing with patient data on the hospital GPUs; de-identified analytics on a cloud API where quality matters most; on-device only for offline dictation cleanup in rural clinics.',
        'Decide by data sensitivity, quality needed, volume and who will operate it, not by which option sounds most modern.',
      ],
      focus: ['cloud', 'onprem', 'device', 'srv', 'a-c', 'a-o', 'a-d'],
      flows: [{ edge: 'a-o', label: 'PHI', tone: 'good' }, { edge: 'a-c', label: 'de-ID', delay: 0.4 }, { edge: 'a-d', label: 'offline', delay: 0.8 }],
      states: { onprem: 'good', cloud: 'good', device: 'good', srv: 'good' },
      takeaway: 'Where a model runs is a trade between data control, quality, cost and who carries the pager.',
    },
  ],
  quiz: [
    {
      q: 'What does continuous batching in a model server improve most?',
      options: ['The accuracy of each answer', 'GPU utilization and total throughput, by processing many requests together', 'Data privacy', 'The size of the context window'],
      answer: 1,
      why: 'Batching keeps the GPU busy with many requests at once instead of one at a time, which multiplies throughput on the same hardware.',
    },
    {
      q: 'Which is the strongest reason to pick on-device deployment?',
      options: ['It gives the best answer quality', 'It must work offline and keep data on the device, and a small model is good enough', 'It is easiest to update', 'The customer has a big GPU cluster'],
      answer: 1,
      why: 'On-device wins on privacy, offline use and zero per-call cost, and loses on model size and fleet management.',
    },
  ],
  readMore: [
    { title: 'Cloud vs On-device Model Deployment', url: 'https://outcomeschool.com/blog/cloud-vs-on-device-model-deployment' },
    { title: 'How does Model Serving work?', url: 'https://outcomeschool.com/blog/model-serving' },
    { title: 'How does a GPU work for Deep Learning?', url: 'https://outcomeschool.com/blog/how-does-a-gpu-work-for-deep-learning' },
    { title: 'How does an NPU work?', url: 'https://outcomeschool.com/blog/neural-processing-unit-npu' },
  ],
});

