import Log from "@/components/Log";
import OrbitRoute from "@/components/OrbitRoute";
import Stack from "@/components/Stack";
import { log } from "@/data/log";
import { roadmap } from "@/data/orbit";
import { EMAIL, RESUME, links, sections } from "@/data/site";
import { assertStackIsBacked } from "@/data/stack";

assertStackIsBacked();

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const link = "underline underline-offset-4 hover:no-underline";

function Section({
  id,
  aside,
  children,
}: {
  id: (typeof sections)[number]["id"];
  aside?: React.ReactNode;
  children: React.ReactNode;
}) {
  const title = sections.find((s) => s.id === id)!.title;
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="border-rule scroll-mt-14 border-t px-5 py-14 sm:px-8 md:py-20"
    >
      <div className="mb-10 flex flex-wrap items-baseline justify-between gap-x-10 gap-y-3">
        <h2
          id={`${id}-title`}
          className="semi-wide text-3xl leading-none font-semibold tracking-tight md:text-4xl"
        >
          <span
            aria-hidden="true"
            className="text-ink-2 mr-3 font-mono font-normal"
          >
            ##
          </span>
          {title}
        </h2>
        {aside && <div className="text-ink-2 max-w-[50ch]">{aside}</div>}
      </div>
      {children}
    </section>
  );
}

const box = { done: "[x]", now: "[~]", next: "[ ]" };
const since = log[log.length - 1].date.split(" ")[1];

export default function Home() {
  return (
    <>
      <header className="px-5 pt-16 pb-16 sm:px-8 md:pt-24 md:pb-24">
        <p className="text-ink-2 font-mono text-sm">README.md</p>
        <h1 className="semi-wide mt-6 text-[clamp(2.8rem,9vw,6.5rem)] leading-[0.92] font-semibold tracking-[-0.03em]">
          Vageesh G N
        </h1>
        <p className="mt-6 max-w-[34ch] text-xl leading-snug md:text-2xl">
          I build backend services, and the platforms other engineers ship them
          through.
        </p>
        <p className="text-ink-2 mt-10 font-mono text-sm">
          <span className="text-accent">HEAD -&gt; main</span>, {log.length}{" "}
          commits since {since}.{" "}
          <a href="#log" className={`${link} text-ink`}>
            Read the log
          </a>
        </p>
      </header>

      <Section id="about">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          <div className="max-w-[60ch] space-y-4 text-lg leading-relaxed">
            <p>
              I study AI and ML at BMSCE in Bengaluru, and the part I keep
              coming back to is everything around the models: the services that
              call them, the pipelines that feed them, and the machines they run
              on.
            </p>
            <p>
              So that&apos;s what I build. Go services, the platforms teams
              deploy through, and a NixOS setup I can rebuild from a Git repo
              when I break it, which I do.
            </p>
            <p>
              I like tools that tell you what they just did, failures that leave
              things exactly as they were, and READMEs short enough to finish.
            </p>
          </div>
          <dl className="border-ink self-start border-t text-[15px]">
            {[
              ["Currently", "Backend at TapInvest"],
              ["Building", "CommitFM and Orbit"],
              ["Runs", "NixOS on niri"],
              [
                "Off the clock",
                "Cartoons, and more sleep than this site suggests",
              ],
            ].map(([k, v]) => (
              <div
                key={k}
                className="border-rule grid grid-cols-[7.5rem_1fr] gap-3 border-b py-2.5"
              >
                <dt className="text-ink-2">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section
        id="log"
        aside="Jobs branch off main, projects run on their own lane. Open a commit to see what it added."
      >
        <Log />
      </Section>

      <Section
        id="orbit"
        aside="Where all of this is heading: an open-source platform that turns a single VM into a personal cloud."
      >
        <div className="border-ink border">
          <div className="border-rule flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b px-5 py-4">
            <p className="font-medium">
              <span className="border-ink-2 text-ink-2 mr-3 border px-1.5 py-0.5 font-mono text-xs">
                draft
              </span>
              orbit into main
            </p>
            <a
              href="https://github.com/cryskram/orbit"
              {...ext}
              className={`${link} text-sm`}
            >
              Follow along on GitHub
            </a>
          </div>
          <div className="px-5 py-6">
            <p className="semi-wide max-w-[26ch] text-[clamp(1.4rem,3.2vw,2.2rem)] leading-tight font-semibold tracking-tight">
              git push, and it&apos;s live at https://&lt;app&gt;.vageesh.in
            </p>
            <div className="mt-8">
              <OrbitRoute />
            </div>
          </div>
          <div className="border-rule grid gap-8 border-t px-5 py-6 md:grid-cols-[minmax(0,1fr)_15rem]">
            <ul className="grid gap-x-8 text-sm sm:grid-flow-col sm:grid-cols-2 sm:grid-rows-5">
              {roadmap.map((m) => (
                <li key={m.id} className="border-rule flex gap-3 border-b py-2">
                  <span
                    aria-hidden="true"
                    className={`font-mono ${m.status === "done" ? "text-accent" : "text-ink-2"}`}
                  >
                    {box[m.status]}
                  </span>
                  <span className={m.status === "next" ? "text-ink-2" : ""}>
                    {m.title}
                    {m.status === "now" && (
                      <span className="text-ink-2"> (in progress)</span>
                    )}
                  </span>
                  <span className="sr-only">
                    {{ done: ", done", now: "", next: ", planned" }[m.status]}
                  </span>
                </li>
              ))}
            </ul>
            <p className="text-ink-2 text-sm">
              Go for the CLI and agent, Docker to run apps, Traefik to route
              them, Cloudflare Tunnel for ingress, Terraform for the VM.
            </p>
          </div>
        </div>
      </Section>

      <Section
        id="stack"
        aside="Everything here is backed by something I built. Try it."
      >
        <Stack />
      </Section>

      <Section id="contact">
        <p className="max-w-[44ch] text-lg">
          Want to talk about Go, deploys or Nix? Email is the fastest way to
          reach me.
        </p>
        <a
          href={`mailto:${EMAIL}`}
          className="border-ink hover:bg-ink hover:text-paper mt-5 inline-block border-b-2 text-[clamp(1.1rem,3vw,1.9rem)] font-semibold break-all"
        >
          {EMAIL}
        </a>
        <div className="mt-12 font-mono text-sm">
          <p className="text-ink-2">$ git remote -v</p>
          <ul className="mt-2 space-y-1">
            {[
              ...links.map((l) => ({
                label: l.label.toLowerCase(),
                href: l.href,
                text: l.href.replace(/^https:\/\/(www\.)?/, ""),
              })),
              {
                label: "resume",
                href: RESUME,
                text: "vageesh.in/files/Resume.pdf",
              },
            ].map((r) => (
              <li
                key={r.label}
                className="grid grid-cols-[6rem_minmax(0,1fr)] gap-3"
              >
                <span className="text-ink-2">{r.label}</span>
                <a href={r.href} {...ext} className={`${link} truncate`}>
                  {r.text}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <p className="text-ink-2 mt-16 text-xs">
          Set in Archivo and Azeret Mono. No analytics, no cookies. Press /
          anywhere to jump around.
        </p>
      </Section>
    </>
  );
}
