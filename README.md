# 🧠 CodeMind Academy

> Learn to **think** like a software engineer — not just type code.

CodeMind Academy is a modern, gamified educational platform that teaches **Python** and **JavaScript**
to beginners through immersive, story-driven missions. Instead of memorizing syntax, players follow a
proven 7-step cycle that builds **real understanding**:

```
Problem  →  Thinking  →  Logic  →  Code
```

Built for students, self-taught devs, career switchers, and anyone who has ever felt stuck on
coding fundamentals.

---

## ✨ Features

### The 7-Step Learning Cycle
Every mission runs through seven deliberate stages:
1. 🎯 **Real-world Problem** — a realistic scenario (supermarket receipts, ATM withdrawals, fever detection…)
2. 💡 **Thinking Stage** — Socratic questions that build understanding before code
3. 🌿 **Decomposition** — break the problem into small, solvable pieces
4. ✨ **Prediction** — guess the output *before* running, training your mental model
5. 💻 **Coding** — write real code in a live editor
6. 🐛 **Debugging** — an AI mentor that asks guiding questions instead of giving answers
7. 🔄 **Reflection** — why does the solution work? Where else does it apply?

### Real Code Execution
- **JavaScript** runs in an isolated, sandboxed Web Worker (with infinite-loop timeout protection)
- **Python** runs via [Pyodide](https://pyodide.org) (compiled to WebAssembly, runs entirely in the browser)
- Live output console, syntax highlighting, and autocompletion (powered by CodeMirror)

### AI Mentor — "Coach Nova"
Never hands you the answer. It diagnoses errors by type and asks the questions that make you reason:
> *"Which condition is false?"* · *"Trace it step by step — where does the value first drift?"* ·
> *"What did you expect vs. what happened?"*

### Gamification
- XP, levels, coins, and **daily streaks**
- **8 unlockable badges**
- Progressive world unlocks
- A dynamic **leaderboard** that includes your live profile

### Game Worlds
| World | Concepts |
|-------|----------|
| 🛒 Supermarket | Variables · Arithmetic · Functions |
| 🏦 Banking | Conditionals · Logic |
| 🏥 Hospital | Booleans · Decision Making · Validation |
| 🏫 School | Loops · Lists · Data Processing |
| 🚀 Tech Startup | APIs · Objects · String Logic |
| 🌾 Smart Farming | Automation · Sensors · Thresholds |

### Training Arenas
- **Debugging Arena** — fix deliberately broken code
- **Prediction Arena** — predict program outputs to sharpen logic
- **Sandbox** — a free playground in either language

---

## 🛠️ Tech Stack

- **React 19** + **TypeScript**
- **Vite** (single-file production build)
- **Tailwind CSS v4**
- **React Router** (HashRouter)
- **Framer Motion** (animations)
- **CodeMirror** (in-browser code editor)
- **Pyodide** (Python in the browser via WebAssembly)

All progress is stored locally in the browser via `localStorage` — no backend required to play.

---

## 🚀 Getting Started

```bash
# 1. Clone the repo
git clone https://github.com/ndagirenairah/CODING-HUB-.git
cd CODING-HUB-

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev

# 4. Build for production
npm run build
```

The production build outputs a single self-contained `dist/index.html` that you can host anywhere
(GitHub Pages, Netlify, Vercel, or even open directly).

> 💡 On first run of any Python mission, the browser downloads Pyodide once (~several MB).
> JavaScript missions run instantly.

---

## 📁 Project Structure

```
src/
├── components/      # Reusable UI (Layout, CodeLab, Onboarding, ui primitives)
├── context/         # GameContext — global player state & gamification
├── data/            # worlds, missions, arenas, badges, leaderboard
├── lib/             # codeRunner, mentor engine, storage, types
├── pages/           # Home, Dashboard, Worlds, Mission, Arena, Leaderboard, Profile
├── App.tsx          # Router
└── index.css        # Global theme & animations
```

---

## 🧭 Philosophy

Most platforms teach `Syntax → Memorization → Quiz` and hope understanding follows.
CodeMind flips it: you meet a real problem, reason about it, and let the code fall naturally
out of your logic. We reward **thinking, grit, and debugging effort** — not just correct answers.

---

## 📜 License

This project is shared for educational purposes. Feel free to fork, learn from, and adapt it.

---

Made with 💜 for learners who want to truly understand code.
