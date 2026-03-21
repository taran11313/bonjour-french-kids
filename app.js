/* ===================================================
   FRENCH FLASHCARD APP — APPLICATION LOGIC
   =================================================== */

'use strict';

// ===================================================
// 1. VOCABULARY DATA
// ===================================================
const VOCAB = {
  animals: [
    { french: 'chat', phonetic: '/sha/', english: 'cat', emoji: '🐱' },
    { french: 'chien', phonetic: '/shee-en/', english: 'dog', emoji: '🐶' },
    { french: 'oiseau', phonetic: '/wah-zo/', english: 'bird', emoji: '🐦' },
    { french: 'poisson', phonetic: '/pwah-son/', english: 'fish', emoji: '🐟' },
    { french: 'lapin', phonetic: '/la-pan/', english: 'rabbit', emoji: '🐰' },
    { french: 'éléphant', phonetic: '/ay-lay-fon/', english: 'elephant', emoji: '🐘' },
    { french: 'lion', phonetic: '/lee-on/', english: 'lion', emoji: '🦁' },
    { french: 'grenouille', phonetic: '/gruh-noo-ee/', english: 'frog', emoji: '🐸' },
  ],
  colors: [
    { french: 'rouge', phonetic: '/rooj/', english: 'red', emoji: '🔴' },
    { french: 'bleu', phonetic: '/bluh/', english: 'blue', emoji: '🔵' },
    { french: 'jaune', phonetic: '/zhohn/', english: 'yellow', emoji: '🟡' },
    { french: 'vert', phonetic: '/vair/', english: 'green', emoji: '🟢' },
    { french: 'violet', phonetic: '/vee-o-lay/', english: 'purple', emoji: '🟣' },
    { french: 'orange', phonetic: '/o-ronj/', english: 'orange', emoji: '🟠' },
    { french: 'rose', phonetic: '/rohz/', english: 'pink', emoji: '🩷' },
    { french: 'blanc', phonetic: '/blon/', english: 'white', emoji: '⬜' },
  ],
  numbers: [
    { french: 'un', phonetic: '/un/', english: 'one', emoji: '1️⃣' },
    { french: 'deux', phonetic: '/duh/', english: 'two', emoji: '2️⃣' },
    { french: 'trois', phonetic: '/twah/', english: 'three', emoji: '3️⃣' },
    { french: 'quatre', phonetic: '/kat-ruh/', english: 'four', emoji: '4️⃣' },
    { french: 'cinq', phonetic: '/sank/', english: 'five', emoji: '5️⃣' },
    { french: 'six', phonetic: '/sees/', english: 'six', emoji: '6️⃣' },
    { french: 'sept', phonetic: '/set/', english: 'seven', emoji: '7️⃣' },
    { french: 'huit', phonetic: '/weet/', english: 'eight', emoji: '8️⃣' },
  ],
  food: [
    { french: 'pomme', phonetic: '/pom/', english: 'apple', emoji: '🍎' },
    { french: 'banane', phonetic: '/ba-nan/', english: 'banana', emoji: '🍌' },
    { french: 'lait', phonetic: '/lay/', english: 'milk', emoji: '🥛' },
    { french: 'pain', phonetic: '/pan/', english: 'bread', emoji: '🍞' },
    { french: 'gâteau', phonetic: '/gah-toh/', english: 'cake', emoji: '🎂' },
    { french: 'fromage', phonetic: '/fro-mazh/', english: 'cheese', emoji: '🧀' },
    { french: 'fraise', phonetic: '/frez/', english: 'strawberry', emoji: '🍓' },
    { french: 'carotte', phonetic: '/ka-rot/', english: 'carrot', emoji: '🥕' },
  ],
  body: [
    { french: 'tête', phonetic: '/tet/', english: 'head', emoji: '👤', image: 'images/tete.png' },
    { french: 'main', phonetic: '/man/', english: 'hand', emoji: '🤚' },
    { french: 'pied', phonetic: '/pyay/', english: 'foot', emoji: '🦶' },
    { french: 'nez', phonetic: '/nay/', english: 'nose', emoji: '👃' },
    { french: 'yeux', phonetic: '/zy-euh/', english: 'eyes', emoji: '👀' },
    { french: 'bouche', phonetic: '/boosh/', english: 'mouth', emoji: '👄' },
    { french: 'oreille', phonetic: '/o-ray/', english: 'ear', emoji: '👂' },
    { french: 'cœur', phonetic: '/kur/', english: 'heart', emoji: '❤️' },
  ],
};

