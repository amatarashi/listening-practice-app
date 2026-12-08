const levels = {
  A1: { label: 'Начальный', description: 'Короткие бытовые ситуации' },
  A2: { label: 'Базовый', description: 'Причины и детали в знакомых ситуациях' },
  B1: { label: 'Средний', description: 'Истории с продолжением' },
};
const catalog = Object.fromEntries(Object.keys(levels).map(level => [
  level,
  lessons.filter(entry => entry.level === level ||
    (entry.level === 'A1–A2' && level === (entry.id === 'market-list' ? 'A2' : 'A1'))).map(entry => entry.id),
]));
let selectedFormat = '';

const screen = document.querySelector('#screen');
const back = document.querySelector('#back');
const audio = new Audio();
audio.preload = 'metadata';

const storageKey = 'english-listening-progress-v1';
let progress = loadProgress();
let page = progress.introSeen ? 'home' : 'intro';
let level;
let lesson;
let partIndex = 0;
let picks = {};
let playingError = '';
let score = 0;
let roundChecked = false;
let roundScores = [];
let dailyDate = null;
let telegram;

function loadProgress(fallback = { best: {}, days: [], daily: {}, stories: {}, level: '' }) {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (saved?.best && Array.isArray(saved.days) && saved.daily) {
      return { stories: {}, ...saved };
    }
  } catch {
    // Stay playable if the WebView does not expose storage.
  }
  return fallback;
}

function savedStory(entry) {
  const saved = progress.stories?.[entry.id];
  const scores = saved?.scores;
  if (!entry.parts || !Array.isArray(scores) || scores.length >= entry.parts.length ||
      scores.some((value, index) => !Number.isInteger(value) || value < 0 || value > entry.parts[index].questions.length)) return null;
  return saved;
}

function resumeStory() {
  const started = lessons.filter(entry => savedStory(entry));
  const entry = started.find(item => item.id === progress.activeStory) ?? started[0];
  return entry ? { id: entry.id, index: savedStory(entry).scores.length } : null;
}

function todayKey(offset = 0) {
  const date = new Date();
  return Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000) + offset;
}

function practiceStreak() {
  const days = new Set(progress.days);
  let day = todayKey(days.has(todayKey()) ? 0 : -1);
  let streak = 0;
  while (days.has(day)) {
    day -= 1;
    streak += 1;
  }
  return streak;
}

function dailyId() {
  const group = level && catalog[level] ? catalog[level] :
    progress.level === 'A1–A2' ? lessons.filter(entry => !entry.parts).map(entry => entry.id) :
    catalog[progress.level] ?? catalog.A1;
  return group[todayKey() % group.length];
}

