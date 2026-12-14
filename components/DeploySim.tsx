"use client";

import { useEffect, useRef, useState } from "react";

// A simulation of Phoenix's real deploy flow. Names, hashes and timings are invented.
const STEPS = [
  {
    name: "Detect",
    why: "Reads the app type, port, health path and git sha from your checkout. There is no config file to write.",
  },
  {
    name: "Preflight",
    why: "Checks the VM can take a deploy before a single byte is sent.",
  },
  {
    name: "Lock",
    why: "One lock per service. Different services deploy in parallel; the same service fails fast and says who holds it.",
  },
  {
    name: "Env guard",
    why: "Refuses a .env that points at another stack: the classic way to test against the wrong database.",
  },
  {
    name: "Transfer",
    why: "Streams the checkout to the VM and swaps it in, so a broken transfer leaves the last deploy in place.",
  },
  {
    name: "Patch",
    why: "Merges the shared settings with yours, and rewrites every URL to point at this stack.",
  },
  {
    name: "Build",
    why: "Hashes the build context. Seen it before? Reuse that image. If not, build it on a dedicated CI machine, never on the VM.",
  },
  {
    name: "Pull by digest",
    why: "The VM runs exactly the image that was built, pinned by digest, not by a tag that can move.",
  },
  {
    name: "Probe",
    why: "Calls the service through the router, and tells an app's 404 apart from a route that doesn't exist.",
  },
  {
    name: "Tag",
    why: "Labels the container with who deployed what, from which commit, and keeps the last three images for rollback.",
  },
];

type StepState = "idle" | "running" | "ok" | "failed" | "skipped";
type Kind = "new" | "same" | "locked" | "broken";
type Image = { tag: string; digest: string };

const hex = (n: number) =>
  ((n * 2654435761) >>> 0).toString(16).padStart(8, "0");
const mark: Record<StepState, string> = {
  idle: "",
  running: "…",
  ok: "✓",
  failed: "×",
  skipped: "–",
};

