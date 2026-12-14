"use client";

import { useEffect, useRef, useState } from "react";

type Env = "staging" | "production";

// Commands are the real recipes from bastionZero's justfile.
const TAG = "7dbfd77";
const stages: {
  id: string;
  name: string;
  cmd: string;
  runs: string[];
  note: string;
  built: boolean;
  guarded?: boolean;
  status?: string;
}[] = [
  {
    id: "test",
    name: "Test",
    cmd: "just test",
    runs: ["go vet ./...", "go test ./..."],
    note: "Vet and unit tests for opsbeacon, a Go uptime monitor that keeps its checks in SQLite.",
    built: true,
  },
  {
    id: "build",
    name: "Build",
    cmd: "just image {tag}",
    runs: [
      'CGO_ENABLED=0 go build -trimpath -ldflags="-s -w -X main.version={tag}"',
      "docker build --build-arg VERSION={tag} -t opsbeacon:{tag}",
    ],
    note: "A static Linux binary with the git version baked in, packaged as a container image.",
    built: true,
  },
  {
    id: "verify",
    name: "Verify",
    cmd: "just ci",
    runs: [
      "terraform fmt -check && terraform validate",
      "kubectl kustomize … | kubeconform -strict",
      "ansible-playbook site.yml --syntax-check",
      "trivy config --severity HIGH,CRITICAL",
    ],
    note: "The gate before anything touches an environment: formatting, schema checks and a security scan of the rendered manifests.",
    built: false,
  },
  {
    id: "provision",
    name: "Provision",
    cmd: "just tf-apply {env}",
    runs: ["terraform plan -out=tfplan", "terraform apply tfplan"],
    note: "Modules for the network, a remote state backend with a lock table, and the app stack: SQS with a dead-letter queue, Secrets Manager, SSM and IAM. Staging and production target a local AWS emulator in Docker Compose.",
    status:
      "Modules are written and committed; the per-environment roots that apply them are next.",
    built: false,
    guarded: true,
  },
  {
    id: "configure",
    name: "Configure",
    cmd: "just configure {env}",
    runs: ["ansible-playbook -i inventories/{env}/hosts.yml site.yml --diff"],
    note: "Ansible brings each host to a known state, and --diff prints every change it makes.",
    built: false,
    guarded: true,
  },
  {
    id: "deploy",
    name: "Deploy",
    cmd: "just k8s-deploy {env} {tag}",
    runs: [
      "kind load docker-image opsbeacon:{tag}",
      "kubectl apply -k deploy/k8s/overlays/{env}",
      "kubectl rollout status deploy/opsbeacon --timeout=120s",
    ],
    note: "A Kustomize overlay per environment on a kind cluster. The step fails unless the rollout is healthy within two minutes.",
    built: false,
    guarded: true,
  },
  {
    id: "promote",
    name: "Promote",
    cmd: "just promote {tag}",
    runs: [
      "kustomize edit set image opsbeacon=opsbeacon:{tag}",
      "git diff -- deploy/k8s/overlays/production",
    ],
    note: "Production only ever runs a tag that already passed staging, and the change lands as a diff someone reviews.",
    built: false,
  },
];

const fill = (s: string, env: Env) =>
  s.replaceAll("{env}", env).replaceAll("{tag}", TAG);
const STEP_MS = 650;

