"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { EMAIL, RESUME, links } from "@/data/site";
import { toggleTheme } from "./ThemeToggle";

type Action = { label: string; hint: string; run: () => void };

const go = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
const open = (href: string) =>
  window.open(href, "_blank", "noopener,noreferrer");

export default function CommandPalette() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const [note, setNote] = useState("");

  const actions: Action[] = useMemo(
    () => [
      { label: "Pipeline", hint: "jump", run: () => go("pipeline") },
      { label: "Work", hint: "jump", run: () => go("work") },
      { label: "Experience", hint: "jump", run: () => go("experience") },
      { label: "Stack", hint: "jump", run: () => go("stack") },
      { label: "Contact", hint: "jump", run: () => go("contact") },
      {
        label: "Copy email address",
        hint: EMAIL,
        run: () => {
          navigator.clipboard?.writeText(EMAIL).catch(() => {});
          setNote(`Copied ${EMAIL}`);
        },
      },
      { label: "Open resume (PDF)", hint: "new tab", run: () => open(RESUME) },
      ...links.map((l) => ({
        label: `Open ${l.label}`,
        hint: l.handle,
        run: () => open(l.href),
      })),
      { label: "Switch light / dark", hint: "theme", run: toggleTheme },
    ],
    [],
  );

  const shown = actions.filter((a) =>
    `${a.label} ${a.hint}`.toLowerCase().includes(query.trim().toLowerCase()),
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement)?.closest("input, textarea");
      if (
        (e.key === "k" && (e.metaKey || e.ctrlKey)) ||
        (e.key === "/" && !typing)
      ) {
        e.preventDefault();
        show();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const show = () => {
    setQuery("");
    setIndex(0);
    setNote("");
    if (!dialog.current?.open) dialog.current?.showModal();
  };

  const runAt = (i: number) => {
    const a = shown[i];
    if (!a) return;
    a.run();
    if (!a.label.startsWith("Copy")) dialog.current?.close();
  };

  return (
    <>
      <button
        onClick={show}
        className="border-ink hover:bg-ink hover:text-paper hidden items-center gap-2 border px-2.5 py-1 text-sm sm:flex"
        aria-keyshortcuts="Control+K Meta+K /"
      >
        Jump to
        <kbd className="font-mono text-[11px] opacity-70">⌘K</kbd>
      </button>
      <button
        onClick={show}
        className="border-ink border px-2.5 py-1 text-sm sm:hidden"
      >
        Menu
      </button>

      <dialog
        ref={dialog}
        aria-label="Command menu"
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        className="border-ink bg-paper text-ink m-auto mt-[12vh] w-[min(34rem,calc(100vw-2rem))] border-2 p-0"
      >
        <input
          autoFocus
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIndex(0);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown")
              (e.preventDefault(),
                setIndex((i) => Math.min(i + 1, shown.length - 1)));
            if (e.key === "ArrowUp")
              (e.preventDefault(), setIndex((i) => Math.max(i - 1, 0)));
            if (e.key === "Enter") (e.preventDefault(), runAt(index));
          }}
          placeholder="Go to a section, copy my email, open a link"
          aria-label="Search commands"
          aria-controls="palette-list"
          aria-activedescendant={shown[index] ? `cmd-${index}` : undefined}
          className="border-ink placeholder:text-ink-2 w-full border-b bg-transparent px-4 py-3 outline-none"
        />
        <ul
          id="palette-list"
          role="listbox"
          className="max-h-80 overflow-y-auto py-1"
        >
          {shown.map((a, i) => (
            <li
              key={a.label}
              id={`cmd-${i}`}
              role="option"
              aria-selected={i === index}
              onMouseMove={() => setIndex(i)}
              onClick={() => runAt(i)}
              className={`flex cursor-pointer justify-between gap-4 px-4 py-2 text-sm ${
                i === index ? "bg-ink text-paper" : ""
              }`}
            >
              <span>{a.label}</span>
              <span className="truncate font-mono text-xs opacity-70">
                {a.hint}
              </span>
            </li>
          ))}
          {shown.length === 0 && (
            <li className="text-ink-2 px-4 py-3 text-sm">
              No command matches “{query}”.
            </li>
          )}
        </ul>
        <p
          className="border-ink text-ink-2 border-t px-4 py-2 font-mono text-[11px]"
          role="status"
        >
          {note || "↑↓ to move, enter to run, esc to close"}
        </p>
      </dialog>
    </>
  );
}
