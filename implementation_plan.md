# French Flashcard Learning App for Kindergarten Kids

A fun, colorful, interactive web application that teaches French vocabulary to kindergarten children (ages 4–6) through animated flashcards with pictures, audio pronunciation, English meanings, and engaging mini-games.

---

## Proposed Changes

### Project Structure (New)

```
c:\Users\tarasing\.gemini\antigravity\scratch\Test\
├── index.html          ← Main app shell
├── style.css           ← All styling, animations, theme
└── app.js              ← App logic, data, interactions
```

All delivered as a **single-page vanilla HTML/CSS/JS app** — no build tool needed, runs directly in a browser.

---

### Core Vocabulary Data

#### [NEW] app.js — Vocabulary Dataset

Each word entry contains:
- `french` — the French word
- `english` — the English translation
- `emoji` — large emoji as visual representation
- `color` — background theme color for the card
- `pronunciation` — phonetic guide string (shown on card)
- `category` — grouping (Animals, Colors, Numbers, Food, Body Parts)

**Starting vocabulary (~40 words across 5 categories):**

| Category | French | English | Emoji |
|---|---|---|---|
| 🐾 Animals | chat | cat | 🐱 |
| 🐾 Animals | chien | dog | 🐶 |
| 🐾 Animals | oiseau | bird | 🐦 |
| 🐾 Animals | poisson | fish | 🐟 |
| 🐾 Animals | lapin | rabbit | 🐰 |
| 🐾 Animals | éléphant | elephant | 🐘 |
| 🐾 Animals | lion | lion | 🦁 |
| 🐾 Animals | grenouille | frog | 🐸 |
| 🎨 Colors | rouge | red | 🔴 |
| 🎨 Colors | bleu | blue | 🔵 |
| 🎨 Colors | jaune | yellow | 🟡 |
| 🎨 Colors | vert | green | 🟢 |
| 🎨 Colors | violet | purple | 🟣 |
| 🎨 Colors | orange | orange | 🟠 |
| 🔢 Numbers | un | one | 1️⃣ |
| 🔢 Numbers | deux | two | 2️⃣ |
| 🔢 Numbers | trois | three | 3️⃣ |
| 🔢 Numbers | quatre | four | 4️⃣ |
| 🔢 Numbers | cinq | five | 5️⃣ |
| 🍎 Food | pomme | apple | 🍎 |
| 🍎 Food | banane | banana | 🍌 |
| 🍎 Food | lait | milk | 🥛 |
| 🍎 Food | pain | bread | 🍞 |
| 🍎 Food | gâteau | cake | 🎂 |
| 🍎 Food | fromage | cheese | 🧀 |
| 🧍 Body | tête | head | 🧠 |
| 🧍 Body | main | hand | 🤚 |
| 🧍 Body | pied | foot | 🦶 |
| 🧍 Body | nez | nose | 👃 |
| 🧍 Body | yeux | eyes | 👀 |

---

### UI & Features

#### [NEW] index.html — App Shell

- Meta viewport for tablet/mobile support
- Google Fonts: **Nunito** (rounded, child-friendly)
- Link to `style.css` and `app.js`
- Structure:
  - `<header>` — App title, mascot emoji (🦊), current category label
  - `<nav>` — Category tabs (Animals, Colors, Numbers, Food, Body Parts)
  - `<main>` — Card area + navigation arrows + mode switcher
  - `<footer>` — Progress stars display

#### [NEW] style.css — Design System

- **Color palette**: Bright, saturated pastels per category; white card faces
- **Fonts**: Nunito (Google Fonts)
- **Card flip**: CSS 3D transform perspective flip on click (`rotateY(180deg)`)
- **Animations**:
  - Card entrance: `slideInUp` keyframe
  - Correct answer: `bounceIn` + confetti burst
  - Wrong answer: `shake` keyframe + red flash
  - Star collection: `sparkle` keyframe
- **Layout**: Centered card with large emoji (12rem), word text (3rem bold), phonetic subtitle
- **Responsive**: Works on 768px+ tablets (primary audience: classroom tablets)

#### [NEW] app.js — Application Logic

**Modes:**
1. **📖 Learn Mode** (default)
   - Swipeable/clickable flashcards
   - Front face: Big emoji + French word + phonetic pronunciation + 🔊 button
   - Back face (on click/flip): English meaning + sentence "A [emoji] is a [english]!"
   - Left/Right arrow navigation between cards

2. **🎮 Quiz Mode**
   - Shows emoji + question "What is this in French?"
   - 4 multiple-choice buttons (1 correct + 3 random from same category)
   - Tap to answer → immediate animated feedback
   - Score tracker at top

3. **🧩 Match Mode** (bonus)
   - 6 emoji cards + 6 French word cards laid face-up in a grid
   - Tap one emoji + one word to match
   - Matched pairs flip with celebration animation

**Audio Pronunciation:**
- Uses **Web Speech API** (`SpeechSynthesis`)
- Language set to `fr-FR`
- Fires on 🔊 button click AND auto-plays when a new card appears in Learn Mode
- Fallback: Show phonetic text if speech not supported

**Progress System:**
- Stars (⭐) earned per category upon completing a round of cards or quiz
- `localStorage` used to persist progress across sessions
- Category nav tabs show earned stars below them

---

## Verification Plan

### Browser Testing (via browser subagent)

1. **Open app**: Navigate to `index.html` in browser, confirm app loads with mascot, title, category tabs
2. **Learn Mode**: Click through all Animals cards — verify emoji shows, French + phonetic text visible, flip reveals English
3. **Audio**: Click 🔊 button — verify pronunciation fires (check no console errors)
4. **Category switching**: Click each category tab — verify cards update to correct category
5. **Quiz Mode**: Switch to quiz — verify 4 choices appear, correct answer gives celebratory animation, wrong gives shake
6. **Match Mode**: Verify 6 pairs appear, tap matching emoji+word completes the pair
7. **Progress**: Complete a category, verify star appears under tab; refresh page, verify star persists

### Manual Verification (for user)
- Open `c:\Users\tarasing\.gemini\antigravity\scratch\Test\index.html` in any modern browser (Chrome recommended)
- Test on a tablet or use Chrome DevTools device emulation (iPad size)
- Click the 🔊 speaker button and listen to French pronunciation
- Play through the quiz and match modes to confirm interactivity feels engaging for a child

