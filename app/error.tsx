"use client";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="px-5 py-24 sm:px-8">
      <h1 className="wide text-4xl font-semibold">
        This page failed to render
      </h1>
      <p className="text-ink-2 mt-4 text-lg">
        Try loading it again. If it keeps failing, email me and I&apos;ll fix
        it.
      </p>
      <button
        onClick={reset}
        className="border-ink bg-ink text-paper mt-8 border px-4 py-2"
      >
        Load again
      </button>
    </section>
  );
}