const CATEGORY_COLORS = {
  animals: '#FF6B6B', colors: '#A78BFA', numbers: '#34D399',
  food: '#FBBF24', body: '#60A5FA'
};

// ===================================================
// 2. STATE
// ===================================================
const state = {
  category: 'animals',
  mode: 'learn',
  cardIndex: 0,
  isFlipped: false,
  score: 0,
  progress: JSON.parse(localStorage.getItem('frenchProgress') || '{}'),

  // quiz state
  quizIndex: 0,
  quizCorrect: 0,
  quizAnswered: false,
  quizWords: [],

  // match state
  matchSelected: null,
  matchCount: 0,
  matchWords: [],
};

// ===================================================
// 3. DOM REFS
// ===================================================
const $ = id => document.getElementById(id);

const dom = {
  confetti: $('confetti-container'),
  scoreDisplay: $('score-display'),

  // Learn
  learnSection: $('learn-section'),
  cardCounter: $('card-counter'),
  flashcard: $('flashcard'),
  cardEmoji: $('card-emoji'),
  cardFrench: $('card-french'),
  cardPhonetic: $('card-phonetic'),
  cardEmojiBack: $('card-emoji-back'),
  cardEnglish: $('card-english'),
  cardSentence: $('card-sentence'),
  speakBtn: $('speak-btn'),
  speakBtnBack: $('speak-btn-back'),
  prevBtn: $('prev-btn'),
  nextBtn: $('next-btn'),
  cardDots: $('card-dots'),

  // Quiz
  quizSection: $('quiz-section'),
  quizBarFill: $('quiz-bar-fill'),
  quizCount: $('quiz-count'),
  quizEmoji: $('quiz-emoji'),
  quizQuestion: $('quiz-question'),
  quizSpeakBtn: $('quiz-speak-btn'),
  quizChoices: $('quiz-choices'),
  quizFeedback: $('quiz-feedback'),
  quizResult: $('quiz-result'),
  resultEmoji: $('result-emoji'),
  resultText: $('result-text'),
  resultScore: $('result-score'),
  playAgainBtn: $('play-again-btn'),

  // Match
  matchSection: $('match-section'),
  matchGrid: $('match-grid'),
  matchCount: $('match-count'),
  matchTotal: $('match-total'),
  matchComplete: $('match-complete'),
  matchAgainBtn: $('match-again-btn'),

  // Progress
  progressStars: $('progress-stars'),
};

// ===================================================
// 4. SPEECH
// ===================================================
function speak(text, lang = 'fr-FR') {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const utt = new SpeechSynthesisUtterance(text);
  utt.lang = lang;
  utt.rate = 0.85;
  utt.pitch = 1.1;
  window.speechSynthesis.speak(utt);
}

// ===================================================
// 5. CONFETTI
// ===================================================
const CONFETTI_COLORS = ['#FF6B6B', '#FBBF24', '#34D399', '#60A5FA', '#A78BFA', '#F472B6', '#FFF'];

function launchConfetti(count = 60) {
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const el = document.createElement('div');
      el.className = 'confetti-piece';
      el.style.cssText = `
        left: ${Math.random() * 100}%;
        background: ${CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)]};
        width: ${6 + Math.random() * 10}px;
        height: ${6 + Math.random() * 10}px;
        border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
        animation-duration: ${1.5 + Math.random() * 1.5}s;
        animation-delay: ${Math.random() * 0.5}s;
      `;
      dom.confetti.appendChild(el);
      setTimeout(() => el.remove(), 3000);
    }, i * 20);
  }
}

