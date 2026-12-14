import Link from "next/link";

export default function NotFound() {
  return (
    <section className="px-5 py-24 sm:px-8">
      <h1 className="wide text-6xl font-semibold">404</h1>
      <p className="text-ink-2 mt-4 text-lg">
        Nothing is drawn at this address.
      </p>
      <Link
        href="/"
        className="border-ink bg-ink text-paper mt-8 inline-block border px-4 py-2"
      >
        Back to the main sheet
      </Link>
    </section>
  );
}
