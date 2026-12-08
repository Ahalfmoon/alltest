import type { Metadata } from "next";
import { QUIZZES } from "@/lib/quizzes";
import QuizCard from "@/components/QuizCard";
import { getQuizImage } from "@/lib/quiz-images";

export const metadata: Metadata = {
  title: "Free Personality Quizzes: Find Out Your Type (2-Minute Tests)",
  description:
    "Take free personality quizzes and get instant, shareable results: introvert vs extrovert, attachment style, love style, communication style, leadership style, animal personality, mental age and more.",
  alternates: { canonical: "/personality-quizzes/" },
};

const CATEGORY_ORDER = [
  "Personality & Vibes",
  "Relationships",
  "Work & Learning",
];

const FAQ = [
  {
    question: "What is a personality quiz?",
    answer:
      "A personality quiz is a short, fun test that groups your answers into a type. Every option adds points to the types whose traits fit that choice, and your highest-scoring type becomes your result.",
  },
  {
    question: "Are these quizzes free?",
    answer:
      "Yes. Every quiz on AllTest is completely free, needs no signup, and takes about two minutes — 12 multiple-choice questions per quiz.",
  },
  {
    question: "Are these quizzes scientifically accurate?",
    answer:
      "No. They are light-hearted and made for entertainment. Some are loosely inspired by popular psychology ideas, but none is a validated assessment or a substitute for professional advice.",
  },
  {
    question: "Can I share my result?",
    answer:
      "Absolutely — that is the best part. Every result comes with a downloadable card in four aesthetic themes, copyable result text, and one-tap sharing to X and Pinterest.",
  },
];

export default function PersonalityQuizzesPage() {
  const groups = CATEGORY_ORDER.map((category) => ({
    category,
    quizzes: QUIZZES.filter((q) => q.category === category),
  })).filter((g) => g.quizzes.length > 0);

  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Personality Quizzes",
    numberOfItems: QUIZZES.length,
    itemListElement: QUIZZES.map((q, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: q.h1,
      url: `/${q.slug}/`,
    })),
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <nav className="text-xs font-semibold text-muted">
        Home <span className="mx-1">/</span>{" "}
        <span className="text-paper/80">All Quizzes</span>
      </nav>
      <h1 className="text-glow mt-4 text-4xl font-black tracking-tight sm:text-5xl">
        Personality Quizzes
      </h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-muted">
        {QUIZZES.length} quick personality tests. Pick a topic, answer 12 questions, and get an
        instant result worth sharing — from your attachment style to which animal matches your
        energy.
      </p>

      {groups.map((g) => (
        <section key={g.category} className="mt-12">
          <h2 className="text-2xl font-black">{g.category}</h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {g.quizzes.map((q) => (
              <QuizCard key={q.slug} quiz={q} image={getQuizImage(q.slug)} />
            ))}
          </div>
        </section>
      ))}

      <section className="mt-16">
        <h2 className="text-2xl font-black">How it works</h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-3">
          {[
            { step: "01", title: "Pick a topic", text: "Relationships? Work? Something purely for fun? Choose the test that feels relevant right now." },
            { step: "02", title: "Answer 12 questions", text: "Values, habits, dilemmas and hot takes. There are no wrong answers, only honest ones." },
            { step: "03", title: "Get & share your type", text: "See your result with a match percentage, download a result card, and compare with your friends." },
          ].map((s) => (
            <div key={s.step} className="card-surface p-6">
              <span className="text-sm font-black text-accent">{s.step}</span>
              <h3 className="mt-2 font-extrabold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-black">Frequently asked questions</h2>
        <div className="mt-5 space-y-3">
          {FAQ.map((f) => (
            <details key={f.question} className="card-surface group p-5">
              <summary className="cursor-pointer list-none font-bold group-open:text-accent">
                {f.question}
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted">{f.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
