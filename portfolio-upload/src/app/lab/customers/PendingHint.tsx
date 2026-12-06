"use client";

import { useLinkStatus } from "next/link";

/** A fixed-size dot that fades in while its parent <Link> navigates, so nothing shifts. */
export function PendingHint() {
  const { pending } = useLinkStatus();
  return (
    <span
      aria-hidden="true"
      className={`inline-block size-1.5 shrink-0 rounded-full bg-accent transition-opacity ${
        pending ? "animate-pulse opacity-100" : "opacity-0"
      }`}
    />
  );
}
