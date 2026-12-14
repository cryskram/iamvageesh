"use client";

import { useEffect, useState } from "react";
import { plans } from "@/data/plan";
import { sections, type SectionId } from "@/data/site";

const { rooms, outer } = plans.wide;

/** A small plan with one room filled: the architect's "you are here". */
export function MiniPlan({
  active,
  width = 84,
}: {
  active: SectionId | null;
  width?: number;
}) {
  return (
    <svg
      viewBox={`50 50 ${outer[2] + 20} ${outer[3] + 20}`}
      width={width}
      className="text-ink shrink-0"
      aria-hidden="true"
    >
      {sections.map((s) => {
        const [x, y, rw, rh] = rooms[s.id];
        return (
          <rect
            key={s.id}
            x={x}
            y={y}
            width={rw}
            height={rh}
            className={`stroke-ink ${active === s.id ? "fill-ink" : "fill-none"}`}
            strokeWidth={18}
          />
        );
      })}
    </svg>
  );
}

function useActiveSection() {
  const [active, setActive] = useState<SectionId | null>(null);
  useEffect(() => {
    const els = sections
      .map((s) => document.getElementById(s.id))
      .filter((e): e is HTMLElement => !!e);
    if (els.length !== sections.length)
      console.error("KeyPlan: a section id has no element on the page");
    // Active = last section whose top passed 30% of the viewport; at the bottom, the last one.
    let frame = 0;
    const update = () => {
      frame = 0;
      const atBottom =
        innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
      const passed = els.filter(
        (e) => e.getBoundingClientRect().top <= innerHeight * 0.3,
      );
      setActive(
        ((atBottom ? els.at(-1) : passed.at(-1))?.id as SectionId) ?? null,
      );
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  return active;
}

/** Pinned key plan: shows the current room once you've left the hero, and every room is a link. */
export default function KeyPlan() {
  const active = useActiveSection();
  const room = sections.find((s) => s.id === active);
  return (
    <nav
      aria-label="Rooms"
      className={`border-ink bg-paper fixed right-5 bottom-5 z-30 hidden border p-3 transition-opacity duration-300 lg:block ${
        active ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <svg
        viewBox={`50 50 ${outer[2] + 20} ${outer[3] + 20}`}
        width={168}
        className="text-ink block"
      >
        {sections.map((s) => {
          const [x, y, rw, rh] = rooms[s.id];
          return (
            <a
              key={s.id}
              href={`#${s.id}`}
              aria-label={`${s.room}: ${s.title}`}
              aria-current={active === s.id ? "location" : undefined}
            >
              <rect
                x={x}
                y={y}
                width={rw}
                height={rh}
                className={`stroke-ink cursor-pointer transition-colors ${active === s.id ? "fill-ink" : "fill-paper hover:fill-ink/25"}`}
                strokeWidth={12}
              />
            </a>
          );
        })}
      </svg>
      <p className="mt-2 text-xs">
        <span className="text-ink-2">You are in the </span>
        {room?.room ?? "hall"}
      </p>
    </nav>
  );
}
