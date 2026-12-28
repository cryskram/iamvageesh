"use client";

import { useEffect, useRef, useState } from "react";

// A simulated `terraform apply` of Orbit's server: the same seven resources the real
// configuration declares, named generically. Nothing is provisioned; it all runs in the browser.
const RESOURCES = [
  { id: "network", secs: 3 },
  { id: "subnet", secs: 2 },
  { id: "router", secs: 4 },
  { id: "router_interface", secs: 3 },
  { id: "firewall", secs: 1 },
  { id: "ssh_key", secs: 1 },
  { id: "vm", secs: 41 },
] as const;
type Id = (typeof RESOURCES)[number]["id"];
type Phase = "planned" | "applying" | "up" | "destroying";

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
    const order = destroy ? [...RESOURCES].reverse() : RESOURCES;
    const steps: (() => void)[] = [
      () =>
        setLines([
          `$ terraform ${destroy ? "destroy" : "apply"} -auto-approve`,
          destroy
            ? "Plan: 0 to add, 0 to change, 7 to destroy."
            : "Plan: 7 to add, 0 to change, 0 to destroy.",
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
      if (r.id === "vm" && !destroy)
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
          ? "Destroy complete! Resources: 7 destroyed."
          : "Apply complete! Resources: 7 added, 0 changed, 0 destroyed.",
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
        aria-label={`Infrastructure diagram: ${built.size} of 7 resources created`}
      >
        <div className="flex items-center justify-between gap-3 font-mono text-xs">
          <span
            className={`transition-colors ${on("router") ? "text-ink" : "text-ink-2"}`}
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
        <div className={`${box("router")} self-start px-3 py-1.5`}>router</div>
        <span
          aria-hidden="true"
          className={`-my-3 ml-6 h-4 w-0.5 transition-colors duration-500 ${on("router_interface") ? "bg-accent" : "bg-rule"}`}
        />
        <div className={`${box("network")} p-3`}>
          <p className="mb-2 font-mono text-xs">network</p>
          <div className={`${box("subnet")} p-3`}>
            <p className="mb-2 font-mono text-xs">subnet</p>
            <div className={`${box("firewall")} p-3`}>
              <p className="mb-2 font-mono text-xs">firewall: egress only</p>
              <div className="flex flex-wrap items-center gap-2">
                <div
                  className={`${box("vm")} flex-1 px-3 py-4 text-center font-semibold ${on("vm") ? "text-accent" : ""}`}
                >
                  vm: orbit
                </div>
                <div
                  className={`${box("ssh_key")} px-2 py-1 font-mono text-xs`}
                >
                  ssh key
                </div>
              </div>
            </div>
          </div>
        </div>
      </figure>
    </div>
  );
}
