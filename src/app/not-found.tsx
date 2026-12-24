import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The requested page could not be found.",
};

export default function NotFound() {
  return (
    <section
      aria-labelledby="not-found-heading"
      className="flex-1 flex items-center justify-center py-24"
    >
      <div className="flex flex-col items-start gap-5 max-w-md">
        <span className="text-xs font-mono text-[var(--accent)]">
          {"// 404 · Signal Lost"}
        </span>
        <h1
          id="not-found-heading"
          className="text-3xl sm:text-4xl font-semibold tracking-tight text-pretty"
        >
          This sector is uncharted
        </h1>
        <p className="text-sm text-[var(--text-muted)] leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist or was moved.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-5 py-3 min-h-11 rounded-lg text-sm font-mono font-medium border border-[var(--border)] text-[var(--accent)] hover:border-[var(--accent)] hover:bg-[var(--surface)] transition-[color,border-color,background-color,transform] duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
        >
          Return Home
        </Link>
      </div>
    </section>
  );
}
