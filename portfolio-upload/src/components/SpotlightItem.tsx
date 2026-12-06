"use client";

import type { ReactNode } from "react";

/**
 * A list item with a soft glow that follows the pointer. The position goes straight
 * into CSS variables, so moving the mouse never re-renders anything.
 */
export function SpotlightItem({ className = "", children }: { className?: string; children: ReactNode }) {
  return (
    <li
      className={`spotlight ${className}`}
      onPointerMove={(e) => {
        const box = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--x", `${e.clientX - box.left}px`);
        e.currentTarget.style.setProperty("--y", `${e.clientY - box.top}px`);
      }}
    >
      {children}
    </li>
  );
}
