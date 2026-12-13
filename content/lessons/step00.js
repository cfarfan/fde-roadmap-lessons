// Step 0: Must Know
window.LESSONS.push({
  id: 'six-words-first-meeting',
  step: 0,
  title: 'The six words of your first customer meeting',
  summary: 'LLM, RAG, Fine-tuning, MCP, Agent, Quantization: one bank\'s questions, one growing system.',
  nodes: [
    { id: 'user', label: 'Loan officer', sub: 'at a mid-size bank', kind: 'user', x: 110, y: 270, w: 150 },
    { id: 'app', label: 'Loan assistant', sub: 'the app you build', kind: 'app', tag: 'your code', x: 350, y: 270, w: 180 },
    { id: 'llm', label: 'LLM', sub: 'reads and writes text', kind: 'model', x: 620, y: 270, w: 170 },
    { id: 'rag', label: 'Policy library', sub: '3,000 PDFs, searched per question', kind: 'data', tag: 'RAG', x: 350, y: 90, w: 200, appear: 1 },
    { id: 'ft', label: 'Training run', sub: '800 approved memos', kind: 'service', tag: 'fine-tuning', x: 855, y: 270, w: 150, appear: 2 },
    { id: 'mcp', label: 'MCP server', sub: 'get_account, list_loans', kind: 'tool', tag: 'MCP', x: 350, y: 450, w: 180, appear: 3 },
    { id: 'core', label: 'Core banking', sub: 'existing system', kind: 'external', x: 110, y: 450, w: 150, appear: 3 },
    { id: 'quant', label: 'Quantized copy', sub: '16-bit → 4-bit weights', kind: 'infra', tag: 'quantization', x: 620, y: 450, w: 180, appear: 5 },
  ],
  edges: [
    { id: 'u-a', from: 'user', to: 'app', label: 'ask' },
    { id: 'a-l', from: 'app', to: 'llm', label: 'prompt' },
    { id: 'l-a', from: 'llm', to: 'app', label: 'answer', bend: 45 },
    { id: 'r-a', from: 'rag', to: 'app', label: 'top passages', appear: 1 },
    { id: 'f-l', from: 'ft', to: 'llm', label: 'new habits', appear: 2 },
    { id: 'a-m', from: 'app', to: 'mcp', label: 'tool call', appear: 3 },
    { id: 'm-c', from: 'mcp', to: 'core', label: 'API', appear: 3 },
    { id: 'q-l', from: 'quant', to: 'llm', label: 'same model, smaller', appear: 5 },
  ],
  steps: [
    {
      title: 'LLM: "Can AI read our loan files?"',
      text: [
        'You walk into a bank. The head of lending asks: "Can AI summarize a 40-page loan file in a minute?" That is a job for an <b>LLM</b>, a large language model trained on huge amounts of text to predict the next word.',
        'Your app sends the file and an instruction as a prompt; the model writes back a summary. Everything else on this screen is built around that one call.',
      ],
      focus: ['user', 'app', 'llm', 'u-a', 'a-l', 'l-a'],
      flows: [{ edge: 'u-a', label: 'file' }, { edge: 'a-l', label: 'prompt', delay: 0.6 }, { edge: 'l-a', label: 'summary', tone: 'good', delay: 1.2 }],
      metrics: [{ label: 'Loan file', value: '40 pages' }, { label: 'Summary', value: '≈ 20 s', tone: 'good' }],
      takeaway: 'An LLM turns a prompt into text. It only knows what it was trained on plus what you send it.',
    },
    {
      title: 'RAG: "Can it answer from OUR policies?"',
      text: [
        'Next question: "Will it follow our credit policy?" The model never saw the bank\'s 3,000 internal PDFs. <b>RAG</b> (retrieval-augmented generation) fixes that: search the library first, paste the few relevant passages into the prompt, then ask.',
        'Nothing is retrained. Update a PDF today and the answers change today.',
      ],
      focus: ['rag', 'app', 'llm', 'r-a', 'a-l'],
      flows: [{ edge: 'r-a', label: '4 passages', tone: 'good' }, { edge: 'a-l', label: 'prompt', delay: 0.7 }],
      callout: { node: 'llm', text: 'Prompt now includes: credit policy §7.3, max debt-to-income 43%', below: true },
      takeaway: 'RAG gives the model knowledge it was never trained on, at question time.',
    },
    {
      title: 'Fine-tuning: "Should we train it on our data instead?"',
      text: [
        'Someone always asks this. <b>Fine-tuning</b> continues training a model on your examples, here 800 credit memos written by senior officers, so it picks up their format and tone.',
        'It changes <em>how</em> the model writes, not reliably <em>what facts</em> it knows. For facts that change, RAG wins; for a consistent style or a narrow task, fine-tuning can help.',
      ],
      focus: ['ft', 'llm', 'f-l', 'rag'],
      flows: [{ edge: 'f-l', label: 'weights', tone: 'warn' }],
      subs: { llm: 'now writes in the bank\'s memo style' },
      metrics: [{ label: 'Training examples', value: '800' }, { label: 'Facts learned', value: 'unreliable', tone: 'warn' }],
      takeaway: 'RAG for knowledge, fine-tuning for behavior.',
    },
    {
      title: 'MCP: "Can it look up the customer\'s account?"',
      text: [
        'The officer wants live numbers: current balance, open loans. Those sit in the core banking system, not in documents.',
        '<b>MCP</b> (Model Context Protocol) is a standard way to expose tools to an AI app. You write one MCP server with tools like <code>get_account</code>, and any MCP-aware app can call them.',
      ],
      focus: ['app', 'mcp', 'core', 'a-m', 'm-c'],
      flows: [{ edge: 'a-m', label: 'get_account' }, { edge: 'm-c', label: 'API', delay: 0.7 }],
      callout: { node: 'core', text: 'Balance $18,240 · 2 open loans', below: true },
      takeaway: 'MCP is the plug between the model\'s app and the customer\'s systems.',
    },
    {
      title: 'Agent: "Can it just do the whole review?"',
      text: [
        'Now the bank asks for more than answers: "Check the account, compare it to policy, and draft the decision memo." An <b>agent</b> is an LLM in a loop that picks the next action, calls a tool, reads the result, and repeats until the task is done.',
        'Same parts as before; the difference is that the model decides the order of steps. A human still approves the final memo.',
      ],
      focus: ['app', 'llm', 'mcp', 'rag', 'a-l', 'l-a', 'a-m', 'r-a'],
      flows: [
        { edge: 'a-l', label: 'plan' }, { edge: 'a-m', label: 'act', delay: 0.5 },
        { edge: 'r-a', label: 'check', delay: 1.0 }, { edge: 'l-a', label: 'next', tone: 'good', delay: 1.4 },
      ],
      subs: { app: 'agent loop: plan → act → check' },
      states: { app: 'pulse' },
      callout: { node: 'llm', text: 'Plan: 1 get_account · 2 read §7.3 · 3 compute DTI 39% · 4 draft memo', below: true },
      takeaway: 'Agent = LLM + tools + a loop. Powerful, and harder to test.',
    },
    {
      title: 'Quantization: "Can we run it on our own servers?"',
      text: [
        'Compliance says customer data may not leave the bank. So you host an open model on-premises. At 16-bit precision a 70B-parameter model needs about 140 GB of GPU memory.',
        '<b>Quantization</b> stores each weight with fewer bits. At 4-bit it needs about 40 GB and fits on one GPU, with a small quality drop that you measure, not assume.',
      ],
      focus: ['quant', 'llm', 'q-l'],
      flows: [{ edge: 'q-l', label: '4-bit', tone: 'good' }],
      states: { quant: 'good' },
      metrics: [{ label: '16-bit', value: '≈ 140 GB', tone: 'bad' }, { label: '4-bit', value: '≈ 40 GB', tone: 'good' }, { label: 'Quality', value: '−1 to 2 pts', tone: 'warn' }],
      takeaway: 'Quantization trades a little accuracy for a lot less memory and cost.',
    },
    {
      title: 'Six words, one system',
      text: [
        'Every first meeting maps onto this picture. The LLM is the engine; RAG feeds it knowledge; fine-tuning shapes its habits; MCP connects it to systems; an agent lets it act; quantization makes it fit the hardware.',
        'Your job as an FDE is to hear the customer\'s question and know which box it is really about. The rest of the roadmap goes deep on each one.',
      ],
      states: { llm: 'good', rag: 'good', ft: 'good', mcp: 'good', app: 'good', quant: 'good' },
      takeaway: 'Hear the question, point at the box.',
    },
  ],
  quiz: [
    {
      q: 'The bank says: "The model doesn\'t know our new 2026 fee schedule, which changes every quarter." What do you propose first?',
      options: ['Fine-tune the model on the fee schedule', 'RAG over the current fee documents', 'Quantize the model', 'Switch to an agent'],
      answer: 1,
      why: 'Facts that change belong in retrieval. Updating a document is instant; retraining every quarter is slow and does not reliably store facts.',
    },
    {
      q: 'Compliance insists the model runs on the bank\'s own single GPU server. Which word matters most?',
      options: ['MCP', 'RAG', 'Quantization', 'Fine-tuning'],
      answer: 2,
      why: 'Quantization shrinks the memory a model needs so a large open model can fit on hardware the customer already owns.',
    },
  ],
  readMore: [
    { title: 'AI Engineering Explained: LLM, RAG, MCP, Agent, Fine-Tuning, Quantization', url: 'https://www.youtube.com/watch?v=lnfWvX66FUk' },
  ],
});
