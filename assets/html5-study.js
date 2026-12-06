import { topics } from './html5-study-data.js';
import { hydrateIcons } from './icons.js';

const $ = id => document.getElementById(id);
const questions = topics.flatMap(topic => topic.questions);
const storagePrefix = 'web-notes:html5-study:v1:';
const answers = new Map();

let activeTopic;
let round;
let opener;
let canStore = true;

function loadAnswers() {
  try {
    for (const { id } of questions) {
      const value = localStorage.getItem(storagePrefix + id);
      if (value === 'correct' || value === 'incorrect') answers.set(id, value);
    }
  } catch {
    canStore = false;
  }
}

function saveAnswer(id, value) {
  answers.set(id, value);
  if (!canStore) return;
  try {
    localStorage.setItem(storagePrefix + id, value);
  } catch {
    canStore = false;
  }
}

function renderProgress() {
  const values = [...answers.values()];
  const correct = values.filter(value => value === 'correct').length;
  const incorrect = values.length - correct;
  $('correct-count').textContent = correct;
  $('total-count').textContent = `/ ${questions.length} 問正解`;
  $('mastery').max = questions.length;
  $('mastery').value = correct;
  $('progress-note').textContent = `解答済み ${values.length}問 · 復習 ${incorrect}問`;
  $('review-count').textContent = incorrect;
  document.querySelector('[data-quiz="review"]').disabled = incorrect === 0;
  $('study-storage').hidden = false;
  $('study-storage').textContent = canStore
    ? '各問題の直近の解答結果をこのブラウザーに保存します。'
    : '解答結果はページを閉じるまで保持します。';
}

function selectTopic(topic, button) {
  activeTopic = topic;
  for (const item of $('study-topics').children) {
    item.setAttribute('aria-pressed', String(item === button));
  }
  $('lesson-title').textContent = topic.title;
  $('lesson-points').replaceChildren(...topic.points.map(point => {
    const item = document.createElement('li');
    item.textContent = point;
    return item;
  }));
  $('lesson-example-label').textContent = topic.example;
  $('lesson-code').textContent = topic.code;
  const reference = $('lesson-reference');
  reference.href = topic.reference
    ? `./?item=${topic.reference}`
    : 'https://developer.mozilla.org/ja/docs/Web/API/Canvas_API';
  reference.querySelector('.study-reference-label').textContent = topic.reference
    ? '関連する図鑑カード'
    : 'MDNで Canvas API を読む';
}

function renderQuestion() {
  const question = round.questions[round.index];
  $('quiz-position').textContent = `${round.questions.length} 問中 ${round.index + 1} 問目`;
  $('quiz-question').textContent = question.prompt;
  $('quiz-options').replaceChildren(...question.options.map((option, index) => {
    const label = document.createElement('label');
    label.className = 'study-option';
    const input = document.createElement('input');
    input.type = 'radio';
    input.name = 'answer';
    input.value = index;
    input.required = true;
    const text = document.createElement('span');
    text.textContent = option;
    label.append(input, text);
    return label;
  }));
  $('quiz-fieldset').disabled = false;
  $('quiz-feedback').hidden = true;
  $('quiz-check').hidden = false;
  $('quiz-next').hidden = true;
}

function startRound(items, mode, trigger = opener) {
  if (!items.length) return;
  opener = trigger;
  round = { questions: items, index: 0, missed: [] };
  $('study-quiz').hidden = false;
  $('quiz-round').hidden = false;
  $('quiz-result').hidden = true;
  $('quiz-mode').textContent = mode;
  renderQuestion();
  $('quiz-title').focus({ preventScroll: true });
  $('study-quiz').scrollIntoView({ block: 'start' });
}

function closeRound() {
  $('study-quiz').hidden = true;
  round = null;
  const target = opener.disabled ? document.querySelector('[data-quiz="all"]') : opener;
  target.focus();
}

function checkAnswer(event) {
  event.preventDefault();
  if (!round || $('quiz-fieldset').disabled) return;

  const question = round.questions[round.index];
  const chosen = Number(new FormData(event.currentTarget).get('answer'));
  const correct = chosen === question.correct;
  if (!correct) round.missed.push(question);
  saveAnswer(question.id, correct ? 'correct' : 'incorrect');

  const options = $('quiz-options').children;
  options[question.correct].dataset.result = 'correct';
  if (!correct) options[chosen].dataset.result = 'incorrect';
  $('quiz-fieldset').disabled = true;
  $('quiz-check').hidden = true;
  $('quiz-next').textContent = round.index + 1 === round.questions.length ? '結果を見る' : '次の問題へ';
  $('quiz-next').hidden = false;
  $('feedback-title').textContent = correct ? '正解' : '不正解';
  $('feedback-body').textContent = `正解は「${question.options[question.correct]}」。${question.explanation}`;
  $('quiz-feedback').dataset.result = correct ? 'correct' : 'incorrect';
  $('quiz-feedback').hidden = false;
  $('quiz-feedback').focus();
  renderProgress();
}

function advanceRound() {
  round.index += 1;
  if (round.index < round.questions.length) {
    renderQuestion();
    $('quiz-question').focus();
    return;
  }

  const { questions: items, missed } = round;
  $('quiz-round').hidden = true;
  $('quiz-result').hidden = false;
  $('quiz-score').textContent = `${items.length} 問中 ${items.length - missed.length} 問正解`;
  $('quiz-retry').hidden = missed.length === 0;
  $('quiz-score').focus();
}

for (const topic of topics) {
  const button = document.createElement('button');
  button.className = 'study-topic';
  button.type = 'button';
  button.innerHTML = '<span class="study-topic-icon" data-icon></span><span class="study-topic-title"></span><span class="study-topic-count"></span>';
  button.querySelector('[data-icon]').dataset.icon = topic.icon;
  button.querySelector('.study-topic-title').textContent = topic.title;
  button.querySelector('.study-topic-count').textContent = `${topic.questions.length}問`;
  button.addEventListener('click', () => selectTopic(topic, button));
  $('study-topics').append(button);
}

for (const button of document.querySelectorAll('[data-quiz]')) {
  button.addEventListener('click', () => {
    if (button.dataset.quiz === 'all') {
      startRound(questions, '全分野', button);
    } else {
      startRound(questions.filter(({ id }) => answers.get(id) === 'incorrect'), '間違えた問題の復習', button);
    }
  });
}

$('quiz-form').addEventListener('submit', checkAnswer);
$('quiz-next').addEventListener('click', advanceRound);
$('quiz-close').addEventListener('click', closeRound);
$('quiz-finish').addEventListener('click', closeRound);
$('quiz-retry').addEventListener('click', () => startRound(round.missed, '今回間違えた問題の復習'));
$('lesson-quiz').addEventListener('click', event => startRound(activeTopic.questions, activeTopic.title, event.currentTarget));

window.addEventListener('storage', event => {
  if (event.storageArea !== localStorage) return;
  if (event.key === null) {
    answers.clear();
  } else {
    const question = questions.find(({ id }) => event.key === storagePrefix + id);
    if (!question) return;
    if (event.newValue === 'correct' || event.newValue === 'incorrect') {
      answers.set(question.id, event.newValue);
    } else {
      answers.delete(question.id);
    }
  }
  renderProgress();
});

loadAnswers();
renderProgress();
selectTopic(topics[0], $('study-topics').firstElementChild);
hydrateIcons();
$('study-progress').hidden = false;
$('study-actions').hidden = false;
$('study-lessons').hidden = false;
