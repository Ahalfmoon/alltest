import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { QUIZZES, getQuiz } from "@/lib/quizzes";
import QuizEngine from "@/components/QuizEngine";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return QUIZZES.map((q) => ({ slug: q.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const quiz = getQuiz(slug);
  if (!quiz) return {};
  return {
    title: quiz.metaTitle,
    description: quiz.metaDescription,
    alternates: { canonical: `/${quiz.slug}/` },
    openGraph: {
      title: quiz.metaTitle,
      description: quiz.metaDescription,
      type: "website",
    },
  };
}

export default async function QuizPage({ params }: Props) {
  const { slug } = await params;
  const quiz = getQuiz(slug);
  if (!quiz) notFound();

  const privacyFaq = {
    question: "Is my result private?",
    answer:
      "Yes. This quiz runs entirely in your browser — your answers are never uploaded or stored on a server. Nothing is linked to your identity, there is no signup, and no tracking.",
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      ...quiz.faq.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
      {
        "@type": "Question",
        name: privacyFaq.question,
        acceptedAnswer: { "@type": "Answer", text: privacyFaq.answer },
      },
    ],
  };

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <nav className="mb-6 text-xs font-semibold text-muted">
        <Link href="/" className="hover:text-paper">Home</Link>
        <span className="mx-1">/</span>
        <Link href="/personality-quizzes/" className="hover:text-paper">All Quizzes</Link>
        <span className="mx-1">/</span>
        <span className="text-paper/80">{quiz.badge}</span>
      </nav>

      <QuizEngine config={quiz} />

      <section className="mt-16">
        <h2 className="text-2xl font-black">How this quiz works</h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-3">
          {[
            { step: "01", title: "Answer honestly", text: `${quiz.questions.length} multiple-choice questions about your values, reactions and aesthetic. No wrong answers.` },
            { step: "02", title: "We add up your answers", text: "Every option adds points to the result types that fit that choice. Your highest score becomes your result." },
            { step: "03", title: "Share your result", text: "Download your result card in four themes, copy your result text, and find out who your friends get." },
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
        <h2 className="text-2xl font-black">All possible results</h2>
        <p className="mt-2 text-sm text-muted">
          {quiz.characters.length} possible outcomes — which one are you?
        </p>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {quiz.characters.map((c) => (
            <div key={c.id} className="card-surface p-6">
              <div className="flex items-center gap-3">
                <span
                  className="flex h-12 w-12 items-center justify-center rounded-2xl text-2xl"
                  style={{ background: `linear-gradient(135deg, ${c.gradient[0]}, ${c.gradient[1]})` }}
                >
                  {c.symbol}
                </span>
                <div>
                  <h3 className="font-extrabold">{c.name}</h3>
                  <p className="text-xs italic text-muted">{c.title}</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted">{c.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-black">Frequently asked questions</h2>
        <div className="mt-5 space-y-3">
          {[...quiz.faq, privacyFaq].map((f) => (
            <details key={f.question} className="card-surface group p-5">
              <summary className="cursor-pointer list-none font-bold group-open:text-accent">
                {f.question}
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted">{f.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <p className="mt-10 text-center text-xs leading-relaxed text-muted">
        This quiz is for entertainment only. It is not a psychological assessment and does not
        provide medical or professional advice.
      </p>
    </div>
  );
}
