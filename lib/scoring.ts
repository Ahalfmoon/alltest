import type { Character, QuizConfig } from "./types";

export interface QuizResult {
  character: Character;
  scores: Record<string, number>;
  /** alignment score: relative strength of the winner vs max possible */
  match: number;
  /** full sorted leaderboard of all character scores */
  leaderboard: { character: Character; raw: number; pct: number; rank: number }[];
  /** winner's rank among all types (1 = top) */
  rank: number;
  /** "Top N%" style badge — estimated standing among all test-takers */
  topPercent: string;
  /** estimated percentile (1-99) used by the distribution curve */
  percentile: number;
  /** deterministic shareable certificate id, e.g. "A7F3-2C91" */
  certId: string;
  /** absolute comparison: winner raw vs runner-up raw gap */
  gapToRunnerUp: number;
  /** comparison label like "beats 5 others" or "neck-and-neck with runner-up" */
  comparisonLabel: string;
}

export function scoreQuiz(config: QuizConfig, answers: number[]): QuizResult {
  const scores: Record<string, number> = {};
  const valueScores: Record<string, number> = {};
  for (const c of config.characters) {
    scores[c.id] = 0;
    valueScores[c.id] = 0;
  }

  config.questions.forEach((q, i) => {
    const option = q.options[answers[i]];
    if (!option) return;
    for (const [id, pts] of Object.entries(option.scores)) {
      if (!(id in scores)) continue;
      scores[id] += pts;
      if (q.isValue) valueScores[id] += pts;
    }
  });

  const top = Math.max(...Object.values(scores));
  let candidates = config.characters.filter((c) => scores[c.id] === top);

  if (candidates.length > 1) {
    const topValue = Math.max(...candidates.map((c) => valueScores[c.id]));
    const byValue = candidates.filter((c) => valueScores[c.id] === topValue);
    if (byValue.length > 0) candidates = byValue;
  }

  const character = candidates[Math.floor(Math.random() * candidates.length)];

  // Leaderboard sorted desc by raw score, then tied by name for stable rank
  const entries = config.characters
    .map((c) => ({ character: c, raw: scores[c.id] }))
    .sort((a, b) => b.raw - a.raw || a.character.name.localeCompare(b.character.name));

  // Dense rank (ties share same rank)
  let rank = 1;
  let prev = entries[0].raw;
  const ranked = entries.map((e) => {
    if (e.raw !== prev) rank++;
    prev = e.raw;
    return {
      ...e,
      rank,
      pct: Math.round((e.raw / (config.questions.length * 2)) * 100),
    };
  });

  const winnerRank = ranked.find((r) => r.character.id === character.id)!.rank;
  const runnerUp = ranked.find((r) => r.rank === Math.min(ranked.length, winnerRank + 1) && r.character.id !== character.id);
  const gap = runnerUp ? top - runnerUp.raw : 0;

  // match = winner pct, but always at least 55
  const match = Math.max(55, Math.round((top / (config.questions.length * 2)) * 100));

  // Estimated percentile from the raw score ratio, assumed roughly normal
  const ratio = top / (config.questions.length * 2);
  const percentile = Math.min(99, Math.max(1, Math.round(normalCdf((ratio - 0.4) / 0.13) * 100)));
  const topPercent = `Top ${Math.max(1, 100 - percentile)}%`;

  // Deterministic certificate id from the quiz + answer trail
  const certSource = `${config.slug}:${answers.join(",")}`;
  let hash = 0;
  for (let i = 0; i < certSource.length; i++) {
    hash = (hash * 31 + certSource.charCodeAt(i)) >>> 0;
  }
  const certHex = hash.toString(16).toUpperCase().padStart(8, "0").slice(-8);
  const certId = `${certHex.slice(0, 4)}-${certHex.slice(4)}`;

  // comparison label — how many you beat, or neck-and-neck
  const beatenCount = ranked.filter((r) => r.rank > winnerRank).length;
  let comparisonLabel: string;
  if (gap === 0 && beatenCount > 0) {
    comparisonLabel = "neck-and-neck with runner-up";
  } else if (winnerRank === 1 && gap >= 4) {
    comparisonLabel = "clear crowd favorite";
  } else if (winnerRank === 1) {
    comparisonLabel = "just edged runner-up";
  } else if (beatenCount === 0) {
    comparisonLabel = "tied at the top";
  } else {
    comparisonLabel = `beats ${beatenCount} other types`;
  }

  return {
    character,
    scores,
    match,
    leaderboard: ranked,
    rank: winnerRank,
    topPercent,
    percentile,
    certId,
    gapToRunnerUp: gap,
    comparisonLabel,
  };
}

/** Standard normal CDF (Abramowitz–Stegun approximation) */
function normalCdf(z: number): number {
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const d = 0.3989423 * Math.exp((-z * z) / 2);
  const p =
    d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
  return z > 0 ? 1 - p : p;
}

