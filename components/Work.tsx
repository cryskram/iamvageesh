import { projects } from "@/data/projects";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const link = "underline underline-offset-4 hover:no-underline";
const dash = "relative pl-4 before:absolute before:left-0 before:content-['–']";

export default function Work() {
  const head = projects.find((p) => p.tier === "headline")!;
  const selected = projects.filter((p) => p.tier === "selected");
  const small = projects.filter((p) => p.tier === "small");

  return (
    <>
      <article
        id={`p-${head.id}`}
        className="border-ink grid gap-6 border-2 p-5 sm:p-7 md:grid-cols-[minmax(0,1fr)_14rem]"
      >
        <div>
          <p className="text-ink-2 text-sm">
            What I&apos;m building most right now
          </p>
          <h3 className="wide mt-1 text-4xl font-semibold tracking-tight sm:text-5xl">
            {head.name}
          </h3>
          <p className="mt-3 max-w-[48ch] text-xl leading-snug">
            {head.summary}
          </p>
          <ul className="mt-5 max-w-[62ch] space-y-1.5">
            {head.details?.map((d) => (
              <li key={d} className={dash}>
                {d}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col justify-between gap-6">
          <p className="text-ink-2 font-mono text-[12.5px] leading-relaxed">
            {head.tools.join(", ")}
          </p>
          <div className="flex flex-col gap-2">
            <a
              href={head.live}
              {...ext}
              className="border-ink bg-ink text-paper border px-3 py-2 text-center hover:opacity-85"
            >
              Play your year
            </a>
            <a
              href={`${head.live}/@cryskram`}
              {...ext}
              className="border-ink hover:bg-ink/10 border px-3 py-2 text-center"
            >
              Hear mine
            </a>
            <a
              href={head.repo}
              {...ext}
              className={`${link} text-center text-sm`}
            >
              Source
            </a>
          </div>
        </div>
      </article>

      <ul className="border-ink mt-10 border-t">
        {selected.map((p) => (
          <li key={p.id} id={`p-${p.id}`} className="border-ink border-b">
            <details className="group">
              <summary className="hover:bg-ink/5 grid cursor-pointer list-none grid-cols-[1fr_auto] gap-x-6 gap-y-1 py-4 md:grid-cols-[10rem_1fr_auto] [&::-webkit-details-marker]:hidden">
                <span className="semi-wide flex flex-col text-lg font-semibold">
                  {p.name}
                  {p.note && (
                    <span
                      className="text-ink-2 font-mono text-[11px] font-normal"
                      style={{ fontVariationSettings: "normal" }}
                    >
                      {p.note}
                    </span>
                  )}
                </span>
                <span
                  aria-hidden="true"
                  className="self-center font-mono text-lg leading-none transition-transform group-open:rotate-45 md:order-3"
                >
                  +
                </span>
                <span className="text-ink-2 md:text-ink col-span-2 max-w-[62ch] md:col-span-1">
                  {p.summary}
                </span>
              </summary>
              <div className="grid gap-4 pb-5 md:grid-cols-[10rem_1fr]">
                <p className="text-ink-2 font-mono text-[12.5px] leading-relaxed">
                  {p.tools.join(", ")}
                </p>
                <div>
                  {p.details && (
                    <ul className="max-w-[62ch] space-y-1.5">
                      {p.details.map((d) => (
                        <li key={d} className={dash}>
                          {d}
                        </li>
                      ))}
                    </ul>
                  )}
                  <p className="mt-3 flex gap-4 text-sm">
                    {p.repo && (
                      <a href={p.repo} {...ext} className={link}>
                        Source
                      </a>
                    )}
                    {p.live && (
                      <a href={p.live} {...ext} className={link}>
                        Live site
                      </a>
                    )}
                    {p.id === "phoenix" && (
                      <a href="#phoenix" className={link}>
                        Try the deploy
                      </a>
                    )}
                    {!p.repo && !p.live && p.id !== "phoenix" && (
                      <span className="text-ink-2">Source is private</span>
                    )}
                  </p>
                </div>
              </div>
            </details>
          </li>
        ))}
      </ul>

      <h3 className="semi-wide mt-12 mb-3 font-semibold">Smaller things</h3>
      <ul className="grid gap-x-10 gap-y-3 md:grid-cols-2">
        {small.map((p) => (
          <li key={p.id} id={`p-${p.id}`} className="border-rule border-t pt-3">
            <a
              href={p.repo ?? p.live}
              {...ext}
              className={`${link} font-medium`}
            >
              {p.name}
            </a>
            <p className="text-ink-2 text-sm">{p.summary}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
