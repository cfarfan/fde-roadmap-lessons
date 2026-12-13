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

window.LESSONS.push({
  id: 'context-window-lost-in-middle',
  step: 2,
  title: 'The context window and the lost middle',
  summary: 'Embeddings, attention, and why a 300-page contract in one prompt can still give the wrong answer.',
  groups: [
    { id: 'win', label: 'Context window · 200k tokens', x: 20, y: 30, w: 270, h: 480 },
  ],
  nodes: [
    { id: 'start', label: 'Start of prompt', sub: 'pp. 1–20 · parties, §3 notice: 30 days', kind: 'data', tag: 'prompt text', x: 155, y: 120, w: 220 },
    { id: 'mid', label: 'Middle of prompt', sub: 'p. 141 · §14.2 termination: 90 days', kind: 'data', tag: 'prompt text', x: 155, y: 270, w: 220 },
    { id: 'end', label: 'End of prompt', sub: 'pp. 280–300 + "What notice ends the contract?"', kind: 'data', tag: 'prompt text', x: 155, y: 420, w: 220 },
    { id: 'emb', label: 'Embeddings', sub: 'each token → 4,096 numbers', kind: 'model', x: 430, y: 270, w: 170, appear: 1 },
    { id: 'attn', label: 'Self-attention', sub: 'every token looks at every other', kind: 'model', x: 665, y: 270, w: 180, appear: 2 },
    { id: 'ans', label: 'Answer', sub: 'pending', kind: 'app', x: 870, y: 270, w: 120, appear: 3 },
  ],
  edges: [
    { id: 's-e', from: 'start', to: 'emb', appear: 1 },
    { id: 'm-e', from: 'mid', to: 'emb', appear: 1 },
    { id: 'e-e', from: 'end', to: 'emb', appear: 1 },
    { id: 'e-a', from: 'emb', to: 'attn', label: 'vectors', appear: 2 },
    { id: 'a-ans', from: 'attn', to: 'ans', appear: 3 },
  ],
  steps: [
    {
      title: 'Everything the model sees fits in one window',
      text: [
        'A law firm pastes a 300-page supplier contract into the prompt and asks: "What notice period ends this contract?" That is about 150,000 tokens.',
        'The model\'s <b>context window</b> is 200,000 tokens: the most text it can consider at once, counting the prompt, the chat history and its own reply. It fits, so the firm assumes the model "read" all of it.',
      ],
      focus: ['start', 'mid', 'end', 'win'],
      metrics: [{ label: 'Contract', value: '150k tokens' }, { label: 'Window', value: '200k tokens', tone: 'good' }],
      takeaway: 'The context window is the model\'s entire working memory for one request.',
    },
    {
      title: 'Tokens become embeddings',
      text: [
        'Each token is turned into an <b>embedding</b>: a long list of numbers that places it in a space of meaning. "Terminate", "cancel" and "end" sit close together; "invoice" sits far away.',
        'Closeness is usually measured with cosine similarity, the same trick vector search uses in RAG.',
      ],
      focus: ['start', 'mid', 'end', 'emb', 's-e', 'm-e', 'e-e'],
      flows: [{ edge: 's-e', label: 'tokens' }, { edge: 'm-e', label: 'tokens', delay: 0.3 }, { edge: 'e-e', label: 'tokens', delay: 0.6 }],
      takeaway: 'Embeddings turn words into positions; similar meaning, nearby position.',
    },
    {
      title: 'Attention links tokens across the document',
      text: [
        'In every layer, <b>self-attention</b> lets each token weigh every other token. In "the Supplier may terminate if it gives notice", attention links "it" back to "the Supplier".',
        'The catch: comparing every token with every other grows with the square of the length. 150,000 tokens means about 22 billion pairs per layer. That is why windows have limits and long prompts are slow and costly.',
      ],
      focus: ['emb', 'attn', 'e-a'],
      flows: [{ edge: 'e-a', label: 'vectors', count: 2 }],
      states: { attn: 'pulse' },
      metrics: [{ label: 'Token pairs / layer', value: '≈ 22 billion', tone: 'warn' }, { label: 'Time to first token', value: '≈ 20 s', tone: 'warn' }],
      takeaway: 'Double the prompt, roughly quadruple the attention work.',
    },
    {
      title: 'Lost in the middle',
      text: [
        'The model answers "30 days", from the generic notice clause on page 6. The real answer, 90 days in §14.2 on page 141, was in the prompt the whole time.',
        'Models attend most reliably to the start and the end of a long prompt; facts buried in the middle are used less. In the window does not mean <em>used</em>.',
      ],
      focus: ['start', 'mid', 'end', 'ans', 'a-ans'],
      flows: [
        { edge: 's-e', label: 'strong', tone: 'good' }, { edge: 'e-e', label: 'strong', tone: 'good', delay: 0.3 },
        { edge: 'm-e', label: 'weak', tone: 'warn', delay: 0.6, duration: 3 }, { edge: 'a-ans', label: '30', tone: 'bad', delay: 1 },
      ],
      subs: { ans: '"30 days" ✗' },
      states: { mid: 'warn', ans: 'bad', start: 'good', end: 'good' },
      takeaway: 'Long context is not perfect recall. The middle is the weakest spot.',
    },
    {
      title: 'The window is a budget, not a guarantee',
      text: [
        'Next week the firm adds the 80-page amendment and asks follow-ups. Contract, amendment, chat history and room for the reply now need 230k tokens, more than the window.',
        'Something has to be dropped, and if your app truncates silently it may drop exactly the page that matters. Count tokens before you send.',
      ],
      focus: ['win', 'start', 'mid', 'end'],
      subs: { end: 'pp. 280–300 + 80-page amendment + chat history' },
      states: { end: 'bad' },
      metrics: [{ label: 'Needed', value: '230k tokens', tone: 'bad' }, { label: 'Window', value: '200k tokens' }],
      callout: { node: 'end', text: 'Over budget by 30k: something gets cut', below: true },
    },
    {
      title: 'Send less, and put it where the model looks',
      text: [
        'The fix is retrieval, not a bigger window: find the 8 most relevant pages (about 6,000 tokens), put them near the top, and the question at the end.',
        'The model now answers "90 days, §14.2" in under 2 seconds, at a fraction of the cost. Tell the customer: a big window is a ceiling, not a strategy.',
      ],
      focus: ['start', 'end', 'emb', 'attn', 'ans', 's-e', 'e-e', 'e-a', 'a-ans'],
      flows: [{ edge: 's-e', label: '8 pages', tone: 'good' }, { edge: 'e-e', label: 'Q', delay: 0.3 }, { edge: 'e-a', delay: 0.5 }, { edge: 'a-ans', label: '90', tone: 'good', delay: 1 }],
      subs: { start: 'retrieved: §14.2 + 7 related pages', mid: 'not sent', ans: '"90 days, §14.2" ✓', end: 'the question, placed last' },
      states: { start: 'good', ans: 'good', end: 'good' },
      metrics: [{ label: 'Prompt', value: '6k tokens', tone: 'good' }, { label: 'Latency', value: '1.8 s', tone: 'good' }, { label: 'Cost / question', value: '≈ 25× less', tone: 'good' }],
      takeaway: 'Short, relevant context beats a stuffed window.',
    },
  ],
  quiz: [
    {
      q: 'A 120k-token document fits the 200k window, yet the model misses a key fact on page 60. What is the likely cause?',
      options: ['The document was too short', 'Lost in the middle: facts mid-context get less attention', 'Temperature was 0', 'The embedding model is different from the LLM'],
      answer: 1,
      why: 'Long-context models use the start and end of the prompt more reliably than the middle. Retrieve and reorder the relevant part instead.',
    },
    {
      q: 'Why do longer prompts cost more time, not just more money?',
      options: ['Self-attention compares tokens pairwise, so work grows quickly with length', 'The model reads the prompt one word per second', 'Longer prompts always produce longer answers', 'The tokenizer is slow'],
      answer: 0,
      why: 'Every token attends to every other, so the prompt-processing work grows roughly with the square of its length.',
    },
  ],
  readMore: [
    { title: 'How does the Context Window work?', url: 'https://outcomeschool.com/blog/context-window' },
    { title: 'What is the Lost in the Middle Problem in LLMs?', url: 'https://outcomeschool.com/blog/lost-in-the-middle-problem-in-llms' },
    { title: 'What is Self Attention in Transformers?', url: 'https://outcomeschool.com/blog/self-attention-in-transformers' },
    { title: 'What are Embeddings?', url: 'https://outcomeschool.com/blog/what-are-embeddings' },
  ],
});

