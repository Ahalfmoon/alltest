import Link from "next/link";
import type { QuizConfig } from "@/lib/types";

export default function QuizCard({
  quiz,
  large = false,
  image = null,
}: {
  quiz: QuizConfig;
  large?: boolean;
  image?: string | null;
}) {

  return (
    <Link
      href={`/${quiz.slug}/`}
      className="card-surface card-lift group relative block overflow-hidden"
    >
      <div
        className={`art-area relative flex items-end justify-between ${
          large ? "h-52" : "h-32"
        }`}
        style={{
          background: `linear-gradient(135deg, ${quiz.gradient[0]} 0%, ${quiz.gradient[1]} 100%)`,
        }}
      >
        {image ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={image}
              alt={`${quiz.name} cover`}
              className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/20" />
          </>
        ) : (
          <div className="art-glow" />
        )}
        <span
          className={`relative z-10 pl-5 pb-4 ${
            large ? "text-8xl" : "text-5xl"
          } drop-shadow-lg transition duration-300 group-hover:scale-110 group-hover:-rotate-6`}
        >
          {quiz.symbol}
        </span>
        <span className="relative z-10 mb-4 mr-4 rounded-full bg-black/35 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-white/90 backdrop-blur">
          {quiz.badge}
        </span>
      </div>
      <div className="p-5">
        <h3 className={`font-extrabold leading-snug ${large ? "text-2xl" : "text-lg"}`}>
          {quiz.h1}
        </h3>
        <p className={`mt-2 text-muted ${large ? "text-sm" : "text-[13px]"}`}>{quiz.cardHook}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-xs font-semibold text-muted">
            {quiz.questions.length} Q · {quiz.characters.length} results
          </span>
          <span className="text-sm font-bold text-accent group-hover:underline">Play →</span>
        </div>
      </div>
    </Link>
  );
}
