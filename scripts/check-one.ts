import path from "node:path";
import { pathToFileURL } from "node:url";
import { scoreQuiz } from "../lib/scoring";
import type { QuizConfig } from "../lib/types";

async function main() {
  const [, , fileArg, exportName] = process.argv;
  if (!fileArg || !exportName) {
    console.error("usage: tsx scripts/check-one.ts <file> <exportName>");
    process.exit(1);
  }
  const mod = await import(pathToFileURL(path.resolve(process.cwd(), fileArg)).href);
  const quiz: QuizConfig = mod[exportName];
  if (!quiz) {
    console.error(`export "${exportName}" not found in ${fileArg}`);
    process.exit(1);
  }

  let failures = 0;
  const fail = (msg: string) => {
    console.error(`  ✗ ${msg}`);
    failures++;
  };

  const ids = new Set(quiz.characters.map((c) => c.id));
  if (quiz.questions.length !== 12) fail(`expected 12 questions, got ${quiz.questions.length}`);
  if (quiz.characters.length < 6) fail(`expected at least 6 results, got ${quiz.characters.length}`);
  if (quiz.faq.length < 4) fail(`expected at least 4 FAQ items, got ${quiz.faq.length}`);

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
          fail(`Q${qi + 1} references unknown result "${id}"`);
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

  for (const c of quiz.characters) {
    if (!ids.has(c.buddy)) fail(`${c.id}: buddy "${c.buddy}" is not a valid id`);
  }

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
  console.log(`${quiz.slug} → ${dist}`);
  for (const id of ids) {
    if (!wins[id]) fail(`${id}: never won in ${runs} random runs`);
  }

  console.log(failures === 0 ? "✓ passed" : `${failures} problem(s)`);
  if (failures > 0) process.exitCode = 1;
}

main();
