// Step 6: AI Agents and Tool Integration
window.LESSONS.push({
  id: 'function-calling-round-trip',
  step: 6,
  title: 'Function calling: one round trip',
  summary: 'Follow one airline rebooking question as the model asks your code to call the booking API.',
  nodes: [
    { id: 'user', label: 'Traveler', sub: '"Can I move my flight to Friday?"', kind: 'customer', x: 110, y: 300, w: 160 },
    { id: 'defs', label: 'Tool definitions', sub: 'get_booking · search_flights · change_booking, each with a JSON schema', kind: 'note', x: 345, y: 100, w: 220 },
    { id: 'app', label: 'Chat backend', sub: 'logged-in user K7Q2LM', kind: 'app', tag: 'your code', x: 345, y: 300, w: 170 },
    { id: 'llm', label: 'LLM', sub: 'decides: answer or call a tool', kind: 'model', x: 690, y: 160, w: 180 },
    { id: 'api', label: 'Booking API', sub: 'existing airline system', kind: 'external', x: 690, y: 440, w: 180 },
  ],
  edges: [
    { id: 'u-a', from: 'user', to: 'app', label: 'message' },
    { id: 'd-a', from: 'defs', to: 'app', label: 'every request', dashed: true },
    { id: 'a-l', from: 'app', to: 'llm', label: 'messages + tools', bend: -30 },
    { id: 'l-a', from: 'llm', to: 'app', label: 'tool call', bend: -30, appear: 1 },
    { id: 'a-api', from: 'app', to: 'api', label: 'GET /bookings', bend: -30, appear: 2 },
    { id: 'api-a', from: 'api', to: 'app', label: 'JSON', bend: -30, appear: 3 },
    { id: 'a-u', from: 'app', to: 'user', label: 'reply', bend: -40, appear: 4 },
  ],
  steps: [
    {
      title: 'The model gets the question and a menu of tools',
      text: [
        'An airline wants its chat assistant to handle rebookings. The model cannot see any bookings, so your backend sends it two things: the conversation, and a list of <b>tool definitions</b>.',
        'Each definition has a name, a plain-language description of when to use it, and a JSON schema for its arguments. The description matters: it is how the model decides which tool fits.',
      ],
      focus: ['user', 'defs', 'app', 'llm', 'u-a', 'd-a', 'a-l'],
      flows: [{ edge: 'u-a', label: 'Q' }, { edge: 'a-l', label: 'msg + 3 tools', delay: 0.7 }],
      metrics: [{ label: 'Tools offered', value: '3', tone: 'info' }],
    },
    {
      title: 'The model replies with a tool call, not text',
      text: [
        'Instead of answering, the model returns a structured request: call <code>get_booking</code> with <code>{"pnr": "K7Q2LM"}</code>. It picked the tool and filled the arguments from the conversation.',
        'Providers use <b>constrained decoding</b> here: while generating, tokens that would break the JSON schema are blocked, so the arguments always parse.',
      ],
      focus: ['llm', 'app', 'l-a'],
      flows: [{ edge: 'l-a', label: 'get_booking', tone: 'accent' }],
      callout: { node: 'llm', text: '{"name": "get_booking", "arguments": {"pnr": "K7Q2LM"}}', below: false },
      takeaway: 'The model never runs anything. It only asks; your code decides and executes.',
    },
    {
      title: 'Your code runs the call',
      text: [
        'The backend receives the request and does the real work. It checks the arguments, confirms that booking K7Q2LM belongs to the logged-in traveler, and calls the airline\'s booking API with the backend\'s own credentials.',
        'This is where the FDE puts permissions, timeouts and logging. The model never holds an API key.',
      ],
      focus: ['app', 'api', 'a-api'],
      flows: [{ edge: 'a-api', label: 'K7Q2LM' }],
      states: { app: 'pulse' },
      metrics: [{ label: 'API latency', value: '210 ms', tone: 'good' }],
    },
    {
      title: 'The result goes back as a tool result',
      text: [
        'The API returns the booking: flight AB123 on Wednesday, Economy Light fare, change fee €75. The backend adds it to the conversation as a <em>tool result</em> message and calls the model again.',
        'Trim it first: the raw API response is 3 KB of fields the model does not need.',
      ],
      focus: ['api', 'app', 'llm', 'api-a', 'a-l'],
      flows: [{ edge: 'api-a', label: 'JSON', tone: 'good' }, { edge: 'a-l', label: 'tool result', delay: 0.8 }],
      callout: { node: 'api', text: 'AB123 · Wed 12 Mar · Economy Light · change_fee: 75', below: true },
      labels: { 'a-l': 'history + result' },
    },
    {
      title: 'Now the model answers in words',
      text: [
        'With the booking in context, the model writes the reply: Friday\'s 14:05 flight has seats and the change costs €75. Should it go ahead?',
        'In practice it would first call <code>search_flights</code> for Friday the same way. A model calling tools again and again until it is done is exactly the agent loop in the next lesson.',
      ],
      focus: ['llm', 'app', 'user', 'l-a', 'a-u'],
      flows: [{ edge: 'l-a', label: 'text', tone: 'good' }, { edge: 'a-u', label: 'reply', tone: 'good', delay: 0.8 }],
      labels: { 'l-a': 'answer' },
      callout: { node: 'user', text: 'Friday 14:05 has seats. The change fee is €75. Want me to book it?', below: false },
      metrics: [{ label: 'Model calls', value: '2' }, { label: 'Total time', value: '1.9 s', tone: 'good' }],
    },
    {
      title: 'Writes need a yes from the human',
      text: [
        'Reading a booking is harmless; <code>change_booking</code> charges a card. The backend only runs write tools after the traveler explicitly confirms, and it re-checks the fee before charging.',
        'A short list of well-described tools, read-only by default, with confirmation for anything that changes money or data: that is the safe starting design.',
      ],
      focus: ['user', 'app', 'api', 'defs'],
      states: { defs: 'warn', user: 'good' },
      subs: { defs: 'get_booking (read) · search_flights (read) · change_booking (write: needs confirmation)' },
      takeaway: 'Read tools run freely; write tools need a human yes.',
    },
  ],
  quiz: [
    {
      q: 'In function calling, who actually calls the booking API?',
      options: ['The LLM, using the API key in the prompt', 'Your application code, after the model returns a tool call', 'The LLM provider\'s servers', 'The user\'s browser'],
      answer: 1,
      why: 'The model only produces a structured request. Your code validates it, applies permissions, and makes the real call.',
    },
    {
      q: 'The model keeps choosing search_flights when it should call get_booking. What do you fix first?',
      options: ['The tool names and descriptions', 'The temperature', 'The size of the context window', 'The JSON parser'],
      answer: 0,
      why: 'The model picks tools from their names and descriptions. Clear, distinct descriptions are the first lever.',
    },
  ],
  readMore: [
    { title: 'How does Function Calling work in LLMs?', url: 'https://outcomeschool.com/blog/how-does-function-calling-work-in-llms' },
    { title: 'How does Constrained Decoding work?', url: 'https://outcomeschool.com/blog/constrained-decoding' },
    { title: 'What is an AI Agent? How It Works', url: 'https://outcomeschool.com/blog/ai-agent' },
  ],
});

