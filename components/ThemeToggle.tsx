"use client";

import { btn } from "./ui";
export default function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  }

  return (
    <button type="button" className={btn} onClick={toggle} aria-label="Toggle light or dark theme">
      ◐
    </button>
  );
}
