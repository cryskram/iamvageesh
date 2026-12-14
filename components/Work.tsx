"use client";

import { useState } from "react";
import { projects } from "@/data/projects";
import type { Area } from "@/types/project";

const areas: ("All" | Area)[] = ["All", "Infrastructure", "Backend", "Web"];

export default function Work() {
  const [area, setArea] = useState<(typeof areas)[number]>("All");
  const shown = projects.filter((p) => area === "All" || p.area === area);

  return (
    <>
      <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
        {areas.map((a) => {
          const count = a === "All" ? projects.length : projects.filter((p) => p.area === a).length;
          return (
            <button
              key={a}
              aria-pressed={area === a}
              onClick={() => setArea(a)}
              className={`border border-ink px-3 py-1 text-sm transition-colors ${
                area === a ? "bg-ink text-paper" : "hover:bg-ink/10"
              }`}
            >
              {a} <span className="font-mono text-xs opacity-70">{count}</span>
            </button>
          );
        })}
      </div>

      <ul className="mt-6 border-t border-ink">
        {shown.map((p) => (
          <li key={p.name} className="border-b border-ink">
            <details className="group">
              <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto] gap-x-6 gap-y-1 py-4 hover:bg-ink/5 md:grid-cols-[12rem_1fr_auto] [&::-webkit-details-marker]:hidden">
                <span className="semi-wide flex flex-col text-lg font-semibold">
                  {p.name}
                  {p.inProgress && (
                    <span className="font-mono text-[11px] font-normal tracking-normal text-ink-2" style={{ fontVariationSettings: "normal" }}>in progress</span>
                  )}
                </span>
                <span
                  aria-hidden="true"
                  className="self-center font-mono text-lg leading-none transition-transform group-open:rotate-45 md:order-3"
                >
                  +
                </span>
                <span className="col-span-2 max-w-[65ch] text-ink-2 md:col-span-1 md:text-ink">
                  {p.summary}
                </span>
              </summary>
              <div className="grid gap-4 pb-5 md:grid-cols-[12rem_1fr]">
                <p className="font-mono text-[12.5px] leading-relaxed text-ink-2 md:order-none">
                  {p.stack.join(", ")}
                </p>
                <div>
                  {p.details && (
                    <ul className="max-w-[65ch] space-y-1.5">
                      {p.details.map((d) => (
                        <li key={d} className="relative pl-4 before:absolute before:left-0 before:content-['–']">
                          {d}
                        </li>
                      ))}
                    </ul>
                  )}
                  <p className="mt-3 flex gap-4 text-sm">
                    {p.repo && (
                      <a href={p.repo} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:no-underline">
                        Source
                      </a>
                    )}
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:no-underline">
                        Live site
                      </a>
                    )}
                  </p>
                </div>
              </div>
            </details>
          </li>
        ))}
      </ul>
    </>
  );
}
