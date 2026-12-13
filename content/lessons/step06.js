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

