import { mountBreakdown } from './practice-breakdown.js';
import { routeHref } from './practice-navigation.js';

function setupSite(stage, params) {
  const pages = {
    home: { title: 'トップ', next: 'hours', label: '利用案内を見る' },
    hours: { title: '利用案内', next: 'access', label: 'アクセスを見る' },
    access: { title: 'アクセス', next: 'home', label: 'トップへ戻る' },
  };
  const requested = params.get('view');
  const current = Object.hasOwn(pages, requested) ? requested : 'home';
  for (const section of stage.querySelectorAll('[data-site-view]')) {
    section.hidden = section.dataset.siteView !== current;
  }
  for (const link of stage.querySelectorAll('[data-site-link]')) {
    const view = link.dataset.siteLink;
    link.href = routeHref(params, 'view', view);
    if (view === current) link.setAttribute('aria-current', 'page');
  }
  const link = stage.querySelector('#site-next');
  link.href = routeHref(params, 'view', pages[current].next);
  link.textContent = pages[current].label;
  document.title = `${pages[current].title}｜まちの図書室 — Web Notes`;
}

function setupBooking(stage) {
  const form = stage.querySelector('#booking-form');
  const sections = [...form.querySelectorAll('[data-booking-step]')];
  const steps = [...stage.querySelectorAll('.lab-booking-steps li')];
  const progress = stage.querySelector('#booking-progress');
  const back = form.querySelector('#booking-back');
  const next = form.querySelector('#booking-next');
  const restart = form.querySelector('#booking-restart');
  const status = form.querySelector('#booking-status');
  let current = 0;

  function fillReview() {
    form.querySelector('#booking-review-slot').textContent = form.querySelector('[name="slot"]:checked').value;
    form.querySelector('#booking-review-guests').textContent = `${form.querySelector('#booking-guests').value}人`;
    form.querySelector('#booking-review-name').textContent = form.querySelector('#booking-name').value;
    form.querySelector('#booking-review-email').textContent = form.querySelector('#booking-email').value;
  }

  function moveTo(position) {
    current = position;
    for (const [index, section] of sections.entries()) {
      section.hidden = index !== current;
      const fieldset = section.querySelector('fieldset');
      if (fieldset) fieldset.disabled = section.hidden;
      if (index === current) steps[index].setAttribute('aria-current', 'step');
      else steps[index].removeAttribute('aria-current');
    }
    const reviewing = current === sections.length - 1;
    if (reviewing) fillReview();
    progress.value = current + 1;
    back.hidden = current === 0;
    next.hidden = false;
    next.textContent = reviewing ? '予約する' : '次へ';
    restart.hidden = true;
    status.textContent = '';
    sections[current].querySelector('h3').focus();
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    if (current < sections.length - 1) {
      moveTo(current + 1);
      return;
    }

    back.hidden = true;
    next.hidden = true;
    restart.hidden = false;
    status.textContent = '予約内容を確認できました。デモはここで完了です。';
    restart.focus();
  });
  back.addEventListener('click', () => moveTo(current - 1));
  restart.addEventListener('click', () => {
    form.reset();
    moveTo(0);
  });
}

function setupDashboard(stage) {
  const period = stage.querySelector('#dashboard-period');
  const total = stage.querySelector('#dashboard-total');
  const leading = stage.querySelector('#dashboard-leading');
  const status = stage.querySelector('#dashboard-status');
  const showBreakdown = mountBreakdown(stage.querySelector('#dashboard-breakdown'));
  const reports = { week: [72, 31, 17], month: [238, 301, 81] };
  const sources = ['検索', '直接アクセス', '外部リンク'];

  function render() {
    const counts = reports[period.value];
    const count = showBreakdown(counts);
    total.textContent = `${count.toLocaleString('ja-JP')}件`;
    leading.textContent = sources[counts.indexOf(Math.max(...counts))];
    status.textContent = `${period.selectedOptions[0].textContent}の集計に切り替えました。`;
  }

  period.addEventListener('change', render);
  render();
}

function setupTheme(stage) {
  const scheme = stage.querySelector('#theme-scheme');
  const accent = stage.querySelector('#theme-accent');
  const scale = stage.querySelector('#theme-scale');
  const preview = stage.querySelector('#themed-article');
  const output = stage.querySelector('output[for="theme-scale"]');

  function render() {
    preview.dataset.scheme = scheme.querySelector(':checked').value;
    preview.dataset.accent = accent.value;
    preview.style.fontSize = `${scale.value}%`;
    output.value = `${scale.value}%`;
  }

  scheme.addEventListener('change', render);
  accent.addEventListener('change', render);
  scale.addEventListener('input', render);
  render();
}

function setupCart(stage) {
  const items = stage.querySelector('#cart-items');
  const products = [...items.children].map(item => ({
    price: Number(item.dataset.price),
    quantity: item.querySelector('select'),
  }));
  const subtotal = stage.querySelector('#cart-subtotal');
  const shipping = stage.querySelector('#cart-shipping');
  const total = stage.querySelector('#cart-total');
  const empty = stage.querySelector('#cart-empty');
  const yen = new Intl.NumberFormat('ja-JP');

  function render() {
    const amount = products.reduce((sum, { price, quantity }) => sum + price * Number(quantity.value), 0);
    const delivery = amount > 0 && amount < 3500 ? 450 : 0;
    subtotal.textContent = `${yen.format(amount)}円`;
    shipping.textContent = amount >= 3500 ? '無料' : `${yen.format(delivery)}円`;
    total.value = `${yen.format(amount + delivery)}円`;
    empty.hidden = amount !== 0;
  }

  items.addEventListener('change', render);
  render();
}

