"use client";

import { useEffect, useRef, useState } from "react";

// Orbit's planned routing rules: explicit DNS records win, the wildcard goes to the
// Tunnel, and Traefik answers only for registered apps. Nightjar is real and
// stays outside Orbit, on its own tunnel and server (D017 in the orbit repo). "commitfm" (moving off
// Vercel later) is an example app; "deploying" one here is simulated in the browser.
type Kind = "vercel" | "nightjar" | "dashboard" | "app" | "missing";

const kindOf = (name: string, apps: string[]): Kind => {
  if (name === "" || name === "www") return "vercel";
  if (name === "nightjar") return "nightjar";
  if (name === "orbit") return "dashboard";
  return apps.includes(name) ? "app" : "missing";
};

type Row = { id: string; pre: string; label: string; end?: boolean };

function tree(host: string, apps: string[]): Row[] {
  const routers = ["orbit", ...apps, "none"];
  return [
    { id: "host", pre: "", label: `https://${host}` },
    { id: "dns", pre: "└─ ", label: "Cloudflare DNS" },
    { id: "explicit", pre: "  ├─ ", label: "explicit records" },
    {
      id: "vercel",
      pre: "  │ ├─ ",
      label: "Vercel: this website",
      end: true,
    },
    {
      id: "nightjar",
      pre: "  │ └─ ",
      label: "own tunnel: Nightjar",
      end: true,
    },
    { id: "wild", pre: "  └─ ", label: "*.vageesh.in wildcard" },
    { id: "tunnel", pre: "    └─ ", label: "Cloudflare Tunnel" },
    { id: "cfd", pre: "      └─ ", label: "cloudflared on the VPS" },
    { id: "traefik", pre: "        └─ ", label: "Traefik" },
    ...routers.map((r, i) => ({
      id: `r:${r}`,
      pre: `          ${i === routers.length - 1 ? "└─" : "├─"} `,
      label:
        r === "orbit"
          ? "orbit → dashboard"
          : r === "none"
            ? "no match → 404"
            : `${r} → container`,
      end: true,
    })),
  ];
}

function path(kind: Kind, name: string): string[] {
  const edge = ["host", "dns", "wild", "tunnel", "cfd", "traefik"];
  if (kind === "vercel" || kind === "nightjar")
    return ["host", "dns", "explicit", kind];
  if (kind === "dashboard") return [...edge, "r:orbit"];
  if (kind === "app") return [...edge, `r:${name}`];
  return [...edge, "r:none"];
}

function response(kind: Kind, name: string): string[] {
  if (kind === "vercel")
    return ["HTTP/2 200", "server: Vercel", "content-type: text/html"];
  if (kind === "nightjar")
    return ["HTTP/2 200", "server: cloudflare", "content-type: text/html"];
  if (kind === "missing")
    // Traefik's real default body when no router matches.
    return [
      "HTTP/2 404",
      "server: cloudflare",
      "content-type: text/plain; charset=utf-8",
      "",
      "404 page not found",
    ];
  return [
    "HTTP/2 200",
    "server: cloudflare",
    "content-type: text/html",
    `x-orbit-app: ${kind === "dashboard" ? "dashboard" : name}`,
  ];
}

const summary = (kind: Kind, host: string, name: string) =>
  `${host}: ${
    {
      vercel: "served by Vercel, this website",
      nightjar: "Nightjar, on its own tunnel and server",
      dashboard: "the Orbit dashboard",
      app: `the ${name} container`,
      missing: "404, nothing is registered under this name",
    }[kind]
  }.`;

const deploySteps = (n: string) => [
  `remote: building ${n} from main`,
  "remote: image built",
  `remote: starting container ${n}`,
  "remote: health check passed",
  `remote: route added for ${n}.vageesh.in`,
  `remote: live at https://${n}.vageesh.in`,
];

const PRESETS = ["www", "nightjar", "orbit", "commitfm", "blog"];

