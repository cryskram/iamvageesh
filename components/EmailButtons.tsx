"use client";

import { useState } from "react";
import { email } from "@/data/site";

export default function EmailButtons() {
  const [copied, setCopied] = useState(false);
  const mail = () => (location.href = `mailto:${email()}`);

  return (
    <div className="mt-6 flex flex-wrap items-center gap-2">
      <button onClick={mail} className="btn btn-primary">
        Email me
      </button>
      <button
        onClick={() =>
          navigator.clipboard
            ? navigator.clipboard
                .writeText(email())
                .then(() => setCopied(true), mail)
            : mail()
        }
        className="btn"
      >
        {copied ? "Copied" : "Copy address"}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? "Email address copied" : ""}
      </span>
    </div>
  );
}
