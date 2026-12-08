import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-white/5 py-10">
      <div className="mx-auto w-full max-w-5xl px-4 text-center sm:px-6">
        <p className="text-lg font-black">
          <span className="text-accent">✦</span> AllTest
        </p>
        <div className="mt-4 flex justify-center gap-6 text-sm font-semibold text-muted">
          <Link href="/" className="hover:text-paper">Home</Link>
          <Link href="/personality-quizzes/" className="hover:text-paper">All Quizzes</Link>
        </div>
        <p className="mx-auto mt-6 max-w-2xl text-xs leading-relaxed text-muted">
          Every quiz on AllTest is a light-hearted, unscientific personality test made for fun.
          Results are vibes, not diagnoses, and do not replace professional advice.
        </p>
        <p className="mt-4 text-xs text-muted">© 2026 AllTest. Made for fun.</p>
      </div>
    </footer>
  );
}
