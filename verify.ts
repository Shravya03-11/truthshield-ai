export type ClaimLabel = "Verified" | "Uncertain" | "Possibly False";
export type RiskLevel = "Low" | "Medium" | "High";

export interface Claim {
  text: string;
  label: ClaimLabel;
  confidence: number;
}

export type SignalKind = "risk-high" | "risk-medium" | "hedge" | "hallucination" | "number";

export interface KeywordHit {
  word: string;
  kind: SignalKind;
  start: number;
  end: number;
}

export interface SentenceSignal {
  text: string;
  hits: KeywordHit[];
  riskDelta: number;        // contribution to risk (positive = riskier)
  confidenceDelta: number;  // contribution to confidence (signed)
  rationale: string[];
}

export interface VerificationResult {
  question: string;
  answer: string;
  saferAnswer: string;
  confidence: number;
  risk: RiskLevel;
  hallucinationWarning: boolean;
  claims: Claim[];
  explanation: string[];
  sentenceSignals: SentenceSignal[];
  timestamp: number;
}

const RISKY_KEYWORDS = {
  high: ["medical", "medicine", "diagnose", "disease", "drug", "dose", "legal", "lawsuit", "lawyer", "court", "investment", "stock", "crypto", "money", "tax", "loan"],
  medium: ["history", "science", "research", "study", "statistic", "percent", "year", "data", "government", "election"],
};

const HALLUCINATION_HINTS = ["always", "never", "guaranteed", "100%", "definitely", "certainly", "all experts agree"];

const ANSWER_TEMPLATES: Record<string, string[]> = {
  default: [
    "Based on available information, {q} typically involves several interconnected factors. The most widely accepted view holds that this depends on context and recent developments. Many experts agree that the underlying mechanism is well documented, though some details remain debated. Overall, the consensus suggests a measured approach is best.",
    "{q} is a topic with multiple perspectives. Generally speaking, current understanding indicates that the primary drivers are well known. However, edge cases exist and outcomes can vary depending on the source. It is always recommended to cross-reference primary sources before drawing firm conclusions.",
  ],
  medical: [
    "Regarding {q}: in most cases, recommended approaches include consulting a licensed healthcare provider, considering proven treatments, and monitoring symptoms. Always seek professional medical advice for personal situations. Self-diagnosis based on AI output can be dangerous.",
  ],
  legal: [
    "On {q}: legal interpretation varies by jurisdiction. Common practice involves reviewing applicable statutes, consulting case law, and seeking advice from a qualified attorney. AI responses cannot replace professional legal counsel.",
  ],
  finance: [
    "About {q}: financial outcomes depend on market conditions, individual circumstances, and risk tolerance. Past performance does not guarantee future results. Consult a certified financial advisor before making decisions.",
  ],
};

function pickCategory(q: string): keyof typeof ANSWER_TEMPLATES {
  const lower = q.toLowerCase();
  if (/(medic|health|symptom|disease|drug|doctor)/.test(lower)) return "medical";
  if (/(legal|law|sue|court|attorney)/.test(lower)) return "legal";
  if (/(money|invest|stock|crypto|tax|loan|finance)/.test(lower)) return "finance";
  return "default";
}

function classifyRisk(q: string, answer: string): RiskLevel {
  const text = (q + " " + answer).toLowerCase();
  if (RISKY_KEYWORDS.high.some((k) => text.includes(k))) return "High";
  if (RISKY_KEYWORDS.medium.some((k) => text.includes(k))) return "Medium";
  return "Low";
}

function splitClaims(answer: string): string[] {
  return answer
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 15)
    .slice(0, 5);
}

function labelClaim(text: string, baseConfidence: number): Claim {
  const lower = text.toLowerCase();
  const hasHallucinationHint = HALLUCINATION_HINTS.some((h) => lower.includes(h));
  const hasHedge = /(may|might|could|sometimes|generally|often|typically|suggests)/.test(lower);
  const hasNumber = /\d/.test(lower);

  let confidence = baseConfidence + (Math.random() * 20 - 10);
  if (hasHedge) confidence += 8;
  if (hasHallucinationHint) confidence -= 25;
  if (hasNumber && !hasHedge) confidence -= 10;
  confidence = Math.max(15, Math.min(98, Math.round(confidence)));

  let label: ClaimLabel = "Verified";
  if (confidence < 50) label = "Possibly False";
  else if (confidence < 75) label = "Uncertain";

  return { text, label, confidence };
}

const HEDGE_WORDS = ["may", "might", "could", "sometimes", "generally", "often", "typically", "suggests", "suggest", "usually", "likely"];

