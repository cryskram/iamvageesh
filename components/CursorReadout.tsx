"use client";

import { useEffect, useState } from "react";

/** CAD-style pointer coordinates, in page pixels. Hidden on touch screens. */
export default function CursorReadout() {
  const [pos, setPos] = useState<[number, number] | null>(null);

  useEffect(() => {
    let frame = 0;
    let last: [number, number] = [0, 0];
    const onMove = (e: PointerEvent) => {
      last = [Math.round(e.pageX), Math.round(e.pageY)];
      if (!frame)
        frame = requestAnimationFrame(() => {
          frame = 0;
          setPos(last);
        });
    };
    addEventListener("pointermove", onMove, { passive: true });
    return () => {
      removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  const pad = (n: number) => String(n).padStart(4, "0");
  return (
    <span
      aria-hidden="true"
      className="text-ink-2 hidden font-mono text-[11px] whitespace-pre tabular-nums md:inline [@media(pointer:coarse)]:hidden"
    >
      {pos ? `x ${pad(pos[0])}  y ${pad(pos[1])}` : "x ----  y ----"}
    </span>
  );
}
