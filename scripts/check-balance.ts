import { QUIZZES } from "../lib/quizzes";
import { scoreQuiz } from "../lib/scoring";

let failures = 0;

function fail(msg: string) {
  console.error(`  ✗ ${msg}`);
  failures++;
}

for (const quiz of QUIZZES) {
  console.log(`\n${quiz.slug}`);
  const ids = new Set(quiz.characters.map((c) => c.id));

  if (quiz.questions.length !== 12) fail(`expected 12 questions, got ${quiz.questions.length}`);

  const mentions: Record<string, number> = {};
  const mains: Record<string, number> = {};
  for (const id of ids) {
    mentions[id] = 0;
    mains[id] = 0;
  }

  quiz.questions.forEach((q, qi) => {
    if (q.options.length !== 4) fail(`Q${qi + 1} has ${q.options.length} options`);
    for (const opt of q.options) {
      for (const [id, pts] of Object.entries(opt.scores)) {
        if (!ids.has(id)) {
          fail(`Q${qi + 1} references unknown character "${id}"`);
          continue;
        }
        mentions[id]++;
        if (pts >= 2) mains[id]++;
      }
    }
  });

  for (const id of ids) {
    if (mentions[id] < 6) fail(`${id}: only ${mentions[id]} mentions (min 6)`);
    if (mains[id] < 3) fail(`${id}: only ${mains[id]} main scores (min 3)`);
  }

  // fixed-path results
  const fixed = [0, 1, 2, 3].map((optIdx) => {
    const answers = quiz.questions.map(() => optIdx);
    return scoreQuiz(quiz, answers).character.id;
  });
  console.log(`  all-A/B/C/D → ${fixed.join(", ")}`);

  // random distribution
  const wins: Record<string, number> = {};
  const runs = 3000;
  for (let i = 0; i < runs; i++) {
    const answers = quiz.questions.map(() => Math.floor(Math.random() * 4));
    const winner = scoreQuiz(quiz, answers).character.id;
    wins[winner] = (wins[winner] ?? 0) + 1;
  }
  const dist = [...ids]
    .map((id) => `${id}: ${(((wins[id] ?? 0) / runs) * 100).toFixed(1)}%`)
    .join(" | ");
  console.log(`  random ${runs} runs → ${dist}`);
  for (const id of ids) {
    if (!wins[id]) fail(`${id}: never won in ${runs} random runs`);
  }
}

console.log(failures === 0 ? "\n✓ all quizzes passed" : `\n${failures} problem(s) found`);
if (failures > 0) process.exitCode = 1;
