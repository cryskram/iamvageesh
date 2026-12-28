"use client";

import { useRef, useState } from "react";
import { roadmap } from "@/data/orbit";
import OrbitProvision from "./OrbitProvision";
import OrbitRoute from "./OrbitRoute";

const TABS = [
  { id: "provision", label: "terraform apply", hint: "build the server" },
  { id: "ship", label: "git push and curl", hint: "ship and reach an app" },
] as const;

const now = roadmap.find((m) => m.status === "now");

export default function Orbit() {
  const [tab, setTab] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const go = (i: number) => {
    setTab(i);
    refs.current[i]?.focus();
  };

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <div
          role="tablist"
          aria-label="Orbit lifecycle"
          className="flex flex-wrap items-center gap-2"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") go((tab + 1) % TABS.length);
            if (e.key === "ArrowLeft")
              go((tab + TABS.length - 1) % TABS.length);
          }}
        >
          {TABS.map((t, i) => (
            <button
              key={t.id}
              ref={(el) => {
                refs.current[i] = el;
              }}
              role="tab"
              id={`orbit-tab-${t.id}`}
              aria-selected={tab === i}
              aria-controls={`orbit-panel-${t.id}`}
              tabIndex={tab === i ? 0 : -1}
              onClick={() => setTab(i)}
              className={`flex items-baseline gap-2 rounded-md border px-3 py-2 text-left transition-colors ${
                tab === i
                  ? "border-ink-2 bg-paper shadow-sm"
                  : "hover:bg-hover border-transparent"
              }`}
            >
              <span className="text-ink-2 font-mono text-xs">{i + 1}</span>
              <span className="font-mono text-sm font-semibold">{t.label}</span>
              <span className="text-ink-2 hidden text-sm sm:inline">
                {t.hint}
              </span>
            </button>
          ))}
        </div>
        <span className="border-warn text-warn bg-warn-soft ml-auto rounded-full border px-2.5 py-0.5 text-xs font-semibold">
          Interactive demo
        </span>
      </div>

      {TABS.map((t, i) => (
        <div
          key={t.id}
          role="tabpanel"
          id={`orbit-panel-${t.id}`}
          aria-labelledby={`orbit-tab-${t.id}`}
          hidden={tab !== i}
          className="hop-in mt-4"
        >
          {/* Panels stay mounted so a finished apply or deploy survives switching tabs. */}
          {t.id === "provision" ? (
            <OrbitProvision onNext={() => go(1)} />
          ) : (
            <OrbitRoute />
          )}
        </div>
      ))}
      <p className="text-ink-2 mt-3 text-xs">
        Just a demo: it all runs in your browser and never touches a real
        server. The real Orbit is at milestone {now?.id}.
      </p>
    </div>
  );
}
