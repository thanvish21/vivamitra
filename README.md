# VivaMitra 🎙️

**Voice-first viva practice for C programming, in Telugu and English.**

VivaMitra helps first-year students prepare for C-programming viva exams the way vivas actually happen: out loud. Pick a topic, hear the examiner's question spoken to you, answer by voice in Telugu or English, and get instant feedback on which key points you covered and which you missed.

## What it does

- **Spoken questions** — the examiner asks viva questions aloud (Telugu + English) using browser speech synthesis.
- **Voice answers** — answer by speaking (Web Speech API, Telugu or English); the transcript is editable before you submit.
- **Instant evaluation** — your spoken answer is scored against the key points of a model answer; covered and missed points are shown as chips.
- **Session summary** — overall score, per-question breakdown, and weak topics to revise.
- **30 questions across 6 topics** — C basics, control flow, arrays & strings, pointers, functions & storage classes, structures/unions/files. A "Mixed Viva" mode draws from the whole bank.

## Run it

Requires Docker. From this folder:

```bash
docker compose up
```

Then open **http://localhost:3000** in Chrome or Edge (voice input needs a Chromium browser; typed answers work everywhere).

No API keys, accounts, or environment variables are needed — the app starts and works with zero configuration. If you want to change the port, copy `.env.example` to `.env` and set `PORT`.

### Without Docker

Any Node.js 18+ runtime works:

```bash
node server.js
```

## How it is built

- `server.js` — zero-dependency Node.js HTTP server: serves the app and the session API (topics, sessions, answer evaluation, summaries).
- `questions.js` — the viva question bank: 30 C-programming questions, each in Telugu and English, with a model answer and key-point groups (English + Telugu synonyms).
- `scoring.js` — keyword-coverage evaluation of the spoken transcript.
- `public/` — single-page frontend: topic picker, examiner view with mic, feedback, and summary. Voice recognition and speech synthesis run entirely in the browser via the Web Speech API.

## Quick smoke test

With the app running (`node server.js` or `docker compose up`):

```bash
# 1. Topics list responds (7 entries incl. Mixed Viva)
curl -s http://localhost:3000/api/topics | head -c 200

# 2. Start a 3-question pointers session, note the sessionId
curl -s -X POST http://localhost:3000/api/sessions \
  -H 'Content-Type: application/json' \
  -d '{"topicId":"pointers","count":3}'

# 3. Read the first question
curl -s http://localhost:3000/api/sessions/<sessionId>/question

# 4. Answer it; expect a verdict, covered/missed key points, model answer
curl -s -X POST http://localhost:3000/api/sessions/<sessionId>/answer \
  -H 'Content-Type: application/json' \
  -d '{"transcript":"a pointer stores the memory address of another variable, declared with a star"}'

# 5. Session summary with per-question coverage
curl -s http://localhost:3000/api/sessions/<sessionId>/summary
```

Then open http://localhost:3000 in Chrome/Edge: pick a topic, hear the question, answer by mic or typing, and confirm feedback plus the end-of-session summary appear.

## Honest limitations

- **Scoring is keyword coverage, not understanding.** The evaluator checks whether your answer mentions each key point of the model answer (English and Telugu synonyms, with a basic negation guard). An answer that stuffs keywords without meaning can score high, and a correct answer in very different words can score low. Treat scores as practice feedback, not exam marks.
- **Voice input needs a Chromium browser** (Chrome or Edge) and a microphone. Speech recognition in Chrome is processed by Google's speech service; only the text transcript reaches this app, and sessions live in memory for up to an hour. Where voice input is unavailable, answers can be typed.
- **Voice output** uses whatever Telugu/English voices the device has installed; if no Telugu voice exists, questions are read with the default voice.

## Roadmap

- LLM-graded answers with nuanced feedback
- More subjects beyond C programming
- Saved progress and spaced repetition

---

Built for the Scaler × Wispr Flow Hackathon (Build for Bharat) — theme: voice-first products for India.
