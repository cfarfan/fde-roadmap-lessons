// Step 1: AI and Machine Learning Essentials
window.LESSONS.push({
  id: 'train-validation-test-split',
  step: 1,
  title: 'Why we split data three ways',
  summary: 'Train, validation and test sets: how to get a score the customer can trust.',
  nodes: [
    { id: 'data', label: 'Labeled claims', sub: '100,000 past claims, 2% fraud', kind: 'data', tag: 'customer data', x: 115, y: 270, w: 160 },
    { id: 'train', label: 'Training set', sub: '70,000 claims', kind: 'data', x: 380, y: 110, w: 170, appear: 1 },
    { id: 'val', label: 'Validation set', sub: '15,000 claims', kind: 'data', x: 380, y: 270, w: 170, appear: 1 },
    { id: 'test', label: 'Test set', sub: '15,000 claims · locked away', kind: 'data', x: 380, y: 430, w: 170, appear: 1 },
    { id: 'model', label: 'Fraud model', sub: 'learning…', kind: 'model', x: 650, y: 190, w: 180, appear: 2 },
    { id: 'score', label: 'Reported score', sub: 'what the customer hears', kind: 'metric', x: 850, y: 430, w: 160, appear: 4 },
  ],
  edges: [
    { id: 'd-tr', from: 'data', to: 'train', label: '70%', appear: 1 },
    { id: 'd-va', from: 'data', to: 'val', label: '15%', appear: 1 },
    { id: 'd-te', from: 'data', to: 'test', label: '15%', appear: 1 },
    { id: 'tr-m', from: 'train', to: 'model', label: 'learn', appear: 2 },
    { id: 'va-m', from: 'val', to: 'model', label: 'compare', appear: 3 },
    { id: 'm-s', from: 'model', to: 'score', label: 'final model', appear: 4 },
    { id: 'te-s', from: 'test', to: 'score', label: 'first look', appear: 4 },
  ],
  steps: [
    {
      title: 'The customer has history, and wants a number',
      text: [
        'An insurer hands you 100,000 past claims, each labeled "fraud" or "legit" by investigators. They want a model that flags new fraud, and they want to know how good it will be <em>before</em> it goes live.',
        'The trap: if you measure the model on the same claims it learned from, you are grading a student with the exact exam they studied.',
      ],
      focus: ['data'],
      metrics: [{ label: 'Claims', value: '100,000' }, { label: 'Fraud rate', value: '2%', tone: 'warn' }],
      takeaway: 'A score is only meaningful on data the model has never seen.',
    },
    {
      title: 'Split before you do anything else',
      text: [
        'Before training, divide the data: about 70% to learn from, 15% to make decisions with, 15% held back for one final check.',
        'Keep the 2% fraud rate the same in each slice (a stratified split), otherwise the test set might get too few fraud cases to say anything.',
      ],
      focus: ['data', 'train', 'val', 'test', 'd-tr', 'd-va', 'd-te'],
      flows: [{ edge: 'd-tr', label: '70k' }, { edge: 'd-va', label: '15k', delay: 0.4 }, { edge: 'd-te', label: '15k', delay: 0.8 }],
      takeaway: 'Split first, so no decision ever touches the test set.',
    },
    {
      title: 'Train: the model learns from 70,000 claims',
      text: [
        'The model adjusts itself to fit the training claims. On those it reaches 99% accuracy, which sounds great and means very little.',
        'A model can memorize quirks of its training data (one adjuster\'s typing habits, a claim ID pattern) instead of learning what fraud looks like. That is <b>overfitting</b>, or high variance.',
      ],
      focus: ['train', 'model', 'tr-m'],
      flows: [{ edge: 'tr-m', label: 'batch', count: 3 }],
      subs: { model: 'training accuracy 99%' },
      states: { model: 'warn' },
      metrics: [{ label: 'Train accuracy', value: '99%', tone: 'warn' }],
      takeaway: 'High training scores are expected. They prove nothing yet.',
    },
    {
      title: 'Validate: choose between versions',
      text: [
        'You try three versions: a simple one, a deep one, and one in between. Each is trained on the training set and scored on the validation set.',
        'The deep one drops from 99% to 88% on validation (it overfit). The simple one gets 90% (too simple, high bias). The middle one gets 94% and wins. Validation is where you make choices.',
      ],
      focus: ['val', 'model', 'va-m', 'tr-m'],
      flows: [{ edge: 'va-m', label: 'A·B·C', tone: 'info' }],
      subs: { model: 'version B chosen · val 94%' },
      states: { model: 'good' },
      metrics: [{ label: 'A simple', value: '90%', tone: 'warn' }, { label: 'B medium', value: '94%', tone: 'good' }, { label: 'C deep', value: '88%', tone: 'bad' }],
      takeaway: 'Validation data picks the model and its settings.',
    },
    {
      title: 'Test once, report that number',
      text: [
        'Only now do you unlock the test set and score the chosen model, once. It gets 93%, slightly below validation, which is normal: you tuned on validation, so it is a bit optimistic.',
        'This 93% is the number you put in the customer\'s slide. If you go back and tweak after seeing it, the test set becomes a second validation set and loses its value.',
      ],
      focus: ['test', 'model', 'score', 'm-s', 'te-s'],
      flows: [{ edge: 'te-s', label: '15k' }, { edge: 'm-s', label: 'B', tone: 'good', delay: 0.5 }],
      subs: { score: '93% on unseen claims' },
      states: { score: 'good' },
      takeaway: 'The test set is used once, at the end.',
    },
    {
      title: 'Watch for leakage, split by time',
      text: [
        'Six months after launch, real accuracy is 81%. The cause: the same claimant appeared in both training and test, and some features were filled in <em>after</em> the investigation. The test set leaked.',
        'For anything that predicts the future, split by date: train on 2023–2024 claims, test on 2025 claims. It gives a lower, honest number before launch instead of a surprise after.',
      ],
      focus: ['train', 'test', 'score', 'data'],
      subs: { train: '2023–2024 claims', test: '2025 claims only', score: '89% · honest' },
      states: { test: 'good', score: 'warn' },
      metrics: [{ label: 'Leaky test', value: '93%', tone: 'bad' }, { label: 'Live', value: '81%', tone: 'bad' }, { label: 'Time split', value: '89%', tone: 'good' }],
      takeaway: 'If the test set can peek at the future, the score is a lie.',
    },
  ],
  quiz: [
    {
      q: 'You tried 12 settings and picked the one with the best score on the test set. What is wrong?',
      options: ['Nothing, that is what the test set is for', 'The test set has become a validation set, so its score is now optimistic', 'You should have used the training set instead', 'Twelve settings is too few to compare'],
      answer: 1,
      why: 'Any decision made with the test set leaks it. Choose on validation, then test once.',
    },
    {
      q: 'A churn model will predict next quarter\'s cancellations. How should you split the data?',
      options: ['Random 70/15/15 shuffle', 'By customer name, alphabetically', 'By time: train on older months, test on the most recent', 'Use all data for training and test on a sample of it'],
      answer: 2,
      why: 'When the model predicts the future, testing on the most recent period mimics how it will be used and avoids leaking future information.',
    },
  ],
  readMore: [
    { title: 'Why do we split data into train, validation, and test sets?', url: 'https://outcomeschool.com/blog/train-validation-test-split' },
    { title: 'How does the Bias-Variance Tradeoff work?', url: 'https://outcomeschool.com/blog/bias-variance-tradeoff' },
    { title: 'Supervised vs Unsupervised Learning', url: 'https://outcomeschool.com/blog/supervised-vs-unsupervised-learning' },
  ],
});

