"use client";

import { useEffect, useRef, useState } from "react";

/** Draws a dimension line under its child with the child's real rendered width. */
export default function Measure({ children }: { children: React.ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const [w, setW] = useState<number | null>(null);

  useEffect(() => {
    const el = box.current?.firstElementChild as HTMLElement | null;
    if (!el) return;
    // Measure the text, not the block: a range hugs the glyphs.
    const range = document.createRange();
    range.selectNodeContents(el);
    const ro = new ResizeObserver(() =>
      setW(Math.round(range.getBoundingClientRect().width)),
    );
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={box}>
      {children}
      <div
        aria-hidden="true"
        className="mt-3 flex items-center gap-2"
        style={{ width: w ?? "100%", opacity: w ? 1 : 0 }}
      >
        <span className="bg-ink h-3 w-px" />
        <span className="border-ink relative h-px flex-1 border-t" />
        <span className="font-mono text-[11px]">{w} px</span>
        <span className="border-ink relative h-px flex-1 border-t" />
        <span className="bg-ink h-3 w-px" />
      </div>
    </div>
  );
}
