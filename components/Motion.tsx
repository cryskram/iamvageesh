"use client";

import { useEffect } from "react";

const TARGETS = ".reveal, .hash, .milestones, .graph-row";
const SPEED = 1200; // px per second, how fast the log's graph draws
const MAX_WAIT = 1.1; // seconds the graph may take to catch up; a full screen of rows draws faster to fit

/** Starts each animation the first time its element is seen. Nothing rewinds or replays; without JS the page is static. */
export default function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    const els = [...document.querySelectorAll<HTMLElement>(TARGETS)];
    const rows = els.filter((e) => e.matches(".graph-row"));
    let lineEnd = 0; // when the graph finishes the last row it was given

    const show = (el: HTMLElement, delay: number | "now", dur = 0) => {
      if (el.dataset.seen) return;
      el.style.setProperty("--delay", `${delay === "now" ? 0 : delay}s`);
      el.style.setProperty("--dur", `${dur}s`);
      el.dataset.seen = delay === "now" ? "now" : "play";
      const d = el.querySelector("details");
      if (d?.open) d.dataset.opened = "";
    };
    const drawTime = (row: HTMLElement) =>
      Math.max(row.offsetHeight / SPEED, 0.1);
    const showRow = (row: HTMLElement, rush: number) => {
      if (row.dataset.seen) return;
      // A jump down the page skips rows: finish those, so the graph has no holes.
      rows.slice(0, rows.indexOf(row)).forEach((r) => {
        if (r.getBoundingClientRect().bottom < 0) show(r, "now");
      });
      const now = performance.now() / 1000;
      const start = Math.min(Math.max(now, lineEnd), now + MAX_WAIT);
      const dur = drawTime(row) * rush;
      lineEnd = start + dur;
      show(row, start - now, dur);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const total = entries
          .filter((e) => e.isIntersecting)
          .map((e) => e.target as HTMLElement)
          .filter((el) => rows.includes(el) && !el.dataset.seen)
          .reduce((sum, row) => sum + drawTime(row), 0);
        const rush = Math.min(1, MAX_WAIT / total);
        let i = 0; // things that arrive together follow each other
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          observer.unobserve(target);
          const el = target as HTMLElement;
          if (rows.includes(el)) showRow(el, rush);
          else show(el, Math.min(i++ * 0.08, 0.4));
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    // Keyboard focus must never land on something still hidden.
    const onFocus = (e: FocusEvent) => {
      const el = (e.target as Element).closest<HTMLElement>(TARGETS);
      if (el) show(el, "now");
    };
    // The lines inside a log entry play the first time it is opened. `toggle` does not bubble.
    const onToggle = (e: Event) => {
      const d = e.target as HTMLDetailsElement;
      if (!d.open || !d.closest<HTMLElement>(".graph-row")?.dataset.seen)
        return;
      d.style.setProperty("--delay", "0s"); // not the wait its row had
      d.dataset.opened = "";
    };
    document.addEventListener("focusin", onFocus);
    document.addEventListener("toggle", onToggle, true);

    // Wait for the splash to lift. If it already has, leave what is on screen alone.
    const splash = document.querySelector(".splash")?.getAnimations() ?? [];
    if (splash.every((a) => a.playState === "finished"))
      els.forEach((el) => {
        const { top, bottom } = el.getBoundingClientRect();
        if (top < innerHeight && bottom > 0) show(el, "now");
      });
    root.dataset.motion = "";
    let gone = false;
    Promise.allSettled(splash.map((a) => a.finished)).then(() => {
      if (!gone) els.forEach((el) => observer.observe(el));
    });

    return () => {
      gone = true;
      observer.disconnect();
      document.removeEventListener("focusin", onFocus);
      document.removeEventListener("toggle", onToggle, true);
    };
  }, []);

  return null;
}