// ===================================================
// 6. SCORE
// ===================================================
function addScore(pts) {
  state.score += pts;
  dom.scoreDisplay.textContent = state.score;
  dom.scoreDisplay.style.transform = 'scale(1.4)';
  setTimeout(() => dom.scoreDisplay.style.transform = '', 300);
}

// ===================================================
// 7. PROGRESS / STARS
// ===================================================
function saveProgressStar(category) {
  if (!state.progress[category]) {
    state.progress[category] = 0;
  }
  state.progress[category] = Math.min(state.progress[category] + 1, 3);
  localStorage.setItem('frenchProgress', JSON.stringify(state.progress));
  renderProgressFooter();
  renderCategoryStars();
}

function renderCategoryStars() {
  Object.keys(VOCAB).forEach(cat => {
    const el = $(`stars-${cat}`);
    if (el) {
      const count = state.progress[cat] || 0;
      el.textContent = '⭐'.repeat(count);
    }
  });
}

function renderProgressFooter() {
  dom.progressStars.innerHTML = '';
  const cats = { animals: '🐾', colors: '🎨', numbers: '🔢', food: '🍎', body: '🧍' };
  let hasAny = false;
  Object.entries(cats).forEach(([cat, icon]) => {
    const count = state.progress[cat] || 0;
    if (count > 0) {
      hasAny = true;
      const span = document.createElement('span');
      span.className = 'progress-star-item';
      span.textContent = `${icon} ${'⭐'.repeat(count)}`;
      dom.progressStars.appendChild(span);
    }
  });
  if (!hasAny) {
    dom.progressStars.innerHTML = '<span style="color:#9CA3AF;font-size:0.9rem;font-weight:600;">Complete a category to earn stars! ⭐</span>';
  }
}

// ===================================================
// 7b. EMOJI OR IMAGE HELPER
// ===================================================
function setEmojiOrImage(el, word) {
  if (word.image) {
    el.innerHTML = `<img src="${word.image}" alt="${word.english}" style="width:100%;max-width:140px;height:auto;border-radius:12px;object-fit:contain;">`;
  } else {
    el.textContent = word.emoji;
  }
}

// ===================================================
// 8. LEARN MODE
// ===================================================
function getCurrentWords() {
  return VOCAB[state.category];
}

function renderLearnCard(animate = true) {
  const words = getCurrentWords();
  const word = words[state.cardIndex];

  // Reset flip state
  state.isFlipped = false;
  dom.flashcard.classList.remove('flipped');

  // Update front
  setEmojiOrImage(dom.cardEmoji, word);
  dom.cardFrench.textContent = word.french;
  dom.cardPhonetic.textContent = word.phonetic;

  // Update back
  setEmojiOrImage(dom.cardEmojiBack, word);
  dom.cardEnglish.textContent = word.english;
  dom.cardSentence.textContent = `"${word.french} means ${word.english}!"`;

  // Counter
  dom.cardCounter.textContent = `Card ${state.cardIndex + 1} of ${words.length}`;

  // Dots
  renderDots(words.length, state.cardIndex);

  // Card color accent based on category
  dom.flashcard.style.setProperty('--cat-color', CATEGORY_COLORS[state.category]);

  // Animate entrance
  if (animate) {
    const scene = dom.flashcard.parentElement;
    scene.style.animation = 'none';
    void scene.offsetWidth; // reflow
    scene.style.animation = 'slideInUp 0.35s ease';
  }

  // Auto-pronounce
  setTimeout(() => speak(word.french), 400);
}

function renderDots(total, active) {
  dom.cardDots.innerHTML = '';
  for (let i = 0; i < total; i++) {
    const dot = document.createElement('div');
    dot.className = 'dot' + (i === active ? ' active' : '');
    dom.cardDots.appendChild(dot);
  }
}

function flipCard() {
  state.isFlipped = !state.isFlipped;
  dom.flashcard.classList.toggle('flipped', state.isFlipped);
  if (state.isFlipped) {
    const word = getCurrentWords()[state.cardIndex];
    speak(word.french);
  }
}

