import DeploySim from "@/components/DeploySim";
import OrbitRoute from "@/components/OrbitRoute";
import Stack from "@/components/Stack";
import Toc from "@/components/Toc";
import Work from "@/components/Work";
import { roadmap } from "@/data/orbit";
import { EMAIL, RESUME, education, jobs, links, sections } from "@/data/site";
import { assertStackIsBacked } from "@/data/stack";

assertStackIsBacked();

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const link = "underline underline-offset-4 hover:no-underline";
const dash = "relative pl-4 before:absolute before:left-0 before:content-['–']";

function Section({
  id,
  aside,
  children,
}: {
  id: (typeof sections)[number]["id"];
  aside?: React.ReactNode;
  children: React.ReactNode;
}) {
  const n = sections.findIndex((s) => s.id === id);
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="border-ink scroll-mt-14 border-t px-5 py-14 sm:px-8 md:py-20"
    >
      <div className="mb-8 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
        <h2
          id={`${id}-title`}
          className="semi-wide flex items-baseline gap-3 text-2xl font-semibold md:text-3xl"
        >
          <span className="text-ink-2 font-mono text-sm font-normal">
            {n + 1}
          </span>
          {sections[n].title}
        </h2>
        {aside && <div className="text-ink-2 max-w-[50ch]">{aside}</div>}
      </div>
      {children}
    </section>
  );
}

const roadmapMark = { done: "bg-ink", now: "bg-ink/40", next: "" };

