// Step 13: Customer Use Case: Real-Time Voice AI Agent
window.LESSONS.push({
  id: 'voice-cascade-vs-s2s',
  step: 13,
  title: 'Cascaded vs speech-to-speech, against a latency budget',
  summary: 'Build a voice agent from ASR, LLM and TTS, add up the milliseconds, and compare it with one speech-to-speech model.',
  nodes: [
    { id: 'caller', label: 'Patient caller', sub: '"Can I move my cleaning to Friday?"', kind: 'user', x: 120, y: 270, w: 180 },
    { id: 'asr', label: 'ASR', sub: 'speech → text, streaming', kind: 'model', tag: 'speech to text', x: 350, y: 120, w: 180, appear: 1 },
    { id: 'llm', label: 'LLM', sub: 'decides, calls the calendar', kind: 'model', x: 600, y: 120, w: 180, appear: 2 },
    { id: 'tts', label: 'TTS', sub: 'text → speech, streaming', kind: 'model', tag: 'text to speech', x: 830, y: 270, w: 180, appear: 3 },
    { id: 's2s', label: 'Speech-to-speech model', sub: 'audio in, audio out', kind: 'model', x: 520, y: 440, w: 240, appear: 4 },
  ],
  edges: [
    { id: 'c-a', from: 'caller', to: 'asr', label: 'audio', appear: 1 },
    { id: 'a-l', from: 'asr', to: 'llm', label: 'text', appear: 2 },
    { id: 'l-t', from: 'llm', to: 'tts', label: 'text', appear: 3 },
    { id: 't-c', from: 'tts', to: 'caller', label: 'audio back', appear: 3 },
    { id: 'c-s', from: 'caller', to: 's2s', label: 'audio', bend: 30, appear: 4 },
    { id: 's-c', from: 's2s', to: 'caller', label: 'audio', bend: 30, appear: 4 },
  ],
  steps: [
    {
      title: 'A phone call has a clock',
      text: [
        'A chain of 60 dental clinics gets 9,000 calls a week to book and move appointments. They want an AI agent to answer them.',
        'In conversation, people reply within about half a second. Past roughly 1.2 seconds of silence, callers start saying "Hello?". So the FDE sets a target: first sound back within <b>800 ms</b> of the caller finishing.',
      ],
      focus: ['caller'],
      metrics: [{ label: 'Calls / week', value: '9,000' }, { label: 'Target', value: '≤ 800 ms', tone: 'info' }],
    },
    {
      title: 'Cascade, part 1: speech to text',
      text: [
        'The classic design is a <b>cascade</b> of three models. First, streaming ASR turns audio into text while the patient is still talking, updating its guess every 100 ms or so.',
        'When the patient stops, the system waits about 300 ms of silence to be sure the turn is over (endpointing), then the ASR finalizes the text.',
      ],
      focus: ['caller', 'asr', 'c-a'],
      flows: [{ edge: 'c-a', label: 'audio', count: 3 }],
      metrics: [{ label: 'Endpointing wait', value: '300 ms', tone: 'warn' }, { label: 'ASR final', value: '100 ms' }],
    },
    {
      title: 'Cascade, part 2: the LLM decides',
      text: [
        'The transcript goes to the LLM with the conversation so far. It decides what to do, calls the clinic calendar if needed, and starts writing a reply.',
        'Only the <em>first</em> tokens matter for the budget, because everything after them is streamed. Time to first token here is about 350 ms.',
      ],
      focus: ['asr', 'llm', 'a-l'],
      flows: [{ edge: 'a-l', label: 'text' }],
      metrics: [{ label: 'Endpointing wait', value: '300 ms', tone: 'warn' }, { label: 'ASR final', value: '100 ms' }, { label: 'LLM first token', value: '350 ms', tone: 'warn' }],
    },
    {
      title: 'Cascade, part 3: speak, then add it up',
      text: [
        'Streaming TTS turns the first words into audio in about 150 ms, and the network adds about 100 ms. WebRTC (built for real-time audio) keeps that lower than a plain WebSocket would on a bad connection.',
        'Total: about 1,000 ms. Over budget, but every stage is visible and can be tuned separately.',
      ],
      focus: ['llm', 'tts', 'caller', 'l-t', 't-c'],
      flows: [{ edge: 'l-t', label: 'text' }, { edge: 't-c', label: 'audio', tone: 'warn', delay: 0.7 }],
      callout: { node: 'tts', text: 'First sound at ≈ 1.0 s', below: true },
      metrics: [{ label: 'Endpoint + ASR', value: '400 ms' }, { label: 'LLM', value: '350 ms' }, { label: 'TTS + network', value: '250 ms' }, { label: 'Total', value: '≈ 1,000 ms', tone: 'bad' }],
    },
    {
      title: 'The alternative: one speech-to-speech model',
      text: [
        'A speech-to-speech model hears audio and answers in audio directly. No hand-offs between models, so replies can start in 400–600 ms, and it hears tone: a worried patient sounds worried.',
        'The catch: there is no text in the middle to check or log, exact wording and tool calls are harder to control, and there are fewer models to choose from at a higher price per minute.',
      ],
      focus: ['caller', 's2s', 'c-s', 's-c'],
      flows: [{ edge: 'c-s', label: 'audio' }, { edge: 's-c', label: 'audio', tone: 'good', delay: 0.6 }],
      states: { s2s: 'good' },
      metrics: [{ label: 'First sound', value: '≈ 500 ms', tone: 'good' }, { label: 'Control + audit', value: 'harder', tone: 'warn' }],
    },
    {
      title: 'Choose for the use case',
      text: [
        'This clinic needs reliable calendar actions, exact wording for policies, and transcripts for compliance review. The FDE picks the <b>cascade</b>, and plans to win back the missing 200 ms with streaming tricks (two lessons from now).',
        'For open-ended, emotional conversation with few tools, speech-to-speech can be the better call.',
      ],
      focus: ['asr', 'llm', 'tts', 'a-l', 'l-t', 't-c', 'c-a'],
      flows: [{ edge: 'c-a', label: 'audio' }, { edge: 'a-l', label: 'text', delay: 0.4 }, { edge: 'l-t', label: 'text', delay: 0.8 }, { edge: 't-c', label: 'audio', tone: 'good', delay: 1.2 }],
      states: { asr: 'good', llm: 'good', tts: 'good' },
      takeaway: 'Cascade = control and visibility; speech-to-speech = speed and natural tone. Budget every millisecond either way.',
    },
  ],
  quiz: [
    {
      q: 'In a streaming cascade, which LLM number goes into the voice latency budget?',
      options: ['Total time to generate the whole reply', 'Time to the first token', 'Tokens per second averaged over a day', 'Model size in parameters'],
      answer: 1,
      why: 'The reply is streamed into TTS, so the caller hears audio as soon as the first tokens arrive. The rest overlaps with speaking.',
    },
    {
      q: 'Why might a regulated customer prefer a cascade over speech-to-speech?',
      options: ['It is always faster', 'It produces text at each stage that can be checked, logged and controlled', 'It needs no ASR', 'It handles emotion better'],
      answer: 1,
      why: 'The text in the middle gives an audit trail and a place to apply rules and exact wording. Speed and tone favor speech-to-speech.',
    },
  ],
  readMore: [
    { title: 'Cascaded vs Speech-to-Speech: How to choose the right voice agent architecture?', url: 'https://outcomeschool.com/blog/cascaded-vs-speech-to-speech' },
    { title: 'How do you build a latency budget for a voice AI agent?', url: 'https://outcomeschool.com/blog/voice-agent-latency-budget' },
    { title: 'Design a Real-Time Voice AI Agent', url: 'https://outcomeschool.com/blog/design-a-real-time-voice-ai-agent' },
    { title: 'How do WebRTC and WebSocket differ for voice AI agents?', url: 'https://outcomeschool.com/blog/webrtc-vs-websocket-for-voice-ai' },
  ],
});