function nextCard() {
  const words = getCurrentWords();
  if (state.cardIndex < words.length - 1) {
    state.cardIndex++;
  } else {
    // Completed all cards — award star
    saveProgressStar(state.category);
    addScore(20);
    launchConfetti(40);
    state.cardIndex = 0;
  }
  renderLearnCard();
}

function prevCard() {
  if (state.cardIndex > 0) {
    state.cardIndex--;
    renderLearnCard();
  }
}

// ===================================================
// 9. QUIZ MODE
// ===================================================
function initQuiz() {
  const words = [...getCurrentWords()];
  // Shuffle
  state.quizWords = words.sort(() => Math.random() - 0.5);
  state.quizIndex = 0;
  state.quizCorrect = 0;
  state.quizAnswered = false;

  dom.quizResult.classList.add('hidden');
  dom.quizChoices.classList.remove('hidden');
  dom.quizSpeakBtn.classList.remove('hidden');

  renderQuizQuestion();
}

function renderQuizQuestion() {
  const word = state.quizWords[state.quizIndex];
  const total = state.quizWords.length;

  // Progress bar
  dom.quizBarFill.style.width = `${(state.quizIndex / total) * 100}%`;
  dom.quizCount.textContent = `${state.quizIndex + 1} / ${total}`;

  // Question
  setEmojiOrImage(dom.quizEmoji, word);
  dom.quizQuestion.textContent = 'What is this in French?';
  state.quizAnswered = false;

  // Auto-pronounce the answer for learning reinforcement (delayed)
  // Choices: 1 correct + 3 random from same category
  const allWords = getCurrentWords();
  const wrong = allWords
    .filter(w => w.french !== word.french)
    .sort(() => Math.random() - 0.5)
    .slice(0, 3);

  const choices = [...wrong, word].sort(() => Math.random() - 0.5);

  dom.quizChoices.innerHTML = '';
  choices.forEach(choice => {
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    if (choice.image) {
      btn.innerHTML = `<img src="${choice.image}" alt="${choice.english}" style="height:1.2em;vertical-align:middle;border-radius:4px;"> ${choice.french}`;
    } else {
      btn.textContent = `${choice.emoji} ${choice.french}`;
    }
    btn.dataset.french = choice.french;
    btn.addEventListener('click', () => handleQuizAnswer(btn, choice.french, word.french));
    dom.quizChoices.appendChild(btn);
  });

  // Feedback hidden
  dom.quizFeedback.classList.add('hidden');
  dom.quizFeedback.className = 'quiz-feedback hidden';
}

function handleQuizAnswer(btn, chosen, correct) {
  if (state.quizAnswered) return;
  state.quizAnswered = true;

  // Disable all buttons
  dom.quizChoices.querySelectorAll('.choice-btn').forEach(b => b.disabled = true);

  const isCorrect = chosen === correct;

  if (isCorrect) {
    btn.classList.add('correct');
    state.quizCorrect++;
    addScore(10);
    showFeedback('🎉 Oui! Correct!', true);
    speak(correct);
    setTimeout(nextQuizQuestion, 1400);
  } else {
    btn.classList.add('wrong');
    // Highlight correct
    dom.quizChoices.querySelectorAll('.choice-btn').forEach(b => {
      if (b.dataset.french === correct) b.classList.add('correct');
    });
    showFeedback(`❌ Non! It is "${correct}"`, false);
    speak(correct);
    setTimeout(nextQuizQuestion, 2000);
  }
}

function showFeedback(msg, correct) {
  dom.quizFeedback.textContent = msg;
  dom.quizFeedback.className = `quiz-feedback ${correct ? 'correct-fb' : 'wrong-fb'}`;
}

function nextQuizQuestion() {
  state.quizIndex++;
  if (state.quizIndex >= state.quizWords.length) {
    showQuizResult();
  } else {
    renderQuizQuestion();
  }
}

