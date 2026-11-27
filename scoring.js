// Answer evaluation: keyword-group coverage over the student's spoken transcript.

function normalize(text) {
  return (text || "")
    .toLowerCase()
    .replace(/[।.,!?;:()"“”'’\-–—\[\]{}<>\/\\|@#$%^&*_+=~`]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function termMatches(normTranscript, term) {
  const t = normalize(term);
  if (!t) return false;
  // Latin terms match whole tokens, or as a token prefix when the term is at
  // least 4 letters ("compare" matches "comparison"). Non-Latin (Telugu)
  // terms match as substrings.
  if (/^[\x20-\x7E]+$/.test(t)) {
    const padded = " " + normTranscript + " ";
    if (padded.includes(" " + t + " ")) return true;
    return normTranscript.split(" ").some((tok) => t.length >= 4 && tok.startsWith(t));
  }
  return normTranscript.includes(t);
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
