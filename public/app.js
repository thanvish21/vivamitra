// VivaMitra frontend — voice-first viva practice.
// Voice in/out uses the browser's Web Speech API, so no server-side keys are needed.

const $ = (id) => document.getElementById(id);
const screens = ["home", "viva", "feedback", "summary"];

let sessionId = null;
let current = null; // current question payload
let answerLang = "te-IN";
let recognizing = false;
let rec = null;

function show(name) {
  for (const s of screens) $(s).classList.toggle("hidden", s !== name);
  window.scrollTo(0, 0);
}

async function api(path, options) {
  const res = await fetch(path, options);
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "request failed");
  return data;
}

// ---------- speech ----------
function pickVoice(lang) {
  const voices = speechSynthesis.getVoices();
  return (
    voices.find((v) => v.lang === lang) ||
    voices.find((v) => v.lang && v.lang.startsWith(lang.split("-")[0])) ||
    null
  );
}

function speak(text, lang) {
  if (!("speechSynthesis" in window) || !text) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang;
  const voice = pickVoice(lang);
  if (voice) u.voice = voice;
  u.rate = 0.95;
  speechSynthesis.speak(u);
}

function speakQuestion() {
  if (!current) return;
  speak(current.question.te, "te-IN");
  // Follow with the English phrasing so mixed-language speakers catch it too.
  if ("speechSynthesis" in window) {
    const u = new SpeechSynthesisUtterance(current.question.en);
    u.lang = "en-IN";
    u.rate = 0.95;
    speechSynthesis.speak(u);
  }
}

function setupRecognition() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    $("mic").style.display = "none";
    $("mic-status").textContent = "Voice input not supported in this browser — type your answer instead.";
    return;
  }
  rec = new SR();
  rec.lang = answerLang;
  rec.interimResults = true;
  rec.continuous = false;

  rec.onresult = (e) => {
    let finalText = "";
    for (const r of e.results) if (r.isFinal) finalText += r[0].transcript + " ";
    if (finalText) {
      const box = $("transcript");
      box.value = (box.value + " " + finalText).trim();
    }
  };
  rec.onend = () => {
    recognizing = false;
    $("mic").classList.remove("listening");
    $("mic-status").textContent = "Tap the mic to add more, or submit";
  };
  rec.onerror = (e) => {
    recognizing = false;
    $("mic").classList.remove("listening");
    $("mic-status").textContent = "Mic error: " + e.error + " — you can type instead";
  };
}

function toggleMic() {
  if (!rec) return;
  if (recognizing) {
    rec.stop();
    return;
  }
  rec.lang = answerLang;
  try {
    rec.start();
    recognizing = true;
    $("mic").classList.add("listening");
    $("mic-status").textContent = "Listening… speak your answer";
  } catch (_) { /* already started */ }
}

// ---------- home ----------
async function loadTopics() {
  const { topics } = await api("/api/topics");
  const grid = $("topics");
  grid.innerHTML = "";
  for (const t of topics) {
    const card = document.createElement("div");
    card.className = "topic-card";
    card.innerHTML =
      `<div class="te">${t.nameTe}</div>` +
      `<div class="en">${t.name}</div>` +
      `<div class="n">${t.count} questions</div>`;
    card.onclick = () => startSession(t.id, t.name);
    grid.appendChild(card);
  }
}

async function startSession(topicId, topicName) {
  answerLang = $("lang").value;
  const count = Number($("count").value);
  const data = await api("/api/sessions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ topicId, count })
  });
  sessionId = data.sessionId;
  $("viva-topic").textContent = topicName;
  show("viva");
  await loadQuestion();
}

// ---------- viva flow ----------
async function loadQuestion() {
  const q = await api(`/api/sessions/${sessionId}/question`);
  if (q.done) return showSummary();
  current = q;
  $("progress").textContent = `Question ${q.index + 1} of ${q.total}`;
  $("q-te").textContent = q.question.te;
  $("q-en").textContent = q.question.en;
  $("transcript").value = "";
  $("mic-status").textContent = "Tap the mic and answer aloud";
  speakQuestion();
}

async function submitAnswer() {
  const transcript = $("transcript").value.trim();
  if (!transcript) {
    $("mic-status").textContent = "Speak or type an answer first";
    return;
  }
  const data = await api(`/api/sessions/${sessionId}/answer`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ transcript })
  });
  renderFeedback(data);
}

const VERDICT_TEXT = {
  "excellent": "All key points mentioned",
  "good": "Most key points mentioned",
  "partial": "Some key points mentioned",
  "needs-work": "Key points missing"
};

function renderFeedback(data) {
  const r = data.result;
  const v = $("verdict");
  v.textContent = VERDICT_TEXT[r.verdict] || r.verdict;
  v.className = "verdict " + r.verdict;
  $("coverage").textContent = `Key points mentioned: ${r.covered.length} of ${r.covered.length + r.missed.length} (keyword match)`;

  const cov = $("covered");
  cov.innerHTML = "";
  cov.className = "chips";
  for (const c of r.covered) {
    const el = document.createElement("span");
    el.className = "chip";
    el.textContent = c;
    cov.appendChild(el);
  }
  if (!r.covered.length) cov.innerHTML = '<span class="chip miss">none detected</span>';

  const mis = $("missed");
  mis.innerHTML = "";
  mis.className = "chips missed";
  for (const m of r.missed) {
    const el = document.createElement("span");
    el.className = "chip miss";
    el.textContent = m;
    mis.appendChild(el);
  }
  if (!r.missed.length) mis.innerHTML = '<span class="chip good">no missed key points detected</span>';

  $("model-te").textContent = r.modelTe;
  $("model-en").textContent = r.modelEn;
  $("next").textContent = data.last ? "See my results →" : "Next question →";
  $("next").onclick = async () => {
    if (data.last) return showSummary();
    await api(`/api/sessions/${sessionId}/next`, { method: "POST" });
    show("viva");
    await loadQuestion();
  };
  show("feedback");
  speak(r.verdict === "excellent" ? "చాలా బాగుంది" : "మోడల్ ఆన్సర్ వినండి", "te-IN");
}

async function showSummary() {
  const s = await api(`/api/sessions/${sessionId}/summary`);
  $("score").textContent = `${s.scorePct}% key-point coverage`;
  const pq = $("per-question");
  pq.innerHTML = "";
  for (const r of s.perQuestion) {
    const row = document.createElement("div");
    row.className = "pq-row";
    const pct = Math.round(r.coverage * 100);
    row.innerHTML = `<span>${r.en}</span><span class="v">${pct}%</span>`;
    pq.appendChild(row);
  }
  const weakNames = Object.keys(s.weakTopics);
  $("weak").textContent = weakNames.length
    ? "Below half coverage, worth revising: " + weakNames.join(", ")
    : "Every topic reached at least half key-point coverage this round (keyword match).";
  show("summary");
}

// ---------- wiring ----------
$("mic").onclick = toggleMic;
$("replay").onclick = speakQuestion;
$("speak-model").onclick = () => {
  speak($("model-te").textContent, "te-IN");
};
$("submit-answer").onclick = submitAnswer;
$("restart").onclick = () => { sessionId = null; show("home"); };

// Read-only handle for manual testing from the console.
window.__vivamitra = { get sessionId() { return sessionId; } };

if ("speechSynthesis" in window) speechSynthesis.getVoices(); // warm the voice list
setupRecognition();
loadTopics().catch((e) => alert("Could not load topics: " + e.message));