function showQuizResult() {
  const total = state.quizWords.length;
  const score = state.quizCorrect;
  const pct = score / total;

  dom.quizChoices.classList.add('hidden');
  dom.quizSpeakBtn.classList.add('hidden');
  dom.quizFeedback.classList.add('hidden');
  dom.quizResult.classList.remove('hidden');

  if (pct >= 0.8) {
    dom.resultEmoji.textContent = '🏆';
    dom.resultText.textContent = 'Incroyable! Amazing!';
    launchConfetti(80);
    saveProgressStar(state.category);
    addScore(50);
  } else if (pct >= 0.5) {
    dom.resultEmoji.textContent = '⭐';
    dom.resultText.textContent = 'Bien! Well done!';
    launchConfetti(30);
    addScore(20);
  } else {
    dom.resultEmoji.textContent = '💪';
    dom.resultText.textContent = 'Keep practicing!';
  }

  dom.quizBarFill.style.width = '100%';
  dom.resultScore.textContent = `${score} / ${total} correct`;
}

// ===================================================
// 10. MATCH MODE
// ===================================================
function initMatch() {
  const words = [...getCurrentWords()].sort(() => Math.random() - 0.5).slice(0, 6);
  state.matchWords = words;
  state.matchSelected = null;
  state.matchCount = 0;

  dom.matchCount.textContent = '0';
  dom.matchTotal.textContent = words.length;
  dom.matchComplete.classList.add('hidden');
  dom.matchGrid.classList.remove('hidden');

  renderMatchGrid(words);
}

function renderMatchGrid(words) {
  // Build tiles: 6 emoji tiles + 6 word tiles, shuffled together
  const emojis = words.map((w, i) => ({ type: 'emoji', id: i, word: w }));
  const labels = words.map((w, i) => ({ type: 'label', id: i, word: w }));
  const all = [...emojis, ...labels].sort(() => Math.random() - 0.5);

  dom.matchGrid.innerHTML = '';
  all.forEach(tile => {
    const el = document.createElement('div');
    el.className = `match-tile ${tile.type === 'emoji' ? 'emoji-tile' : ''}`;
    if (tile.type === 'emoji' && tile.word.image) {
      el.innerHTML = `<img src="${tile.word.image}" alt="${tile.word.english}" style="width:48px;height:48px;object-fit:contain;border-radius:6px;">`;
    } else {
      el.textContent = tile.type === 'emoji' ? tile.word.emoji : tile.word.french;
    }
    el.dataset.id = tile.id;
    el.dataset.type = tile.type;
    el.setAttribute('role', 'button');
    el.setAttribute('tabindex', '0');
    el.setAttribute('aria-label', tile.type === 'emoji'
      ? `Emoji for ${tile.word.english}`
      : `French word: ${tile.word.french}`);
    el.addEventListener('click', () => handleMatchClick(el));
    el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') handleMatchClick(el); });
    dom.matchGrid.appendChild(el);
  });
}

function handleMatchClick(el) {
  if (el.classList.contains('matched') || el.classList.contains('selected')) return;

  if (!state.matchSelected) {
    // First selection
    state.matchSelected = el;
    el.classList.add('selected');
    // Speak word if it's a label tile
    if (el.dataset.type === 'label') {
      const word = state.matchWords[parseInt(el.dataset.id)];
      speak(word.french);
    }
  } else {
    // Second selection
    const first = state.matchSelected;
    const second = el;
    state.matchSelected = null;

    const sameId = first.dataset.id === second.dataset.id;
    const differentType = first.dataset.type !== second.dataset.type;

    if (sameId && differentType) {
      // Match!
      first.classList.remove('selected');
      first.classList.add('matched');
      second.classList.add('matched');
      state.matchCount++;
      dom.matchCount.textContent = state.matchCount;

      const word = state.matchWords[parseInt(first.dataset.id)];
      speak(word.french);
      addScore(15);

      if (state.matchCount >= state.matchWords.length) {
        setTimeout(showMatchComplete, 600);
      }
    } else {
      // No match
      first.classList.remove('selected');
      second.classList.add('wrong-flash');
      first.classList.add('wrong-flash');
      setTimeout(() => {
        first.classList.remove('wrong-flash');
        second.classList.remove('wrong-flash');
      }, 500);
    }
  }
}

