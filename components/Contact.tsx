"use client";

import { btn, card } from "./ui";
import { useState } from "react";

export default function Contact({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  }

  return (
    <div className={card}>
      <p>{email}</p>
      <div className="flex gap-2">
        <button type="button" className={btn} onClick={copy}>{copied ? "Copied ✓" : "Copy"}</button>
        <a className={btn} href={`mailto:${email}`}>Open mail ↗</a>
      </div>
    </div>
  );
}
