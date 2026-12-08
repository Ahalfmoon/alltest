"use client";

import { useEffect, useState } from "react";
import type { QuizConfig } from "@/lib/types";
import type { QuizResult } from "@/lib/scoring";
import { RESULT_THEMES } from "@/lib/result-themes";
import { downloadResultImage } from "@/lib/result-image";

interface Props {
  config: QuizConfig;
  result: QuizResult;
  onRetake: () => void;
}

export default function ResultView({ config, result, onRetake }: Props) {
  const [themeIdx, setThemeIdx] = useState(0);
  const [copied, setCopied] = useState(false);
  const [url, setUrl] = useState("");
  const theme = RESULT_THEMES[themeIdx];
  const { character, match } = result;
  const buddy = config.characters.find((c) => c.id === character.buddy);

  useEffect(() => {
    setUrl(window.location.href);
  }, []);

  const shareText = `I got ${character.name} — "${character.title}" ${character.symbol} ${config.h1} →`;

  async function copyResult() {
    try {
      await navigator.clipboard.writeText(`${shareText} ${url}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  }

  const cardData = {
    quizName: config.name,
    name: character.name,
    title: character.title,
    quote: character.quote,
    match,
    symbol: character.symbol,
  };

  return (
    <div className="mx-auto max-w-xl">
      <p className="text-center text-sm font-bold tracking-widest text-teal">
        ✦ YOUR RESULT ✦
      </p>

      <div
        className="animate-pop-in mt-4 rounded-[28px] border border-white/10 p-8 text-center shadow-2xl sm:p-10"
        style={{
          background: `linear-gradient(160deg, ${theme.cardColors[0]}, ${theme.cardColors[1]})`,
          color: theme.text,
        }}
      >
        <div className="text-7xl">{character.symbol}</div>
        <h2 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">
          {character.name}
        </h2>
        <p className="mt-2 text-lg italic" style={{ color: theme.subtext }}>
          {character.title}
        </p>
        <span
          className="mt-5 inline-block rounded-full px-5 py-2 text-sm font-extrabold"
          style={{ background: theme.accent, color: theme.bg }}
        >
          {match}% MATCH
        </span>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {character.keywords.map((k) => (
            <span
              key={k}
              className="rounded-full border px-3 py-1 text-xs font-bold"
              style={{ borderColor: theme.subtext, color: theme.text }}
            >
              {k}
            </span>
          ))}
        </div>
        <p className="mt-6 text-xl font-semibold italic leading-snug">
          “{character.quote}”
        </p>
        <p
          className="mt-5 text-left text-[15px] leading-relaxed"
          style={{ color: theme.subtext }}
        >
          {character.description}
        </p>
        {buddy && (
          <p className="mt-5 text-sm font-semibold" style={{ color: theme.subtext }}>
            {character.symbol} partner in crime: {buddy.symbol} {buddy.name}
          </p>
        )}
      </div>

      <div className="mt-5 flex items-center justify-center gap-3">
        {RESULT_THEMES.map((t, i) => (
          <button
            key={t.id}
            title={t.label}
            onClick={() => setThemeIdx(i)}
            className={`h-8 w-8 rounded-full border-2 transition ${
              i === themeIdx ? "border-accent scale-110" : "border-white/20"
            }`}
            style={{ background: `linear-gradient(135deg, ${t.cardColors[0]}, ${t.accent})` }}
          />
        ))}
      </div>

      <p className="mt-5 text-center text-sm font-semibold text-muted">
        share your result ✦ tag a friend who needs to take this
      </p>
      <div className="mt-3 flex flex-wrap justify-center gap-2">
        <button
          onClick={() => downloadResultImage(theme, cardData, "square")}
          className="btn-accent px-5 py-2.5 text-sm"
        >
          ↓ Result card
        </button>
        <button
          onClick={() => downloadResultImage(theme, cardData, "portrait")}
          className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold hover:border-accent"
        >
          ↓ Pinterest size
        </button>
        <button
          onClick={copyResult}
          className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold hover:border-accent"
        >
          {copied ? "Copied ✓" : "Copy result"}
        </button>
        <a
          href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(url)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold hover:border-accent"
        >
          Share on X
        </a>
        <a
          href={`https://pinterest.com/pin/create/button/?url=${encodeURIComponent(url)}&description=${encodeURIComponent(shareText)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold hover:border-accent"
        >
          Pin it
        </a>
      </div>

      <div className="mt-8 text-center">
        <button
          onClick={onRetake}
          className="rounded-full border border-accent px-8 py-3 text-sm font-bold text-accent hover:bg-accent/10"
        >
          ↻ Retake quiz
        </button>
      </div>
    </div>
  );
}
