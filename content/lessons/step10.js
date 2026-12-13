// Step 10: Latency and Cost in Production
window.LESSONS.push({
  id: 'prefill-decode-ttft',
  step: 10,
  title: 'Prefill, decode, and time to first token',
  summary: 'Split one slow response into its two phases and see which lever speeds up each.',
  nodes: [
    { id: 'rep', label: 'Call-center rep', sub: 'waits for a suggestion', kind: 'user', x: 110, y: 270, w: 160 },
    { id: 'app', label: 'Assist service', sub: 'builds the prompt', kind: 'app', x: 340, y: 270, w: 160 },
    { id: 'prompt', label: 'Prompt', sub: '6,000 tokens: rules + transcript + docs', kind: 'note', x: 340, y: 85, w: 220 },
    { id: 'prefill', label: 'Prefill', sub: 'reads all 6,000 tokens at once', kind: 'model', tag: 'phase 1', x: 600, y: 150, w: 190, appear: 1 },
    { id: 'kv', label: 'KV cache', sub: 'keys + values per token', kind: 'data', x: 850, y: 270, w: 150, appear: 2 },
    { id: 'decode', label: 'Decode', sub: 'one token per step', kind: 'model', tag: 'phase 2', x: 600, y: 390, w: 190, appear: 3 },
    { id: 'draft', label: 'Draft model', sub: 'small, guesses 4 tokens ahead', kind: 'model', x: 850, y: 470, w: 150, appear: 5 },
  ],
  edges: [
    { id: 'r-a', from: 'rep', to: 'app', label: 'call ends' },
    { id: 'p-a', from: 'prompt', to: 'app', label: '6k tokens' },
    { id: 'a-p', from: 'app', to: 'prefill', label: 'prompt', appear: 1 },
    { id: 'p-kv', from: 'prefill', to: 'kv', label: 'store', appear: 2 },
    { id: 'p-d', from: 'prefill', to: 'decode', label: 'first token', appear: 3 },
    { id: 'kv-d', from: 'kv', to: 'decode', label: 'read', appear: 3 },
    { id: 'd-a', from: 'decode', to: 'app', label: 'tokens', appear: 3 },
    { id: 'a-r', from: 'app', to: 'rep', label: 'stream', bend: -45, appear: 4 },
    { id: 'dr-d', from: 'draft', to: 'decode', label: 'guesses', appear: 5 },
  ],
  steps: [
    {
      title: '"The suggestion shows up after the caller hangs up"',
      text: [
        'A bank\'s call center uses an assistant that suggests the next reply to the rep. Each request carries a 6,000-token prompt and gets back about 250 tokens. It takes 8.4 seconds, so reps ignore it.',
        'To fix it you need to know where the 8.4 seconds go. Every LLM response has two phases with very different costs.',
      ],
      focus: ['rep', 'app', 'prompt', 'r-a', 'p-a'],
      flows: [{ edge: 'r-a', label: 'go' }, { edge: 'p-a', label: '6k', tone: 'info', delay: 0.5 }],
      states: { rep: 'bad' },
      metrics: [{ label: 'Total time', value: '8.4 s', tone: 'bad' }],
      takeaway: 'Slow is not one problem. Find which phase is slow.',
    },
    {
      title: 'Phase 1, prefill: read the whole prompt at once',
      text: [
        'In <b>prefill</b>, the model processes all 6,000 input tokens in parallel in one big pass. The GPU is busy doing math, so prefill is <em>compute-bound</em>.',
        'It ends with the first output token. The time until then is <b>time to first token (TTFT)</b>, and it grows with prompt length.',
      ],
      focus: ['app', 'prefill', 'a-p'],
      flows: [{ edge: 'a-p', label: '6k', count: 3 }],
      states: { prefill: 'pulse' },
      metrics: [{ label: 'TTFT', value: '0.9 s', tone: 'warn' }],
    },
    {
      title: 'Prefill also fills the KV cache',
      text: [
        'While reading the prompt, each layer computes a key and a value for every token. These are saved in the <b>KV cache</b> so they never have to be computed again.',
        'Without the cache, every new output token would mean re-reading all 6,000 input tokens.',
      ],
      focus: ['prefill', 'kv', 'p-kv'],
      flows: [{ edge: 'p-kv', label: 'K,V', tone: 'info', count: 2 }],
      metrics: [{ label: 'Cache size', value: '≈ 0.8 GB', tone: 'info' }],
    },
    {
      title: 'Phase 2, decode: one token at a time',
      text: [
        'In <b>decode</b>, the model produces one token per step. Each step reads all the model weights and the KV cache from GPU memory to do a small amount of math, so decode is <em>memory-bandwidth-bound</em>.',
        'At 33 ms per token, 250 tokens take about 7.5 seconds. Decode, not prefill, is most of the wait here.',
      ],
      focus: ['prefill', 'decode', 'kv', 'app', 'p-d', 'kv-d', 'd-a'],
      flows: [{ edge: 'p-d', label: '1st' }, { edge: 'kv-d', label: 'K,V', tone: 'info', delay: 0.4 }, { edge: 'd-a', label: 'tok', delay: 0.8, count: 3 }],
      states: { decode: 'bad' },
      metrics: [{ label: 'TTFT', value: '0.9 s', tone: 'warn' }, { label: 'Decode', value: '250 × 33 ms ≈ 7.5 s', tone: 'bad' }],
    },
    {
      title: 'Fix each phase with the right lever',
      text: [
        'Decode: ask for 3 short bullet suggestions instead of a paragraph (250 → 80 tokens), and <b>stream</b> tokens so the rep starts reading as soon as the first one lands.',
        'Prefill: the first 4,000 tokens (rules and examples) are identical every time, so <b>prompt caching</b> reuses their KV cache and TTFT drops.',
      ],
      focus: ['app', 'rep', 'decode', 'prefill', 'a-r', 'd-a'],
      flows: [{ edge: 'd-a', label: 'tok', tone: 'good', count: 3 }, { edge: 'a-r', label: 'tok', tone: 'good', delay: 0.4, count: 3 }],
      states: { decode: 'good', prefill: 'good', rep: 'good' },
      subs: { prompt: '4,000 cached + 2,000 new tokens' },
      metrics: [{ label: 'TTFT', value: '0.35 s', tone: 'good' }, { label: 'Total', value: '≈ 3 s', tone: 'good' }],
    },
    {
      title: 'Going further: speculative decoding and splitting phases',
      text: [
        '<b>Speculative decoding</b>: a small draft model guesses the next 4 tokens and the big model checks all 4 in one pass. When the guesses are right, you get several tokens for the price of one step, with the same output.',
        'At larger scale, teams run prefill and decode on separate GPU pools (<b>disaggregation</b>) so long prompts do not stall other users\' decoding.',
      ],
      focus: ['draft', 'decode', 'dr-d'],
      flows: [{ edge: 'dr-d', label: '4 tok', tone: 'info', count: 2 }],
      states: { draft: 'pulse', decode: 'good' },
      metrics: [{ label: 'Decode speed-up', value: '≈ 2×', tone: 'good' }],
      takeaway: 'Prompt length drives TTFT; output length drives total time.',
    },
  ],
  quiz: [
    {
      q: 'TTFT is fine (0.4 s) but full answers take 9 seconds. Which change helps most?',
      options: ['Cache more of the prompt', 'Ask for shorter outputs and stream them', 'Add more documents to the prompt', 'Use a bigger GPU for prefill only'],
      answer: 1,
      why: 'The time is in decode, which scales with the number of output tokens. Fewer tokens, streamed, fixes both real and perceived latency.',
    },
    {
      q: 'Why is decode usually limited by memory bandwidth rather than compute?',
      options: ['Each step does little math but must read all weights and the KV cache from memory', 'Decode runs on the CPU', 'The prompt is re-read on every step', 'Tokens are stored on disk'],
      answer: 0,
      why: 'One token per step means tiny amounts of math per byte read, so memory speed sets the pace.',
    },
  ],
  readMore: [
    { title: 'Prefill vs Decode: LLM Inference Optimization', url: 'https://outcomeschool.com/blog/prefill-vs-decode-llm-inference-optimization' },
    { title: 'The First-Token Latency Problem in LLMs', url: 'https://www.youtube.com/watch?v=XD8DD4cEHu0' },
    { title: 'What is Speculative Decoding?', url: 'https://outcomeschool.com/blog/speculative-decoding' },
    { title: 'What is Prefill-Decode Disaggregation in LLM Inference?', url: 'https://outcomeschool.com/blog/prefill-decode-disaggregation' },
  ],
});

