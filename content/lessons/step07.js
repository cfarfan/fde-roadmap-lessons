// Step 7: Agentic Engineering and Building Fast with Coding Agents
window.LESSONS.push({
  id: 'agent-harness',
  step: 7,
  title: 'The harness: everything around the model',
  summary: 'Build up the loop, context, tools, permissions and checks that turn an LLM into a reliable agent.',
  nodes: [
    { id: 'user', label: 'Ops analyst', sub: '"Why are 40 orders stuck in Memphis?"', kind: 'user', x: 110, y: 300, w: 160 },
    { id: 'loop', label: 'Agent loop', sub: 'your code: call model, act, repeat', kind: 'app', tag: 'harness', x: 370, y: 300, w: 170 },
    { id: 'llm', label: 'LLM', sub: 'picks the next action', kind: 'model', x: 370, y: 90, w: 170 },
    { id: 'ctx', label: 'Context builder', sub: 'instructions, tool specs, history', kind: 'service', x: 690, y: 90, w: 200, appear: 1 },
    { id: 'perm', label: 'Permission gate', sub: 'read-only by default', kind: 'service', x: 630, y: 300, w: 160, appear: 3 },
    { id: 'tools', label: 'Tools', sub: 'sql_query, get_shipment, send_email', kind: 'tool', x: 855, y: 300, w: 150, appear: 2 },
    { id: 'verify', label: 'Verifier', sub: 'does the answer match the query rows?', kind: 'service', x: 630, y: 470, w: 190, appear: 4 },
  ],
  edges: [
    { id: 'u-l', from: 'user', to: 'loop', label: 'question' },
    { id: 'l-m', from: 'loop', to: 'llm', label: 'context', bend: -50 },
    { id: 'm-l', from: 'llm', to: 'loop', label: 'action', bend: -50 },
    { id: 'c-m', from: 'ctx', to: 'llm', label: 'assembled', appear: 1 },
    { id: 'l-t', from: 'loop', to: 'tools', label: 'tool call', bend: -70, appear: 2, hide: 3 },
    { id: 'l-p', from: 'loop', to: 'perm', label: 'tool call', appear: 3 },
    { id: 'p-t', from: 'perm', to: 'tools', label: 'ok', appear: 3 },
    { id: 't-l', from: 'tools', to: 'loop', label: 'result', bend: 90, appear: 2 },
    { id: 'l-v', from: 'loop', to: 'verify', label: 'draft answer', bend: -20, appear: 4 },
    { id: 'v-l', from: 'verify', to: 'loop', label: 'fix this', bend: -40, appear: 4 },
    { id: 'l-u', from: 'loop', to: 'user', label: 'answer', bend: -50, appear: 5 },
  ],
  steps: [
    {
      title: 'The model is one box, not the product',
      text: [
        'A logistics customer wants an agent that explains stuck orders. An LLM on its own only turns text into text: it cannot query the warehouse database or check its own work.',
        'The code around the model is called the <b>harness</b>. At its core is a loop: send context to the model, get back an action, carry it out, repeat. Most agent quality problems are harness problems.',
      ],
      focus: ['user', 'loop', 'llm', 'u-l', 'l-m', 'm-l'],
      flows: [{ edge: 'u-l', label: 'Q' }, { edge: 'l-m', label: 'ctx', delay: 0.7 }, { edge: 'm-l', label: 'act', tone: 'info', delay: 1.4 }],
      takeaway: 'Agent = model + harness. You mostly engineer the harness.',
    },
    {
      title: 'Context: decide what the model sees each turn',
      text: [
        'Every turn, the harness rebuilds the prompt: system instructions, tool descriptions, the conversation so far and earlier tool results.',
        'Long investigations overflow the window, so the context builder trims old tool output and keeps a short running summary. What you leave out matters as much as what you put in.',
      ],
      focus: ['ctx', 'llm', 'c-m'],
      flows: [{ edge: 'c-m', label: 'prompt', count: 2 }],
      metrics: [{ label: 'Context budget', value: '30k tokens', tone: 'info' }, { label: 'Raw tool output', value: '85k tokens', tone: 'warn' }],
    },
    {
      title: 'Tools: let the model act, then feed back results',
      text: [
        'The model does not run SQL. It replies with a structured tool call like <code>sql_query(...)</code>; the harness executes it and appends the result to the next prompt.',
        'This is the loop that makes it an agent. The analyst\'s question took 6 turns: find the orders, look up their shipments, spot a carrier hold, confirm the date.',
      ],
      focus: ['loop', 'tools', 'llm', 'l-t', 't-l', 'm-l'],
      flows: [
        { edge: 'm-l', label: 'call', tone: 'info' },
        { edge: 'l-t', label: 'SQL', delay: 0.6 },
        { edge: 't-l', label: 'rows', tone: 'good', delay: 1.3 },
      ],
      metrics: [{ label: 'Turns', value: '6', tone: 'info' }],
    },
    {
      title: 'Permissions: the harness decides what is allowed',
      text: [
        'Every tool call now passes through a permission gate. Reads run freely; <code>send_email</code> needs a human click; anything that writes to the order system is simply not offered.',
        'When the model once proposed an <code>UPDATE</code> to "unstick" the orders, the gate refused it. Safety lives in code you control, not in a polite line in the prompt.',
      ],
      focus: ['loop', 'perm', 'tools', 'l-p', 'p-t'],
      flows: [{ edge: 'l-p', label: 'UPDATE', tone: 'bad' }, { edge: 'l-p', label: 'SELECT', delay: 0.8 }, { edge: 'p-t', label: 'SELECT', tone: 'good', delay: 1.4 }],
      states: { perm: 'good' },
      callout: { node: 'perm', text: 'Blocked: write access is not granted to this agent', below: true },
    },
    {
      title: 'Verification: check before you answer',
      text: [
        'Before replying, the draft goes to a verifier: do the numbers in the answer match the rows the queries returned? Are all 40 orders accounted for?',
        'The first draft said 38 orders. The verifier sent it back, the agent re-ran one query, and the second draft passed. A cheap check catches errors the model will not notice on its own.',
      ],
      focus: ['loop', 'verify', 'l-v', 'v-l'],
      flows: [{ edge: 'l-v', label: 'draft' }, { edge: 'v-l', label: '38≠40', tone: 'bad', delay: 0.9 }],
      states: { verify: 'warn' },
    },
    {
      title: 'Stop conditions, then answer',
      text: [
        'A loop also needs a way out: a final answer that passes the verifier, or a hard limit (here 12 turns or $0.50 per question), after which it hands back to a person.',
        'When the steps are known in advance (classify, then look up, then draft), frameworks like LangGraph let you write the loop as an explicit graph instead of letting the model choose every move.',
      ],
      focus: ['loop', 'user', 'l-u'],
      flows: [{ edge: 'l-u', label: '✓', tone: 'good' }],
      states: { user: 'good', verify: 'good' },
      metrics: [{ label: 'Turns used', value: '8 of 12', tone: 'good' }, { label: 'Cost', value: '$0.11', tone: 'good' }],
      takeaway: 'A good harness controls context, tools, permissions, checks, and when to stop.',
    },
  ],
  quiz: [
    {
      q: 'The agent sometimes tries to modify orders even though the prompt says "never write to the database". What is the most reliable fix?',
      options: ['Repeat the instruction in capital letters', 'Remove write tools or block them in the harness permission gate', 'Switch to a larger model', 'Lower the temperature to 0'],
      answer: 1,
      why: 'Prompts are suggestions. A tool the agent cannot call, or a gate in code that refuses it, is a guarantee.',
    },
    {
      q: 'Why does the harness rebuild and trim the context every turn?',
      options: ['Because the model forgets tool definitions after each call', 'To stay inside the context window and keep the most useful information in view', 'Because APIs charge only for the first turn', 'To make the answer more creative'],
      answer: 1,
      why: 'Tool results pile up quickly. The harness decides what stays in view so the model has what it needs without overflowing the window.',
    },
  ],
  readMore: [
    { title: 'What is Harness Engineering?', url: 'https://outcomeschool.com/blog/harness-engineering-in-ai' },
    { title: 'What is Loop Engineering?', url: 'https://outcomeschool.com/blog/what-is-loop-engineering' },
    { title: 'How does LangGraph work?', url: 'https://outcomeschool.com/blog/how-does-langgraph-work' },
  ],
});