function showMatchComplete() {
  dom.matchGrid.classList.add('hidden');
  dom.matchComplete.classList.remove('hidden');
  launchConfetti(60);
  saveProgressStar(state.category);
  addScore(30);
}

// ===================================================
// 11. NAVIGATION / MODE SWITCHING
// ===================================================
function switchCategory(category) {
  state.category = category;
  state.cardIndex = 0;
  state.isFlipped = false;

  // Update active button
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
  $(`cat-${category}`).classList.add('active');

  // Re-init current mode
  initCurrentMode();
}

function switchMode(mode) {
  state.mode = mode;
  state.cardIndex = 0;

  // Update active button
  document.querySelectorAll('.mode-btn').forEach(b => {
    b.classList.remove('active');
    b.setAttribute('aria-selected', 'false');
  });
  $(`mode-${mode}`).classList.add('active');
  $(`mode-${mode}`).setAttribute('aria-selected', 'true');

  // Show correct section
  dom.learnSection.classList.add('hidden');
  dom.quizSection.classList.add('hidden');
  dom.matchSection.classList.add('hidden');

  initCurrentMode();
}

function initCurrentMode() {
  if (state.mode === 'learn') {
    dom.learnSection.classList.remove('hidden');
    renderLearnCard();
  } else if (state.mode === 'quiz') {
    dom.quizSection.classList.remove('hidden');
    initQuiz();
  } else if (state.mode === 'match') {
    dom.matchSection.classList.remove('hidden');
    initMatch();
  }
}

// ===================================================
// 12. EVENT LISTENERS
// ===================================================
function setupEvents() {
  // Category tabs
  document.querySelectorAll('.cat-btn').forEach(btn => {
    btn.addEventListener('click', () => switchCategory(btn.dataset.category));
  });

  // Mode tabs
  document.querySelectorAll('.mode-btn').forEach(btn => {
    btn.addEventListener('click', () => switchMode(btn.dataset.mode));
  });

  // Card flip
  dom.flashcard.addEventListener('click', flipCard);
  dom.flashcard.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') flipCard();
  });

  // Speak buttons
  dom.speakBtn.addEventListener('click', e => {
    e.stopPropagation();
    speak(getCurrentWords()[state.cardIndex].french);
  });

  dom.speakBtnBack.addEventListener('click', e => {
    e.stopPropagation();
    speak(getCurrentWords()[state.cardIndex].french);
  });

  // Quiz speak
  dom.quizSpeakBtn.addEventListener('click', () => {
    speak(state.quizWords[state.quizIndex].french);
  });

  // Card navigation
  dom.prevBtn.addEventListener('click', prevCard);
  dom.nextBtn.addEventListener('click', nextCard);

  // Keyboard navigation for cards
  document.addEventListener('keydown', e => {
    if (state.mode !== 'learn') return;
    if (e.key === 'ArrowRight') nextCard();
    if (e.key === 'ArrowLeft') prevCard();
    if (e.key === ' ' || e.key === 'Enter') {
      if (document.activeElement !== dom.flashcard) return;
    }
  });

  // Quiz play again
  dom.playAgainBtn.addEventListener('click', initQuiz);

  // Match play again
  dom.matchAgainBtn.addEventListener('click', initMatch);

  // Touch/swipe support for cards
  let touchStartX = 0;
  dom.flashcard.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  dom.flashcard.addEventListener('touchend', e => {
    const delta = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(delta) > 50) {
      if (delta < 0) nextCard();
      else prevCard();
    } else {
      flipCard();
    }
  }, { passive: true });
}

// ===================================================
// 13. INIT
// ===================================================
function init() {
  setupEvents();
  renderCategoryStars();
  renderProgressFooter();
  renderLearnCard(false);
}

document.addEventListener('DOMContentLoaded', init);
