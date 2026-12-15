"use client";

import { useRef, useState } from "react";
import { email } from "@/data/site";

// Contact as a commit: the message becomes the email's subject. The address is assembled on submit.
export default function CommitMail() {
  const [msg, setMsg] = useState("");
  const [note, setNote] = useState("");
  const input = useRef<HTMLInputElement>(null);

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
        <span className="text-ink-2 flex min-w-0 flex-1 basis-56 items-center pl-1">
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
            placeholder="say hi"
            autoComplete="off"
            spellCheck={false}
            className="text-ink-2 placeholder:text-ink-2/60 min-w-0 flex-1 bg-transparent py-1 outline-none focus-visible:outline-none"
          />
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
