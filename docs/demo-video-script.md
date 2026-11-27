# VivaMitra demo video script (target: 2 min 30 sec, max 3:00)

Hackathon rule: one video, YouTube link, public or unlisted, 3 minutes max.
Record in one take if possible; a simple screen recording plus your voice is enough.

## Before recording (checklist)

- Use Chrome or Edge on a laptop, in a quiet room.
- Open http://localhost:3000 (after `docker compose up` or `node server.js`).
- Allow microphone permission when the browser asks.
- Quick mic check: tap the mic button and say one sentence; confirm the transcript appears.
- Close other tabs and notifications. Use fullscreen (F11) for a clean recording.
- Any screen recorder works (OBS, Windows Xbox Game Bar, macOS Screenshot toolbar).

## Storyboard

**0:00 - 0:20 — Hook (talk to camera or over the home screen)**
"Vivas are spoken exams, but every prep tool makes you type or read silently. And if you think in Telugu and answer in a Telugu-English mix, nothing practices that with you. VivaMitra does."

**0:20 - 0:35 — What it is (home screen visible)**
"VivaMitra is a voice-first viva examiner for first-year C programming, in Telugu and English. It asks the question out loud, listens to your spoken answer, and shows exactly which key points you covered."

**0:35 - 1:35 — Live demo, one full question**
- Pick a topic (e.g. Pointers), start a session.
- Let the question play aloud (Telugu, then English).
- Answer by voice, in a natural Telugu-English mix, e.g.:
  "Pointer ante memory address store chese variable... declaration lo star vadatham, address-of operator tho address teesukuntam."
- Submit and show the feedback screen: covered key points in green, missed ones listed, model answer in both languages.

**1:35 - 2:00 — Second question, fast + summary**
- Skip through one more question quickly.
- Show the session summary: per-question key-point coverage and the weak topics it names.

**2:00 - 2:25 — How it is built (show README or architecture slide)**
"Voice runs in the browser with the Web Speech API. Scoring is transparent key-point coverage in a small zero-dependency Node server - no API keys, and the whole app starts with one command: docker compose up."

**2:25 - 2:45 — Honest limits + close**
"Today the scoring is keyword coverage, so it is practice feedback, not exam marks - that is disclosed inside the app. Next on the roadmap: LLM-graded answers and more subjects. VivaMitra - practice your viva out loud, in your own language mix."

## Upload

- Upload to YouTube as **unlisted** (public also allowed).
- Title: "VivaMitra - voice-first Telugu-English viva practice (Scaler x Wispr Flow Round 2)"
- Paste the YouTube link into the hackathon submission form.
