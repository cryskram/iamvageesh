"use client";

import { useEffect, useRef, useState } from "react";
import { RESUME, links, sections } from "@/data/site";
import { toggleTheme } from "./ThemeToggle";

type Action = { label: string; hint: string; run: () => void };

// Smooth or instant comes from CSS, which respects reduced motion.
const go = (id: string) => document.getElementById(id)?.scrollIntoView();
const open = (href: string) =>
  window.open(href, "_blank", "noopener,noreferrer");

const actions: Action[] = [
  ...sections.map((sec) => ({
    label: sec.title,
    hint: "jump",
    run: () => go(sec.id),
  })),
  {
    label: "Leave me a message",
    hint: "contact",
    run: () => {
      go("contact");
      document.getElementById("commit-msg")?.focus({ preventScroll: true });
    },
  },
  { label: "Open resume (PDF)", hint: "new tab", run: () => open(RESUME) },
  ...links.map((l) => ({
    label: `Open ${l.label}`,
    hint: l.handle,
    run: () => open(l.href),
  })),
  {
    label: "Switch light / dark",
    hint: "theme",
    run: () => toggleTheme(),
  },
];

export default function CommandPalette() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    document
      .getElementById(`cmd-${index}`)
      ?.scrollIntoView({ block: "nearest" });
  }, [index]);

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
    if (!dialog.current?.open) dialog.current?.showModal();
  };

  const runAt = (i: number) => {
    const a = shown[i];
    if (!a) return;
    // Close first: closing returns focus to the opener, which would undo an action's focus().
    dialog.current?.close();
    a.run();
  };

  return (
    <>
      <button
        onClick={show}
        className="btn hidden sm:inline-flex"
        aria-haspopup="dialog"
        aria-keyshortcuts="Control+K Meta+K /"
      >
        Jump to
        <kbd className="border-rule rounded border px-1 font-mono text-[11px]">
          /
        </kbd>
      </button>
      <button onClick={show} className="btn sm:hidden" aria-haspopup="dialog">
        Menu
      </button>

      <dialog
        ref={dialog}
        aria-label="Command menu"
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        className="box bg-paper text-ink m-auto mt-[12vh] w-[min(34rem,calc(100vw-2rem))] p-0 shadow-2xl"
      >
        <input
          autoFocus
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIndex(0);
          }}
          onKeyDown={(e) => {
            const move = { ArrowDown: 1, ArrowUp: -1 }[e.key];
            if (!move && e.key !== "Enter") return;
            e.preventDefault();
            if (move)
              setIndex((i) =>
                Math.max(0, Math.min(i + move, shown.length - 1)),
              );
            else runAt(index);
          }}
          placeholder="Jump to a section or open a link"
          role="combobox"
          aria-expanded="true"
          aria-label="Search commands"
          aria-controls="palette-list"
          aria-activedescendant={shown[index] ? `cmd-${index}` : undefined}
          className="border-rule placeholder:text-ink-2 w-full border-b bg-transparent px-4 py-3 outline-none focus-visible:outline-none"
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
              className={`mx-2 flex cursor-pointer justify-between gap-4 rounded-md px-3 py-2 text-sm ${
                i === index ? "bg-hover" : ""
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
        <p className="border-rule text-ink-2 border-t px-4 py-2 font-mono text-[11px]">
          ↑↓ to move, enter to run, esc to close
        </p>
      </dialog>
    </>
  );
}
