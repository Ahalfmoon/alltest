import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-ink/85 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="text-xl font-black tracking-tight">
          <span className="text-accent">✦</span> AllTest
        </Link>
        <nav className="flex items-center gap-6 text-sm font-bold">
          <Link href="/personality-quizzes/" className="text-paper/85 hover:text-accent">
            All Quizzes
          </Link>
        </nav>
      </div>
    </header>
  );
}