window.LESSONS.push({
  id: 'agent-loop-react',
  step: 6,
  title: 'The agent loop: think, act, observe, stop',
  summary: 'An IT helpdesk agent fixes a VPN problem in three tool calls, and knows when to stop.',
  nodes: [
    { id: 'user', label: 'Employee', sub: '"VPN stopped working this morning"', kind: 'user', x: 120, y: 270, w: 170 },
    { id: 'llm', label: 'Think', sub: 'LLM picks the next step', kind: 'model', x: 450, y: 120, w: 190 },
    { id: 'act', label: 'Act', sub: 'lookup_user · check_vpn · reset_cert · open_ticket', kind: 'tool', x: 770, y: 270, w: 200 },
    { id: 'obs', label: 'Observe', sub: 'tool result added to context', kind: 'service', x: 450, y: 420, w: 190 },
    { id: 'guard', label: 'Stop rules', sub: 'max 8 steps · $0.50 · 60 s · same call twice → human', kind: 'note', x: 770, y: 450, w: 200, appear: 4 },
  ],
  edges: [
    { id: 'u-l', from: 'user', to: 'llm', label: 'request' },
    { id: 'l-a', from: 'llm', to: 'act', label: 'action', appear: 1 },
    { id: 'a-o', from: 'act', to: 'obs', label: 'result', appear: 1 },
    { id: 'o-l', from: 'obs', to: 'llm', label: 'next turn', appear: 1 },
    { id: 'l-u', from: 'llm', to: 'user', label: 'final answer', bend: 50, appear: 5 },
  ],
  steps: [
    {
      title: 'From one call to a loop',
      text: [
        'A 3,000-person company puts an agent on its IT helpdesk. An employee writes: "My VPN stopped working this morning."',
        'A chatbot would answer once. An <b>agent</b> runs a loop: the model chooses a step, your code runs it, the result goes back to the model, and it chooses again, until the task is done.',
      ],
      focus: ['user', 'llm', 'u-l'],
      flows: [{ edge: 'u-l', label: 'ticket' }],
      metrics: [{ label: 'Tools', value: '4', tone: 'info' }],
      takeaway: 'Agent = model + tools + a loop + a reason to stop.',
    },
    {
      title: 'Loop 1: find out who and what',
      text: [
        'Thought: "I need to know which laptop this is." Action: <code>lookup_user("ana.ruiz")</code>.',
        'Observation: laptop LT-2231, Windows 11, EU VPN profile. That result is appended to the context for the next turn.',
      ],
      focus: ['llm', 'act', 'obs', 'l-a', 'a-o', 'o-l'],
      flows: [{ edge: 'l-a', label: 'lookup_user' }, { edge: 'a-o', label: 'result', delay: 0.7 }, { edge: 'o-l', label: 'LT-2231', tone: 'good', delay: 1.4 }],
      subs: { act: 'lookup_user("ana.ruiz")', obs: 'laptop LT-2231 · EU profile' },
      callout: { node: 'llm', text: 'Thought: which laptop and VPN profile?', below: false },
      metrics: [{ label: 'Iteration', value: '1' }],
    },
    {
      title: 'Loop 2: diagnose',
      text: [
        'With the laptop known, the next thought is to check the VPN gateway. Action: <code>check_vpn("LT-2231")</code>.',
        'Observation: authentication failing since 06:00, the device certificate expired. The model did not plan this step in advance; the previous observation led to it.',
      ],
      focus: ['llm', 'act', 'obs', 'l-a', 'a-o', 'o-l'],
      flows: [{ edge: 'l-a', label: 'check_vpn' }, { edge: 'a-o', label: 'result', delay: 0.7 }, { edge: 'o-l', label: 'expired', tone: 'warn', delay: 1.4 }],
      subs: { act: 'check_vpn("LT-2231")', obs: 'cert expired at 06:00' },
      states: { obs: 'warn' },
      callout: { node: 'llm', text: 'Thought: is the gateway rejecting this device?', below: false },
      metrics: [{ label: 'Iteration', value: '2' }],
    },
    {
      title: 'Loop 3: fix it',
      text: [
        'Thought: the certificate needs renewing. Action: <code>reset_cert("LT-2231")</code>. Observation: new certificate issued, valid 365 days.',
        'Interleaving a written thought with each action, and letting each observation shape the next thought, is the <b>ReAct</b> pattern (reason + act).',
      ],
      focus: ['llm', 'act', 'obs', 'l-a', 'a-o', 'o-l'],
      flows: [{ edge: 'l-a', label: 'reset_cert' }, { edge: 'a-o', label: 'result', delay: 0.7 }, { edge: 'o-l', label: 'renewed', tone: 'good', delay: 1.4 }],
      subs: { act: 'reset_cert("LT-2231")', obs: 'new cert, valid 365 days' },
      states: { obs: 'good' },
      callout: { node: 'llm', text: 'Thought: renew the certificate, then confirm.', below: false },
      metrics: [{ label: 'Iteration', value: '3' }],
    },
    {
      title: 'Every loop needs a way out',
      text: [
        'The normal exit: the model replies with text and no tool call. That means "done".',
        'But models can loop: retrying a failing call, or wandering. So your code also enforces hard limits: a maximum number of steps, a cost budget, a time limit, and a rule that repeating the same call hands the ticket to a human via <code>open_ticket</code>.',
      ],
      focus: ['guard', 'llm'],
      states: { guard: 'pulse' },
      subs: { llm: 'no tool call this time → done' },
      metrics: [{ label: 'Steps used', value: '3 of 8', tone: 'good' }, { label: 'Cost so far', value: '$0.03', tone: 'good' }],
      takeaway: 'The stop condition is code you write, not something you hope the model does.',
    },
    {
      title: 'Answer, and know the variants',
      text: [
        'The employee gets: "Your VPN certificate expired at 06:00. I renewed it; reconnect and it should work." Resolved in 9 seconds, with no human involved.',
        'Variants change the loop\'s shape: <b>plan-and-execute</b> writes the full plan first and then runs it; a <b>reflection</b> agent critiques its own result before answering. Start with plain ReAct and add structure only when traces show you need it.',
      ],
      focus: ['llm', 'user', 'l-u'],
      flows: [{ edge: 'l-u', label: 'fixed', tone: 'good' }],
      states: { user: 'good' },
      metrics: [{ label: 'Tool calls', value: '3' }, { label: 'LLM calls', value: '4' }, { label: 'Time', value: '9 s', tone: 'good' }],
    },
  ],
  quiz: [
    {
      q: 'An agent keeps calling check_vpn with the same arguments and never finishes. What is the right protection?',
      options: ['A better system prompt asking it to stop', 'Hard limits in your loop code: max steps, budget, and repeated-call detection that escalates to a human', 'A bigger context window', 'Removing the check_vpn tool'],
      answer: 1,
      why: 'Prompts help, but only code limits guarantee the loop ends. Repeated identical calls are a clear signal to stop and escalate.',
    },
    {
      q: 'How does the agent decide its second action in ReAct?',
      options: ['It was fixed in a plan before the first call', 'From the observation of the first action, added to its context', 'Randomly among the tools', 'The user chooses it'],
      answer: 1,
      why: 'In ReAct each observation feeds the next reasoning step, so the path adapts to what the tools return.',
    },
  ],
  readMore: [
    { title: 'What is an AI Agent Loop?', url: 'https://outcomeschool.com/blog/ai-agent-loop' },
    { title: 'What is a ReAct Agent?', url: 'https://outcomeschool.com/blog/react-agent' },
    { title: 'What is a Plan-and-Execute Agent?', url: 'https://outcomeschool.com/blog/plan-and-execute-agent' },
    { title: 'What is a Reflection Agent?', url: 'https://outcomeschool.com/blog/reflection-agent' },
  ],
});