window.LESSONS.push({
  id: 'kv-cache-continuous-batching',
  step: 10,
  title: 'Serving many users: KV cache memory, paged attention and continuous batching',
  summary: 'See why GPU memory, not compute, caps how many users one GPU can serve, and how vLLM-style servers raise that cap.',
  groups: [
    { id: 'gpu', label: 'One 80 GB GPU', x: 470, y: 20, w: 330, h: 500 },
  ],
  nodes: [
    { id: 'queue', label: 'Request queue', sub: '400 staff, chat + search', kind: 'user', x: 110, y: 270, w: 160 },
    { id: 'sched', label: 'Scheduler', sub: 'decides who runs', kind: 'service', x: 330, y: 270, w: 140 },
    { id: 'weights', label: 'Model weights', sub: '8B params × 2 bytes = 16 GB', kind: 'data', x: 635, y: 95, w: 230 },
    { id: 'kv', label: 'KV cache', sub: '~60 GB free', kind: 'data', x: 635, y: 270, w: 230 },
    { id: 'batch', label: 'Running batch', sub: 'requests decoding together', kind: 'infra', x: 635, y: 440, w: 230 },
    { id: 'out', label: 'Users', sub: 'streamed tokens', kind: 'user', x: 875, y: 440, w: 110, appear: 4 },
  ],
  edges: [
    { id: 'q-s', from: 'queue', to: 'sched', label: 'waiting' },
    { id: 's-b', from: 'sched', to: 'batch', label: 'admit', appear: 4 },
    { id: 'b-kv', from: 'batch', to: 'kv', label: 'read / write', appear: 1 },
    { id: 'b-o', from: 'batch', to: 'out', label: '', appear: 4 },
  ],
  steps: [
    {
      title: 'One GPU, 400 users: what is the limit?',
      text: [
        'A manufacturer self-hosts an 8B open model on one 80 GB GPU for 400 internal users. The weights take 16 GB. The remaining ~60 GB decides how many conversations can run at once.',
        'That free memory holds the KV cache, and it fills up much faster than most people expect.',
      ],
      focus: ['weights', 'kv', 'gpu'],
      metrics: [{ label: 'Weights', value: '16 GB', tone: 'info' }, { label: 'Free for KV', value: '~60 GB', tone: 'good' }],
      takeaway: 'After the weights, the KV cache decides how many users fit.',
    },
    {
      title: 'Every token in flight costs memory',
      text: [
        'For this model each token keeps about 128 KB of keys and values (32 layers × 8 heads × 128 dims × 2 × 2 bytes). A 4,000-token conversation holds 0.5 GB while it runs.',
        'So the number of users at once is roughly free memory divided by tokens in flight. Long prompts directly reduce how many users fit.',
      ],
      focus: ['kv', 'batch', 'b-kv'],
      flows: [{ edge: 'b-kv', label: 'K,V', tone: 'info', count: 3 }],
      subs: { kv: '128 KB per token' },
      metrics: [{ label: '4k-token chat', value: '0.5 GB', tone: 'warn' }],
    },
    {
      title: 'Naive allocation wastes most of it',
      text: [
        'A simple server reserves a block for the maximum length (8,192 tokens = 1 GB) for every request up front. That gives 60 slots.',
        'But the average request uses only 1,500 tokens, so about 80% of the reserved memory sits empty while new users wait in the queue.',
      ],
      focus: ['kv', 'queue'],
      states: { kv: 'bad', queue: 'warn' },
      subs: { kv: '60 slots, ~80% reserved but empty', queue: '140 waiting' },
      metrics: [{ label: 'Concurrent', value: '60', tone: 'bad' }, { label: 'Memory wasted', value: '~80%', tone: 'bad' }],
    },
    {
      title: 'Paged attention: allocate in small pages',
      text: [
        '<b>Paged attention</b> splits the KV cache into small blocks (16 tokens each) handed out as a request grows, like pages of virtual memory in an operating system. Blocks do not need to sit next to each other.',
        'Waste drops to a few percent, and the same 60 GB now holds about 300 average conversations.',
      ],
      focus: ['kv'],
      states: { kv: 'good', queue: 'good' },
      subs: { kv: '16-token pages, ~300 chats', queue: '0 waiting' },
      metrics: [{ label: 'Concurrent', value: '~300', tone: 'good' }, { label: 'Memory wasted', value: '< 4%', tone: 'good' }],
    },
    {
      title: 'Static batching: everyone waits for the slowest',
      text: [
        'GPUs are efficient when they decode many requests in one batch. A static batch of 32 starts together and finishes together.',
        'If one request writes 900 tokens and most write 40, the finished slots sit idle until the long one ends, and new requests cannot join.',
      ],
      focus: ['sched', 'batch', 'out', 's-b', 'b-o'],
      flows: [{ edge: 's-b', label: '32' }, { edge: 'b-o', label: 'tok', delay: 0.6 }],
      states: { batch: 'bad' },
      subs: { batch: '29 of 32 slots idle, waiting on 1' },
      metrics: [{ label: 'Throughput', value: '1,100 tok/s', tone: 'warn' }],
    },
    {
      title: 'Continuous batching: join and leave every step',
      text: [
        'With <b>continuous batching</b>, the scheduler checks after every decode step: finished requests leave, waiting ones join right away. The batch stays full.',
        'Servers like vLLM combine this with paged attention by default. On the same GPU, throughput went from 1,100 to about 3,900 tokens per second.',
      ],
      focus: ['queue', 'sched', 'batch', 'kv', 'out', 'q-s', 's-b', 'b-o'],
      flows: [{ edge: 'q-s', label: 'req', count: 2 }, { edge: 's-b', label: 'join', delay: 0.4, count: 2 }, { edge: 'b-o', label: 'tok', tone: 'good', delay: 0.8, count: 3 }],
      states: { batch: 'good' },
      subs: { batch: 'slots refilled every step' },
      metrics: [{ label: 'Throughput', value: '3,900 tok/s', tone: 'good' }, { label: 'Median wait', value: '< 0.3 s', tone: 'good' }],
      takeaway: 'Paged attention fits more users; continuous batching keeps the GPU busy with them.',
    },
  ],
  quiz: [
    {
      q: 'Users report long queues on a self-hosted model, but GPU compute is only 30% used. What is the most likely limit?',
      options: ['The model is too small', 'KV cache memory, wasted by reserving the maximum length per request', 'The network card', 'The tokenizer'],
      answer: 1,
      why: 'When memory is reserved per request at maximum length, the GPU runs out of room for users long before it runs out of compute.',
    },
    {
      q: 'What does continuous batching change?',
      options: ['It makes each token faster to compute', 'Requests can join or leave the batch after every decode step', 'It compresses the model weights', 'It caches answers to repeated questions'],
      answer: 1,
      why: 'Slots freed by finished requests are refilled immediately, so the GPU never waits for the slowest request in a fixed batch.',
    },
  ],
  readMore: [
    { title: 'What is KV Cache in LLMs?', url: 'https://outcomeschool.com/blog/kv-cache-in-llms' },
    { title: 'What is Paged Attention in LLMs?', url: 'https://outcomeschool.com/blog/paged-attention-in-llms' },
    { title: 'What is Continuous Batching in LLMs?', url: 'https://outcomeschool.com/blog/continuous-batching-in-llms' },
    { title: 'How does an LLM use GPU memory?', url: 'https://outcomeschool.com/blog/llm-gpu-memory' },
  ],
});

