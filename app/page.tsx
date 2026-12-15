import Log from "@/components/Log";
import OrbitRoute from "@/components/OrbitRoute";
import Stack from "@/components/Stack";
import { log } from "@/data/log";
import { roadmap } from "@/data/orbit";
import EmailButtons from "@/components/EmailButtons";
import { RESUME, links, sections } from "@/data/site";
import { assertStackIsBacked } from "@/data/stack";

assertStackIsBacked();

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const link = "link";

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
const topics = ["go", "kubernetes", "terraform", "ansible", "nix", "docker"];

export default function Home() {
  return (
    <>
      <header className="grid gap-8 px-5 pt-10 pb-12 sm:px-8 md:pt-14 lg:grid-cols-[minmax(0,1fr)_16rem]">
        <div className="box rise min-w-0 overflow-hidden">
          <a
            href="#log"
            className="border-rule bg-paper-2 hover:bg-hover flex items-center gap-3 border-b px-4 py-2.5 text-sm"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://github.com/cryskram.png?size=48"
              alt=""
              width={20}
              height={20}
              className="rounded-full"
            />
            <span className="font-semibold">cryskram</span>
            <span className="text-ink-2 min-w-0 flex-1 truncate">
              {log[0].subject}
            </span>
            <span className="text-ink-2 hidden font-mono text-xs sm:inline">
              {log[0].date}
            </span>
            <span className="shrink-0 font-semibold">{log.length} commits</span>
          </a>
          <p className="border-rule flex items-center gap-2 border-b px-4 py-2.5 text-sm font-semibold">
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              width="16"
              height="16"
              className="fill-ink-2"
            >
              <path d="M2 2.5A1.5 1.5 0 0 1 3.5 1H7a2 2 0 0 1 1 .27A2 2 0 0 1 9 1h3.5A1.5 1.5 0 0 1 14 2.5v9a1.5 1.5 0 0 1-1.5 1.5H9.25a.75.75 0 0 0-.75.75.75.75 0 0 1-1 0 .75.75 0 0 0-.75-.75H3.5A1.5 1.5 0 0 1 2 11.5v-9Zm1.5 0v9h3.25c.27 0 .52.05.75.14V3a.5.5 0 0 0-.5-.5H3.5Zm5 .5v8.64c.23-.09.48-.14.75-.14h3.25v-9H9a.5.5 0 0 0-.5.5Z" />
            </svg>
            README.md
          </p>
          <div className="px-5 py-10 sm:px-8 md:py-14">
            <h1 className="semi-wide text-[clamp(2.3rem,8vw,5.5rem)] leading-[0.95] font-semibold tracking-[-0.015em]">
              Vageesh G&nbsp;N
            </h1>
            <p className="mt-5 max-w-[34ch] text-xl leading-snug md:text-2xl">
              I build backend services, and the platforms other engineers ship
              them through.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              <a href="#log" className="btn btn-primary">
                Read the log
              </a>
              <a href="#orbit" className="btn">
                See what&apos;s next
              </a>
            </div>
            <p className="text-ink-2 mt-8 font-mono text-xs">
              <span className="text-accent">HEAD -&gt; main</span>, {log.length}{" "}
              commits since {since}
            </p>
          </div>
        </div>

        <aside className="rise text-[15px]" aria-label="About this repository">
          <h2 className="font-semibold">About</h2>
          <p className="mt-3">
            Backend and platform engineer. Go services, deploy platforms, and
            servers described in code.
          </p>
          <ul className="text-ink-2 mt-4 space-y-2 text-sm">
            <li>Bengaluru, India</li>
            {links.map((l) => (
              <li key={l.label}>
                <a href={l.href} {...ext} className="link font-semibold">
                  {l.href.replace(/^https:\/\/(www\.)?/, "")}
                </a>
              </li>
            ))}
          </ul>
          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Topics">
            {topics.map((t) => (
              <li key={t}>
                <a href="#stack" className="topic inline-block">
                  {t}
                </a>
              </li>
            ))}
          </ul>
          <h2 className="border-rule mt-6 border-t pt-4 font-semibold">
            Releases
          </h2>
          <p className="text-ink-2 mt-2 text-sm">
            No releases published. Orbit is still a draft.
          </p>
        </aside>
      </header>

      <Section
        id="log"
        aside="Work branches off main and merges back. Side projects run on their own lane. Open any commit to see its diff."
      >
        <Log />
      </Section>

      <Section id="about">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          <div className="max-w-[60ch] space-y-4 text-lg leading-relaxed">
            <p>
              I like technology most while it&apos;s changing, which works out,
              because it never stops. Every few months there&apos;s a new
              runtime, a new way to ship, or an old idea back with a better
              name, and I want to know how each one actually works. Usually by
              building something small with it, then breaking it on purpose.
            </p>
            <p>
              These days that curiosity lands on backend and infrastructure: Go
              services, the platforms code ships through, and servers I&apos;d
              rather describe in a file than click together. Even my laptop is a
              Git repo. NixOS rebuilds it exactly as it was, which is handy,
              because I break it more often than I&apos;d like to admit.
            </p>
            <p>
              I&apos;m studying at BMSCE in Bengaluru. The degree says AI and
              ML. My browser history says everything else.
            </p>
          </div>
          <dl className="box self-start px-4 text-[15px]">
            {[
              ["Currently", "Backend at TapInvest"],
              ["Building", "CommitFM and Orbit"],
              ["Runs", "NixOS on niri"],
              ["Learning", "Kubernetes, the hard way"],
              [
                "Off the clock",
                "Cartoons, and more sleep than this site suggests",
              ],
            ].map(([k, v]) => (
              <div
                key={k}
                className="border-rule grid grid-cols-[7.5rem_1fr] gap-3 border-b py-2.5 last:border-b-0"
              >
                <dt className="text-ink-2">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section
        id="orbit"
        aside="Where all of this is heading: an open-source platform that turns a single VM into a personal cloud."
      >
        <div className="box">
          <div className="border-rule bg-paper-2 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 rounded-t-md border-b px-5 py-3">
            <p className="flex flex-wrap items-center gap-x-2 gap-y-2 text-sm">
              <span className="bg-draft rounded-full px-3 py-1 font-medium text-white">
                Draft
              </span>
              <span className="text-ink-2">
                <span className="text-ink font-semibold">cryskram</span> wants
                to merge into <span className="ref">main</span> from{" "}
                <span className="ref">orbit</span>
              </span>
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
            <p className="semi-wide max-w-[26ch] text-[clamp(1.4rem,3.2vw,2.2rem)] leading-tight font-semibold">
              git push, and it&apos;s live at
              <span className="block">
                https://
                <wbr />
                &lt;app&gt;.vageesh.in
              </span>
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
        aside="Every tool here shows up in a job or project I can point to. Pick one to see where."
      >
        <Stack />
      </Section>

      <Section id="contact">
        <p className="max-w-[44ch] text-lg">
          Happy to talk Go, deploys or Nix. Email gets the fastest reply.
        </p>
        <EmailButtons />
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
          Coloured like GitHub, set in Hubot Sans. No analytics, no cookies.
          Press / anywhere to search.
        </p>
      </Section>
    </>
  );
}