const iconPaths = {
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
  home: '<path d="m3 11 9-8 9 8M5.5 10v10h13V10M10 20v-6h4v6"/>',
  book: '<path d="M12 5c-3-2-6-2-10-1v15c4-1 7-1 10 1 3-2 6-2 10-1V4c-4-1-7-1-10 1v15"/>',
  headphones: '<path d="M3 15v-3a9 9 0 0 1 18 0v3M5 12H3v7h2a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2Zm14 0h2v7h-2a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2Z"/>',
  layers: '<path d="m2 8 10-5 10 5-10 5-10-5Zm0 4 10 5 10-5M2 16l10 5 10-5"/>',
  edit: '<path d="m4 15 11-11 5 5L9 20l-5 1v-6Zm9-9 5 5"/>',
  arrow: '<path d="M3 12h17m-6-6 6 6-6 6"/>',
  chevron: '<path d="m9 5 7 7-7 7"/>',
};
function icon(name) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name]}</svg>`;
}

function levelOf(id) {
  return Object.keys(catalog).find(key => catalog[key].includes(id));
}

function matchingLessons(query = '') {
  const keyword = query.trim().toLowerCase();
  return lessons.filter(entry => `${entry.title} ${entry.description} ${levelOf(entry.id)}`.toLowerCase().includes(keyword)).map(entry =>
    `<button class="row" type="button" data-lesson="${entry.id}"><span class="row-label">
      <strong lang="en">${escapeHtml(entry.title)}</strong><small>${levelOf(entry.id)} · ${escapeHtml(entry.description)}</small>
    </span>${icon('chevron')}</button>`
  ).join('') || '<p>По этому запросу уроков нет.</p>';
}

function overviewMarkup() {
  const count = lesson.parts?.length;
  const total = count || currentPart().questions.length;
  const index = count ? partIndex : Object.hasOwn(progress.best, lesson.id) ? total : 0;
  const meta = count ? `Часть ${partIndex + 1} из ${count}` : `${total} вопроса`;
  return `<section class="lesson-overview">
    <div class="overview-meta"><span>Аудирование · ${level}</span><span>${meta}</span></div>
    <div class="overview-steps" aria-hidden="true">${Array.from({ length: total }, (_, n) =>
      `<span class="${n < index ? 'covered' : ''}"></span>`
    ).join('')}</div>
    <h1 class="lesson-title" lang="en">${escapeHtml(lesson.title)}</h1>
    <p class="overview-sub">${escapeHtml(lesson.description)}</p>
    <img class="overview-cover" src="assets/ralina-library.webp" alt="">
    <p class="overview-intro"><strong class="lesson-duration">${formatLabels[formatOf(lesson)]} · ${time(lesson.duration)}</strong>
      ${count ? 'Слушай историю по частям. После каждого фрагмента ответь на вопросы.' : 'Прослушай запись и ответь на вопросы по её содержанию.'}</p>
    <div class="overview-links">
      <button type="button" data-action="practice">${icon('headphones')}<span><strong>Аудиозапись</strong><small>Воспроизвести или переслушать</small></span>${icon('chevron')}</button>
      <button type="button" data-action="open-questions">${icon('edit')}<span><strong>Вопросы к записи</strong><small>Ответы можно менять до проверки</small></span>${icon('chevron')}</button>
      <div>${icon('book')}<span><strong>Разбор и транскрипт</strong><small>Откроются после проверки</small></span></div>
    </div>
    <button class="primary overview-cta" type="button" data-action="practice">Практика ${icon('arrow')}</button>
  </section>`;
}

function progressMarkup() {
  const groups = Object.entries(catalog).map(([id, entries]) => {
    const complete = entries.filter(key => Object.hasOwn(progress.best, key)).length;
    return row(id, `Пройдено ${complete} из ${entries.length} уроков`, `data-level="${id}"`, id);
  }).join('');
  const xp = Object.values(progress.best).reduce((total, value) => total + (Number.isSafeInteger(value) && value > 0 ? value * 10 : 0), 0);
  return `<h1>Прогресс</h1><p class="lead">Набрано ${xp} XP · Дней подряд: ${practiceStreak()}</p><div class="stack">${groups}</div>`;
}

function startPractice() {
  if (lesson) {
    go(roundChecked ? 'review' : 'questions');
  } else {
    const id = resumeStory()?.id ?? dailyId();
    openLesson(id, false, 'questions');
  }
}

function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(progress));
  } catch {
    // Keep progress available for this visit.
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char]);
}

function cover(entry) {
  const sources = {
    'morning-train': 'ralina-train.webp',
    'library-card': 'ralina-library.webp',
    'market-list': 'ralina-market.webp',
    'rainy-picnic-story': 'ralina-picnic.webp',
    'bike-commute-story': 'ralina-bike.webp',
    'community-garden-story': 'ralina-garden.webp',
  };
  return `<img class="cover" src="assets/${entry.cover ? `ralina-${entry.cover}.webp` : sources[entry.id]}" alt="">`;
}

function row(title, description, attrs, badge) {
  return `<button class="row" type="button" ${attrs}>
    <img class="level-photo" src="assets/ralina-${({ A1: 'train', A2: 'market', B1: 'picnic' })[badge]}.webp" alt="">
    <span class="row-label"><strong>${escapeHtml(title)} <span class="level-name">${escapeHtml(levels[badge].label)}</span></strong>
      <small>${escapeHtml(description)}</small></span>
    <span class="arrow" aria-hidden="true">›</span>
  </button>`;
}

function button(label, action, className = 'primary') {
  return `<button type="button" class="${className}" data-action="${action}">${label}</button>`;
}

function currentPart() {
  return lesson.parts?.[partIndex] ?? lesson;
}

function time(seconds) {
  if (!Number.isFinite(seconds)) return '–:––';
  const whole = Math.floor(seconds);
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
}

function player() {
  return `<section class="player" aria-label="Аудиоплеер">
    <div class="player-row">
      <button class="play" type="button" data-action="play" aria-label="Воспроизвести">▶</button>
      <div class="timeline">
        <span class="time-value" id="elapsed">0:00</span><input type="range" min="0" max="1" value="0" step="0.1" id="seek" aria-label="Позиция в записи">
        <span class="time-value" id="duration">–:––</span>
      </div>
    </div>
    <p id="audio-error" class="audio-note" role="status" hidden></p>
  </section>`;
}

function syncPlayer() {
  const play = screen.querySelector('.play');
  if (!play) return;
  play.textContent = audio.paused ? '▶' : 'Ⅱ';
  play.setAttribute('aria-label', audio.paused ? 'Воспроизвести' : 'Пауза');
  play.setAttribute('aria-pressed', String(!audio.paused));
  const seek = screen.querySelector('#seek');
  const durationKnown = Number.isFinite(audio.duration) && audio.duration > 0;
  seek.disabled = !durationKnown;
  seek.max = durationKnown ? audio.duration : 1;
  seek.value = audio.currentTime;
  seek.setAttribute('aria-valuetext', time(audio.currentTime));
  screen.querySelector('#elapsed').textContent = time(audio.currentTime);
  screen.querySelector('#duration').textContent = time(audio.duration);
  const error = screen.querySelector('#audio-error');
  error.textContent = playingError;
  error.hidden = !playingError;
}


const formatLabels = { message: 'Сообщение', announcement: 'Объявление', situation: 'Бытовая ситуация', story: 'История по частям' };

const phraseCards = [
  ['take away', 'с собой', 'We bought two coffees to take away.', 'quiet-table'],
  ['swap shifts', 'поменяться сменами', 'Thanks for offering to swap shifts with me.', 'swap-shift'],
  ['put aside', 'отложить, придержать', 'Imani asked the shop to put the part aside until four.', 'repair-cafe-visit'],
  ['sign up', 'записаться', 'They signed up for a repair café at their local library.', 'repair-cafe-visit'],
];

function moduleLink(title, detail, action, shape, variant = '') {
  return `<button class="module-link ${variant}" type="button" data-action="${action}">
    <span class="module-icon">${icon(shape)}</span>
    <span><strong>${title}</strong><small>${detail}</small></span>${icon('chevron')}
  </button>`;
}

function lessonLink(id) {
  const entry = lessons.find(item => item.id === id);
  return `<button class="text-link" type="button" data-lesson="${id}">
    <span lang="en">${escapeHtml(entry.title)}</span>${icon('arrow')}
  </button>`;
}

function materialsMarkup() {
  const examples = phraseCards.map(([phrase, translation, example, id]) => `<details class="word-card">
    <summary lang="en">${escapeHtml(phrase)}</summary>
    <p>${escapeHtml(translation)}</p><p lang="en">${escapeHtml(example)}</p>${lessonLink(id)}
  </details>`).join('');
  return `<h1>Материалы</h1>
    <div class="editorial-stack">
      <article class="editorial-card editorial-cover editorial-dark">
        <p class="editorial-rubric">Новые уроки · B1</p>
        <h2 lang="en">A Visit to the Repair Café</h2>
        <p>Шесть частей о том, как волонтёры помогли починить старую лампу.</p>
        ${lessonLink('repair-cafe-visit')}
      </article>
      <article class="editorial-card">
        <p class="editorial-rubric">Короткий гид</p><h2>Как слушать в два прохода</h2>
        <ol><li>Сначала определи, кто говорит и о чём.</li>
          <li>Включи запись ещё раз и проверь детали, которые нужны для ответа.</li>
          <li>Сверь ответы и прочитай транскрипт. Переслушай фразу, которую было трудно разобрать.</li></ol>
        ${lessonLink('blue-bag')}
      </article>
      <article class="editorial-card">
        <p class="editorial-rubric">Лексика · A2–B1</p><h2>Фразы из записей</h2>
        <p>Нажми на фразу, чтобы увидеть перевод и пример из урока.</p>
        <div class="word-grid">${examples}</div>
      </article>
      <article class="editorial-card editorial-digest">
        <p class="editorial-rubric">Подборка</p><h2>Три урока для практики</h2>
        <div class="digest-items">
          <div><small>A1 · Заказ</small>${lessonLink('cafe-order')}</div>
          <div><small>A2 · Объявление</small>${lessonLink('film-change')}</div>
          <div><small>B1 · История</small>${lessonLink('repair-cafe-visit')}</div>
        </div>
      </article>
      <article class="editorial-card editorial-dark">
        <p class="editorial-rubric">Практика вслух</p><h2>Перескажи одну часть</h2>
        <p>Ответь вслух в двух фразах.</p>
        <p lang="en">What happened? What did the speaker do next?</p>
        ${lessonLink('rainy-picnic-story')}
      </article>
    </div>`;
}

function levelCards() {
  return Object.entries(levels).map(([id, info]) =>
    row(id, info.description, `data-level="${id}"`, id),
  ).join('');
}

function formatOf(entry) {
  return entry.parts ? 'story' : entry.format ?? 'situation';
}

function countLabel(count) {
  return count === 1 ? 'тренировка' : count >= 2 && count <= 4 ? 'тренировки' : 'тренировок';
}

function formatMarkup() {
  const format = selectedFormat;
  const groups = format ? [[format, formatLabels[format]]] : Object.entries(formatLabels);
  return `<h1>Форматы</h1><p class="lead">Выбери тип записи</p>
    <div class="format-switch" aria-label="Тип записи">
      <button type="button" data-format="" aria-pressed="${!format}">Все</button>
      ${Object.entries(formatLabels).map(([id, label]) => `<button type="button" data-format="${id}" aria-pressed="${format === id}">${label}</button>`).join('')}
    </div>
    ${groups.map(([id, label]) => {
      const entries = lessons.filter(entry => formatOf(entry) === id);
      return `<section class="format-group"><h2 class="section-head">${label}</h2><div class="stack">
        ${entries.map(entry => `<button class="row" type="button" data-lesson="${entry.id}">
          <span class="thumb">${cover(entry)}</span><span class="row-label"><strong lang="en">${escapeHtml(entry.title)}</strong>
          <small>${levelOf(entry.id)} · ${entry.parts ? entry.parts.length + ' частей' : escapeHtml(entry.description)}</small></span>${icon('chevron')}</button>`).join('')}
      </div></section>`;
    }).join('')}`;
}

function introMarkup() {
  return `<section class="entry-cover">
    <div class="entry-brand"><strong>Ralina</strong><span>English</span></div>
    <div class="entry-copy">
      <h1 class="entry-title" lang="en">English<br>Listening <em>with Ralina</em></h1>
      <p>Короткие записи и истории на английском. Слушай, отвечай на вопросы и отслеживай прогресс на уровнях A1, A2 и B1.</p>
      <button class="entry-start" type="button" data-action="begin">Начать тренировку ${icon('arrow')}</button>
    </div>
  </section>`;
}

function homeMarkup() {
  const resume = resumeStory();
  const story = lessons.find(entry => entry.id === resume?.id);
  const isComplete = entry => Object.hasOwn(progress.best, entry.id);
  const featured = story ?? lessons.find(entry => !isComplete(entry)) ?? lessons[0];
  const featuredLevel = levelOf(featured.id);
  const complete = lessons.filter(isComplete).length;
  const percent = Math.round(100 * complete / lessons.length);
  const detail = story
    ? `B1 · Часть ${resume.index + 1} из ${story.parts.length}`
    : `${featuredLevel} · ${complete === 0 ? 'Первый урок' : complete < lessons.length ? 'Следующий урок' : 'Повторение'}`;
  return `<h1 class="home-title">Аудирование</h1>
    <div class="progress-card">
      <span class="completion-ring" style="--completion:${percent}%" aria-hidden="true"><span>${percent}%</span></span>
      <span><strong>Твой прогресс</strong><small>Пройдено ${complete} из ${lessons.length} уроков</small></span>
    </div>
    <h2 class="section-head">Текущий урок</h2>
    <button class="hero" type="button" data-action="${story ? 'resume' : 'featured'}" data-feature="${featured.id}" data-feature-level="${featuredLevel}">
      <span class="hero-copy">
        <small>${detail}</small>
        <strong lang="en">${escapeHtml(featured.title)}</strong>
        <span>${story ? 'Продолжить' : 'Начать урок'}</span>
      </span>
      <span class="hero-arrow" aria-hidden="true">→</span>
    </button>
    <button class="row daily-row" type="button" data-action="daily"><span class="row-label"><strong>Задание дня</strong><small lang="en">${escapeHtml(lessons.find(entry => entry.id === dailyId()).title)}</small></span>${icon('chevron')}</button>
    <h2 class="section-head">Выбери уровень</h2>
    <div class="stack level-list">${levelCards()}</div>
    <h2 class="section-head">Модули</h2>
    <div class="module-grid">${moduleLink('Форматы', 'Сообщения, ситуации и истории', 'formats', 'headphones')}
      ${moduleLink('Материалы', 'Гиды, фразы и подборки', 'materials', 'book', 'module-wine')}</div>`;
}

function catalogMarkup() {
  const entries = catalog[level].map(id => lessons.find(entry => entry.id === id));
  const [first, ...others] = entries;
  const entryText = entry => {
    const resume = resumeStory();
    const description = resume?.id === entry.id
      ? `Продолжить с части ${resume.index + 1} из ${entry.parts.length}`
      : entry.parts ? `${entry.description} · ${entry.parts.length} частей` : entry.description;
    return `<span class="row-label"><strong lang="en">${escapeHtml(entry.title)}</strong>
      <small>${escapeHtml(description)} · ${formatLabels[formatOf(entry)]}</small></span><span class="arrow" aria-hidden="true">›</span>`;
  };
  return `<p class="kicker">${level} · ${entries.length} ${countLabel(entries.length)}</p>
    <h1>${levels[level].label}</h1><p class="lead">${levels[level].description}</p>
    <button class="catalog-feature" type="button" data-lesson="${first.id}">
      ${cover(first)}<span class="row">${entryText(first)}</span>
    </button>
    <div class="stack">${others.map(entry => `<button class="row" type="button" data-lesson="${entry.id}">
      <span class="thumb">${cover(entry)}</span>${entryText(entry)}</button>`).join('')}</div>`;
}

function partHeading() {
  const count = lesson.parts?.length;
  return `<p class="kicker">Аудирование · ${level}${count ? ` · Часть ${partIndex + 1} из ${count}` : ''}</p>
    <h1 class="lesson-title" lang="en">${escapeHtml(lesson.title)}</h1>
    ${count ? `<div class="segments" aria-hidden="true">${Array.from({ length: count }, (_, n) =>
      `<span class="${n <= partIndex ? 'covered' : ''}"></span>`,
    ).join('')}</div>` : ''}`;
}

function questionsMarkup() {
  const items = currentPart().questions.map((question, index) => `<fieldset class="question">
    <legend><span class="question-type">${escapeHtml(question.type ?? 'Понимание')}</span><span lang="en">${index + 1}. ${escapeHtml(question.text)}</span></legend>
    ${question.options.map((option, value) => `<label class="choice">
      <input type="radio" name="q${index}" value="${value}" ${picks[index] === value ? 'checked' : ''}>
      <span lang="en">${escapeHtml(option)}</span></label>`).join('')}
  </fieldset>`).join('');
  return `<h2 class="question-title" tabindex="-1">Вопросы к записи</h2><p class="lead">Ответы можно менять до проверки.</p>
    <form id="answers"><div class="stack">${items}</div><div class="actions answer-actions">
    <p class="answer-count" aria-live="polite"></p><button class="primary" type="submit" disabled>Проверить</button></div></form>`;
}

function reviewMarkup() {
  const part = currentPart();
  const items = part.questions.map((question, index) => {
    const correct = picks[index] === question.answer;
    return `<article class="feedback ${correct ? 'good' : ''}">
      <strong><span aria-hidden="true">${correct ? '✓' : '×'}</span> ${index + 1}. ${correct ? 'Верно' : 'Пока неверно'}</strong>
      <p lang="en">${escapeHtml(question.text)}</p>
      ${correct ? '' : `<p>Твой ответ: <span lang="en">${escapeHtml(question.options[picks[index]])}</span></p>`}
      <p>Правильный ответ: <span lang="en">${escapeHtml(question.options[question.answer])}</span></p>
      <p>${escapeHtml(question.explanation)}</p></article>`;
  }).join('');
  return `<h2 tabindex="-1">Результат · ${score} из ${part.questions.length}</h2>
    <div class="stack" style="margin-top: 12px">${items}<details><summary>Транскрипт</summary>
    <p lang="en">${escapeHtml(part.transcript)}</p></details></div>
    <div class="actions">${button(lesson.parts && partIndex + 1 < lesson.parts.length
      ? 'Следующая часть' : 'Завершить тренировку', 'next')}</div>`;
}

function render(focus = true) {
  const atEntry = page === 'intro' || page === 'home';
  back.hidden = atEntry;
  if (atEntry) telegram?.BackButton?.hide();
  else telegram?.BackButton?.show();
  document.querySelector('.shell').dataset.page = page;
  const active = { home: 'home', levels: 'levels', search: 'levels', catalog: 'levels', overview: 'levels', materials: 'levels', formats: 'levels', questions: 'practice', review: 'practice', done: 'practice', progress: 'progress' }[page];
  for (const tab of document.querySelectorAll('.bottom-nav button')) {
    if (tab.dataset.nav === active) tab.setAttribute('aria-current', 'page');
    else tab.removeAttribute('aria-current');
  }
  switch (page) {
    case 'intro': screen.innerHTML = introMarkup(); break;
    case 'home': screen.innerHTML = homeMarkup(); break;
    case 'catalog': screen.innerHTML = catalogMarkup(); break;
    case 'overview': screen.innerHTML = overviewMarkup(); break;
    case 'formats': screen.innerHTML = formatMarkup(); break;
    case 'materials': screen.innerHTML = materialsMarkup(); break;
    case 'search':
      screen.innerHTML = '<h1>Уроки</h1><label class="search-field">' + icon('search') + '<input id="lesson-search" type="search" placeholder="Название или уровень" aria-label="Поиск уроков"></label><div class="stack" id="search-results">' + matchingLessons() + '</div>';
      break;
    case 'levels':
      screen.innerHTML = '<h1>Уроки</h1><div class="stack level-picker">' + levelCards() + '</div><h2 class="section-head">Модули</h2><div class="module-grid">' +
        moduleLink('Форматы', 'Выбрать тип записи', 'formats', 'headphones') +
        moduleLink('Материалы', 'Лексика и учебные подборки', 'materials', 'book', 'module-wine') + '</div>';
      break;
    case 'progress': screen.innerHTML = progressMarkup(); break;
    case 'questions':
      screen.innerHTML = partHeading() + `<div class="audio-card">${cover(lesson)}${player()}</div>` + questionsMarkup();
      break;

    case 'review': screen.innerHTML = partHeading() + player() + reviewMarkup(); break;
    case 'done':
      screen.innerHTML = `<section class="done"><h1>Тренировка завершена</h1><div class="mascot" aria-hidden="true"></div>
        <div class="finish-stat"><strong>${roundScores.reduce((total, value) => total + value, 0)} из ${(lesson.parts ?? [lesson]).reduce((total, part) => total + part.questions.length, 0)}</strong><span>Верных ответов</span></div>
        <div class="actions">${button('К тренировкам', 'catalog')}</div></section>`;
      break;
  }
  syncPlayer();
  if (page === 'questions') enableCheck();
  if (focus) {
    window.scrollTo(0, 0);
    const heading = screen.querySelector('h2[tabindex], h1');
    heading?.setAttribute('tabindex', '-1');
    heading?.focus({ preventScroll: true });
  }
}

function enableCheck() {
  const answered = Object.keys(picks).length;
  const total = currentPart().questions.length;
  screen.querySelector('[type="submit"]').disabled = answered !== total;
  screen.querySelector('.answer-count').textContent = `Ответы: ${answered} из ${total}`;
}

function go(target) {
  if (!['questions', 'review'].includes(target)) audio.pause();
  page = target;
  render();
}

function loadPart(index, target = 'overview') {
  partIndex = index;
  picks = {};
  roundChecked = false;
  playingError = '';
  audio.src = `assets/audio/${currentPart().audio ?? lesson.id}.mp3`;
  go(target);
}

function openLesson(id, daily = false, target = 'overview') {
  const entry = lessons.find(item => item.id === id);
  if (!entry) return;
  progress = loadProgress(progress);
  lesson = entry;
  level = levelOf(id);
  progress.level = level;
  const saved = savedStory(entry);
  roundScores = saved ? [...saved.scores] : [];
  dailyDate = daily ? todayKey() : saved?.day ?? null;
  if (entry.parts) {
    progress.activeStory = id;
    progress.stories[id] ??= { scores: [], day: dailyDate };
  }
  save();
  loadPart(roundScores.length, target);
}

back.addEventListener('click', () => {
  const previous = { levels: 'home', search: 'levels', progress: 'home', materials: 'levels', formats: 'levels', catalog: 'levels', overview: 'catalog', questions: 'overview', review: 'catalog', done: 'catalog' };
  if (previous[page]) go(previous[page]);
});
document.querySelector('#home').addEventListener('click', () => go('home'));

screen.addEventListener('click', async event => {
  const control = event.target.closest('button');
  if (!control) return;
  if (Object.hasOwn(control.dataset, 'format')) {
    selectedFormat = control.dataset.format;
    render(false);
    screen.querySelector('.format-switch button[aria-pressed="true"]').focus({ preventScroll: true });
    return;
  }
  if (control.dataset.level) {
    level = control.dataset.level;
    progress = loadProgress(progress);
    progress.level = level;
    save();
    go('catalog');
  }
  if (control.dataset.lesson) {
    level = levelOf(control.dataset.lesson);
    openLesson(control.dataset.lesson);
  }
  switch (control.dataset.action) {
    case 'play':
      if (audio.paused) {
        try {
          if (audio.error) audio.load();
          await audio.play();
          playingError = '';
        } catch (error) {
          if (error.name !== 'AbortError') playingError = 'Не удалось воспроизвести. Попробуй ещё раз.';
        }
        syncPlayer();
      } else {
        audio.pause();
      }
      break;
    case 'begin':
      progress = loadProgress(progress);
      progress.introSeen = true;
      save();
      go('home');
      break;
    case 'catalog': go('catalog'); break;
    case 'materials': go('materials'); break;
    case 'formats': go('formats'); break;
    case 'practice': startPractice(); break;
    case 'open-questions':
      startPractice();
      screen.querySelector('.question-title')?.scrollIntoView();
      screen.querySelector('.question-title')?.focus({ preventScroll: true });
      break;
    case 'featured': level = control.dataset.featureLevel; openLesson(control.dataset.feature); break;
    case 'resume': openLesson(resumeStory()?.id); break;
    case 'daily': openLesson(dailyId(), true); break;
    case 'next':
      if (lesson.parts && partIndex + 1 < lesson.parts.length) {
        loadPart(partIndex + 1, 'questions');
      } else {
        go('done');
      }
      break;
  }
});

screen.addEventListener('input', event => {
  if (event.target.id === 'lesson-search') {
    document.querySelector('#search-results').innerHTML = matchingLessons(event.target.value);
  }
  if (event.target.id === 'seek' && Number.isFinite(audio.duration)) {
    audio.currentTime = Number(event.target.value);
  }
  if (page === 'questions' && event.target.type === 'radio') {
    picks[Number(event.target.name.slice(1))] = Number(event.target.value);
    enableCheck();
  }
});

screen.addEventListener('submit', event => {
  if (event.target.id !== 'answers' || roundChecked) return;
  event.preventDefault();
  const questions = currentPart().questions;
  if (Object.keys(picks).length !== questions.length) return;
  roundChecked = true;
  score = questions.filter((question, index) => question.answer === picks[index]).length;
  progress = loadProgress(progress);
  const completed = !lesson.parts || partIndex + 1 === lesson.parts.length;
  roundScores[partIndex] = score;
  if (lesson.parts && !completed) {
    const latest = savedStory(lesson);
    if (!latest || latest.scores.length <= roundScores.length) {
      progress.stories[lesson.id] = { scores: [...roundScores], day: dailyDate };
    }
    progress.activeStory = lesson.id;
  }
  if (completed) {
    const total = roundScores.reduce((sum, item) => sum + item, 0);
    progress.best[lesson.id] = Math.max(progress.best[lesson.id] ?? 0, total);
    if (lesson.parts) delete progress.stories[lesson.id];
    const today = todayKey();
    if (!progress.days.includes(today)) progress.days.push(today);
    if (dailyDate === today) {
      const completedToday = (progress.daily[today] ??= []);
      if (!completedToday.includes(lesson.id)) completedToday.push(lesson.id);
    }
  }
  save();
  audio.pause();
  go('review');
});

for (const name of ['loadedmetadata', 'durationchange', 'timeupdate', 'play', 'pause', 'ended', 'emptied']) {
  audio.addEventListener(name, syncPlayer);
}
audio.addEventListener('error', () => {
  playingError = 'Не удалось загрузить запись. Нажми воспроизведение, чтобы повторить.';
  syncPlayer();
});
document.querySelector('#menu').innerHTML = icon('menu');
document.querySelector('#menu').addEventListener('click', () => go('levels'));
document.querySelector('#search').innerHTML = icon('search');
document.querySelector('#search').addEventListener('click', () => {
  go('search');
  document.querySelector('#lesson-search').focus();
});
const tabs = [
  ['home', 'home', 'Главная'],
  ['levels', 'book', 'Уроки'],
  ['practice', 'headphones', 'Практика'],
  ['progress', 'layers', 'Прогресс'],
];
const nav = document.querySelector('.bottom-nav');
nav.innerHTML = tabs.map(([id, shape, label]) => '<button type="button" data-nav="' + id + '">' + icon(shape) + '<span>' + label + '</span></button>').join('');
nav.addEventListener('click', event => {
  const tab = event.target.closest('button');
  if (!tab) return;
  if (tab.dataset.nav === 'practice') {
    if (page !== 'review' && page !== 'done') startPractice();
  } else go(tab.dataset.nav);
});
function connectTelegram() {
  const webApp = window.Telegram?.WebApp;
  if (!webApp || telegram) return;
  telegram = webApp;
  telegram.BackButton?.onClick(() => back.click());
  if (page !== 'home' && page !== 'intro') telegram.BackButton?.show();
  telegram.ready();
  telegram.expand();
}
document.querySelector('#telegram-sdk').addEventListener('load', connectTelegram, { once: true });
window.addEventListener('storage', event => {
  if (event.key !== storageKey) return;
  progress = loadProgress(progress);
  if (['home', 'progress', 'catalog'].includes(page)) render(false);
});
render(false);
connectTelegram();
