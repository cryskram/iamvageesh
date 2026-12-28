"use client";

import { ext, links } from "@/data/site";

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
        Try loading it again. If it keeps failing, tell me on{" "}
        <a
          href={`${links[0].href}/iamvageesh/issues`}
          {...ext}
          className="link"
        >
          GitHub
        </a>
        .
      </p>
      <button onClick={reset} className="btn btn-primary mt-8">
        Load again
      </button>
    </section>
  );
}
