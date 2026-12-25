import { io } from "next/cache";
import React from "react";

export default async function Footer({ name }: { name: string }) {
  await io();
  return (
    <footer className="mx-auto max-w-180 border-t border-line px-5 py-8 text-[13px] text-muted">
      © {new Date().getFullYear()} {name}
    </footer>
  );
}