const workshops = [
  {
    6: ['デザイン相談会', '10:30〜11:30。サイトの配色やレイアウトを持ち寄って話し合います。'],
    20: ['紙のしおり作り', '14:00〜15:00。色紙を使って、自分の本に合うしおりを作ります。'],
  },
  {
    4: ['写真の整理入門', '13:00〜14:30。撮った写真を整理し、テーマに合うトリミングを試します。'],
    18: ['読みやすい文字組み', '10:00〜11:30。文字の大きさや行間を変えて、読みやすさを比べます。'],
  },
  {
    8: ['キーボードでサイトを使う', '11:00〜12:00。Tabキーで移動して、ボタンやリンクの順番を確かめます。'],
    29: ['はじめてのHTML', '14:00〜15:30。見出しやリンクを使って短い案内ページを組み立てます。'],
  },
];

function setupCalendar(stage) {
  const previous = stage.querySelector('#calendar-previous');
  const next = stage.querySelector('#calendar-next');
  const caption = stage.querySelector('#calendar-month');
  const dates = stage.querySelector('#calendar-grid tbody');
  const eventDate = stage.querySelector('#calendar-event-date');
  const eventName = stage.querySelector('#calendar-event-name');
  const description = stage.querySelector('#calendar-event-description');
  const year = 2026;
  let current = 0;

  function selectEvent(date, [name, details], selected) {
    eventDate.dateTime = date.dateTime;
    eventDate.textContent = `${year}年${current + 6}月${date.textContent}日`;
    eventName.textContent = name;
    description.textContent = details;
    for (const button of dates.querySelectorAll('button')) {
      button.setAttribute('aria-pressed', String(button === selected));
    }
  }

  function render() {
    const month = current + 6;
    const firstWeekday = new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
    const lastDay = new Date(Date.UTC(year, month, 0)).getUTCDate();
    caption.textContent = `${year}年${month}月`;
    previous.disabled = current === 0;
    next.disabled = current === workshops.length - 1;
    dates.replaceChildren();

    let firstEvent;
    for (let firstDay = 1 - firstWeekday; firstDay <= lastDay; firstDay += 7) {
      const row = dates.insertRow();
      for (let day = firstDay; day < firstDay + 7; day++) {
        const cell = row.insertCell();
        if (day < 1 || day > lastDay) continue;
        const date = document.createElement('time');
        date.dateTime = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        date.textContent = day;
        const workshop = workshops[current][day];
        if (!workshop) {
          cell.append(date);
          continue;
        }

        const button = document.createElement('button');
        button.type = 'button';
        button.setAttribute('aria-label', `${month}月${day}日 ${workshop[0]}`);
        button.append(date);
        cell.append(button);
        button.addEventListener('click', () => selectEvent(date, workshop, button));
        firstEvent ??= { date, workshop, button };
      }
    }
    selectEvent(firstEvent.date, firstEvent.workshop, firstEvent.button);
  }

  function moveMonth(delta, source, alternate) {
    const wasFocused = document.activeElement === source;
    current += delta;
    render();
    if (source.disabled && wasFocused) alternate.focus();
  }

  previous.addEventListener('click', () => moveMonth(-1, previous, next));
  next.addEventListener('click', () => moveMonth(1, next, previous));
  render();
}

function setupTaskBoard(stage) {
  const lanes = new Map([...stage.querySelectorAll('[data-task-lane]')].map(lane => [lane.dataset.taskLane, {
    list: lane.querySelector('ul'),
    count: lane.querySelector('.lab-task-count'),
    empty: lane.querySelector('.lab-task-empty'),
  }]));
  const feedback = stage.querySelector('#board-feedback');

  function updateCounts() {
    for (const { list, count, empty } of lanes.values()) {
      count.textContent = `${list.childElementCount}件`;
      empty.hidden = list.childElementCount > 0;
    }
  }

  for (const card of stage.querySelectorAll('.lab-task-card')) {
    const select = card.querySelector('select');
    select.addEventListener('change', () => {
      const wasFocused = document.activeElement === select;
      lanes.get(select.value).list.append(card);
      updateCounts();
      if (wasFocused) select.focus();
      feedback.textContent = `「${card.querySelector('h4').textContent}」を${select.selectedOptions[0].textContent}に移しました。`;
    });
  }
  updateCounts();
}

function setupGuide(stage) {
  const links = stage.querySelectorAll('.lab-guide-nav a');

  function updateLocation() {
    for (const link of links) {
      if (link.hash === location.hash) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }

  window.addEventListener('hashchange', updateLocation);
  updateLocation();
}

export const setupPages = {
  site: setupSite,
  booking: setupBooking,
  dashboard: setupDashboard,
  theme: setupTheme,
  cart: setupCart,
  calendar: setupCalendar,
  'task-board': setupTaskBoard,
  guide: setupGuide,
};
