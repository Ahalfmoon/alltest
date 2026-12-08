import Link from "next/link";
import { QUIZZES } from "@/lib/quizzes";
import QuizCard from "@/components/QuizCard";
import { RESULT_THEMES } from "@/lib/result-themes";
import { getQuizImage } from "@/lib/quiz-images";

const CATEGORY_CHIPS = [
  { label: "Relationships", icon: "💞" },
  { label: "Work & learning", icon: "🧠" },
  { label: "Just for fun", icon: "🎈" },
  { label: "2-minute tests", icon: "⏱" },
  { label: "All free", icon: "✨" },
];

export default function HomePage() {
  const [featured, ...rest] = QUIZZES;
  const stack = [QUIZZES[1], QUIZZES[5], QUIZZES[10]].filter(Boolean);

  return (
    <div>
      {/* Hero */}
      <section className="glass relative overflow-hidden rounded-[2rem] px-6 py-14 sm:px-12 sm:py-20">
        <div className="mesh mesh-purple" />
        <div className="dot-grid absolute inset-x-0 bottom-0 h-40 opacity-30" />
        <div className="relative z-10 grid items-center gap-12 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-bold text-teal">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-teal" />
              100% free · no signup · instant results
            </span>
            <h1 className="mt-6 text-4xl font-black leading-[1.05] tracking-tight sm:text-6xl">
              So, what&apos;s
              <br />
              your <span className="gradient-text">type</span>?
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-muted">
              12 questions, one surprisingly accurate label. Attachment style, love style, work
              style, animal energy — pick a test and meet the version of you that everyone else
              already sees.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={`/${QUIZZES[0].slug}/`} className="btn-accent px-8 py-3.5">
                ✦ Start with {QUIZZES[0].name}
              </Link>
              <Link
                href="/personality-quizzes/"
                className="rounded-full border border-white/15 px-8 py-3.5 font-bold transition hover:border-accent"
              >
                Browse all quizzes
              </Link>
            </div>
            <div className="mt-8 flex items-center gap-5 text-xs font-semibold text-muted">
              <span>🎯 {QUIZZES.length} quizzes</span>
              <span>⏱ ~2 min each</span>
              <span>📸 shareable cards</span>
            </div>
          </div>

          {/* Floating card stack */}
          <div className="relative mx-auto h-72 w-full max-w-sm">
            {stack.map((q, i) => (
              <div
                key={q.slug}
                className="animate-floaty absolute rounded-2xl border border-white/15 p-4 shadow-2xl"
                style={{
                  width: "15rem",
                  left: `${i * 12}%`,
                  top: `${i * 26}%`,
                  zIndex: 3 - i,
                  background: `linear-gradient(150deg, ${q.gradient[0]}, ${q.gradient[1]})`,
                  animationDelay: `${i * 0.9}s`,
                  ["--r" as string]: `${i * 3 - 3}deg`,
                }}
              >
                <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-white/80">
                  <span>{q.badge}</span>
                  <span>12 Q</span>
                </div>
                <div className="mt-3 text-5xl">{q.symbol}</div>
                <p className="mt-2 text-sm font-black leading-tight text-white">{q.h1}</p>
                <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-black/25">
                  <div className="h-full w-2/3 rounded-full bg-white/85" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { n: `${QUIZZES.length}`, l: "personality quizzes" },
          { n: "12", l: "questions each" },
          { n: "8", l: "results per quiz" },
          { n: "4", l: "share card themes" },
        ].map((s) => (
          <div key={s.l} className="card-surface px-5 py-4 text-center">
            <p className="text-2xl font-black text-accent">{s.n}</p>
            <p className="mt-1 text-xs font-semibold text-muted">{s.l}</p>
          </div>
        ))}
      </section>

      {/* Category chips */}
      <section className="mt-10 flex flex-wrap items-center gap-2">
        <span className="mr-1 text-sm font-bold text-muted">Browse by mood:</span>
        {CATEGORY_CHIPS.map((c) => (
          <Link
            key={c.label}
            href="/personality-quizzes/"
            className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm font-semibold transition hover:border-accent hover:text-accent"
          >
            {c.icon} {c.label}
          </Link>
        ))}
      </section>

      {/* Quiz grid */}
      <section className="mt-10">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl font-black">Popular right now</h2>
          <Link href="/personality-quizzes/" className="text-sm font-bold text-accent hover:underline">
            View all →
          </Link>
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured && <QuizCard quiz={featured} large image={getQuizImage(featured.slug)} />}
          {rest.map((q) => (
            <QuizCard key={q.slug} quiz={q} image={getQuizImage(q.slug)} />
          ))}
        </div>
      </section>

      {/* Result card showcase */}
      <section className="relative mt-16 overflow-hidden rounded-[2rem] border border-white/10 p-8 sm:p-12">
        <div className="mesh" />
        <div className="relative z-10 grid items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="text-xs font-black uppercase tracking-[0.2em] text-teal">
              Made for the feed
            </span>
            <h2 className="mt-3 text-3xl font-black leading-tight sm:text-4xl">
              Your result, ready to post
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-muted">
              Every quiz ends with a type, a match percentage and a one-line vibe — plus a result
              card you can download in four aesthetic themes. Copy the text, pin it, tweet it, and
              find out which of your friends gets the same result.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["Square + Pinterest sizes", "One-tap share to X", "Copy result text", "Retake anytime"].map(
                (t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold"
                  >
                    ✓ {t}
                  </span>
                )
              )}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {RESULT_THEMES.map((t, i) => (
              <div
                key={t.id}
                className="rounded-2xl border border-white/10 p-4 shadow-xl"
                style={{
                  background: `linear-gradient(160deg, ${t.cardColors[0]}, ${t.cardColors[1]})`,
                  color: t.text,
                }}
              >
                <p className="text-[9px] font-black uppercase tracking-widest" style={{ color: t.subtext }}>
                  your result
                </p>
                <p className="mt-2 text-3xl">{["💞", "🧠", "🌙", "🎨"][i]}</p>
                <p className="mt-1 text-sm font-black leading-tight">
                  {["The Secure Type", "The Introvert", "The Old Soul", "The Visual Learner"][i]}
                </p>
                <span
                  className="mt-2 inline-block rounded-full px-2 py-0.5 text-[9px] font-extrabold"
                  style={{ background: t.accent, color: t.bg }}
                >
                  {92 - i * 2}% MATCH
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mt-16 grid gap-5 sm:grid-cols-3">
        {[
          {
            icon: "🎯",
            title: "12 quick questions",
            text: "No 35-question marathons. Two minutes of fun scenarios, preferences and hot takes.",
          },
          {
            icon: "🎉",
            title: "Instant, celebratory results",
            text: "Confetti included. Get your type, a match percentage and a description that feels a little too accurate.",
          },
          {
            icon: "📸",
            title: "Made to be shared",
            text: "Download your result card in four aesthetic themes, or post it straight to X and Pinterest.",
          },
        ].map((f) => (
          <div key={f.title} className="card-surface card-lift p-6">
            <div className="text-3xl">{f.icon}</div>
            <h3 className="mt-3 font-extrabold">{f.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{f.text}</p>
          </div>
        ))}
      </section>

      {/* CTA */}
      <section className="relative mt-16 overflow-hidden rounded-[2rem] border border-accent/30 bg-accent/5 px-6 py-14 text-center">
        <div className="mesh" />
        <div className="relative z-10">
          <h2 className="text-3xl font-black sm:text-4xl">Two minutes. One plot twist.</h2>
          <p className="mx-auto mt-3 max-w-md text-muted">
            You already have a type. You just haven&apos;t met it in writing yet.
          </p>
          <Link href="/personality-quizzes/" className="btn-accent mt-7 inline-block px-10 py-3.5">
            Take a quiz →
          </Link>
        </div>
      </section>
    </div>
  );
}
