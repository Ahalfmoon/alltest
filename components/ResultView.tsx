"use client";

import { useEffect, useState } from "react";
import type { QuizConfig } from "@/lib/types";
import type { QuizResult } from "@/lib/scoring";
import { RESULT_THEMES } from "@/lib/result-themes";
import { downloadResultImage } from "@/lib/result-image";
import { getCelebrityMatch } from "@/lib/celebrity";
import DistributionCurve from "./DistributionCurve";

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
  const { character, match, rank, topPercent, percentile, certId, comparisonLabel, leaderboard } =
    result;
  const buddy = config.characters.find((c) => c.id === character.buddy);
  const celebrity = getCelebrityMatch(config.slug, character.id);

  useEffect(() => {
    setUrl(window.location.href);
  }, []);

  const shareText = `I got ${character.name} — ${topPercent} · #${rank} of ${leaderboard.length} ${character.symbol} ${config.h1}`;

  async function copyResult() {
    try {
      await navigator.clipboard.writeText(`${shareText} ${url}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  }

  const maxRaw = Math.max(...leaderboard.map((r) => r.raw));
  const topThree = leaderboard.slice(0, 3);

  const cardData = {
    quizName: config.name,
    name: character.name,
    title: character.title,
    quote: character.quote,
    match,
    symbol: character.symbol,
    rank,
    topPercent,
    percentile,
    certId,
    comparisonLabel,
    leaderboard: leaderboard.map((r) => ({
      name: r.character.name,
      symbol: r.character.symbol,
      raw: r.raw,
      pct: r.pct,
      rank: r.rank,
      isMine: r.character.id === character.id,
    })),
  };

  return (
    <div className="mx-auto max-w-2xl">
      <p className="text-center text-sm font-bold tracking-widest text-teal">
        ✦ YOUR RESULT ✦
      </p>

      {/* Hero result card — the screenshotable centerpiece */}
      <div
        className="animate-pop-in mt-4 rounded-[28px] border border-white/10 p-8 text-center shadow-2xl sm:p-10"
        style={{
          background: `linear-gradient(160deg, ${theme.cardColors[0]}, ${theme.cardColors[1]})`,
          color: theme.text,
        }}
      >
        <div className="flex flex-wrap items-center justify-center gap-2">
          <span
            className="rounded-full px-4 py-1.5 text-sm font-black tracking-wider"
            style={{ background: theme.accent, color: theme.bg }}
          >
            #{rank} OF {leaderboard.length}
          </span>
          <span
            className="rounded-full border-2 px-4 py-1.5 text-sm font-black tracking-wider"
            style={{ borderColor: theme.text, color: theme.text }}
          >
            {topPercent}
          </span>
          <span
            className="rounded-full border px-4 py-1.5 text-sm font-bold"
            style={{ borderColor: theme.subtext, color: theme.subtext }}
          >
            {match}% ALIGNMENT
          </span>
        </div>

        <div className="mt-5 text-7xl sm:text-8xl">{character.symbol}</div>
        <h2 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">
          {character.name}
        </h2>
        <p className="mt-2 text-lg italic" style={{ color: theme.subtext }}>
          {character.title}
        </p>

        <p
          className="mt-4 text-sm font-bold uppercase tracking-[0.2em]"
          style={{ color: theme.subtext }}
        >
          {comparisonLabel}
        </p>

        <p className="mt-5 text-xl font-semibold italic leading-snug">
          "{character.quote}"
        </p>

        <div
          className="mt-6 flex items-center justify-center gap-2 border-t pt-4 text-[11px] font-bold uppercase tracking-widest"
          style={{ borderColor: `${theme.subtext}33`, color: theme.subtext }}
        >
          <span>✦ Certificate No. {certId}</span>
        </div>
      </div>

      {/* Where you land — distribution curve */}
      <div className="card-surface mt-5 rounded-3xl p-6">
        <div className="mb-1 flex items-baseline justify-between">
          <h3 className="font-black tracking-tight">Where you land</h3>
          <span className="text-xs font-bold text-muted">vs. all test-takers</span>
        </div>
        <DistributionCurve
          percentile={percentile}
          accent={theme.accent}
          text={theme.text}
          subtext={theme.subtext}
        />
      </div>

      {/* Your blueprint — top 3 traits with labels, like a cognitive profile */}
      <div className="card-surface mt-5 rounded-3xl p-6">
        <div className="mb-4 flex items-baseline justify-between">
          <h3 className="font-black tracking-tight">Your blueprint</h3>
          <span className="text-xs font-bold text-muted">top traits of your result</span>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          {topThree.map((r, i) => {
            const label = i === 0 ? "your strong suit" : i === 1 ? "solid" : "room to grow";
            const isMine = r.character.id === character.id;
            return (
              <div
                key={r.character.id}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
              >
                <div className="flex items-center gap-2">
                  <span className="text-xl">{r.character.symbol}</span>
                  <span className="truncate text-sm font-extrabold">
                    {r.character.name}
                  </span>
                </div>
                <p className="mt-2 text-2xl font-black tabular-nums text-paper">
                  {r.pct}
                  <span className="ml-0.5 text-sm font-bold text-muted">%</span>
                </p>
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${r.pct}%`,
                      background: isMine
                        ? `linear-gradient(90deg, ${theme.cardColors[0]}, ${theme.accent})`
                        : "rgba(255,255,255,0.25)",
                    }}
                  />
                </div>
                <p
                  className="mt-2 text-[11px] font-bold uppercase tracking-wider"
                  style={{ color: i === 0 ? theme.accent : "var(--color-muted)" }}
                >
                  {label}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {character.keywords.map((k) => (
            <span
              key={k}
              className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-bold text-paper"
            >
              {k}
            </span>
          ))}
        </div>
        <p className="mt-4 leading-relaxed text-muted">{character.description}</p>

        {celebrity && (
          <div className="mt-5 rounded-2xl border border-gold/30 bg-gold/5 p-4">
            <p className="text-[11px] font-black uppercase tracking-widest text-gold">
              You share a vibe with
            </p>
            <p className="mt-1 text-sm font-semibold leading-relaxed text-paper">
              {celebrity}
            </p>
          </div>
        )}

        {buddy && (
          <p className="mt-4 text-sm font-semibold text-teal">
            {character.symbol} partner in crime: {buddy.symbol} {buddy.name} —
            you two would make an interesting pair.
          </p>
        )}
      </div>

      {/* How you compare — full leaderboard */}
      <div className="card-surface mt-5 rounded-3xl p-6">
        <div className="mb-4 flex items-baseline justify-between">
          <h3 className="font-black tracking-tight">How you compare</h3>
          <span className="text-xs font-bold text-muted">all {leaderboard.length} result types</span>
        </div>
        <div className="space-y-2.5">
          {leaderboard.map((r) => {
            const isMine = r.character.id === character.id;
            const barWidth = maxRaw > 0 ? (r.raw / maxRaw) * 100 : 0;
            return (
              <div key={r.character.id} className="flex items-center gap-3">
                <span
                  className={`w-6 text-center text-sm font-black ${
                    isMine ? "text-accent" : "text-muted"
                  }`}
                >
                  {r.rank}
                </span>
                <span className="w-6 text-center text-xl">{r.character.symbol}</span>
                <div className="min-w-0 flex-1">
                  <div className="mb-1 flex items-baseline justify-between">
                    <span
                      className={`truncate text-sm font-bold ${
                        isMine ? "text-paper" : "text-muted"
                      }`}
                    >
                      {isMine ? "→ " : ""}
                      {r.character.name}
                    </span>
                    <span
                      className={`ml-2 text-xs font-black tabular-nums ${
                        isMine ? "text-accent" : "text-muted"
                      }`}
                    >
                      {r.raw} pts · {r.pct}%
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{
                        width: `${barWidth}%`,
                        background: isMine
                          ? `linear-gradient(90deg, ${theme.cardColors[0]}, ${theme.accent})`
                          : "rgba(255,255,255,0.18)",
                        boxShadow: isMine ? `0 0 12px ${theme.accent}80` : "none",
                      }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Theme picker */}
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

      {/* Share CTA */}
      <p className="mt-5 text-center text-sm font-semibold text-muted">
        share your result ✦ tag a friend who needs to take this
      </p>
      <div className="mt-3 flex flex-wrap justify-center gap-2">
        <button
          onClick={() => downloadResultImage(theme, cardData, "square")}
          className="btn-accent px-5 py-2.5 text-sm"
        >
          ↓ Result card (IG/X)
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

      <p className="mt-6 text-center text-xs leading-relaxed text-muted">
        Everything runs in your browser — your answers never leave your device.
        Anonymous, no signup, no tracking.
      </p>

      <div className="mt-6 text-center">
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
