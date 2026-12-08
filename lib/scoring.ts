import type { Character, QuizConfig } from "./types";

export interface QuizResult {
  character: Character;
  scores: Record<string, number>;
  match: number;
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
  const maxPossible = config.questions.length * 2;
  const match = Math.min(99, 82 + Math.round((top / maxPossible) * 16));

  return { character, scores, match };
}
