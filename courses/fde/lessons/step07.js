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

window.LESSONS.push({
  id: 'coding-agent-in-repo',
  step: 7,
  title: 'A coding agent inside a customer repo',
  summary: 'Watch a coding agent explore, plan, edit and test its way to a reviewed change in an unfamiliar codebase.',
  nodes: [
    { id: 'fde', label: 'You (FDE)', sub: '"Add a return-eligibility endpoint"', kind: 'human', x: 115, y: 280, w: 170 },
    { id: 'agent', label: 'Coding agent', sub: 'Claude Code-style loop', kind: 'agent', x: 370, y: 280, w: 170 },
    { id: 'repo', label: 'Customer repo', sub: '180k lines of Django', kind: 'data', x: 370, y: 85, w: 180 },
    { id: 'plan', label: 'Plan', sub: '3 files, 1 migration, 6 tests', kind: 'note', x: 610, y: 85, w: 190, appear: 2 },
    { id: 'edit', label: 'Edit files', sub: 'targeted replacements', kind: 'tool', x: 610, y: 280, w: 160, appear: 3 },
    { id: 'tests', label: 'Test runner', sub: 'pytest, 412 tests', kind: 'tool', x: 860, y: 280, w: 140, appear: 4 },
    { id: 'diff', label: 'Diff for review', sub: '+184 / -12 lines', kind: 'note', x: 370, y: 465, w: 180, appear: 6 },
  ],
  edges: [
    { id: 'f-a', from: 'fde', to: 'agent', label: 'task' },
    { id: 'a-r', from: 'agent', to: 'repo', label: 'search, read', bend: -25 },
    { id: 'r-a', from: 'repo', to: 'agent', bend: -25 },
    { id: 'a-p', from: 'agent', to: 'plan', label: 'proposes', appear: 2 },
    { id: 'p-e', from: 'plan', to: 'edit', label: 'apply', appear: 3 },
    { id: 'e-t', from: 'edit', to: 'tests', label: 'run', bend: -25, appear: 4 },
    { id: 't-e', from: 'tests', to: 'edit', label: 'failures', bend: -25, appear: 4 },
    { id: 't-d', from: 'tests', to: 'diff', label: 'all green', appear: 6 },
    { id: 'd-f', from: 'diff', to: 'fde', label: 'review', appear: 6 },
  ],
  steps: [
    {
      title: 'Day 2 at a new customer, unfamiliar code',
      text: [
        'A retailer asks for an API that tells the support bot whether an order can still be returned. Their codebase is 180,000 lines you have never seen.',
        'You hand the task to a coding agent running in your terminal. It has the same kind of harness as any agent: a model in a loop with tools to search, read, edit and run commands.',
      ],
      focus: ['fde', 'agent', 'f-a'],
      flows: [{ edge: 'f-a', label: 'task' }],
      takeaway: 'A coding agent is an agent whose tools are your shell and your files.',
    },
    {
      title: 'Explore before touching anything',
      text: [
        'The agent first searches the repo (<code>grep</code> for "return", lists the <code>orders/</code> app) and reads only the files that matter, instead of loading everything into context.',
        'It also reads the project notes file the team keeps for agents, which says how to run tests and which patterns to follow.',
      ],
      focus: ['agent', 'repo', 'a-r', 'r-a'],
      flows: [{ edge: 'a-r', label: 'grep' }, { edge: 'r-a', label: 'file', tone: 'info', delay: 0.8, count: 2 }],
      callout: { node: 'repo', text: 'Notes file: "run tests with make test; use services/ for logic"', below: false },
      metrics: [{ label: 'Files read', value: '14 of 2,300', tone: 'good' }],
    },
    {
      title: 'Plan, and let the human approve it',
      text: [
        'The agent writes a short plan: a new service function, a view, a URL route, a migration for a <code>return_window_days</code> field, and six tests.',
        'You read it in 30 seconds and correct one thing: final-sale items are never returnable. Fixing a plan is far cheaper than fixing 200 lines of code.',
      ],
      focus: ['agent', 'plan', 'a-p'],
      flows: [{ edge: 'a-p', label: 'plan' }],
      states: { plan: 'pulse' },
      subs: { plan: '3 files, 1 migration, 7 tests (+ final-sale rule)' },
    },
    {
      title: 'Edit with small, targeted changes',
      text: [
        'The agent edits by replacing exact snippets in specific files rather than rewriting whole files. Small edits are easy to review and rarely break unrelated code.',
      ],
      focus: ['plan', 'edit', 'p-e'],
      flows: [{ edge: 'p-e', label: 'edit', count: 3 }],
      metrics: [{ label: 'Files changed', value: '5', tone: 'info' }],
    },
    {
      title: 'Run the tests and read the failures',
      text: [
        'The agent runs the test suite itself. Two tests fail: it compared a timezone-aware date with a naive one.',
        'It reads the traceback, fixes the comparison, and runs again. This edit, test, fix cycle is where coding agents earn their keep: the test suite is the verifier.',
      ],
      focus: ['edit', 'tests', 'e-t', 't-e'],
      flows: [{ edge: 'e-t', label: 'run' }, { edge: 't-e', label: '2 ✗', tone: 'bad', delay: 0.9 }],
      states: { tests: 'bad' },
      subs: { tests: '410 passed, 2 failed' },
    },
    {
      title: 'Green on the second run',
      text: [
        'After the fix, all 419 tests pass, including the 7 new ones. If the repo had no tests, your first job would be to have the agent write some, because without a verifier the loop has nothing to steer by.',
      ],
      focus: ['edit', 'tests', 'e-t'],
      flows: [{ edge: 'e-t', label: 'run' }],
      states: { tests: 'good' },
      subs: { tests: '419 passed' },
      metrics: [{ label: 'Test runs', value: '2', tone: 'good' }, { label: 'Elapsed', value: '11 min', tone: 'good' }],
    },
    {
      title: 'You review the diff; you own the change',
      text: [
        'The agent hands back a diff. You read it like a teammate\'s pull request, check the final-sale rule, and push it to the customer\'s review process.',
        'This is how an FDE ships a working prototype in days: the agent does the typing and the test loop, you supply the judgment and the customer context.',
      ],
      focus: ['tests', 'diff', 'fde', 't-d', 'd-f'],
      flows: [{ edge: 't-d', label: 'diff', tone: 'good' }, { edge: 'd-f', label: 'PR', tone: 'good', delay: 0.8 }],
      states: { fde: 'good' },
      takeaway: 'Explore, plan, edit, test, review: the human approves the plan and the diff.',
    },
  ],
  quiz: [
    {
      q: 'The customer repo has almost no automated tests. What should you do before asking the agent for a big change?',
      options: ['Nothing, the model can check its own code by reading it', 'Have the agent write tests for the current behavior first so the loop has a verifier', 'Use a bigger context window so it can read the whole repo', 'Turn off the plan step to save time'],
      answer: 1,
      why: 'The edit-test-fix loop only works if something can tell the agent it is wrong. Tests are that signal.',
    },
  ],
  readMore: [
    { title: 'How does Claude Code work?', url: 'https://outcomeschool.com/blog/how-does-claude-code-work' },
    { title: 'How does Cursor work?', url: 'https://outcomeschool.com/blog/how-does-cursor-work' },
    { title: 'What is Harness Engineering?', url: 'https://outcomeschool.com/blog/harness-engineering-in-ai' },
  ],
});
