"use client";

import { useState } from "react";
import { branches, log, type Commit } from "@/data/log";
import { projects } from "@/data/projects";
import { jobs } from "@/data/site";

const NODE_Y = 25; // px from the top of a row to its node, level with the subject line
const BEND = 26; // px a fork or merge curve takes to reach main
const laneX = (l: number) => 11 + l * 20;
const idx = (id: string) => log.findIndex((c) => c.id === id);

type Seg = { lane: number; from: number | "top"; to: number | "bottom" };

/** What each row draws: straight lane segments and at most one fork or merge curve. */
function geometry(i: number) {
  const c = log[i];
  const segs: Seg[] = [];
  let curve: { from: number; kind: "fork" | "merge" } | null = null;
  // main runs the whole log
  if (c.lane === 0) {
    if (i > 0) segs.push({ lane: 0, from: "top", to: NODE_Y });
    if (i < log.length - 1) segs.push({ lane: 0, from: NODE_Y, to: "bottom" });
  } else segs.push({ lane: 0, from: "top", to: "bottom" });

  for (const b of branches) {
    const tip = idx(b.tip);
    const base = idx(b.base);
    if (i > tip && i < base)
      segs.push({ lane: b.lane, from: "top", to: "bottom" });
    if (i === tip && b.merged) {
      segs.push({ lane: b.lane, from: NODE_Y + BEND, to: "bottom" });
      curve = { from: b.lane, kind: "merge" };
    } else if (i === tip && tip !== base)
      segs.push({ lane: b.lane, from: NODE_Y, to: "bottom" });
    if (i === base) {
      if (tip !== base) segs.push({ lane: b.lane, from: "top", to: NODE_Y });
      curve = { from: b.lane, kind: "fork" };
    }
  }
  return { segs, curve };
}

function Graph({ i }: { i: number }) {
  const c = log[i];
  const { segs, curve } = geometry(i);
  const head = c.kind === "head";
  return (
    <div aria-hidden="true" className="relative">
      {segs.map((s, k) => (
        <span
          key={k}
          className={`absolute w-[2px] ${s.lane === 0 ? "bg-ink" : "bg-ink-2"}`}
          style={{
            left: laneX(s.lane) - 1,
            top: s.from === "top" ? 0 : s.from,
            ...(s.to === "bottom"
              ? { bottom: 0 }
              : { height: (s.to as number) - (s.from === "top" ? 0 : s.from) }),
          }}
        />
      ))}
      {curve && (
        <svg
          className="absolute top-0 left-0 overflow-visible"
          width={64}
          height={NODE_Y + BEND}
        >
          <path
            d={
              curve.kind === "fork"
                ? `M${laneX(curve.from)} ${NODE_Y} C${laneX(curve.from)} ${NODE_Y + BEND * 0.7} ${laneX(0)} ${NODE_Y + BEND * 0.3} ${laneX(0)} ${NODE_Y + BEND}`
                : `M${laneX(curve.from)} ${NODE_Y + BEND} C${laneX(curve.from)} ${NODE_Y + BEND * 0.3} ${laneX(0)} ${NODE_Y + BEND * 0.7} ${laneX(0)} ${NODE_Y}`
            }
            className="stroke-ink-2 fill-none"
            strokeWidth={2}
          />
        </svg>
      )}
      <span
        className={`absolute rounded-full border-2 ${
          head
            ? "border-accent bg-accent"
            : c.kind === "merge"
              ? "border-ink bg-paper"
              : "border-ink bg-ink"
        }`}
        style={{
          left: laneX(c.lane) - 6,
          top: NODE_Y - 6,
          width: 12,
          height: 12,
        }}
      />
    </div>
  );
}

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const link = "underline underline-offset-4 hover:no-underline";

function Body({ c }: { c: Commit }) {
  const p = projects.find((x) => x.id === c.project);
  const j = jobs.find((x) => x.id === c.job);
  const plus = c.added ?? p?.details ?? j?.points ?? [];
  const tools = p?.tools ?? j?.tools ?? [];
  return (
    <div className="pt-1 pb-5">
      {p && <p className="max-w-[62ch]">{p.summary}</p>}
      {j && (
        <p className="text-ink-2">
          {j.role}, {j.when}
        </p>
      )}
      {plus.length > 0 && (
        <ul className="mt-3 max-w-[66ch] space-y-1 font-mono text-[13px] leading-relaxed">
          {plus.map((line) => (
            <li key={line} className="text-accent grid grid-cols-[1.2em_1fr]">
              <span>+</span>
              <span className="text-ink">{line}</span>
            </li>
          ))}
        </ul>
      )}
      {tools.length > 0 && (
        <p className="text-ink-2 mt-3 font-mono text-xs">
          uses: {tools.join(", ")}
        </p>
      )}
      <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm">
        {c.id === "commitfm" && p?.live && (
          <>
            <a href={p.live} {...ext} className={link}>
              Play your year
            </a>
            <a href={`${p.live}/@cryskram`} {...ext} className={link}>
              Hear mine
            </a>
          </>
        )}
        {c.id !== "commitfm" && p?.live && (
          <a href={p.live} {...ext} className={link}>
            Live
          </a>
        )}
        {c.repo && (
          <a href={`https://github.com/${c.repo}`} {...ext} className={link}>
            Repository
          </a>
        )}
        {c.id === "orbit" && (
          <a href="#orbit" className={link}>
            Read the draft
          </a>
        )}
        {c.project && !c.repo && (
          <span className="text-ink-2">Private repository</span>
        )}
      </p>
    </div>
  );
}

