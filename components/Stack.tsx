"use client";

import { useState } from "react";
import { evidence, layers } from "@/data/stack";

type Pick = { tool: string } | { id: string } | null;

export default function Stack() {
  const [pick, setPick] = useState<Pick>(null);

  const toolLit = (t: string) =>
    !pick
      ? null
      : "tool" in pick
        ? pick.tool === t
        : !!evidence.find((e) => e.id === pick.id)?.tools.includes(t);
  const itemLit = (id: string, tools: string[]) =>
    !pick ? null : "id" in pick ? pick.id === id : tools.includes(pick.tool);

  const users =
    pick && "tool" in pick
      ? evidence.filter((e) => e.tools.includes(pick.tool))
      : [];
  const toggle = (p: NonNullable<Pick>) =>
    setPick((cur) => (JSON.stringify(cur) === JSON.stringify(p) ? null : p));

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
      <div className="box reveal overflow-clip">
        {layers.map((l, i) => (
          <div
            key={l.name}
            className="border-rule grid gap-x-6 gap-y-2 border-b px-4 py-3 last:border-b-0 sm:grid-cols-[8rem_1fr]"
          >
            <p className="text-ink-2 pt-1 text-sm">{l.name}</p>
            <div className="flex flex-wrap gap-1.5">
              {l.tools.map((t) => {
                const lit = toolLit(t);
                return (
                  <button
                    key={t}
                    aria-pressed={!!pick && "tool" in pick && pick.tool === t}
                    onClick={() => toggle({ tool: t })}
                    style={
                      lit
                        ? {
                            animationDelay: `${i * 45}ms`,
                            transitionDelay: `${i * 45}ms`,
                          }
                        : undefined
                    }
                    className={`topic transition-[background-color,color,opacity] ${
                      lit ? "lit bg-link-strong text-white" : ""
                    } ${lit === false ? "opacity-35" : ""}`}
                  >
                    {t}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div>
        <p className="text-ink-2 text-sm" aria-live="polite">
          {!pick
            ? "Pick a tool to see where I used it, or a project to see what's in it."
            : "tool" in pick
              ? `${pick.tool}: used in ${users.map((u) => u.name).join(", ")}.`
              : `Made of: ${evidence.find((e) => e.id === pick.id)?.tools.join(", ") || "nothing listed"}.`}
        </p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {evidence
            .filter((e) => e.tools.length)
            .map((e) => {
              const lit = itemLit(e.id, e.tools);
              return (
                <li key={e.id}>
                  <button
                    aria-pressed={!!pick && "id" in pick && pick.id === e.id}
                    onClick={() => toggle({ id: e.id })}
                    className={`btn transition-[background-color,color,opacity] ${
                      e.kind === "job" ? "border-dashed" : ""
                    } ${lit ? "border-link-strong bg-link-strong hover:bg-link-strong text-white" : ""} ${lit === false ? "opacity-35" : ""}`}
                  >
                    {e.name}
                  </button>
                </li>
              );
            })}
        </ul>
        <p className="text-ink-2 mt-4 text-xs">
          Dashed: jobs. Solid: projects.
        </p>
      </div>
    </div>
  );
}
