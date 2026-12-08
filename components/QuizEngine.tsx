"use client";

import { useEffect, useState } from "react";
import confetti from "canvas-confetti";
import type { QuizConfig } from "@/lib/types";
import { scoreQuiz, type QuizResult } from "@/lib/scoring";
import ResultView from "./ResultView";
import CrossRecommend from "./CrossRecommend";

export default function QuizEngine({ config }: { config: QuizConfig }) {
  const [phase, setPhase] = useState<"quiz" | "result">("quiz");
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [result, setResult] = useState<QuizResult | null>(null);

  useEffect(() => {
    if (phase !== "result") return;
    const defaults = { spread: 80, ticks: 250, zIndex: 50, colors: ["#EC4899", "#5ED4AD", "#D4A846", "#F8F8F8"] };
    confetti({ ...defaults, particleCount: 120, origin: { x: 0.2, y: 0.7 }, angle: 60 });
    confetti({ ...defaults, particleCount: 120, origin: { x: 0.8, y: 0.7 }, angle: 120 });
    const timer = setTimeout(() => {
      confetti({ ...defaults, particleCount: 80, origin: { x: 0.5, y: 0.4 }, spread: 120 });
    }, 350);
    return () => clearTimeout(timer);
  }, [phase]);

  function choose(optionIndex: number) {
    const next = [...answers];
    next[current] = optionIndex;
    setAnswers(next);
    if (current + 1 < config.questions.length) {
      setCurrent(current + 1);
    } else {
      setResult(scoreQuiz(config, next));
      setPhase("result");
    }
  }

  function retake() {
    setAnswers([]);
    setCurrent(0);
    setResult(null);
    setPhase("quiz");
  }

  if (phase === "quiz") {
    const q = config.questions[current];
    const progress = (current / config.questions.length) * 100;
    return (
      <div className="mx-auto max-w-2xl">
        <div className="card-surface px-6 py-10 text-center sm:px-10">
          <div className="text-6xl">{config.symbol}</div>
          <h1 className="text-glow mt-5 text-4xl font-black tracking-tight sm:text-5xl">
            {config.h1}
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-muted">
            {config.tagline}
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs font-semibold text-paper/80">
            <span className="rounded-full border border-white/10 px-3 py-1.5">
              {config.questions.length} questions
            </span>
            <span className="rounded-full border border-white/10 px-3 py-1.5">~2 min</span>
            <span className="rounded-full border border-white/10 px-3 py-1.5">
              {config.characters.length} possible characters
            </span>
            <span className="rounded-full bg-teal/90 px-3 py-1.5 text-ink">100% free</span>
          </div>
          <p className="mt-4 text-xs text-muted">no signup · just for fun · share your result</p>
        </div>

        <div className="mt-8 flex items-center justify-between text-xs font-semibold text-muted">
          <span>
            Question {current + 1} of {config.questions.length}
          </span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-accent transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div key={current} className="animate-slide-in mt-8">
          <h2 className="text-2xl font-extrabold leading-snug sm:text-3xl">{q.text}</h2>
          <div className="mt-7 grid gap-3">
            {q.options.map((opt, i) => (
              <button
                key={i}
                onClick={() => choose(i)}
                className="option-card px-6 py-5 text-left text-base font-semibold"
              >
                {opt.text}
              </button>
            ))}
          </div>
        </div>
        {current > 0 && (
          <button
            onClick={() => setCurrent(current - 1)}
            className="mt-6 text-sm font-semibold text-muted hover:text-paper"
          >
            ← Back
          </button>
        )}
      </div>
    );
  }

  return (
    <div>
      {result && <ResultView config={config} result={result} onRetake={retake} />}
      <CrossRecommend slugs={config.related} />
    </div>
  );
}
