"use client";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="px-5 py-24 sm:px-8">
      <h1 className="wide text-4xl font-semibold">This page failed to render</h1>
      <p className="mt-4 text-lg text-ink-2">Try loading it again. If it keeps failing, email me and I&apos;ll fix it.</p>
      <button onClick={reset} className="mt-8 border border-ink bg-ink px-4 py-2 text-paper">
        Load again
      </button>
    </section>
  );
}
