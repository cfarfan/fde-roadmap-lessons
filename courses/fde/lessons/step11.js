// Step 11: Fine-Tuning and Customizing Models
window.LESSONS.push({
  id: 'fine-tune-decision-ladder',
  step: 11,
  title: 'Prompt, RAG, or fine-tune?',
  summary: 'Climb the customization ladder one rung at a time and learn when fine-tuning is the right call.',
  nodes: [
    { id: 'cust', label: 'Claims ops lead', sub: '"Fine-tune a model on our 40k letters"', kind: 'customer', x: 130, y: 270, w: 180 },
    { id: 'r1', label: 'Rung 1: Prompting', sub: 'instructions + 5 example letters', kind: 'app', tag: 'hours', x: 440, y: 110, w: 210, appear: 1 },
    { id: 'r2', label: 'Rung 2: RAG', sub: 'fetch current policy clauses', kind: 'service', tag: 'days', x: 440, y: 270, w: 210, appear: 2 },
    { id: 'r3', label: 'Rung 3: Fine-tune', sub: 'teach the house style', kind: 'model', tag: 'weeks', x: 440, y: 430, w: 210, appear: 3 },
    { id: 'out', label: 'Denial letter draft', sub: 'right format 78%', kind: 'app', tag: 'output', x: 800, y: 270, w: 190, appear: 1 },
    { id: 'data', label: 'Training pairs', sub: '3,000 curated, 300 held out', kind: 'data', x: 130, y: 440, w: 180, appear: 4 },
    { id: 'evals', label: 'Regression evals', sub: 'letters + general tasks', kind: 'metric', x: 800, y: 440, w: 190, appear: 5 },
  ],
  edges: [
    { id: 'c-r1', from: 'cust', to: 'r1', label: 'start here', appear: 1 },
    { id: 'r1-out', from: 'r1', to: 'out', appear: 1 },
    { id: 'r1-r2', from: 'r1', to: 'r2', label: 'wrong facts?', appear: 2 },
    { id: 'r2-out', from: 'r2', to: 'out', appear: 2 },
    { id: 'r2-r3', from: 'r2', to: 'r3', label: 'wrong behavior?', appear: 3 },
    { id: 'r3-out', from: 'r3', to: 'out', appear: 3 },
    { id: 'd-r3', from: 'data', to: 'r3', label: 'train', appear: 4 },
    { id: 'r3-ev', from: 'r3', to: 'evals', label: 'test', appear: 5 },
  ],
  steps: [
    {
      title: 'The customer asks for fine-tuning',
      text: [
        'A health insurer drafts claim-denial letters by hand. The claims lead says: "We have 40,000 old letters. Fine-tune a model on them."',
        'Fine-tuning is often the first thing customers ask for and the last thing you should reach for. Your job is to find out which problem they actually have.',
      ],
      focus: ['cust'],
      metrics: [{ label: 'Letters on file', value: '40,000' }, { label: 'Policy updates', value: 'monthly', tone: 'warn' }],
      takeaway: 'Treat "fine-tune it" as a symptom to diagnose, not a spec.',
    },
    {
      title: 'Rung 1: a good prompt with examples',
      text: [
        'Start with the cheapest rung: clear instructions plus five example letters in the prompt (<b>few-shot</b>). It takes an afternoon and nothing has to be trained.',
        'On 200 test claims, 78% of drafts have the right sections and codes. Not bad, but the prompt is 1,800 tokens long and the misses are expensive to fix by hand.',
      ],
      focus: ['cust', 'r1', 'out', 'c-r1', 'r1-out'],
      flows: [{ edge: 'c-r1', label: 'claim' }, { edge: 'r1-out', label: 'draft', delay: 0.8 }],
      states: { out: 'warn' },
      metrics: [{ label: 'Right format', value: '78%', tone: 'warn' }, { label: 'Prompt size', value: '1,800 tok', tone: 'warn' }],
    },
    {
      title: 'Rung 2: wrong facts are a RAG problem',
      text: [
        'Sort the failures. Some letters cite a policy clause that changed last month. That is missing <em>knowledge</em>, and fine-tuning is a poor fix: facts baked into weights <b>go stale</b> at the next policy update.',
        'Retrieve the current clauses at request time instead. Now the facts are right, but the house style is still hit-and-miss.',
      ],
      focus: ['r1', 'r2', 'out', 'r1-r2', 'r2-out'],
      flows: [{ edge: 'r1-r2', label: '?' }, { edge: 'r2-out', label: 'clauses', tone: 'good', delay: 0.8 }],
      subs: { out: 'facts right, format 81%' },
      states: { out: 'warn' },
      metrics: [{ label: 'Wrong clause cited', value: '9% → 1%', tone: 'good' }, { label: 'Right format', value: '81%', tone: 'warn' }],
    },
    {
      title: 'Rung 3: fine-tune for behavior',
      text: [
        'The remaining errors are about <em>behavior</em>: tone, section order, the exact denial codes. That is what fine-tuning is good at, because it <b>changes how the model writes</b>, not what it knows.',
        'After fine-tuning, the model follows the format without the long prompt, which also cuts cost and latency on every request.',
      ],
      focus: ['r2', 'r3', 'out', 'r2-r3', 'r3-out'],
      flows: [{ edge: 'r2-r3', label: '?' }, { edge: 'r3-out', label: 'draft', tone: 'good', delay: 0.8 }],
      subs: { out: 'facts + format right 97%' },
      states: { out: 'good' },
      metrics: [{ label: 'Right format', value: '97%', tone: 'good' }, { label: 'Prompt size', value: '250 tok', tone: 'good' }],
    },
    {
      title: 'The data decides the result',
      text: [
        'Fine-tuning here is <b>instruction tuning</b>: pairs of <em>input</em> (claim facts + retrieved clauses) and the <em>ideal letter</em>. Of the 40,000 old letters, many are outdated or inconsistent, so the team curates 3,000 good ones.',
        '300 pairs are held out and never trained on. They are how you will prove the model got better.',
      ],
      focus: ['data', 'r3', 'd-r3'],
      flows: [{ edge: 'd-r3', label: 'pairs', count: 3 }],
      callout: { node: 'data', text: '3,000 clean examples beat 40,000 messy ones', below: false },
    },
    {
      title: 'Check what the model forgot',
      text: [
        'Training on one narrow task can erode others. This is <b>catastrophic forgetting</b>: the tuned model now writes Spanish letters badly and ignores unusual instructions.',
        'Run general evals next to the task evals, mix about 10% general examples into training, and re-check every time you retrain. Continual learning is a process, not a one-off job.',
      ],
      focus: ['r3', 'evals', 'r3-ev'],
      flows: [{ edge: 'r3-ev', label: 'run', tone: 'warn' }],
      states: { evals: 'warn' },
      metrics: [{ label: 'Task evals', value: '97%', tone: 'good' }, { label: 'Spanish letters', value: '88% → 71%', tone: 'bad' }],
    },
    {
      title: 'The final shape: RAG + a tuned model',
      text: [
        'The shipped system uses both: RAG supplies current facts, the fine-tuned model supplies the behavior. Each rung solved a different problem.',
        'Fine-tune when you need consistent style or format, a shorter prompt at high volume, or a small model to match a big one. Do not fine-tune to add facts that change.',
      ],
      focus: ['r2', 'r3', 'out', 'evals', 'r2-out', 'r3-out'],
      flows: [{ edge: 'r2-out', label: 'facts', tone: 'good' }, { edge: 'r3-out', label: 'style', tone: 'good', delay: 0.6 }],
      states: { out: 'good', evals: 'good' },
      takeaway: 'Facts → RAG. Behavior → fine-tuning. Always try the prompt first.',
    },
  ],
  quiz: [
    {
      q: 'A retailer says: "Prices change weekly. Fine-tune the model so it knows our prices." What do you recommend?',
      options: ['Fine-tune weekly on the new price list', 'Retrieve prices from the catalog at request time (RAG or a tool call)', 'Fine-tune once with a larger learning rate', 'Use a bigger model, it will know the prices'],
      answer: 1,
      why: 'Prices are changing facts. Fetch them when needed; weights trained last week are already stale.',
    },
    {
      q: 'Which situation makes fine-tuning most worth it?',
      options: ['The model lacks last month\'s policy changes, which affect a third of answers', 'Users want every answer to cite the source document it came from', 'A strict output format is hit 80% of the time with a 2,000-token prompt, at 50,000 requests a day, and thousands of good examples exist', 'The customer has 40,000 documents and wants the model to know them all'],
      answer: 2,
      why: 'Consistent behavior at high volume, with good examples available, is the classic case. The other options are knowledge or citation problems.',
    },
  ],
  readMore: [
    { title: 'How does Fine-Tuning work?', url: 'https://outcomeschool.com/blog/how-does-fine-tuning-work' },
    { title: 'How does Instruction Tuning work?', url: 'https://outcomeschool.com/blog/instruction-tuning' },
    { title: 'What is Continual Learning in LLMs? Solving Catastrophic Forgetting', url: 'https://outcomeschool.com/blog/continual-learning-in-llms' },
  ],
});

