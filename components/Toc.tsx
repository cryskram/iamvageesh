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
    const io = new IntersectionObserver(
      (entries) => {
        const top = entries
          .filter((e) => e.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top,
          )[0];
        if (top) setActive(top.target.id);
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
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