export default function OrbitRoute() {
  const [name, setName] = useState("commitfm");
  const [apps, setApps] = useState(["commitfm"]);
  const [log, setLog] = useState<string[] | null>(null);
  const timers = useRef<number[]>([]);

  const host = name ? `${name}.vageesh.in` : "vageesh.in";
  const kind = kindOf(name, apps);
  const lit = new Set(path(kind, name));

  const stop = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  useEffect(() => stop, []);

  const pick = (n: string) => {
    stop();
    setLog(null);
    setName(n);
  };

  const deploy = () => {
    const steps = deploySteps(name);
    const n = name;
    const gap = matchMedia("(prefers-reduced-motion: reduce)").matches
      ? 0
      : 280;
    stop();
    setLog([]);
    steps.forEach((_, i) =>
      timers.current.push(
        window.setTimeout(
          () => {
            setLog(steps.slice(0, i + 1));
            // Keep the tree short: the latest five apps.
            if (i === steps.length - 1)
              setApps((a) => [...a.filter((x) => x !== n), n].slice(-5));
          },
          gap * (i + 1),
        ),
      ),
    );
    timers.current.push(
      window.setTimeout(
        () => setLog(null),
        gap * steps.length + (gap ? 1400 : 0),
      ),
    );
  };

  return (
    <div className="box">
      <div className="border-rule bg-paper-2 flex flex-wrap items-center gap-x-4 gap-y-3 rounded-t-md border-b p-3 sm:p-4">
        <label htmlFor="orbit-host" className="text-ink-2 text-sm">
          Try a hostname
        </label>
        <div className="box bg-paper focus-within:border-link-strong focus-within:ring-link-strong flex min-w-0 items-center font-mono text-sm focus-within:ring-1">
          <span className="text-ink-2 pl-2">https://</span>
          <input
            id="orbit-host"
            value={name}
            onChange={(e) =>
              pick(
                e.target.value
                  .toLowerCase()
                  .replace(/[^a-z0-9-]/g, "")
                  .slice(0, 30),
              )
            }
            spellCheck={false}
            autoComplete="off"
            className="w-24 min-w-0 bg-transparent px-1 py-1.5 outline-none focus-visible:outline-none"
          />
          <span className="text-ink-2 pr-2">.vageesh.in</span>
        </div>
        <div className="flex flex-wrap gap-1.5 text-sm">
          {PRESETS.map((n) => (
            <button
              key={n}
              onClick={() => pick(n)}
              aria-pressed={name === n}
              className="btn px-2 py-0 font-mono text-xs"
            >
              {n}
            </button>
          ))}
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {log ? log.at(-1) : summary(kind, host, name)}
      </p>

      <div className="grid gap-4 p-3 sm:p-4 md:grid-cols-2">
        <ol
          aria-hidden="true"
          className="overflow-x-auto font-mono text-[12px] leading-6 whitespace-pre sm:text-[13px]"
        >
          {tree(host, apps).map((r) => {
            const on = lit.has(r.id);
            return (
              <li
                key={r.id}
                className={`transition-opacity duration-300 ${on ? "" : "opacity-35"}`}
              >
                <span className="text-ink-2">{r.pre}</span>
                <span
                  className={
                    on && r.end
                      ? `rounded-md px-1.5 py-0.5 font-semibold ${r.id === "r:none" ? "bg-danger-soft text-danger" : "bg-add text-accent"}`
                      : on
                        ? "text-ink"
                        : "text-ink-2"
                  }
                >
                  {r.label}
                </span>
              </li>
            );
          })}
        </ol>

        <div className="bg-paper-2 border-rule flex min-h-56 flex-col rounded-md border p-3 font-mono text-[13px] leading-6">
          {log ? (
            <>
              <p>
                <span className="text-ink-2">$</span> git push orbit main
              </p>
              {log.map((l, i) => (
                <p key={l} className={i === 5 ? "text-accent" : "text-ink-2"}>
                  {l}
                </p>
              ))}
            </>
          ) : (
            <>
              <p className="break-all">
                <span className="text-ink-2">$</span> curl -si https://{host}
              </p>
              {response(kind, name).map((l, i) => (
                <p
                  key={i}
                  className={
                    i > 0
                      ? "text-ink-2 break-all"
                      : kind === "missing"
                        ? "text-danger font-semibold"
                        : "text-accent font-semibold"
                  }
                >
                  {l || "\u00a0"}
                </p>
              ))}
              {kind === "missing" && (
                <div className="mt-auto pt-4 font-sans">
                  <p className="text-ink-2 text-sm">
                    Nothing lives at {host} yet.
                  </p>
                  <button onClick={deploy} className="btn btn-primary mt-2">
                    Deploy {name} with git push
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      <p className="text-ink-2 border-rule border-t px-3 py-2 text-xs sm:px-4">
        www and nightjar already work this way. The wildcard side is the plan
        for M3. The server opens no inbound ports.
      </p>
    </div>
  );
}
