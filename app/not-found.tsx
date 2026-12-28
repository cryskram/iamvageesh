import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="px-5 py-24 sm:px-8">
      <h1 className="wide text-6xl font-semibold">404</h1>
      <p className="mt-4 font-mono text-sm">
        fatal: path does not exist in &apos;main&apos;
      </p>
      <p className="text-ink-2 mt-2 text-lg">
        Nothing here. The link probably has a typo.
      </p>
      <Link href="/" className="btn btn-primary mt-8">
        Back to main
      </Link>
    </section>
  );
}