export default function Pipeline() {
  const [env, setEnv] = useState<Env>("staging");
  const [active, setActive] = useState(0);
  const [run, setRun] = useState<{
    at: number;
    state: "running" | "held" | "done";
  } | null>(null);
  const [typed, setTyped] = useState("");
  const [copied, setCopied] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const guardInput = useRef<HTMLInputElement>(null);

  const stage = stages[active];
  const guardOpen = env === "production" && run?.state === "held";

  // Advance one stage per tick; production stops at the first guarded stage until the operator types the env name.
  useEffect(() => {
    if (run?.state !== "running") return;
    const t = setTimeout(() => {
      const next = run.at + 1;
      if (next >= stages.length) return setRun({ at: next, state: "done" });
      setActive(next);
      if (
        env === "production" &&
        stages[next].guarded &&
        typed !== "production"
      ) {
        setRun({ at: next, state: "held" });
      } else {
        setRun({ at: next, state: "running" });
      }
    }, STEP_MS);
    return () => clearTimeout(t);
  }, [run, env, typed]);

  useEffect(() => {
    if (guardOpen) guardInput.current?.focus();
  }, [guardOpen]);

  const start = () => {
    setTyped("");
    setActive(0);
    setRun({ at: 0, state: "running" });
  };

  const switchEnv = (e: Env) => {
    setEnv(e);
    setRun(null);
    setTyped("");
  };

  const onTabKey = (e: React.KeyboardEvent, i: number) => {
    const dir = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[
      e.key
    ];
    let next = dir ? (i + dir + stages.length) % stages.length : null;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = stages.length - 1;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(fill(stage.cmd, env));
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard blocked: the command is still selectable */
    }
  };

  const stageState = (i: number) => {
    if (!run) return "idle";
    if (i < run.at || run.state === "done")
      return stages[i].built ? "passed" : "skipped";
    if (i === run.at) return run.state === "held" ? "held" : "running";
    return "idle";
  };

  return (
    <figure className="border-ink border" aria-labelledby="pipeline-caption">
      <div className="border-ink flex flex-wrap items-center justify-between gap-4 border-b px-4 py-3 sm:px-5">
        <div
          role="radiogroup"
          aria-label="Environment"
          className="border-ink flex border text-sm"
        >
          {(["staging", "production"] as const).map((e) => (
            <button
              key={e}
              role="radio"
              aria-checked={env === e}
              onClick={() => switchEnv(e)}
              className={`px-3 py-1.5 font-mono transition-colors ${
                env === e ? "bg-ink text-paper" : "hover:bg-ink/10"
              }`}
            >
              {e}
            </button>
          ))}
        </div>
        <button
          onClick={start}
          disabled={run?.state === "running" || guardOpen}
          className="border-ink bg-ink text-paper border px-4 py-1.5 text-sm font-medium transition-opacity hover:opacity-85 disabled:opacity-40"
        >
          {run?.state === "done" ? "Run again" : "Run pipeline"}
        </button>
      </div>

      {/* The drawing: stages joined by one ruled line, read left to right. */}
      <div className="relative overflow-x-auto px-4 pt-8 pb-6 sm:px-5">
        <div
          aria-hidden="true"
          className="draw-in bg-ink absolute top-[3.35rem] right-8 left-8 hidden h-px md:block"
        />
        <div
          role="tablist"
          aria-label="Pipeline stages"
          className="relative grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-7 md:gap-4"
        >
          {stages.map((s, i) => {
            const st = stageState(i);
            const selected = i === active;
            return (
              <button
                key={s.id}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                role="tab"
                id={`tab-${s.id}`}
                aria-selected={selected}
                aria-controls="stage-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={(e) => onTabKey(e, i)}
                className={`group flex flex-col items-start gap-2 border-2 px-3 py-2.5 text-left transition-colors ${
                  s.built ? "line-built" : "line-planned"
                } ${
                  selected || st === "running" || st === "held"
                    ? "border-ink bg-ink text-paper"
                    : "border-ink bg-paper hover:bg-ink/10"
                }`}
              >
                <span className="flex w-full items-center justify-between font-mono text-[11px] opacity-70">
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <span aria-hidden="true">
                    {st === "passed"
                      ? "✓"
                      : st === "skipped"
                        ? "–"
                        : st === "held"
                          ? "◼"
                          : env === "production" && s.guarded
                            ? "*"
                            : ""}
                  </span>
                </span>
                <span className="semi-wide text-[15px] font-semibold">
                  {s.name}
                </span>
                <span className="sr-only">
                  {s.built ? "built" : "in progress"}
                  {env === "production" && s.guarded
                    ? ", guarded in production"
                    : ""}
                  {st !== "idle" ? `, ${st}` : ""}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        id="stage-panel"
        role="tabpanel"
        aria-labelledby={`tab-${stage.id}`}
        className="border-ink grid gap-6 border-t px-4 py-5 sm:px-5 md:grid-cols-[1fr_1.15fr]"
      >
        <div>
          <p className="max-w-[60ch] leading-relaxed">{stage.note}</p>
          <p className="text-ink-2 mt-3 text-sm">
            {stage.status ??
              (stage.built
                ? "Built and committed."
                : "In progress: the recipe is written, the files are not yet.")}
            {env === "production" && stage.guarded && " Guarded in production."}
          </p>
        </div>
        <div className="min-w-0">
          <div className="flex items-center justify-between gap-2">
            <code className="truncate font-mono text-sm font-medium">
              $ {fill(stage.cmd, env)}
            </code>
            <button
              onClick={copy}
              className="border-ink hover:bg-ink hover:text-paper shrink-0 border px-2 py-0.5 font-mono text-xs"
            >
              {copied ? "copied" : "copy"}
            </button>
          </div>
          <ul className="border-rule text-ink-2 mt-3 space-y-1 border-l pl-3 font-mono text-[12.5px] leading-relaxed">
            {stage.runs.map((r) => (
              <li key={r} className="break-all">
                {fill(r, env)}
              </li>
            ))}
          </ul>

          {guardOpen && (
            <form
              className="border-ink mt-4 border-2 p-3"
              onSubmit={(e) => {
                e.preventDefault();
                if (typed === "production")
                  setRun({ at: active, state: "running" });
              }}
            >
              <label htmlFor="guard" className="block font-mono text-[12.5px]">
                You are changing PRODUCTION. Type &apos;production&apos; to
                continue:
              </label>
              <div className="mt-2 flex gap-2">
                <input
                  ref={guardInput}
                  id="guard"
                  value={typed}
                  onChange={(e) => setTyped(e.target.value)}
                  autoComplete="off"
                  spellCheck={false}
                  className="border-ink bg-paper min-w-0 flex-1 border px-2 py-1 font-mono text-sm"
                />
                <button className="border-ink bg-ink text-paper border px-3 font-mono text-sm">
                  continue
                </button>
              </div>
              {typed &&
                typed !== "production" &&
                !"production".startsWith(typed) && (
                  <p className="mt-2 font-mono text-xs">
                    aborted: that is not &apos;production&apos;
                  </p>
                )}
            </form>
          )}
          {run?.state === "done" && (
            <p className="mt-4 font-mono text-[12.5px]" role="status">
              opsbeacon:{TAG} tested and built.{" "}
              {stages.filter((s) => !s.built).length} stages skipped: still
              being drawn.
            </p>
          )}
        </div>
      </div>

      <figcaption
        id="pipeline-caption"
        className="border-ink text-ink-2 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t px-4 py-2.5 text-xs sm:px-5"
      >
        <span>How bastionZero ships opsbeacon, from commit to {env}.</span>
        <span className="flex items-center gap-4">
          <span className="flex items-center gap-1.5">
            <span className="border-ink inline-block h-3 w-5 border-2" /> built,
            ✓ passed
          </span>
          <span className="flex items-center gap-1.5">
            <span className="border-ink inline-block h-3 w-5 border-2 border-dashed" />{" "}
            in progress, – skipped
          </span>
          <span>
            <span className="font-mono">*</span> asks before touching production
          </span>
        </span>
      </figcaption>
    </figure>
  );
}
