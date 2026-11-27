// VivaMitra — zero-dependency Node.js server.
// Serves the web app and the viva session API. No environment variables or
// API keys are required: voice recognition and speech run in the browser.

const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { TOPICS, QUESTIONS } = require("./questions");
const { evaluate } = require("./scoring");

const PORT = Number(process.env.PORT) || 3000;
const PUBLIC_DIR = path.join(__dirname, "public");

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon"
};

// Sessions are kept in memory; a practice session is short-lived by design.
const sessions = new Map();
const SESSION_TTL_MS = 60 * 60 * 1000;

function sweepSessions() {
  const now = Date.now();
  for (const [id, s] of sessions) {
    if (now - s.createdAt > SESSION_TTL_MS) sessions.delete(id);
  }
}

function sendJson(res, status, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(body);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = "";
    req.on("data", (chunk) => {
      data += chunk;
      if (data.length > 64 * 1024) reject(new Error("body too large"));
    });
    req.on("end", () => {
      if (!data) return resolve({});
      try {
        resolve(JSON.parse(data));
      } catch (err) {
        reject(new Error("invalid JSON body"));
      }
    });
    req.on("error", reject);
  });
}

function publicQuestion(q) {
  return { id: q.id, te: q.te, en: q.en, topic: q.topic };
}

function pickQuestions(topicId, count) {
  const pool = topicId === "mixed" ? QUESTIONS.slice() : QUESTIONS.filter((q) => q.topic === topicId);
  for (let i = pool.length - 1; i > 0; i--) {
    const j = crypto.randomInt(i + 1);
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, Math.max(1, Math.min(count, pool.length)));
}

function sessionSummary(session) {
  const perQuestion = session.results.map((r) => ({
    questionId: r.questionId,
    en: r.en,
    topic: r.topic,
    verdict: r.result.verdict,
    coverage: r.result.coverage,
    missed: r.result.missed
  }));
  const total = session.questions.length;
  const answered = session.results.length;
  const avg = answered
    ? session.results.reduce((sum, r) => sum + r.result.coverage, 0) / answered
    : 0;
  const weakTopics = {};
  for (const r of session.results) {
    if (r.result.coverage < 0.5) weakTopics[r.topic] = (weakTopics[r.topic] || 0) + 1;
  }
  return { total, answered, scorePct: Math.round(avg * 100), perQuestion, weakTopics };
}

function getSession(id) {
  const s = sessions.get(id);
  return s || null;
}

function currentQuestion(session) {
  const q = session.questions[session.index];
  if (!q) return null;
  const topic = TOPICS.find((t) => t.id === q.topic);
  return {
    index: session.index,
    total: session.questions.length,
    question: publicQuestion(q),
    topicName: topic ? topic.name : q.topic,
    topicNameTe: topic ? topic.nameTe : q.topic
  };
}

function serveStatic(req, res, pathname) {
  let filePath = pathname === "/" ? "/index.html" : pathname;
  const abs = path.normalize(path.join(PUBLIC_DIR, filePath));
  if (!abs.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    return res.end("Forbidden");
  }
  fs.readFile(abs, (err, data) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain" });
      return res.end("Not found");
    }
    const ext = path.extname(abs).toLowerCase();
    res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
    res.end(data);
  });
}

async function handleApi(req, res, pathname) {
  const parts = pathname.split("/").filter(Boolean); // ["api", ...]

  if (req.method === "GET" && pathname === "/api/topics") {
    const topics = TOPICS.map((t) => ({
      ...t,
      count: QUESTIONS.filter((q) => q.topic === t.id).length
    }));
    topics.unshift({ id: "mixed", name: "Mixed Viva", nameTe: "మిక్స్డ్ వివా", count: QUESTIONS.length });
    return sendJson(res, 200, { topics });
  }

  if (req.method === "POST" && pathname === "/api/sessions") {
    const body = await readBody(req);
    const topicId = typeof body.topicId === "string" ? body.topicId : "mixed";
    const valid = topicId === "mixed" || TOPICS.some((t) => t.id === topicId);
    if (!valid) return sendJson(res, 400, { error: "unknown topic" });
    const count = Number.isInteger(body.count) ? body.count : 5;
    const questions = pickQuestions(topicId, count);
    const id = crypto.randomUUID();
    sessions.set(id, { id, topicId, questions, index: 0, results: [], createdAt: Date.now() });
    return sendJson(res, 201, { sessionId: id, total: questions.length });
  }

  if (parts[1] === "sessions" && parts[2]) {
    const session = getSession(parts[2]);
    if (!session) return sendJson(res, 404, { error: "session not found" });

    if (req.method === "GET" && parts.length === 4 && parts[3] === "question") {
      const cur = currentQuestion(session);
      if (!cur) return sendJson(res, 200, { done: true });
      return sendJson(res, 200, { done: false, ...cur });
    }

    if (req.method === "POST" && parts.length === 4 && parts[3] === "answer") {
      const q = session.questions[session.index];
      if (!q) return sendJson(res, 400, { error: "no active question" });
      const body = await readBody(req);
      const transcript = typeof body.transcript === "string" ? body.transcript : "";
      if (!transcript.trim()) return sendJson(res, 400, { error: "empty transcript" });
      const result = evaluate(transcript, q);
      session.results.push({ questionId: q.id, en: q.en, topic: q.topic, transcript, result });
      return sendJson(res, 200, {
        result,
        answered: session.results.length,
        total: session.questions.length,
        last: session.index === session.questions.length - 1
      });
    }

    if (req.method === "POST" && parts.length === 4 && parts[3] === "next") {
      if (session.index < session.questions.length - 1) session.index += 1;
      const cur = currentQuestion(session);
      if (!cur) return sendJson(res, 200, { done: true });
      return sendJson(res, 200, { done: false, ...cur });
    }

    if (req.method === "GET" && parts.length === 4 && parts[3] === "summary") {
      return sendJson(res, 200, sessionSummary(session));
    }
  }

  return sendJson(res, 404, { error: "not found" });
}

const server = http.createServer((req, res) => {
  sweepSessions();
  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  const pathname = decodeURIComponent(url.pathname);
  if (pathname.startsWith("/api/")) {
    handleApi(req, res, pathname).catch((err) => {
      sendJson(res, 400, { error: err.message });
    });
  } else {
    serveStatic(req, res, pathname);
  }
});

server.listen(PORT, () => {
  console.log(`VivaMitra listening on http://localhost:${PORT}`);
});