export default function DeploySim() {
  const [states, setStates] = useState<StepState[]>(STEPS.map(() => "idle"));
  const [focus, setFocus] = useState(0);
  const [logs, setLogs] = useState<string[]>([
    "# pick a scenario to deploy api to stack s3",
  ]);
  const [busy, setBusy] = useState(false);
  const [live, setLive] = useState<Image | null>(null);
  const [history, setHistory] = useState<Image[]>([]);

  // The async run reads these, so they live in refs as well as state.
  const world = useRef({
    rev: 0,
    cache: new Set<string>(),
    live: null as Image | null,
    history: [] as Image[],
    clock: 0,
  });
  const alive = useRef(true);
  const logEnd = useRef<HTMLOListElement>(null);
  useEffect(() => () => void (alive.current = false), []);
  useEffect(() => {
    logEnd.current?.lastElementChild?.scrollIntoView({ block: "nearest" });
  }, [logs]);

  const fast = () =>
    typeof window !== "undefined" &&
    matchMedia("(prefers-reduced-motion: reduce)").matches;
  const sleep = (ms: number) =>
    new Promise((r) => setTimeout(r, fast() ? 0 : ms));
  const log = (line: string) => alive.current && setLogs((l) => [...l, line]);

  const deploy = async (kind: Kind) => {
    if (busy) return;
    setBusy(true);
    const w = world.current;
    const s: StepState[] = STEPS.map(() => "idle");
    const set = (i: number, st: StepState) => {
      s[i] = st;
      if (alive.current) setStates([...s]);
      if (st === "running") setFocus(i);
    };
    const rev =
      kind === "new" ? w.rev + 1 : kind === "broken" ? -(w.rev + 1) : w.rev;
    const src = hex(rev + 7);
    const digest = hex(rev + 101);
    const sha = hex(rev + 3);
    setLogs([
      `$ phoenix deploy s3 api${kind === "locked" ? "   # a teammate is mid-deploy" : ""}`,
    ]);

    const lines: string[] = [
      `detect   : go service, port 8080, health /healthz, main@${sha}`,
      "preflight: vm ready",
      "lock     : api",
      "env      : .env matches s3",
      "transfer : 214 files, swapped in",
      "patch    : shared + personal env merged, 9 urls rewritten for s3",
    ];
    let stopAt = -1;

    for (let i = 0; i < STEPS.length; i++) {
      set(i, "running");
      if (i === 6) {
        const hit = w.cache.has(src) && kind !== "broken";
        log(
          hit
            ? "build    : context unchanged"
            : "build    : new context, sending to ci-build",
        );
        await sleep(hit ? 300 : 1300);
        if (kind === "broken") {
          log("build    : failed on ci-build: go build exited 1");
          set(i, "failed");
          stopAt = i;
          break;
        }
        log(
          hit
            ? `build    : cache hit ${digest}`
            : `build    : built on ci-build in ${38 + (rev % 9)}s, pushed ${digest}`,
        );
        w.cache.add(src);
      } else if (i === 2 && kind === "locked") {
        await sleep(350);
        log("lock     : api is being deployed by asha (started 12s ago)");
        set(i, "failed");
        stopAt = i;
        break;
      } else if (i < 6) {
        await sleep(260);
        log(lines[i]);
      } else if (i === 7) {
        await sleep(400);
        log(`pull     : sha256:${digest}… by digest, up -d --no-build`);
      } else if (i === 8) {
        await sleep(350);
        log("probe    : https://s3-api.dev.example 200 in 41ms");
      } else {
        await sleep(200);
        w.clock += 1;
        const tag = `s3-20261215-1042${String(w.clock).padStart(2, "0")}-you-${sha}`;
        const img = { tag, digest };
        w.live = img;
        w.history = [
          img,
          ...w.history.filter((h) => h.digest !== digest),
        ].slice(0, 3);
        log(`tag      : ${tag} (keeping ${w.history.length} of 3)`);
      }
      set(i, "ok");
    }

    if (stopAt >= 0) {
      for (let j = stopAt + 1; j < STEPS.length; j++) s[j] = "skipped";
      if (alive.current) setStates([...s]);
      log(
        w.live
          ? `ok       : s3 still runs ${w.live.tag}. Nothing changed.`
          : "ok       : nothing was running, and nothing changed.",
      );
    } else {
      if (kind === "new") w.rev += 1;
      log("done     : api is live on s3");
    }
    if (!alive.current) return;
    setLive(w.live);
    setHistory([...w.history]);
    setBusy(false);
  };

  const rollback = async () => {
    const w = world.current;
    const prev = w.history.find((h) => h.digest !== w.live?.digest);
    if (busy || !prev || !w.live) return;
    setBusy(true);
    setStates(STEPS.map(() => "idle"));
    setLogs(["$ phoenix rollback s3 api"]);
    await sleep(300);
    log(`rollback : ${w.live.tag} → ${prev.tag}`);
    await sleep(300);
    log(`pull     : sha256:${prev.digest}… by digest, up -d --no-build`);
    await sleep(300);
    log("probe    : https://s3-api.dev.example 200 in 38ms");
    log("done     : .env untouched, only the image changed");
    w.live = prev;
    if (!alive.current) return;
    setLive(prev);
    setBusy(false);
  };

  const buttons: { label: string; run: () => void; disabled?: boolean }[] = [
    { label: "Deploy new code", run: () => deploy("new") },
    {
      label: "Deploy it again, unchanged",
      run: () => deploy("same"),
      disabled: !live,
    },
    { label: "Race a teammate", run: () => deploy("locked") },
    { label: "Deploy code that won't build", run: () => deploy("broken") },
    {
      label: "Roll back",
      run: rollback,
      disabled: history.filter((h) => h.digest !== live?.digest).length === 0,
    },
  ];

  return (
    <div className="border-ink border">
      <div
        className="border-ink flex flex-wrap gap-2 border-b p-3 sm:p-4"
        role="group"
        aria-label="Deploy scenarios"
      >
        {buttons.map((b, i) => (
          <button
            key={b.label}
            onClick={b.run}
            disabled={busy || b.disabled}
            className={`border-ink border px-3 py-1.5 text-sm transition-colors disabled:opacity-35 ${
              i === 0 ? "bg-ink text-paper hover:opacity-85" : "hover:bg-ink/10"
            }`}
          >
            {b.label}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div className="border-ink border-b p-3 sm:p-4 md:border-r md:border-b-0">
          <ol className="grid grid-cols-2 gap-1 sm:grid-cols-1">
            {STEPS.map((st, i) => {
              const state = states[i];
              const on = state === "running" || (focus === i && !busy);
              return (
                <li key={st.name}>
                  <button
                    onClick={() => setFocus(i)}
                    aria-current={focus === i ? "step" : undefined}
                    className={`flex w-full items-baseline gap-3 px-2 py-1 text-left text-sm transition-colors ${
                      on ? "bg-ink text-paper" : "hover:bg-ink/10"
                    } ${state === "skipped" ? "opacity-45" : ""}`}
                  >
                    <span className="font-mono text-[11px] opacity-60">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`flex-1 ${state === "failed" ? "line-through decoration-2" : ""}`}
                    >
                      {st.name}
                    </span>
                    <span className="w-3 font-mono text-xs" aria-hidden="true">
                      {mark[state]}
                    </span>
                    {state !== "idle" && (
                      <span className="sr-only">{state}</span>
                    )}
                  </button>
                </li>
              );
            })}
          </ol>
          <p
            className="border-rule mt-4 min-h-[4.5rem] border-t pt-3 text-[15px] leading-relaxed"
            aria-live="polite"
          >
            <span className="font-semibold">{STEPS[focus].name}.</span>{" "}
            {STEPS[focus].why}
          </p>
        </div>

        <div className="flex min-w-0 flex-col">
          <ol
            ref={logEnd}
            aria-live="polite"
            aria-label="Deploy log"
            className="h-48 overflow-y-auto p-3 font-mono text-[12px] leading-relaxed sm:h-64 sm:p-4"
          >
            {logs.map((l, i) => (
              <li
                key={i}
                className={`break-words whitespace-pre-wrap ${l.startsWith("#") ? "text-ink-2" : ""} ${/failed|being deployed/.test(l) ? "font-semibold" : ""}`}
              >
                {l}
              </li>
            ))}
          </ol>
          <div className="border-ink mt-auto border-t p-3 text-sm sm:p-4">
            <p className="text-ink-2">Running on s3</p>
            <p className="mt-1 font-mono text-[12.5px] break-all">
              {live ? live.tag : "nothing yet"}
            </p>
            {history.length > 0 && (
              <p className="text-ink-2 mt-2 font-mono text-[11px] break-all">
                kept for rollback:{" "}
                {history.map((h) => h.tag.slice(-8)).join(", ")}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
