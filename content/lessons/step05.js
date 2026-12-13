// Step 5: RAG on Customer Data
window.LESSONS.push({
  id: 'rag-request-path',
  step: 5,
  title: 'How a RAG answer is built',
  summary: 'Follow one support question through indexing, retrieval, and a grounded answer.',
  groups: [
    { id: 'idx', label: 'Indexing · runs ahead of time', x: 20, y: 20, w: 920, h: 150 },
    { id: 'query', label: 'Answering · runs per question', x: 20, y: 200, w: 920, h: 320, appear: 2 },
  ],
  nodes: [
    { id: 'docs', label: 'Help center + tickets', sub: '12,000 pages', kind: 'data', tag: 'customer data', x: 120, y: 100, w: 170 },
    { id: 'chunk', label: 'Chunker', sub: '~400 tokens each', kind: 'service', x: 340, y: 100 },
    { id: 'embed1', label: 'Embedding model', sub: 'text → 1,024 numbers', kind: 'model', x: 560, y: 100, w: 170 },
    { id: 'vdb', label: 'Vector database', sub: '61,000 vectors', kind: 'data', tag: 'vector db', x: 800, y: 100, w: 170 },
    { id: 'user', label: 'Support agent', sub: '"Can I cancel after 30 days?"', kind: 'user', x: 120, y: 300, w: 180, appear: 2 },
    { id: 'app', label: 'RAG service', sub: 'your code', kind: 'app', x: 340, y: 300, appear: 2 },
    { id: 'embed2', label: 'Embedding model', sub: 'same model', kind: 'model', x: 560, y: 300, w: 170, appear: 3 },
    { id: 'llm', label: 'LLM', sub: 'writes the answer', kind: 'model', x: 560, y: 450, w: 170, appear: 5 },
    { id: 'ctx', label: 'Prompt', sub: 'question + top 4 chunks', kind: 'note', x: 800, y: 450, w: 190, appear: 4 },
  ],
  edges: [
    { id: 'd-c', from: 'docs', to: 'chunk', label: 'split' },
    { id: 'c-e', from: 'chunk', to: 'embed1', label: 'embed' },
    { id: 'e-v', from: 'embed1', to: 'vdb', label: 'store' },
    { id: 'u-a', from: 'user', to: 'app', label: 'question', appear: 2 },
    { id: 'a-e', from: 'app', to: 'embed2', label: 'embed query', appear: 3 },
    { id: 'e2-v', from: 'embed2', to: 'vdb', label: 'nearest neighbors', appear: 3 },
    { id: 'v-ctx', from: 'vdb', to: 'ctx', label: 'top 4 chunks', appear: 4 },
    { id: 'ctx-llm', from: 'ctx', to: 'llm', appear: 5 },
    { id: 'llm-a', from: 'llm', to: 'app', label: 'answer + sources', appear: 5 },
    { id: 'a-u', from: 'app', to: 'user', label: 'answer', bend: 40, appear: 6 },
  ],
  steps: [
    {
      title: 'The customer has the knowledge, the model does not',
      text: [
        'An insurer wants an assistant for its support team. The answers live in 12,000 help-center pages and old tickets, which no public model was trained on.',
        'RAG (retrieval-augmented generation) solves this without training anything: find the relevant passages first, then hand them to the model with the question.',
      ],
      focus: ['docs'],
      takeaway: 'RAG = look it up first, then answer from what you found.',
    },
    {
      title: 'Index once: split, embed, store',
      text: [
        'Ahead of time, a chunker splits every page into passages of a few hundred tokens. An embedding model turns each passage into a vector: a list of numbers where similar meanings land close together.',
        'The vectors go into a vector database. This runs as a batch job and again whenever documents change.',
      ],
      focus: ['docs', 'chunk', 'embed1', 'vdb'],
      flows: [
        { edge: 'd-c', label: 'page', count: 2 },
        { edge: 'c-e', label: 'chunk', delay: 0.6, count: 2 },
        { edge: 'e-v', label: 'vec', tone: 'good', delay: 1.2, count: 2 },
      ],
      metrics: [{ label: 'Pages', value: '12,000' }, { label: 'Chunks', value: '61,000', tone: 'info' }],
    },
    {
      title: 'A question arrives',
      text: ['A support agent asks: "Can a customer cancel after 30 days?" The request goes to your RAG service, the code an FDE usually writes on site.'],
      focus: ['user', 'app', 'u-a'],
      flows: [{ edge: 'u-a', label: 'Q' }],
    },
    {
      title: 'Embed the question and search by meaning',
      text: [
        'The service embeds the question with the <b>same</b> embedding model used for the documents, so both live in the same vector space.',
        'The vector database returns the chunks whose vectors sit closest to the question\'s vector. That works even when the wording differs ("cancel" vs "terminate the policy").',
      ],
      focus: ['app', 'embed2', 'vdb', 'a-e', 'e2-v'],
      flows: [{ edge: 'a-e', label: 'Q' }, { edge: 'e2-v', label: 'vec', delay: 0.8 }],
      metrics: [{ label: 'Search time', value: '≈ 15 ms', tone: 'good' }],
    },
    {
      title: 'Build the prompt from the top results',
      text: ['The four best-matching chunks are pasted into the prompt next to the question, with an instruction: answer only from these passages and cite them.'],
      focus: ['vdb', 'ctx', 'v-ctx'],
      flows: [{ edge: 'v-ctx', label: '4 chunks', tone: 'good' }],
      callout: { node: 'ctx', text: 'Cancellation policy §4.2, FAQ #118, ticket 88213, terms p.3', below: false },
    },
    {
      title: 'The LLM answers from the passages',
      text: ['The model reads the question and the retrieved passages and writes an answer that points to its sources. It is not recalling training data; it is reading what you gave it.'],
      focus: ['ctx', 'llm', 'app', 'ctx-llm', 'llm-a'],
      flows: [{ edge: 'ctx-llm', label: 'prompt' }, { edge: 'llm-a', label: 'answer', tone: 'good', delay: 0.9 }],
      metrics: [{ label: 'Retrieval', value: '40 ms', tone: 'good' }, { label: 'Generation', value: '1.8 s', tone: 'warn' }],
    },
    {
      title: 'Answer with sources, and know where it breaks',
      text: [
        'The agent gets an answer plus links to policy §4.2, so they can check it. When a RAG answer is wrong, it is usually a <em>retrieval</em> problem (the right chunk never came back), not a model problem.',
        'That is why the next lessons cover chunking, hybrid search, and reranking, and why Step 8 evaluates retrieval separately.',
      ],
      focus: ['user', 'app', 'a-u'],
      flows: [{ edge: 'a-u', label: '✓', tone: 'good' }],
      states: { user: 'good' },
      takeaway: 'Debug RAG from the retrieval side first: did the right passage reach the prompt?',
    },
  ],
  quiz: [
    {
      q: 'The assistant gave a wrong answer about cancellations. What should you check first?',
      options: ['Switch to a bigger LLM', 'Whether the right policy chunk was in the retrieved top results', 'Raise the temperature', 'Fine-tune the model on the help center'],
      answer: 1,
      why: 'Most RAG failures are retrieval failures. If the passage never reached the prompt, no model can answer from it.',
    },
  ],
  readMore: [
    { title: 'How does RAG work?', url: 'https://outcomeschool.com/blog/retrieval-augmented-generation-rag' },
    { title: 'How does a Vector Database work?', url: 'https://outcomeschool.com/blog/how-does-a-vector-database-work' },
    { title: 'How to Chunk Documents for RAG?', url: 'https://outcomeschool.com/blog/chunking-strategies-for-rag' },
  ],
});
