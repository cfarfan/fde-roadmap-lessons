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

window.LESSONS.push({
  id: 'precision-recall-confusion-matrix',
  step: 1,
  title: 'Precision, recall and the confusion matrix',
  summary: 'Why 98% accuracy can mean a useless fraud model, and how to talk about the trade-off.',
  groups: [
    { id: 'cm', label: 'Confusion matrix · 10,000 claims', x: 470, y: 40, w: 470, h: 460, appear: 1 },
  ],
  nodes: [
    { id: 'claims', label: 'This month\'s claims', sub: '10,000 · 200 are fraud', kind: 'data', x: 115, y: 270, w: 170 },
    { id: 'model', label: 'Fraud model', sub: 'flags suspicious claims', kind: 'model', x: 330, y: 270, w: 160 },
    { id: 'tp', label: 'Caught fraud', sub: 'true positive', kind: 'metric', tag: 'fraud · flagged', x: 590, y: 160, w: 180, appear: 1 },
    { id: 'fn', label: 'Missed fraud', sub: 'false negative', kind: 'metric', tag: 'fraud · not flagged', x: 815, y: 160, w: 180, appear: 1 },
    { id: 'fp', label: 'False alarm', sub: 'false positive', kind: 'metric', tag: 'legit · flagged', x: 590, y: 390, w: 180, appear: 1 },
    { id: 'tn', label: 'Correctly cleared', sub: 'true negative', kind: 'metric', tag: 'legit · not flagged', x: 815, y: 390, w: 180, appear: 1 },
  ],
  edges: [
    { id: 'c-m', from: 'claims', to: 'model', label: 'score' },
    { id: 'm-tp', from: 'model', to: 'tp', label: 'flagged', appear: 1 },
    { id: 'm-fp', from: 'model', to: 'fp', label: 'flagged', appear: 1 },
  ],
  steps: [
    {
      title: 'The insurer asks: "Is it accurate?"',
      text: [
        'The fraud model scores every claim. Out of 10,000 claims this month, 200 are actually fraud. Investigators can review a few hundred claims a month.',
        'The customer wants one number. Accuracy is the obvious one, and it is the wrong one here.',
      ],
      focus: ['claims', 'model', 'c-m'],
      flows: [{ edge: 'c-m', label: 'claim', count: 3 }],
      metrics: [{ label: 'Claims', value: '10,000' }, { label: 'Fraud', value: '200 (2%)', tone: 'warn' }],
    },
    {
      title: 'The 98% model that catches nothing',
      text: [
        'Imagine a lazy model that says "legit" to every claim. It is right on all 9,800 legit claims and wrong on 200 fraud ones: 98% accuracy, zero fraud caught.',
        'The four boxes are the <b>confusion matrix</b>: every claim lands in exactly one, based on what it really was and what the model said. Accuracy hides which box the errors land in.',
      ],
      focus: ['tn', 'fn'],
      subs: { model: 'lazy: flags nothing', tp: '0', fp: '0', fn: '200 missed', tn: '9,800' },
      states: { fn: 'bad', tn: 'good' },
      metrics: [{ label: 'Accuracy', value: '98%', tone: 'good' }, { label: 'Fraud caught', value: '0 of 200', tone: 'bad' }],
      takeaway: 'With rare events, accuracy rewards doing nothing.',
    },
    {
      title: 'The real model flags 300 claims',
      text: [
        'The trained model flags 300 claims. Investigators check them: 150 are real fraud (true positives) and 150 are honest customers (false positives). It misses 50 fraud claims (false negatives).',
        'The other 9,650 are correctly cleared. Accuracy is still 98%, but now the boxes tell a very different story.',
      ],
      focus: ['model', 'tp', 'fp', 'fn', 'm-tp', 'm-fp'],
      flows: [{ edge: 'm-tp', label: '150', tone: 'good' }, { edge: 'm-fp', label: '150', tone: 'bad', delay: 0.4 }],
      subs: { model: 'threshold 0.5', tp: '150 · true positive', fp: '150 · false positive', fn: '50 · false negative', tn: '9,650 · true negative' },
      states: { tp: 'good', fp: 'warn', fn: 'bad' },
      metrics: [{ label: 'Flagged', value: '300' }, { label: 'Accuracy', value: '98%' }],
    },
    {
      title: 'Precision: of what we flagged, how much was fraud?',
      text: [
        '<b>Precision</b> = caught ÷ flagged = 150 ÷ 300 = 50%. Half of every investigator\'s day is spent on honest customers, and those customers get a delayed payout.',
        'Say it to the customer in their words: "One in two alerts is real."',
      ],
      focus: ['tp', 'fp', 'm-tp', 'm-fp'],
      states: { tp: 'good', fp: 'bad' },
      metrics: [{ label: 'Precision', value: '50%', tone: 'warn' }],
      takeaway: 'Precision measures the cost of false alarms.',
    },
    {
      title: 'Recall: of all the fraud, how much did we catch?',
      text: [
        '<b>Recall</b> = caught ÷ all real fraud = 150 ÷ 200 = 75%. A quarter of fraud still gets paid out.',
        'In the customer\'s words: "We catch three out of four fraudulent claims." If fraud averages $8,000 a claim, the 50 misses cost $400,000 a month.',
      ],
      focus: ['tp', 'fn'],
      states: { tp: 'good', fn: 'bad' },
      metrics: [{ label: 'Recall', value: '75%', tone: 'warn' }, { label: 'Missed fraud', value: '$400k / mo', tone: 'bad' }],
      takeaway: 'Recall measures the cost of misses.',
    },
    {
      title: 'Move the threshold, trade one for the other',
      text: [
        'Lower the model\'s threshold from 0.5 to 0.3 and it flags 600 claims: 185 fraud caught (recall 92%), but 415 false alarms (precision 31%). Raise it and the opposite happens.',
        'There is no free lunch. The right point is a business decision: a missed fraud costs $8,000, a review costs about $40 of investigator time. Put both numbers in front of the customer and let them choose.',
      ],
      focus: ['model', 'tp', 'fp', 'fn', 'm-tp', 'm-fp'],
      flows: [{ edge: 'm-tp', label: '185', tone: 'good' }, { edge: 'm-fp', label: '415', tone: 'bad', delay: 0.3, count: 2 }],
      subs: { model: 'threshold 0.3', tp: '185 · true positive', fp: '415 · false positive', fn: '15 · false negative', tn: '9,385 · true negative' },
      states: { tp: 'good', fp: 'bad', fn: 'good' },
      metrics: [{ label: 'Recall', value: '92%', tone: 'good' }, { label: 'Precision', value: '31%', tone: 'bad' }, { label: 'Reviews', value: '600 / mo', tone: 'warn' }],
      takeaway: 'Pick the threshold from the cost of a miss vs. the cost of a false alarm.',
    },
  ],
  quiz: [
    {
      q: 'A cancer screening tool must not miss sick patients; a follow-up test is cheap. Which metric do you prioritize?',
      options: ['Precision', 'Recall', 'Accuracy', 'Training loss'],
      answer: 1,
      why: 'Misses are the expensive error, so you want high recall and accept more false alarms that the cheap follow-up test will clear.',
    },
    {
      q: 'A spam filter flags 1,000 emails; 950 are spam. What is its precision?',
      options: ['95%', '5%', 'Cannot tell without the number of missed spam emails', '50%'],
      answer: 0,
      why: 'Precision only needs the flagged emails: 950 ÷ 1,000 = 95%. It is recall that needs the missed spam count.',
    },
  ],
  readMore: [
    { title: 'How does a confusion matrix work?', url: 'https://outcomeschool.com/blog/confusion-matrix' },
    { title: 'Precision vs Recall', url: 'https://outcomeschool.com/blog/precision-vs-recall' },
  ],
});

