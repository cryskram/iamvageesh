/** A git ref badge: green outline for HEAD, blue pill for everything else. */
export default function Ref({ r }: { r: string }) {
  return (
    <span
      className={`ml-2 ${
        r.startsWith("HEAD")
          ? "border-accent text-accent rounded-md border px-1.5 font-mono text-xs font-semibold whitespace-nowrap"
          : "ref"
      }`}
    >
      {r}
    </span>
  );
}
