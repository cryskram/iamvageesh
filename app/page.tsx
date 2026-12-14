import Pipeline from "@/components/Pipeline";
import Work from "@/components/Work";
import { archive } from "@/data/projects";
import {
  EMAIL,
  RESUME,
  experience,
  leadership,
  links,
  stack,
} from "@/data/site";

function Section({
  id,
  title,
  aside,
  children,
}: {
  id: string;
  title: string;
  aside?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="border-ink scroll-mt-16 border-t px-5 py-14 sm:px-8 md:py-20"
    >
      <div className="mb-8 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
        <h2
          id={`${id}-title`}
          className="semi-wide text-2xl font-semibold md:text-3xl"
        >
          {title}
        </h2>
        {aside && <div className="text-ink-2 max-w-[46ch]">{aside}</div>}
      </div>
      {children}
    </section>
  );
}

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function Home() {
  return (
    <>
      <section className="px-5 pt-16 pb-14 sm:px-8 md:pt-24 md:pb-20">
        <h1 className="wide text-[clamp(2.6rem,10.4vw,8.4rem)] leading-[0.9] font-semibold tracking-[-0.035em]">
          Vageesh G N
        </h1>
        <div className="mt-8 grid gap-6 md:mt-12 md:grid-cols-[1.1fr_1fr] md:gap-12">
          <p className="max-w-[30ch] text-2xl leading-snug md:text-[1.75rem]">
            I build backend services in Go, and the infrastructure that ships
            and runs them.
          </p>
          <div className="text-ink-2 max-w-[52ch] space-y-4">
            <p>
              Backend intern at TapInvest and research intern at Samsung
              R&amp;D, in my final year of AI and ML at BMSCE, Bengaluru. Lately
              my evenings go to Terraform, Ansible, Kubernetes and a NixOS
              machine I can rebuild from scratch.
            </p>
            <p className="text-ink flex flex-wrap gap-x-5 gap-y-1">
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  {...ext}
                  className="underline underline-offset-4 hover:no-underline"
                >
                  {l.label}
                </a>
              ))}
              <a
                href={`mailto:${EMAIL}`}
                className="underline underline-offset-4 hover:no-underline"
              >
                Email
              </a>
            </p>
          </div>
        </div>
      </section>

      <Section
        id="pipeline"
        title="From commit to production"
        aside="The delivery path I'm building in bastionZero. Pick an environment, run it, or open any stage to see the exact command."
      >
        <Pipeline />
      </Section>

      <Section
        id="work"
        title="Selected work"
        aside="Open a row for what I did and how."
      >
        <Work />
        <details className="group mt-10">
          <summary className="text-ink-2 hover:text-ink cursor-pointer list-none [&::-webkit-details-marker]:hidden">
            <span className="font-mono">{"[+] "}</span>Earlier, mostly web (
            {archive.length})
          </summary>
          <table className="mt-4 w-full text-left text-sm">
            <thead className="sr-only">
              <tr>
                <th>Project</th>
                <th>What it is</th>
                <th>Built with</th>
                <th>Links</th>
              </tr>
            </thead>
            <tbody>
              {archive.map((a) => (
                <tr
                  key={a.name}
                  className="border-rule border-t align-baseline"
                >
                  <td className="py-2.5 pr-4 font-medium">{a.name}</td>
                  <td className="text-ink-2 hidden py-2.5 pr-4 sm:table-cell">
                    {a.summary}
                  </td>
                  <td className="text-ink-2 hidden py-2.5 pr-4 font-mono text-xs md:table-cell">
                    {a.stack}
                  </td>
                  <td className="py-2.5 text-right whitespace-nowrap">
                    {a.repo && (
                      <a
                        href={a.repo}
                        {...ext}
                        className="underline underline-offset-4 hover:no-underline"
                      >
                        Source
                      </a>
                    )}
                    {a.live && (
                      <a
                        href={a.live}
                        {...ext}
                        className="ml-4 underline underline-offset-4 hover:no-underline"
                      >
                        Live
                      </a>
                    )}
                    {!a.repo && !a.live && (
                      <span className="text-ink-2">Private</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </details>
      </Section>

      <Section id="experience" title="Experience">
        <ol className="border-ink border-t">
          {experience.map((e) => (
            <li
              key={e.org}
              className="border-ink grid gap-x-8 gap-y-2 border-b py-6 md:grid-cols-[12rem_1fr]"
            >
              <p className="text-ink-2 font-mono text-sm">{e.when}</p>
              <div>
                <h3 className="semi-wide text-lg font-semibold">{e.org}</h3>
                <p className="text-ink-2">{e.role}</p>
                <ul className="mt-3 max-w-[68ch] space-y-1.5">
                  {e.points.map((p) => (
                    <li
                      key={p}
                      className="relative pl-4 before:absolute before:left-0 before:content-['–']"
                    >
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
        <h3 className="semi-wide mt-12 mb-3 font-semibold">Leading things</h3>
        <ul className="grid gap-x-10 gap-y-4 md:grid-cols-2">
          {leadership.map((l) => (
            <li key={l.what}>
              <p>
                {l.what}{" "}
                <span className="text-ink-2 font-mono text-xs">{l.when}</span>
              </p>
              {l.note && <p className="text-ink-2 text-sm">{l.note}</p>}
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="stack"
        title="Stack"
        aside="What I reach for, roughly from the metal up."
      >
        <dl className="border-ink border-t">
          {stack.map((s) => (
            <div
              key={s.area}
              className="border-rule grid gap-x-8 border-b py-3 sm:grid-cols-[14rem_1fr]"
            >
              <dt className="text-ink-2">{s.area}</dt>
              <dd>{s.tools}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="contact" title="Get in touch">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="max-w-[44ch] text-lg">
              Looking for backend, platform or DevOps work. Email is the fastest
              way to reach me.
            </p>
            <a
              href={`mailto:${EMAIL}`}
              className="border-ink hover:bg-ink hover:text-paper mt-5 inline-block border-b-2 text-[clamp(1.15rem,3.2vw,2rem)] font-semibold break-all"
            >
              {EMAIL}
            </a>
          </div>
          <ul className="space-y-2 self-end">
            {links.map((l) => (
              <li
                key={l.label}
                className="border-rule flex justify-between gap-6 border-b pb-2"
              >
                <span className="text-ink-2">{l.label}</span>
                <a
                  href={l.href}
                  {...ext}
                  className="underline underline-offset-4 hover:no-underline"
                >
                  {l.handle}
                </a>
              </li>
            ))}
            <li className="border-rule flex justify-between gap-6 border-b pb-2">
              <span className="text-ink-2">Resume</span>
              <a
                href={RESUME}
                {...ext}
                className="underline underline-offset-4 hover:no-underline"
              >
                PDF, July 2026
              </a>
            </li>
          </ul>
        </div>
      </Section>
    </>
  );
}
