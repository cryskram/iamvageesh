import Link from "next/link";

export default function NotFound() {
  return (
    <section className="px-5 py-24 sm:px-8">
      <h1 className="wide text-6xl font-semibold">404</h1>
      <p className="mt-4 text-lg text-ink-2">Nothing is drawn at this address.</p>
      <Link href="/" className="mt-8 inline-block border border-ink bg-ink px-4 py-2 text-paper">
        Back to the main sheet
      </Link>
    </section>
  );
}
