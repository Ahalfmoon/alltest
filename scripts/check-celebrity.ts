import { QUIZZES } from "../lib/quizzes";
import { CELEBRITY_MATCHES } from "../lib/celebrity";

let missing = 0;
let total = 0;
for (const q of QUIZZES) {
  const map = CELEBRITY_MATCHES[q.slug];
  if (!map) {
    console.log("NO MAP FOR QUIZ:", q.slug);
    missing += q.characters.length;
    total += q.characters.length;
    continue;
  }
  for (const c of q.characters) {
    total++;
    if (!map[c.id]) {
      console.log("MISSING:", q.slug, "/", c.id);
      missing++;
    }
  }
  const extra = Object.keys(map).filter((k) => !q.characters.some((c) => c.id === k));
  if (extra.length) console.log("EXTRA (no matching char):", q.slug, extra.join(","));
}
console.log(`coverage: ${total - missing}/${total}  missing=${missing}`);
