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