const FILTERS = [
  { id: "all", label: "all", lanes: [0, 1, 2] },
  { id: "work", label: "work", lanes: [1] },
  { id: "projects", label: "projects", lanes: [2] },
] as const;

const haystack = (c: Commit) => {
  const p = projects.find((x) => x.id === c.project);
  const j = jobs.find((x) => x.id === c.job);
  return [
    c.subject,
    c.date,
    ...(c.refs ?? []),
    p?.summary,
    ...(p?.tools ?? []),
    ...(p?.details ?? []),
    ...(j?.points ?? []),
    ...(j?.tools ?? []),
  ]
    .join(" ")
    .toLowerCase();
};

export default function Log() {
  const [grep, setGrep] = useState("");
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("all");
  const lanes: readonly number[] = FILTERS.find((f) => f.id === filter)!.lanes;
  const q = grep.trim().toLowerCase();
  const matches = (c: Commit) =>
    (lanes.includes(c.lane) || (filter === "work" && c.kind === "merge")) &&
    (!q || haystack(c).includes(q));
  const shown = log.filter(matches).length;

  return (
    <>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3 font-mono text-sm">
        <span className="text-ink-2">$ git log --graph</span>
        <div role="group" aria-label="Branch" className="flex gap-1">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={`border-rule border px-2 py-0.5 ${filter === f.id ? "bg-ink text-paper border-ink" : "hover:border-ink"}`}
            >
              {f.label === "all" ? "--all" : f.label}
            </button>
          ))}
        </div>
        <label className="border-rule focus-within:border-ink flex items-center border px-2 py-0.5">
          <span className="text-ink-2">--grep=</span>
          <input
            value={grep}
            onChange={(e) => setGrep(e.target.value)}
            placeholder="go, nix, redis"
            spellCheck={false}
            autoComplete="off"
            aria-label="Filter commits"
            className="placeholder:text-ink-2/60 w-32 bg-transparent outline-none focus-visible:outline-none"
          />
        </label>
        <span className="text-ink-2 text-xs" aria-live="polite">
          {shown} of {log.length} commits
        </span>
      </div>

      {shown === 0 && (
        <p className="mt-4 text-sm">
          No commits match <span className="font-mono">{grep}</span>.{" "}
          <button
            onClick={() => {
              setGrep("");
              setFilter("all");
            }}
            className="underline underline-offset-4 hover:no-underline"
          >
            Clear the filter
          </button>
        </p>
      )}

      <ol className="mt-6">
        {log.map((c, i) => {
          const dim = !matches(c);
          return (
            <li
              key={c.id}
              className={`grid grid-cols-[64px_minmax(0,1fr)] transition-opacity ${dim ? "opacity-25" : ""}`}
            >
              <Graph i={i} />
              <details open={c.open} className="group border-rule border-b">
                <summary className="hover:bg-ink/[0.03] grid cursor-pointer list-none grid-cols-[minmax(0,1fr)_auto] gap-x-4 py-3 pr-1 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">
                    <span className="text-ink-2 block font-mono text-xs sm:mr-3 sm:inline-block sm:w-[4.6rem]">
                      {c.date}
                    </span>
                    <span
                      className={
                        c.kind === "head" ? "font-semibold" : "font-medium"
                      }
                    >
                      {c.subject}
                    </span>
                    {c.refs && (
                      <span className="ml-2 font-mono text-xs whitespace-nowrap">
                        (
                        {c.refs.map((r, k) => (
                          <span
                            key={r}
                            className={
                              r.startsWith("HEAD")
                                ? "text-accent font-semibold"
                                : "text-ink-2"
                            }
                          >
                            {k > 0 && ", "}
                            {r}
                          </span>
                        ))}
                        )
                      </span>
                    )}
                  </span>
                  <span className="text-ink-2 flex items-start gap-3 font-mono text-xs leading-6">
                    {c.sha && c.repo ? (
                      <a
                        href={`https://github.com/${c.repo}/commit/${c.sha}`}
                        {...ext}
                        onClick={(e) => e.stopPropagation()}
                        className="hidden hover:underline sm:inline"
                        aria-label={`First commit ${c.sha} on GitHub`}
                      >
                        {c.sha}
                      </a>
                    ) : (
                      <span className="hidden sm:inline">·······</span>
                    )}
                    <span
                      aria-hidden="true"
                      className="transition-transform group-open:rotate-90"
                    >
                      ›
                    </span>
                  </span>
                </summary>
                <Body c={c} />
              </details>
            </li>
          );
        })}
      </ol>
    </>
  );
}
