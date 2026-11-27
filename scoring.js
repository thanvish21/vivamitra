// Answer evaluation: keyword-group coverage over the student's spoken transcript.

function normalize(text) {
  return (text || "")
    .toLowerCase()
    .replace(/[।.,!?;:()"“”'’\-–—\[\]{}<>\/\\|@#$%^&*_+=~`]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const NEG_LATIN = new Set(["not", "no", "never", "isnt", "doesnt", "dont", "cannot", "cant", "without", "isn't", "doesn't", "don't", "can't"]);
// Telugu negations usually follow the verb, so both sides of a match are checked.
const NEG_TE = ["కాదు", "లేదు", "వద్దు", "అవ్వదు", "రాదు", "చేయదు", "య్యరు", "డరు"];

// A term that itself carries a negation ("టైప్ లేదు", "does not check")
// is exempt from the negation guard.
function termSelfNegated(t) {
  if (/^[\x20-\x7E]+$/.test(t)) return t.split(" ").some((tok) => NEG_LATIN.has(tok));
  return NEG_TE.some((w) => t.includes(w));
}

// A term match is rejected when a negation word appears just around it
// ("a pointer is NOT a variable that stores a memory address").
function isNegated(norm, matchIndex, matchLen) {
  const before = norm.slice(0, matchIndex).trim().split(" ").slice(-6);
  if (before.some((tok) => NEG_LATIN.has(tok))) return true;
  const tail = norm.slice(Math.max(0, matchIndex - 12), matchIndex + matchLen + 7);
  return NEG_TE.some((w) => tail.includes(w));
}

function termMatches(normTranscript, term) {
  const t = normalize(term);
  if (!t) return false;
  // Latin terms match whole phrases, or as a token prefix when the term is at
  // least 4 letters ("compare" matches "comparison"). Non-Latin (Telugu)
  // terms match as substrings.
  const negatable = !termSelfNegated(t);
  if (/^[\x20-\x7E]+$/.test(t)) {
    const padded = " " + normTranscript + " ";
    const pi = padded.indexOf(" " + t + " ");
    if (pi >= 0) return !negatable || !isNegated(normTranscript, pi, t.length);
    const tokens = normTranscript.split(" ");
    let idx = 0;
    for (const tok of tokens) {
      if (t.length >= 4 && tok.startsWith(t)) {
        return !negatable || !isNegated(normTranscript, idx, tok.length);
      }
      idx += tok.length + 1;
    }
    return false;
  }
  const ti = normTranscript.indexOf(t);
  if (ti < 0) return false;
  return !negatable || !isNegated(normTranscript, ti, t.length);
}

function evaluate(transcript, question) {
  const norm = normalize(transcript);
  const covered = [];
  const missed = [];
  for (const point of question.keywords) {
    const hit = point.terms.some((term) => termMatches(norm, term));
    (hit ? covered : missed).push(point.label);
  }
  const total = question.keywords.length;
  const coverage = total === 0 ? 0 : covered.length / total;
  let verdict;
  if (coverage >= 0.8) verdict = "excellent";
  else if (coverage >= 0.5) verdict = "good";
  else if (coverage >= 0.25) verdict = "partial";
  else verdict = "needs-work";
  return {
    verdict,
    coverage,
    covered,
    missed,
    modelEn: question.answerEn,
    modelTe: question.answerTe
  };
}

module.exports = { normalize, evaluate };
