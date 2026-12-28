"use client";

import { useEffect, useRef, useState } from "react";

// A simulated `terraform apply` of the server Orbit is planned to run on: one VPS, reached only
// through Cloudflare. Nothing is provisioned; it all runs in the browser.
const RESOURCES = [
  { id: "ssh_key", secs: 1 },
  { id: "firewall", secs: 1 },
  { id: "vps", secs: 41 },
  { id: "tunnel", secs: 2 },
  { id: "wildcard_dns", secs: 1 },
] as const;
const TOTAL = RESOURCES.length;
type Id = (typeof RESOURCES)[number]["id"];
type Phase = "planned" | "applying" | "up" | "destroying";

function Wire({ on }: { on: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`-my-3 ml-6 h-4 w-0.5 transition-colors duration-500 ${on ? "bg-accent" : "bg-rule"}`}
    />
  );
}

export default function OrbitProvision({ onNext }: { onNext: () => void }) {
  const [phase, setPhase] = useState<Phase>("planned");
  const [built, setBuilt] = useState<Set<Id>>(new Set());
  const [lines, setLines] = useState<string[]>([]);
  const timers = useRef<number[]>([]);
  const term = useRef<HTMLDivElement>(null);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  useEffect(() => {
    term.current?.scrollTo({ top: term.current.scrollHeight });
  }, [lines]);

  const run = (destroy: boolean) => {
    const gap = matchMedia("(prefers-reduced-motion: reduce)").matches
      ? 0
      : 260;
    const order = destroy ? RESOURCES.toReversed() : RESOURCES;
    const steps: (() => void)[] = [
      () =>
        setLines([
          `$ terraform ${destroy ? "destroy" : "apply"} -auto-approve`,
          destroy
            ? `Plan: 0 to add, 0 to change, ${TOTAL} to destroy.`
            : `Plan: ${TOTAL} to add, 0 to change, 0 to destroy.`,
        ]),
    ];
    for (const r of order) {
      const name = `orbit_${r.id}.main`;
      steps.push(() =>
        setLines((l) => [
          ...l,
          `${name}: ${destroy ? "Destroying..." : "Creating..."}`,
        ]),
      );
      if (r.id === "vps" && !destroy)
        steps.push(() =>
          setLines((l) => [...l, `${name}: Still creating... [20s elapsed]`]),
        );
      steps.push(() => {
        setLines((l) => [
          ...l,
          destroy
            ? `${name}: Destruction complete after 1s`
            : `${name}: Creation complete after ${r.secs}s`,
        ]);
        setBuilt((b) => {
          const n = new Set(b);
          if (destroy) n.delete(r.id);
          else n.add(r.id);
          return n;
        });
      });
    }
    steps.push(() => {
      setLines((l) => [
        ...l,
        "",
        destroy
          ? `Destroy complete! Resources: ${TOTAL} destroyed.`
          : `Apply complete! Resources: ${TOTAL} added, 0 changed, 0 destroyed.`,
      ]);
      setPhase(destroy ? "planned" : "up");
    });

    timers.current.forEach(clearTimeout);
    setPhase(destroy ? "destroying" : "applying");
    timers.current = steps.map((s, i) => window.setTimeout(s, gap * i));
  };

  const on = (id: Id) => built.has(id);
  const box = (id: Id) =>
    `rounded-md border-2 transition-all duration-500 ${
      on(id)
        ? "border-accent bg-add/40"
        : "border-rule border-dashed text-ink-2"
    }`;
  const busy = phase === "applying" || phase === "destroying";

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="bg-paper-2 border-rule flex flex-col rounded-md border">
        <div
          ref={term}
          className="h-72 overflow-y-auto p-3 font-mono text-[13px] leading-6"
          aria-live="polite"
        >
          {lines.length === 0 ? (
            <p className="text-ink-2">
              Nothing exists yet. Every box in the diagram is only a plan.
            </p>
          ) : (
            lines.map((l, i) => (
              <p
                key={i}
                className={
                  l.startsWith("$")
                    ? "text-ink"
                    : /complete!/.test(l)
                      ? "text-accent font-semibold"
                      : "text-ink-2"
                }
              >
                {l || "\u00a0"}
              </p>
            ))
          )}
        </div>
        <div className="border-rule flex flex-wrap gap-2 border-t p-3">
          {phase === "up" ? (
            <>
              <button onClick={onNext} className="btn btn-primary">
                Next: ship an app
              </button>
              <button onClick={() => run(true)} className="btn">
                terraform destroy
              </button>
            </>
          ) : (
            <button
              onClick={() => run(false)}
              disabled={busy}
              className="btn btn-primary disabled:opacity-60"
            >
              {busy ? "Running..." : "terraform apply"}
            </button>
          )}
        </div>
      </div>

      <figure
        className="order-first flex flex-col gap-3 text-sm md:order-none"
        aria-label={`Infrastructure diagram: ${built.size} of ${TOTAL} resources created`}
      >
        <div className="flex items-center justify-between gap-3 font-mono text-xs">
          <span
            className={`transition-colors ${on("wildcard_dns") ? "text-ink" : "text-ink-2"}`}
          >
            internet
          </span>
          <span className="text-ink-2">
            <span className={on("firewall") ? "text-accent" : ""}>
              ↑ outbound only
            </span>
            <span className="mx-2">/</span>
            <span className={on("firewall") ? "text-danger" : ""}>
              ✕ inbound: none
            </span>
          </span>
        </div>
        <div className={`${box("wildcard_dns")} self-start px-3 py-1.5`}>
          DNS: *.vageesh.in
        </div>
        <Wire on={on("wildcard_dns")} />
        <div className={`${box("tunnel")} self-start px-3 py-1.5`}>
          Cloudflare Tunnel
        </div>
        <Wire on={on("tunnel")} />
        <div className={`${box("firewall")} p-3`}>
          <p className="mb-2 font-mono text-xs">firewall: outbound only</p>
          <div className="flex flex-wrap items-center gap-2">
            <div
              className={`${box("vps")} flex-1 px-3 py-6 text-center font-semibold ${on("vps") ? "text-accent" : ""}`}
            >
              vps: orbit
            </div>
            <div className={`${box("ssh_key")} px-2 py-1 font-mono text-xs`}>
              ssh key
            </div>
          </div>
        </div>
      </figure>
    </div>
  );
}
