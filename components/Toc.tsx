"use client";

import { useEffect, useState } from "react";
import { sections } from "@/data/site";

export default function Toc() {
  const [active, setActive] = useState<string>(sections[0].id);

  useEffect(() => {
    const els = sections
      .map((s) => document.getElementById(s.id))
      .filter((e): e is HTMLElement => !!e);
    if (els.length !== sections.length)
      console.error("Toc: a section id has no element on the page");
    // Active = last section whose top has passed 30% of the viewport; at the bottom, the last one,
    // since short final sections never reach that line.
    let frame = 0;
    const update = () => {
      frame = 0;
      const atBottom =
        innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
      const passed = els.filter(
        (e) => e.getBoundingClientRect().top <= innerHeight * 0.3,
      );
      const current = atBottom ? els.at(-1) : passed.at(-1);
      setActive(current?.id ?? sections[0].id);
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

  return (
    <nav aria-label="Contents" className="sticky top-20">
      <p className="text-ink-2 mb-2 text-xs">Contents</p>
      <ol className="space-y-0.5 text-sm">
        {sections.map((s, i) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              aria-current={active === s.id ? "location" : undefined}
              className={`flex gap-3 px-2 py-1 transition-colors ${active === s.id ? "bg-ink text-paper" : "hover:bg-ink/10"}`}
            >
              <span className="font-mono text-[11px] leading-5 opacity-60">
                {i + 1}
              </span>
              {s.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
