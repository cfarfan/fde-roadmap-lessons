// Step 4: Prompt Engineering and Context Engineering
window.LESSONS.push({
  id: 'system-prompt-few-shot',
  step: 4,
  title: 'System prompts and few-shot examples',
  summary: 'Take an email classifier from 71% to 93% accuracy without training anything.',
  groups: [
    { id: 'prompt', label: 'What the model sees', x: 285, y: 30, w: 250, h: 480 },
  ],
  nodes: [
    { id: 'email', label: 'Customer email', sub: '"Container MSKU 448 stuck at Rotterdam customs"', kind: 'customer', x: 130, y: 400, w: 180 },
    { id: 'sys', label: 'System prompt', sub: 'role · 6 queues with definitions · rules · JSON only', kind: 'note', x: 410, y: 110, w: 200, appear: 2 },
    { id: 'shots', label: 'Few-shot examples', sub: '5 email → label pairs', kind: 'note', x: 410, y: 255, w: 200, appear: 3 },
    { id: 'msg', label: 'User message', sub: 'the new email', kind: 'note', x: 410, y: 400, w: 200 },
    { id: 'llm', label: 'LLM', sub: 'same model every time', kind: 'model', x: 655, y: 255, w: 150 },
    { id: 'out', label: 'Output', sub: 'a label for routing', kind: 'app', x: 850, y: 255, w: 170 },
    { id: 'eval', label: 'Eval set', sub: '200 hand-labeled emails', kind: 'metric', x: 850, y: 430, w: 170, appear: 5 },
  ],
  edges: [
    { id: 'e-m', from: 'email', to: 'msg', label: 'paste in' },
    { id: 's-l', from: 'sys', to: 'llm', appear: 2 },
    { id: 'f-l', from: 'shots', to: 'llm', appear: 3 },
    { id: 'm-l', from: 'msg', to: 'llm' },
    { id: 'l-o', from: 'llm', to: 'out', label: 'reply' },
    { id: 'o-e', from: 'out', to: 'eval', label: 'score', appear: 5 },
  ],
  steps: [
    {
      title: 'The task: route 1,800 emails a day',
      text: [
        'A freight forwarder gets 1,800 customer emails a day. Today two people read each one and drop it into one of six queues: delay, damage, billing, customs, booking, or other.',
        'They ask you for an LLM that does the sorting. Before anyone talks about fine-tuning, the FDE tries the cheapest lever first: the prompt.',
      ],
      focus: ['email'],
      metrics: [{ label: 'Emails / day', value: '1,800' }, { label: 'Queues', value: '6', tone: 'info' }],
      takeaway: 'Prompting is the fastest, cheapest first win in most engagements.',
    },
    {
      title: 'Zero-shot: just ask',
      text: [
        'The first try sends only the email plus "Which queue is this?". The model understands the email, but the replies drift: sometimes a label, sometimes a paragraph, sometimes a queue name that does not exist.',
        'On 200 emails the team labeled by hand, it gets 71% right, and your parser fails on 9% of replies.',
      ],
      focus: ['email', 'msg', 'llm', 'out', 'e-m', 'm-l', 'l-o'],
      flows: [{ edge: 'e-m', label: 'email' }, { edge: 'm-l', label: 'msg', delay: 0.6 }, { edge: 'l-o', label: '?', tone: 'warn', delay: 1.2 }],
      states: { out: 'bad' },
      subs: { out: '"This looks like it is about a delay, but..."' },
      metrics: [{ label: 'Accuracy', value: '71%', tone: 'bad' }, { label: 'Unparseable', value: '9%', tone: 'bad' }],
    },
    {
      title: 'Add a system prompt',
      text: [
        'The <b>system prompt</b> is the standing instruction sent before every message. Here it says: you are a triage assistant for a freight forwarder; these are the six queues and what each one means; if two apply, pick the one that needs action first; reply with <code>{"queue": ..., "shipment_id": ...}</code> and nothing else.',
        'Same model, same emails: accuracy jumps to 84% and every reply parses.',
      ],
      focus: ['sys', 'msg', 'llm', 'out', 's-l', 'm-l', 'l-o'],
      flows: [{ edge: 's-l', label: 'rules' }, { edge: 'm-l', label: 'msg', delay: 0.4 }, { edge: 'l-o', label: 'JSON', tone: 'good', delay: 1.1 }],
      states: { out: 'warn' },
      subs: { out: '{"queue": "delay", "shipment_id": "MSKU448"}' },
      metrics: [{ label: 'Accuracy', value: '84%', tone: 'warn' }, { label: 'Unparseable', value: '0%', tone: 'good' }],
    },
    {
      title: 'Show, don\'t tell: few-shot examples',
      text: [
        'The remaining errors are edge cases: a customs hold that causes a delay should go to <em>customs</em>, because customs is what unblocks it. Rules in prose miss this; examples teach it.',
        'You add five real emails with their correct labels to the prompt. The model picks up the pattern from them on the spot. This is <b>in-context learning</b>: no weights change, the examples just sit in the context.',
      ],
      focus: ['shots', 'sys', 'msg', 'llm', 'out', 'f-l', 's-l', 'm-l', 'l-o'],
      flows: [{ edge: 'f-l', label: '5 ex.' }, { edge: 's-l', label: 'rules', delay: 0.3 }, { edge: 'm-l', label: 'msg', delay: 0.6 }, { edge: 'l-o', label: 'JSON', tone: 'good', delay: 1.3 }],
      states: { out: 'good' },
      subs: { out: '{"queue": "customs", "shipment_id": "MSKU448"}' },
      metrics: [{ label: 'Accuracy', value: '93%', tone: 'good' }, { label: 'Prompt size', value: '1,900 tokens', tone: 'info' }],
    },
    {
      title: 'Pick examples like test cases',
      text: [
        'Which examples you choose matters more than how many. Take them from the cases the model got wrong, cover every queue, and format them exactly like real input.',
        'If four of five examples say "delay", the model starts leaning toward "delay". Past 5 to 10 good examples, each extra one mostly adds tokens and cost.',
      ],
      focus: ['shots'],
      states: { shots: 'pulse' },
      subs: { shots: 'customs-caused delay → customs · damaged and late → damage · invoice dispute → billing · ...' },
      callout: { node: 'shots', text: 'Balanced, hard, and formatted like the real thing', below: false },
      takeaway: 'Good examples are the hard cases, one per confusing boundary.',
    },
    {
      title: 'Every prompt change gets scored',
      text: [
        'The 200 labeled emails are now your eval set. Each prompt edit is a versioned change that you rerun against it, so "it feels better" becomes "84% → 93%".',
        'That number is what you show the customer, and it tells you whether you still need fine-tuning. Here you do not.',
      ],
      focus: ['out', 'eval', 'o-e'],
      flows: [{ edge: 'o-e', label: '200', tone: 'good', count: 3 }],
      states: { eval: 'good' },
      metrics: [{ label: 'Zero-shot', value: '71%', tone: 'bad' }, { label: '+ system prompt', value: '84%', tone: 'warn' }, { label: '+ 5 examples', value: '93%', tone: 'good' }],
      takeaway: 'Treat prompts like code: versioned, tested on a fixed set, compared by number.',
    },
  ],
  quiz: [
    {
      q: 'The classifier keeps sending "customs hold caused a delay" emails to the delay queue. What is the cheapest fix to try first?',
      options: ['Fine-tune the model on 5,000 labeled emails', 'Add a few labeled examples of exactly that case to the prompt', 'Switch to a larger model', 'Lower the temperature to 0'],
      answer: 1,
      why: 'Few-shot examples of the confusing case teach the boundary in context, in minutes, with no training run.',
    },
    {
      q: 'What changes inside the model when you add few-shot examples?',
      options: ['Its weights are updated for this customer', 'Nothing: the examples only live in the context of each request', 'It stores the examples in long-term memory', 'It retrains overnight on them'],
      answer: 1,
      why: 'In-context learning uses the examples as part of the input. Remove them from the prompt and the behavior goes away.',
    },
  ],
  readMore: [
    { title: 'How does Prompt Engineering work?', url: 'https://outcomeschool.com/blog/prompt-engineering' },
    { title: 'How does the System Prompt work?', url: 'https://outcomeschool.com/blog/system-prompt' },
    { title: 'How does In-Context Learning work?', url: 'https://outcomeschool.com/blog/in-context-learning' },
  ],
});

