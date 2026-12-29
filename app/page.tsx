import Log from "@/components/Log";
import Orbit from "@/components/Orbit";
import Stack from "@/components/Stack";
import { roadmap } from "@/data/orbit";
import CommitMail from "@/components/CommitMail";
import Hero from "@/components/Hero";
import Motion from "@/components/Motion";
import { RESUME, ext, links, sections } from "@/data/site";
import { assertStackIsBacked } from "@/data/stack";

assertStackIsBacked();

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
            className="hash text-ink-2 mr-3 inline-block font-mono font-normal"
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
const done = roadmap.filter((m) => m.status === "done").length;

export default function Home() {
  return (
    <>
      <Motion />
      <Hero />

      <Section
        id="log"
        aside="Jobs and side projects each get a branch. Open a commit to see what went into it."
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
              name, and I want to know how each one actually works. I usually
              find out by building something small with it.
            </p>
            <p>
              Lately it&apos;s backend and infrastructure: Go services, deploy
              tooling, and servers I&apos;d rather describe in a file than click
              together. My laptop works the same way: clone one repo, rebuild,
              and NixOS gives me the same machine back, theme and all.
            </p>
            <p>
              I&apos;m studying at BMSCE in Bengaluru, where coursework and side
              projects fight over my evenings. The side projects usually win.
            </p>
          </div>
          <dl className="box reveal self-start px-4 text-[15px]">
            {[
              ["Building", "Orbit"],
              ["Runs", "NixOS on niri"],
              ["Learning", "How to run systems people rely on"],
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
        aside="The big one: a platform for running all my apps on a single server."
      >
        <div className="box">
          <div className="border-rule bg-paper-2 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 rounded-t-md border-b px-5 py-3">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
              <span className="ref">orbit</span>
              <span
                className="milestones flex gap-0.5"
                role="img"
                aria-label={`${done} of ${roadmap.length} milestones done`}
              >
                {roadmap.map((m, i) => (
                  <span
                    key={m.id}
                    style={{ "--i": i } as React.CSSProperties}
                    className={`h-2.5 w-4 rounded-sm ${
                      m.status === "done"
                        ? "bg-accent"
                        : m.status === "now"
                          ? "bg-accent/40"
                          : "bg-rule"
                    }`}
                  />
                ))}
              </span>
              <span className="text-ink-2">
                {done} of {roadmap.length} milestones, not merged into main yet
              </span>
            </div>
            <a
              href="https://github.com/cryskram/orbit"
              {...ext}
              className="link text-sm"
            >
              Follow along on GitHub
            </a>
          </div>
          <div className="px-5 py-6">
            <p className="semi-wide max-w-[26ch] text-[clamp(1.4rem,3.2vw,2.2rem)] leading-tight font-semibold">
              terraform apply builds the server.
              <span className="block">git push ships what runs on it.</span>
            </p>
            <dl className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2">
              <div className="reveal">
                <dt className="font-semibold">So, what&apos;s Orbit?</dt>
                <dd className="text-ink-2 mt-1">
                  My own small Heroku. The idea: I push code, and Orbit builds
                  it, gives it a URL under vageesh.in and keeps it running, all
                  on one VPS.
                </dd>
              </div>
              <div className="reveal">
                <dt className="font-semibold">Why not just use Vercel?</dt>
                <dd className="text-ink-2 mt-1">
                  My side projects are spread across free tiers, each with its
                  own dashboard and limits. I&apos;d rather have one server I
                  understand. Also, I want to know what actually happens during
                  a deploy.
                </dd>
              </div>
              <div className="reveal">
                <dt className="font-semibold">What am I working on?</dt>
                <dd className="text-ink-2 mt-1">
                  Moving the Cloudflare setup into Terraform. Next is the server
                  itself, which will be a plain VPS.
                </dd>
              </div>
              <div className="reveal">
                <dt className="font-semibold">Can you use it?</dt>
                <dd className="text-ink-2 mt-1">
                  Not yet. The code is on GitHub under MIT, but it can&apos;t
                  deploy anything so far. You can watch it get there.
                </dd>
              </div>
            </dl>
            <p className="text-ink-2 mt-8 text-sm">
              Here&apos;s the plan. Run both steps:
            </p>
            <div className="mt-3">
              <Orbit />
            </div>
          </div>
          <div className="border-rule grid gap-8 border-t px-5 py-6 md:grid-cols-[minmax(0,1fr)_15rem]">
            <ul className="reveal grid gap-x-8 text-sm sm:grid-flow-col sm:grid-cols-2 sm:grid-rows-6">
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
              them, Cloudflare Tunnel for ingress, Terraform for the server and
              DNS.
            </p>
          </div>
        </div>
      </Section>

      <Section
        id="stack"
        aside="Only things I've used in a job or a project. The build checks."
      >
        <Stack />
      </Section>

      <Section id="contact">
        <p className="max-w-[44ch] text-lg">
          Happy to talk Go, deploys or Nix. Your commit message becomes the
          subject line of an email to me.
        </p>
        <CommitMail />
        <div className="mt-6 font-mono text-sm">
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
                <a href={r.href} {...ext} className="link truncate">
                  {r.text}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Section>
    </>
  );
}
