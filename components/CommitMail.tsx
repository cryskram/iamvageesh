"use client";

import { useEffect, useRef, useState } from "react";
import { email } from "@/data/site";

// Contact as a commit: the message becomes the email's subject. The address is assembled on submit.
// Typed into the empty box once, when it scrolls into view. The last one stays.
const HINTS = ["feat: an idea for you", "docs: loved the log", "say hi"];
const LAST = HINTS.length - 1;

export default function CommitMail() {
  const [msg, setMsg] = useState("");
  const [note, setNote] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const [hint, setHint] = useState(HINTS[LAST]);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      seen.disconnect();
      let i = 0;
      let n = 0;
      timer = window.setInterval(() => {
        n++;
        if (n <= HINTS[i].length) setHint(HINTS[i].slice(0, n));
        else if (i === LAST) clearInterval(timer);
        else if (n > HINTS[i].length + 18) {
          i++;
          n = 0;
        }
      }, 70);
    });
    seen.observe(input.current!);
    return () => {
      seen.disconnect();
      clearInterval(timer);
    };
  }, []);

  return (
    <form
      className="mt-6 max-w-2xl"
      onSubmit={(e) => {
        e.preventDefault();
        const m = msg.trim();
        if (!m) {
          setNote("Write a message first. Anything works, even “hi”.");
          return input.current?.focus();
        }
        // No mail app set up? The click is a user gesture, so the address can also go to the clipboard.
        navigator.clipboard?.writeText(email()).catch(() => {});
        setNote(
          "Opening your mail app. The address is on your clipboard too, in case it doesn't open.",
        );
        location.href = `mailto:${email()}?subject=${encodeURIComponent(m)}`;
      }}
    >
      <label
        htmlFor="commit-msg"
        className="text-ink-2 block font-mono text-sm"
      >
        Leave me a commit
      </label>
      <div className="box bg-paper-2 focus-within:border-link-strong focus-within:ring-link-strong mt-2 flex flex-wrap items-center gap-x-2 gap-y-2 p-2 font-mono text-sm focus-within:ring-1 sm:flex-nowrap">
        <span
          onClick={() => input.current?.focus()}
          className="text-ink-2 flex min-w-0 flex-1 basis-56 cursor-text items-center pl-1"
        >
          <span className="shrink-0 whitespace-pre">
            $ git commit -m &quot;
          </span>
          <input
            ref={input}
            id="commit-msg"
            value={msg}
            onChange={(e) => {
              setMsg(e.target.value.slice(0, 120));
              setNote("");
            }}
            placeholder={hint}
            // As wide as its text (monospace, plus the caret), so the closing quote follows what is typed.
            style={{
              width: `calc(${msg.length || hint.length}ch + 2px)`,
            }}
            autoComplete="off"
            spellCheck={false}
            className="text-ink-2 placeholder:text-ink-2/60 min-w-0 bg-transparent py-1 outline-none focus-visible:outline-none"
          />
          <span aria-hidden="true">&quot;</span>
        </span>
        <button type="submit" className="btn btn-primary ml-auto font-sans">
          git push
        </button>
      </div>
      <p className="text-ink-2 mt-2 min-h-5 text-sm" aria-live="polite">
        {note}
      </p>
    </form>
  );
}
