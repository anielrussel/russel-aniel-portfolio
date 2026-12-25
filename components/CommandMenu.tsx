"use client";

import { btn } from "./ui";
import { useEffect, useRef, useState } from "react";

type Item = { label: string; href: string };

export default function CommandMenu({ items }: { items: Item[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");

  function open() {
    if (dialog.current?.open) return;
    setQuery("");
    dialog.current?.showModal();
  }

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialog.current?.open) dialog.current.close();
        else open();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const results = items.filter((i) => i.label.toLowerCase().includes(query.toLowerCase()));

  return (
    <>
      <button type="button" className={btn} onClick={open}>
        ⌘K
      </button>
      <dialog ref={dialog} className="mx-auto mt-[15vh] w-[min(420px,90vw)] rounded-xl border border-line bg-card p-2 text-fg backdrop:bg-black/60" aria-label="Jump to section">
        <input
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Jump to…"
          aria-label="Search sections"
          className="w-full border-b border-line bg-transparent p-2.5 outline-none"
        />
        {results.map((i) => (
          <a key={i.href} href={i.href} className="block rounded-md px-2.5 py-2 hover:bg-line focus-visible:bg-line" onClick={() => dialog.current?.close()}>
            {i.label}
          </a>
        ))}
      </dialog>
    </>
  );
}
