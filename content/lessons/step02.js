// Step 2: How LLMs Work
window.LESSONS.push({
  id: 'next-token-sampling',
  step: 2,
  title: 'How an LLM writes, one token at a time',
  summary: 'Tokens, next-token probabilities, temperature and top-p, and why long answers take time.',
  nodes: [
    { id: 'prompt', label: 'Prompt', sub: '"Your flight to Denver has been"', kind: 'user', tag: 'airline support bot', x: 135, y: 110, w: 200 },
    { id: 'tok', label: 'Tokenizer', sub: 'text → token IDs', kind: 'service', x: 135, y: 300, w: 160 },
    { id: 'llm', label: 'LLM', sub: 'one forward pass', kind: 'model', x: 360, y: 300, w: 150 },
    { id: 'probs', label: 'Next-token odds', sub: 'a probability for every token', kind: 'note', x: 600, y: 300, w: 210, appear: 1 },
    { id: 'samp', label: 'Sampler', sub: 'picks one token', kind: 'service', x: 845, y: 300, w: 150, appear: 2 },
    { id: 'out', label: 'Reply so far', sub: '…has been', kind: 'app', tag: 'output', x: 600, y: 470, w: 280, appear: 4 },
  ],
  edges: [
    { id: 'p-t', from: 'prompt', to: 'tok', label: 'text' },
    { id: 't-l', from: 'tok', to: 'llm', label: 'IDs' },
    { id: 'l-p', from: 'llm', to: 'probs', label: 'softmax', appear: 1 },
    { id: 'p-s', from: 'probs', to: 'samp', label: 'pick', appear: 2 },
    { id: 's-o', from: 'samp', to: 'out', label: 'append', appear: 4 },
    { id: 'o-l', from: 'out', to: 'llm', label: 'feed back in', appear: 4 },
  ],
  steps: [
    {
      title: 'Text becomes tokens',
      text: [
        'An airline\'s support bot is halfway through a reply: "Your flight to Denver has been". The model never sees letters. A tokenizer cuts the text into <b>tokens</b>, common chunks of characters, and maps each to an ID number.',
        'Here that is 6 tokens. In English a token is roughly 4 characters or ¾ of a word, and both pricing and limits are counted in tokens.',
      ],
      focus: ['prompt', 'tok', 'llm', 'p-t', 't-l'],
      flows: [{ edge: 'p-t', label: 'text' }, { edge: 't-l', label: '6 IDs', delay: 0.7 }],
      subs: { tok: 'Your · flight · to · Denver · has · been' },
      metrics: [{ label: 'Tokens', value: '6' }, { label: 'Rule of thumb', value: '≈ 4 chars / token' }],
      takeaway: 'LLMs read and bill in tokens, not words.',
    },
    {
      title: 'The model scores every possible next token',
      text: [
        'One pass through the network produces a raw score (a logit) for every token in its vocabulary, around 100,000 of them. Softmax turns those scores into probabilities that add up to 100%.',
        'The model does not produce a sentence. It produces this one distribution: what is likely to come next.',
      ],
      focus: ['llm', 'probs', 'l-p'],
      flows: [{ edge: 'l-p', label: 'logits' }],
      subs: { probs: 'delayed 62% · cancelled 21% · moved 9% · … · purple 0.001%' },
      takeaway: 'An LLM is a next-token probability machine.',
    },
    {
      title: 'Temperature: how adventurous to be',
      text: [
        'The sampler picks one token. At <b>temperature 0</b> it always takes the top choice, "delayed" (greedy decoding). At <b>temperature 1</b> it draws at random by the odds, so about one reply in five would say "cancelled".',
        'For a support bot telling people about their flight, that is a disaster. Low temperature for facts and extraction; higher for brainstorming and marketing copy.',
      ],
      focus: ['probs', 'samp', 'p-s'],
      flows: [{ edge: 'p-s', label: 'delayed', tone: 'good' }],
      subs: { samp: 'temperature 0.2' },
      metrics: [{ label: 'temp 0', value: 'always "delayed"', tone: 'good' }, { label: 'temp 1.0', value: '21% "cancelled"', tone: 'bad' }],
      takeaway: 'Temperature reshapes the odds; lower means more predictable.',
    },
    {
      title: 'Top-p: cut off the long tail',
      text: [
        'Even at moderate temperature, thousands of tiny-probability tokens add up to real risk. <b>Top-p</b> (nucleus sampling) keeps only the smallest set of tokens whose odds sum to p, then samples among them.',
        'With top-p 0.9 the candidates are "delayed", "cancelled" and "moved" (92% together); "purple" can never appear. Top-k does the same with a fixed count, such as the top 40.',
      ],
      focus: ['probs', 'samp', 'p-s'],
      flows: [{ edge: 'p-s', label: 'delayed', tone: 'good' }],
      subs: { probs: 'kept: delayed · cancelled · moved — dropped: 8% long tail', samp: 'temperature 0.2 · top-p 0.9' },
      states: { probs: 'good' },
      takeaway: 'Top-p removes nonsense candidates before the dice roll.',
    },
    {
      title: 'Append and run again',
      text: [
        'The chosen token is added to the text, and the <em>whole</em> sequence goes back through the model to predict the next one. That is what "autoregressive" means.',
        'One forward pass per output token is why long answers take longer. At 50 tokens per second, a 150-token reply needs 3 seconds; <b>streaming</b> shows each token as it is made, so the user sees text after 0.4 s.',
      ],
      focus: ['samp', 'out', 'llm', 'probs', 's-o', 'o-l', 'l-p', 'p-s'],
      flows: [{ edge: 's-o', label: 'delayed' }, { edge: 'o-l', label: '7 tokens', delay: 0.7 }, { edge: 'l-p', delay: 1.3 }, { edge: 'p-s', label: 'by', delay: 1.7 }],
      subs: { out: 'Your flight to Denver has been delayed' },
      metrics: [{ label: 'Speed', value: '50 tokens/s' }, { label: '150-token reply', value: '3 s', tone: 'warn' }, { label: 'First token', value: '0.4 s', tone: 'good' }],
      takeaway: 'Output time grows with output length, token by token.',
    },
    {
      title: 'Stop when the model says so, or when you do',
      text: [
        'The loop ends when the model picks a special end-of-text token, or hits your <code>max_tokens</code> limit, or produces a stop sequence you defined.',
        'If replies get cut off mid-sentence, check <code>max_tokens</code> before blaming the model.',
      ],
      focus: ['out', 'samp', 's-o'],
      flows: [{ edge: 's-o', label: 'END', tone: 'good' }],
      subs: { out: 'Your flight to Denver has been delayed by 45 minutes. [end]' },
      states: { out: 'good' },
      metrics: [{ label: 'Output tokens', value: '11' }, { label: 'Stopped by', value: 'end token', tone: 'good' }],
      takeaway: 'Generation = predict, pick, append, repeat, until a stop.',
    },
  ],
  quiz: [
    {
      q: 'A claims-extraction bot sometimes returns a different policy number for the same document. What do you change first?',
      options: ['Raise temperature to 1.2', 'Set temperature near 0', 'Increase max_tokens', 'Use a longer prompt'],
      answer: 1,
      why: 'Extraction needs the most likely token every time. Near-zero temperature makes the output repeatable.',
    },
    {
      q: 'The customer asks why a 1,000-word report takes much longer than a one-line answer, with the same prompt. Why?',
      options: ['The prompt is reprocessed from scratch for each word', 'The model generates one token per forward pass, so more output means more passes', 'Long answers use a bigger model', 'Temperature is higher for long answers'],
      answer: 1,
      why: 'Generation is sequential: each new token needs its own pass. Output length drives latency.',
    },
  ],
  readMore: [
    { title: 'Tokenization in LLMs', url: 'https://outcomeschool.com/blog/tokenization-in-llms' },
    { title: 'How does Temperature control LLM output?', url: 'https://outcomeschool.com/blog/how-does-temperature-control-llm-output' },
    { title: 'How do Top-k and Top-p Sampling work?', url: 'https://outcomeschool.com/blog/how-do-top-k-and-top-p-sampling-work' },
    { title: 'What are Autoregressive Models?', url: 'https://outcomeschool.com/blog/autoregressive-models' },
  ],
});

