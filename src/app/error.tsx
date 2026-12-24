"use client";

import { useEffect } from "react";

export default function Error({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    // Surface the digest so it can be matched against server-side logs.
    console.error(error);
  }, [error]);

  const digest =
    error instanceof Error && "digest" in error
      ? String((error as { digest?: string }).digest ?? "")
      : "";

  return (
    <section
      aria-labelledby="error-heading"
      className="flex-1 flex items-center justify-center py-24"
    >
      <div className="flex flex-col items-start gap-5 max-w-md">
        <span className="text-xs font-mono text-[var(--accent)]">
          {"// System · Fault Detected"}
        </span>
        <h1
          id="error-heading"
          className="text-3xl sm:text-4xl font-semibold tracking-tight text-pretty"
        >
          Something interrupted the reactor
        </h1>
        <p className="text-sm text-[var(--text-muted)] leading-relaxed">
          Something broke while loading this page. Try reloading this section.
        </p>
        {digest && (
          <p className="text-xs font-mono text-[var(--text-muted)] break-all">
            Reference: {digest}
          </p>
        )}
        <button
          type="button"
          onClick={() => retry()}
          className="inline-flex items-center gap-2 px-5 py-3 min-h-11 rounded-lg text-sm font-mono font-medium border border-[var(--border)] text-[var(--accent)] hover:border-[var(--accent)] hover:bg-[var(--surface)] transition-[color,border-color,background-color,transform] duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring cursor-pointer"
        >
          Try Again
        </button>
      </div>
    </section>
  );
}
