"use client";

import { useState } from "react";

// Routing rules from orbit/docs/ARCHITECTURE.md: explicit DNS records win, the wildcard goes to the
// Tunnel, and Traefik answers only for registered services. "notes" and "status" are imagined apps.
const APPS = ["notes", "status"];
const EDGE = ["Cloudflare edge", "Tunnel", "cloudflared on the VM", "Traefik"];

function route(name: string): { hops: string[]; end: string; ok: boolean } {
  if (name === "" || name === "www")
    return {
      hops: ["Cloudflare DNS, explicit record"],
      end: "Vercel: this website",
      ok: true,
    };
  if (name === "orbit") return { hops: EDGE, end: "Orbit dashboard", ok: true };
  if (APPS.includes(name))
    return { hops: EDGE, end: `container: ${name}`, ok: true };
  return {
    hops: EDGE,
    end: `404: nothing is registered as “${name}”`,
    ok: false,
  };
}

export default function OrbitRoute() {
  const [name, setName] = useState("notes");
  const r = route(name);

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
              setName(
                e.target.value
                  .toLowerCase()
                  .replace(/[^a-z0-9-]/g, "")
                  .slice(0, 63),
              )
            }
            spellCheck={false}
            autoComplete="off"
            className="w-28 min-w-0 bg-transparent px-1 py-1.5 outline-none focus-visible:outline-none"
          />
          <span className="text-ink-2 pr-2">.vageesh.in</span>
        </div>
        <div className="flex flex-wrap gap-1.5 text-sm">
          {["notes", "orbit", "www", "anything"].map((n) => (
            <button
              key={n}
              onClick={() => setName(n)}
              aria-pressed={name === n}
              className="btn px-2 py-0 font-mono text-xs"
            >
              {n}
            </button>
          ))}
        </div>
      </div>

      {/* Stable live region: the list below remounts per hostname to replay its animation. */}
      <p className="sr-only" aria-live="polite">
        {`${name ? `${name}.` : ""}vageesh.in goes through ${r.hops.join(", ")}, to ${r.end}.`}
      </p>
      <ol
        key={name}
        aria-label="Request path"
        className="flex flex-col gap-2 p-3 sm:p-4 md:flex-row md:items-stretch md:gap-0"
      >
        {["Browser", ...r.hops].map((h, i) => (
          <li
            key={h}
            className="hop-in flex items-center md:flex-1"
            style={{ animationDelay: `${i * 90}ms` }}
          >
            <span className="box bg-paper-2 w-full px-2.5 py-2 text-sm md:text-center">
              {h}
            </span>
            <span
              aria-hidden="true"
              className="bg-rule hidden h-px w-4 shrink-0 md:block"
            />
          </li>
        ))}
        <li
          className="hop-in flex md:flex-[1.3]"
          style={{ animationDelay: `${(r.hops.length + 1) * 90}ms` }}
        >
          <span
            className={`flex w-full items-center rounded-md border px-2.5 py-2 text-sm font-medium md:justify-center md:text-center ${
              r.ok
                ? "border-accent bg-add text-accent"
                : "border-rule text-ink-2 border-dashed"
            }`}
          >
            {r.end}
          </span>
        </li>
      </ol>
      <p className="text-ink-2 border-rule border-t px-3 py-2 text-xs sm:px-4">
        How routing will work once ingress lands in M3. The VM opens no inbound
        ports: traffic only arrives through the Tunnel it dials out.
      </p>
    </div>
  );
}
