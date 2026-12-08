import { getQuiz } from "@/lib/quizzes";
import QuizCard from "./QuizCard";

export default function CrossRecommend({ slugs }: { slugs: string[] }) {
  const quizzes = slugs
    .map((slug) => getQuiz(slug))
    .filter((q): q is NonNullable<typeof q> => Boolean(q));
  if (quizzes.length === 0) return null;

  return (
    <section className="mx-auto mt-16 max-w-4xl">
      <h2 className="text-center text-2xl font-black">You might also be…</h2>
      <p className="mt-2 text-center text-sm text-muted">
        one quiz is never enough to know yourself
      </p>
      <div className="mt-7 grid gap-5 sm:grid-cols-3">
        {quizzes.map((q) => (
          <QuizCard key={q.slug} quiz={q} />
        ))}
      </div>
    </section>
  );
}