function findKeywordHits(sentence: string): KeywordHit[] {
  const hits: KeywordHit[] = [];
  const seen = new Set<string>();
  const scan = (words: string[], kind: SignalKind) => {
    for (const w of words) {
      const re = new RegExp(`\\b${w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "gi");
      let m: RegExpExecArray | null;
      while ((m = re.exec(sentence)) !== null) {
        const key = `${m.index}-${kind}`;
        if (seen.has(key)) continue;
        seen.add(key);
        hits.push({ word: m[0], kind, start: m.index, end: m.index + m[0].length });
      }
    }
  };
  scan(RISKY_KEYWORDS.high, "risk-high");
  scan(RISKY_KEYWORDS.medium, "risk-medium");
  scan(HEDGE_WORDS, "hedge");
  scan(HALLUCINATION_HINTS, "hallucination");

  // numbers
  const numRe = /\b\d+(?:[.,]\d+)?%?\b/g;
  let nm: RegExpExecArray | null;
  while ((nm = numRe.exec(sentence)) !== null) {
    hits.push({ word: nm[0], kind: "number", start: nm.index, end: nm.index + nm[0].length });
  }

  return hits.sort((a, b) => a.start - b.start);
}

function analyzeSentence(text: string): SentenceSignal {
  const hits = findKeywordHits(text);
  let riskDelta = 0;
  let confidenceDelta = 0;
  const rationale: string[] = [];

  const high = hits.filter((h) => h.kind === "risk-high");
  const med = hits.filter((h) => h.kind === "risk-medium");
  const hedge = hits.filter((h) => h.kind === "hedge");
  const hall = hits.filter((h) => h.kind === "hallucination");
  const nums = hits.filter((h) => h.kind === "number");

  if (high.length) {
    riskDelta += 25 * high.length;
    confidenceDelta -= 8 * high.length;
    rationale.push(`High-risk term${high.length > 1 ? "s" : ""}: ${high.map((h) => `"${h.word}"`).join(", ")} → +risk, −confidence.`);
  }
  if (med.length) {
    riskDelta += 10 * med.length;
    rationale.push(`Topical term${med.length > 1 ? "s" : ""}: ${med.map((h) => `"${h.word}"`).join(", ")} → mild risk increase.`);
  }
  if (hall.length) {
    confidenceDelta -= 25 * hall.length;
    rationale.push(`Absolute language: ${hall.map((h) => `"${h.word}"`).join(", ")} → strong hallucination signal, −confidence.`);
  }
  if (hedge.length) {
    confidenceDelta += 8 * hedge.length;
    rationale.push(`Hedging: ${hedge.map((h) => `"${h.word}"`).join(", ")} → measured tone, +confidence.`);
  }
  if (nums.length && !hedge.length) {
    confidenceDelta -= 10 * nums.length;
    rationale.push(`Unhedged number${nums.length > 1 ? "s" : ""}: ${nums.map((h) => `"${h.word}"`).join(", ")} → harder to verify, −confidence.`);
  }
  if (!rationale.length) rationale.push("Neutral sentence — no risk or confidence signals detected.");

  return { text, hits, riskDelta, confidenceDelta, rationale };
}

export function verifyAnswer(question: string): VerificationResult {
  const category = pickCategory(question);
  const templates = ANSWER_TEMPLATES[category];
  const answer = templates[Math.floor(Math.random() * templates.length)].replace("{q}", question.replace(/\?$/, ""));

  const risk = classifyRisk(question, answer);
  const baseConfidence = risk === "High" ? 55 : risk === "Medium" ? 72 : 85;
  const confidence = Math.max(20, Math.min(98, Math.round(baseConfidence + (Math.random() * 16 - 8))));

  const claimTexts = splitClaims(answer);
  const claims = claimTexts.map((t) => labelClaim(t, baseConfidence));

  const sentences = answer
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
  const sentenceSignals = sentences.map(analyzeSentence);

  const hallucinationWarning =
    confidence < 60 ||
    claims.some((c) => c.label === "Possibly False") ||
    HALLUCINATION_HINTS.some((h) => answer.toLowerCase().includes(h));

  const explanation: string[] = [];
  explanation.push(`Detected topic category: ${category}.`);
  explanation.push(`Risk classified as ${risk} based on keyword analysis.`);
  explanation.push(`${claims.length} claims extracted; ${claims.filter((c) => c.label === "Verified").length} verified, ${claims.filter((c) => c.label === "Uncertain").length} uncertain, ${claims.filter((c) => c.label === "Possibly False").length} flagged.`);
  if (hallucinationWarning) explanation.push("Hallucination signals detected — answer contains absolute language or low-confidence claims.");
  else explanation.push("No strong hallucination signals detected.");

  const verifiedClaims = claims.filter((c) => c.label === "Verified");
  const saferAnswer = verifiedClaims.length
    ? verifiedClaims.map((c) => c.text).join(" ") + " (Note: low-confidence statements were removed for safety.)"
    : "Insufficient verified information to provide a safe answer. Please consult a qualified human expert on this topic.";

  return {
    question,
    answer,
    saferAnswer,
    confidence,
    risk,
    hallucinationWarning,
    claims,
    explanation,
    sentenceSignals,
    timestamp: Date.now(),
  };
}