export default function Home() {
  return (
    <div className="lg:grid lg:grid-cols-[11.5rem_minmax(0,1fr)]">
      <aside className="border-ink hidden border-r px-4 py-10 lg:block">
        <Toc />
      </aside>

      <div className="min-w-0">
        <header className="px-5 pt-14 pb-12 sm:px-8 md:pt-20 md:pb-16">
          <h1 className="wide text-[clamp(2.6rem,9.2vw,7rem)] leading-[0.9] font-semibold tracking-[-0.035em]">
            Vageesh G N
          </h1>
          <p className="mt-6 max-w-[34ch] text-2xl leading-snug md:mt-8 md:text-[1.7rem]">
            I build backend services, and the platforms other engineers ship
            them through.
          </p>
          <dl className="border-ink mt-10 grid max-w-3xl grid-cols-2 border-t text-sm sm:grid-cols-4">
            {[
              ["Author", "Vageesh G N"],
              ["Status", "Open to backend and platform roles"],
              ["Based in", "Bengaluru, India"],
              ["Mostly writes", "Go"],
            ].map(([k, v]) => (
              <div key={k} className="border-rule border-b py-2.5 pr-4">
                <dt className="text-ink-2 text-xs">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </header>

        <Section id="about">
          <div className="grid gap-10 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
            <div className="max-w-[60ch] space-y-4 text-lg leading-relaxed">
              <p>
                I study AI and ML at BMSCE in Bengaluru, and the part I keep
                coming back to is everything around the models: the services
                that call them, the pipelines that feed them, and the machines
                they run on.
              </p>
              <p>
                So that&apos;s what I build. Go services, the platforms teams
                deploy through, and a NixOS setup I can rebuild from a Git repo
                when I break it, which I do.
              </p>
              <p>
                I like tools that tell you what they just did, failures that
                leave things exactly as they were, and READMEs short enough to
                finish.
              </p>
            </div>
            <ul className="border-ink self-start border-t text-[15px]">
              {[
                ["Currently", "Backend at TapInvest"],
                ["Building", "CommitFM and Orbit"],
                ["Runs", "NixOS on niri"],
                [
                  "Off the clock",
                  "Cartoons, and more sleep than this site suggests",
                ],
              ].map(([k, v]) => (
                <li
                  key={k}
                  className="border-rule grid grid-cols-[7.5rem_1fr] gap-3 border-b py-2.5"
                >
                  <span className="text-ink-2">{k}</span>
                  <span>{v}</span>
                </li>
              ))}
            </ul>
          </div>
        </Section>

        <Section
          id="phoenix"
          aside="The staging platform I built at TapInvest: one command gives a developer a full copy of the product to test against. This is its deploy path. The real thing is private, so every name here is made up."
        >
          <DeploySim />
          <ul className="mt-8 grid gap-x-10 gap-y-3 text-[15px] md:grid-cols-2">
            {[
              "A Go CLI with the VM-side scripts compiled in, so the tool and the server can never disagree about versions.",
              "Every VM is built by Ansible: users, Docker, the router, data services, disk limits.",
              "Builds run on a dedicated machine reached over an SSH key that can run exactly one command.",
              "Access is per stack and fails closed: if the roster doesn't name you, the deploy doesn't happen.",
            ].map((t) => (
              <li key={t} className={dash}>
                {t}
              </li>
            ))}
          </ul>
        </Section>

        <Section
          id="orbit"
          aside="Phoenix showed me what a team needs from a deploy. Orbit is the open-source version for one person: turn a single VM into a personal cloud."
        >
          <p className="wide max-w-[24ch] text-[clamp(1.5rem,3.4vw,2.4rem)] leading-tight font-semibold tracking-tight">
            git push, and it&apos;s live at https://&lt;app&gt;.vageesh.in
          </p>
          <div className="mt-8">
            <OrbitRoute />
          </div>
          <div className="mt-10 grid gap-8 md:grid-cols-[minmax(0,1fr)_14rem]">
            <ol className="grid gap-x-8 sm:grid-cols-2">
              {roadmap.map((m) => (
                <li
                  key={m.id}
                  className="border-rule flex items-baseline gap-3 border-b py-2"
                >
                  <span
                    aria-hidden="true"
                    className={`border-ink inline-block h-2.5 w-2.5 shrink-0 translate-y-[1px] border ${roadmapMark[m.status]}`}
                  />
                  <span className="font-mono text-xs">{m.id}</span>
                  <span className={m.status === "next" ? "text-ink-2" : ""}>
                    {m.title}
                  </span>
                  <span className="sr-only">
                    {
                      { done: "done", now: "in progress", next: "planned" }[
                        m.status
                      ]
                    }
                  </span>
                </li>
              ))}
            </ol>
            <div className="text-ink-2 space-y-3 text-sm">
              <p>
                Go for the CLI and agent, Docker to run apps, Traefik to route
                them, Cloudflare Tunnel for ingress, Terraform for the VM.
              </p>
              <p className="flex items-center gap-2">
                <span className="bg-ink inline-block h-2.5 w-2.5" /> done
                <span className="border-ink bg-ink/40 ml-2 inline-block h-2.5 w-2.5 border" />{" "}
                now
                <span className="border-ink ml-2 inline-block h-2.5 w-2.5 border" />{" "}
                next
              </p>
              <a
                href="https://github.com/cryskram/orbit"
                {...ext}
                className={`${link} text-ink`}
              >
                Follow along on GitHub
              </a>
            </div>
          </div>
        </Section>

        <Section id="work">
          <Work />
        </Section>

        <Section
          id="stack"
          aside="Everything here is backed by something I built. Try it."
        >
          <Stack />
        </Section>

        <Section id="experience">
          <ol className="border-ink border-t">
            {[
              ...jobs,
              { ...education, id: "bmsce", points: [] as string[] },
            ].map((e) => (
              <li
                key={e.id}
                className="border-ink grid gap-x-8 gap-y-2 border-b py-6 md:grid-cols-[10rem_1fr]"
              >
                <p className="text-ink-2 font-mono text-sm">{e.when}</p>
                <div>
                  <h3 className="semi-wide text-lg font-semibold">{e.org}</h3>
                  <p className="text-ink-2">{e.role}</p>
                  {e.points.length > 0 && (
                    <ul className="mt-3 max-w-[66ch] space-y-1.5">
                      {e.points.map((p) => (
                        <li key={p} className={dash}>
                          {p}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="contact">
          <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
            <div>
              <p className="max-w-[44ch] text-lg">
                Hiring for backend or platform work, or want to talk about
                deploys? Email is the fastest way to reach me.
              </p>
              <a
                href={`mailto:${EMAIL}`}
                className="border-ink hover:bg-ink hover:text-paper mt-5 inline-block border-b-2 text-[clamp(1.1rem,3vw,1.9rem)] font-semibold break-all"
              >
                {EMAIL}
              </a>
            </div>
            <ul className="space-y-2 self-end">
              {[...links, { label: "Resume", handle: "PDF", href: RESUME }].map(
                (l) => (
                  <li
                    key={l.label}
                    className="border-rule flex justify-between gap-6 border-b pb-2"
                  >
                    <span className="text-ink-2">{l.label}</span>
                    <a href={l.href} {...ext} className={link}>
                      {l.handle}
                    </a>
                  </li>
                ),
              )}
            </ul>
          </div>
          <p className="text-ink-2 mt-16 text-xs">
            Set in Archivo and Azeret Mono. No analytics, no cookies. Press /
            anywhere to jump around.
          </p>
        </Section>
      </div>
    </div>
  );
}