window.LESSONS.push({
  id: 'lora-qlora-one-gpu',
  step: 11,
  title: 'LoRA and QLoRA: fine-tuning on one GPU',
  summary: 'Freeze the big model, train two thin matrices, and squeeze an 8B fine-tune into 24 GB.',
  nodes: [
    { id: 'x', label: 'Layer input x', sub: '4,096 numbers per token', kind: 'data', x: 120, y: 150, w: 170 },
    { id: 'W', label: 'Base weights W', sub: '4,096 × 4,096, trainable', kind: 'model', x: 450, y: 150, w: 210 },
    { id: 'A', label: 'A: squeeze', sub: '4,096 → 16', kind: 'model', tag: 'adapter', x: 340, y: 330, w: 150, appear: 2 },
    { id: 'B', label: 'B: expand', sub: '16 → 4,096', kind: 'model', tag: 'adapter', x: 560, y: 330, w: 150, appear: 2 },
    { id: 'sum', label: 'Layer output', sub: 'W·x', kind: 'service', x: 830, y: 150, w: 170 },
    { id: 'gpu', label: 'One GPU', sub: '24 GB memory', kind: 'infra', x: 120, y: 450, w: 170 },
    { id: 'files', label: 'Adapter files', sub: 'NDA · lease · M&A, ~80 MB each', kind: 'data', x: 830, y: 450, w: 200, appear: 5 },
  ],
  edges: [
    { id: 'x-W', from: 'x', to: 'W', label: 'x' },
    { id: 'W-s', from: 'W', to: 'sum' },
    { id: 'x-A', from: 'x', to: 'A', appear: 2 },
    { id: 'A-B', from: 'A', to: 'B', label: 'rank 16', appear: 2 },
    { id: 'B-s', from: 'B', to: 'sum', label: '+ B·A·x', appear: 2 },
    { id: 'f-B', from: 'files', to: 'B', label: 'swap in', dashed: true, appear: 5 },
  ],
  steps: [
    {
      title: 'The data cannot leave, and there is one GPU',
      text: [
        'A law firm wants an 8-billion-parameter open model tuned to extract clauses from contracts. The contracts cannot leave their network, and their ML box has one 24 GB GPU.',
        'A <b>full fine-tune</b> updates every weight and keeps optimizer state for each one: roughly 16 bytes per parameter, so about 128 GB. It does not fit.',
      ],
      focus: ['W', 'gpu'],
      states: { gpu: 'bad' },
      subs: { gpu: 'needs ~128 GB, has 24' },
      metrics: [{ label: 'Trainable params', value: '8 B', tone: 'bad' }, { label: 'Memory needed', value: '≈ 128 GB', tone: 'bad' }],
    },
    {
      title: 'Freeze the base model',
      text: [
        'The insight behind <b>LoRA (Low-Rank Adaptation)</b>: the change a task needs is small compared with everything the model already knows. So leave the original weights exactly as they are.',
        'Frozen weights need no gradients and no optimizer state, which is where most of the memory went.',
      ],
      focus: ['x', 'W', 'sum', 'x-W', 'W-s'],
      flows: [{ edge: 'x-W', label: 'x' }, { edge: 'W-s', label: 'W·x', delay: 0.8 }],
      subs: { W: '4,096 × 4,096, frozen' },
    },
    {
      title: 'Learn the change with two thin matrices',
      text: [
        'Next to each frozen layer, add two small matrices: <b>A</b> squeezes the input down to 16 numbers, <b>B</b> expands it back. Their product B·A is the learned correction, added to the normal output.',
        'For this layer that is 131,000 trainable numbers instead of 16.7 million, under 1%. Across the model, about 40 million instead of 8 billion.',
      ],
      focus: ['x', 'A', 'B', 'sum', 'x-A', 'A-B', 'B-s'],
      flows: [{ edge: 'x-A', label: 'x' }, { edge: 'A-B', label: '16', tone: 'good', delay: 0.7 }, { edge: 'B-s', label: 'Δ', tone: 'good', delay: 1.3 }],
      subs: { sum: 'W·x + B·A·x' },
      metrics: [{ label: 'Trainable params', value: '≈ 40 M (0.5%)', tone: 'good' }],
    },
    {
      title: 'LoRA alone is still tight',
      text: [
        'The frozen base still has to sit in GPU memory. In 16-bit precision, 8 billion weights take 16 GB, and the <b>activations</b> for long contracts add several more.',
        'It runs at around 22 GB, with short batches and no room for longer documents. Workable, but one long contract away from an out-of-memory crash.',
      ],
      focus: ['W', 'gpu', 'A', 'B'],
      states: { gpu: 'warn' },
      subs: { gpu: '≈ 22 of 24 GB used' },
      metrics: [{ label: 'Base weights', value: '16 GB', tone: 'warn' }, { label: 'Total', value: '≈ 22 GB', tone: 'warn' }],
    },
    {
      title: 'QLoRA: store the base in 4 bits',
      text: [
        '<b>QLoRA</b> keeps the frozen base in 4-bit form, about 5 GB, and expands each layer to 16-bit only while computing with it. The adapters still train in 16-bit, so quality stays close to plain LoRA.',
        'Now training uses about 10 GB, leaving room for 8k-token contracts. The whole fine-tune runs overnight on the firm\'s own GPU.',
      ],
      focus: ['W', 'gpu', 'A', 'B', 'A-B'],
      flows: [{ edge: 'A-B', label: 'train', tone: 'good' }],
      states: { gpu: 'good', W: 'pulse' },
      subs: { W: '4-bit, frozen (≈ 5 GB)', gpu: '≈ 10 of 24 GB used' },
      metrics: [{ label: 'Base weights', value: '≈ 5 GB', tone: 'good' }, { label: 'Total', value: '≈ 10 GB', tone: 'good' }],
    },
    {
      title: 'Adapters are small, swappable files',
      text: [
        'Training outputs A and B for each layer: an 80 MB file. The firm trains one for NDAs, one for leases, one for M&A, and serves all three from one base model.',
        '<b>Prefix tuning</b> is a lighter cousin: it trains a few virtual tokens before the input. Cheaper still, but usually less accurate than LoRA on hard tasks.',
      ],
      focus: ['files', 'B', 'sum', 'f-B', 'B-s'],
      flows: [{ edge: 'f-B', label: 'lease', tone: 'accent' }, { edge: 'B-s', label: 'Δ', tone: 'good', delay: 0.8 }],
      states: { files: 'good' },
      takeaway: 'LoRA trains a tiny add-on; QLoRA shrinks the frozen base so it all fits on one GPU.',
    },
  ],
  quiz: [
    {
      q: 'Why does LoRA need so much less GPU memory than a full fine-tune?',
      options: ['It stores all weights in 4-bit, which cuts memory by four', 'The base weights are frozen, so only the small adapters need gradients and optimizer state', 'It trains on fewer, shorter examples, so activations stay small', 'It moves the optimizer state to CPU memory during training'],
      answer: 1,
      why: 'Most full fine-tune memory is gradients and optimizer state for every weight. LoRA only keeps those for the tiny A and B matrices.',
    },
    {
      q: 'What does the Q in QLoRA change?',
      options: ['The adapters are trained in 4-bit', 'The frozen base model is stored in 4-bit, while adapters train in higher precision', 'Gradients are stored in 4-bit to save optimizer memory', 'The rank of the adapters is quartered'],
      answer: 1,
      why: 'Quantizing the frozen base saves most of the memory; the trainable adapters stay in higher precision to keep quality.',
    },
  ],
  readMore: [
    { title: 'What is LoRA (Low-Rank Adaptation)?', url: 'https://outcomeschool.com/blog/lora-low-rank-adaptation-of-llms' },
    { title: 'How does QLoRA fine-tune on one GPU?', url: 'https://outcomeschool.com/blog/quantized-low-rank-adaptation-qlora' },
    { title: 'How does Prefix Tuning work?', url: 'https://outcomeschool.com/blog/how-does-prefix-tuning-work' },
  ],
});

window.LESSONS.push({
  id: 'distill-and-align',
  step: 11,
  title: 'Distillation, RLHF and DPO in one picture',
  summary: 'Make a small model copy a big one, then tune it toward what humans actually prefer.',
  groups: [
    { id: 'g-dist', label: 'Distillation · copy the teacher', x: 20, y: 20, w: 920, h: 190 },
    { id: 'g-pref', label: 'Preference tuning · learn what people prefer', x: 20, y: 330, w: 920, h: 190, appear: 3 },
  ],
  nodes: [
    { id: 'prompts', label: 'Real customer emails', sub: '50,000 from last quarter', kind: 'data', x: 130, y: 120, w: 180 },
    { id: 'teacher', label: 'Teacher model', sub: 'large, ~$0.02 per reply', kind: 'model', x: 380, y: 120, w: 180 },
    { id: 'set', label: 'Teacher answers', sub: '50,000 example replies', kind: 'data', x: 620, y: 120, w: 180, appear: 1 },
    { id: 'student', label: 'Student model', sub: '8B, ~$0.001 per reply', kind: 'model', x: 840, y: 270, w: 170, appear: 2 },
    { id: 'agents', label: 'Support agents', sub: 'pick the better reply', kind: 'human', x: 130, y: 430, w: 180, appear: 3 },
    { id: 'pairs', label: 'Preference pairs', sub: '5,000 chosen vs rejected', kind: 'data', x: 380, y: 430, w: 190, appear: 3 },
    { id: 'rm', label: 'Reward model', sub: 'scores any reply', kind: 'model', x: 660, y: 430, w: 170, appear: 4 },
  ],
  edges: [
    { id: 'p-t', from: 'prompts', to: 'teacher', label: 'ask' },
    { id: 't-s', from: 'teacher', to: 'set', label: 'record', appear: 1 },
    { id: 's-st', from: 'set', to: 'student', label: 'imitate', appear: 2 },
    { id: 'a-p', from: 'agents', to: 'pairs', label: 'label', appear: 3 },
    { id: 'p-rm', from: 'pairs', to: 'rm', label: 'train', appear: 4 },
    { id: 'rm-st', from: 'rm', to: 'student', label: 'reward (RL)', appear: 4 },
    { id: 'p-st', from: 'pairs', to: 'student', label: 'DPO: direct', dashed: true, bend: -60, appear: 5 },
  ],
  steps: [
    {
      title: 'The big model works but costs too much',
      text: [
        'An online retailer drafts replies to customer emails with a large frontier model. Quality is great. But at 2 million emails a month, the bill is about $40,000 and each reply takes 2.5 seconds.',
        'The task is narrow: orders, returns, delivery. A small model could do it, if it learned from the big one.',
      ],
      focus: ['prompts', 'teacher', 'p-t'],
      flows: [{ edge: 'p-t', label: 'email' }],
      metrics: [{ label: 'Monthly cost', value: '$40,000', tone: 'bad' }, { label: 'Latency', value: '2.5 s', tone: 'warn' }],
    },
    {
      title: 'The teacher writes the textbook',
      text: [
        'Run 50,000 real emails through the large <b>teacher</b> and save every reply. If the API exposes token probabilities, keep those too: they show how confident the teacher was in each alternative, which teaches more than the final text alone.',
      ],
      focus: ['prompts', 'teacher', 'set', 'p-t', 't-s'],
      flows: [{ edge: 'p-t', label: 'email', count: 2 }, { edge: 't-s', label: 'reply', tone: 'good', delay: 0.8, count: 2 }],
      metrics: [{ label: 'One-off labeling cost', value: '≈ $1,000', tone: 'info' }],
    },
    {
      title: 'The student learns to imitate',
      text: [
        'Fine-tune an 8B open model (the <b>student</b>) on those replies, using LoRA from the previous lesson. This is knowledge distillation: the student copies the teacher\'s behavior on <em>this</em> task, not its general knowledge.',
        'On 500 held-out emails, the student scores 94% of the teacher\'s quality at a twentieth of the cost.',
      ],
      focus: ['set', 'student', 's-st'],
      flows: [{ edge: 's-st', label: 'learn', tone: 'good', count: 2 }],
      states: { student: 'good' },
      metrics: [{ label: 'Quality vs teacher', value: '94%', tone: 'good' }, { label: 'Monthly cost', value: '≈ $2,000', tone: 'good' }],
    },
    {
      title: 'Imitation is not the same as preferred',
      text: [
        'The agents who send the drafts still edit them: too many apologies, too long, offers refunds too early. The teacher had those habits too, so the student copied them.',
        'Collect <b>preferences</b>: show agents two drafts for the same email and ask which is better. 5,000 such <em>chosen vs rejected</em> pairs capture their taste.',
      ],
      focus: ['agents', 'pairs', 'a-p', 'student'],
      flows: [{ edge: 'a-p', label: 'A > B', count: 2 }],
      states: { student: 'warn' },
      metrics: [{ label: 'Drafts edited', value: '41%', tone: 'warn' }],
    },
    {
      title: 'RLHF: a reward model as the judge',
      text: [
        'Classic <b>RLHF</b> trains a separate reward model on the pairs, so it can score any reply. Then reinforcement learning nudges the student to produce replies the reward model rates highly.',
        'It works, and it shaped today\'s chat models, but it is heavy: several models in memory at once, and training can drift into gaming the reward.',
      ],
      focus: ['pairs', 'rm', 'student', 'p-rm', 'rm-st'],
      flows: [{ edge: 'p-rm', label: 'pairs' }, { edge: 'rm-st', label: 'score', tone: 'warn', delay: 0.8 }],
      states: { rm: 'warn' },
    },
    {
      title: 'DPO: learn straight from the pairs',
      text: [
        '<b>DPO</b> (Direct Preference Optimization) skips the reward model. It trains the student directly to make chosen replies more likely and rejected ones less likely, compared with a frozen copy of itself so it does not drift too far.',
        'One ordinary training loop, one GPU, no RL. For a customer project this is usually the practical choice.',
      ],
      focus: ['pairs', 'student', 'p-st'],
      flows: [{ edge: 'p-st', label: 'chosen ↑ rejected ↓', tone: 'good' }],
      states: { student: 'good' },
    },
    {
      title: 'Copy for cost, align for taste',
      text: [
        'After DPO, agents edit 12% of drafts instead of 41%, and the system costs a twentieth of what it did. Keep the teacher around: it is useful for labeling new data and as an eval judge.',
      ],
      focus: ['teacher', 'student', 'pairs', 's-st', 'p-st'],
      flows: [{ edge: 's-st', label: 'skills', tone: 'good' }, { edge: 'p-st', label: 'taste', tone: 'good', delay: 0.7 }],
      states: { student: 'good' },
      metrics: [{ label: 'Drafts edited', value: '41% → 12%', tone: 'good' }, { label: 'Monthly cost', value: '$40k → $2k', tone: 'good' }, { label: 'Latency', value: '0.6 s', tone: 'good' }],
      takeaway: 'Distillation copies what a big model can do; RLHF and DPO steer it toward what people prefer.',
    },
  ],
  quiz: [
    {
      q: 'What is the main practical advantage of DPO over classic RLHF?',
      options: ['It needs no human preference data', 'It skips the separate reward model and RL loop, training directly on chosen vs rejected pairs', 'It trains a better reward model from fewer preference pairs', 'It lets the model explore new replies online during training'],
      answer: 1,
      why: 'DPO still uses preference pairs, but turns them into a simple training objective, so there is no reward model or reinforcement learning to manage.',
    },
    {
      q: 'The distilled student copied the teacher\'s habit of over-apologizing. Why?',
      options: ['The student is too small to learn', 'Distillation imitates the teacher\'s outputs, including its flaws', 'LoRA adapters are too small to unlearn the base model\'s style', 'The 50,000 emails were mostly complaints that needed apologies'],
      answer: 1,
      why: 'A student learns from the teacher\'s answers. To go beyond the teacher\'s habits you need a different signal, such as human preferences.',
    },
  ],
  readMore: [
    { title: 'How does Knowledge Distillation work?', url: 'https://outcomeschool.com/blog/how-does-knowledge-distillation-work' },
    { title: 'What is RLHF? Reinforcement Learning from Human Feedback Explained', url: 'https://outcomeschool.com/blog/reinforcement-learning-from-human-feedback-rlhf' },
    { title: 'What is Direct Preference Optimization (DPO)?', url: 'https://outcomeschool.com/blog/direct-preference-optimization-dpo' },
  ],
});
