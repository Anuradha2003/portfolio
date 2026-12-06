"use client";

import Link from "next/link";
import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

const TABS = [
  { id: "preview", label: "Preview" },
  { id: "code", label: "page.tsx" },
] as const;

type TabId = (typeof TABS)[number]["id"];

/** An "app window" with two tabs: a live-looking preview and the code behind it. */
export function ShowcaseTabs({ preview, code }: { preview: ReactNode; code: ReactNode }) {
  const [tab, setTab] = useState<TabId>("preview");
  const id = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Tabs pattern: arrow keys move between tabs, and only the selected tab is in the Tab order.
  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (index + (e.key === "ArrowRight" ? 1 : -1) + TABS.length) % TABS.length;
    setTab(TABS[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <figure className="min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1117] shadow-2xl shadow-indigo-500/15">
      <div className="flex items-center gap-2 border-b border-white/10 px-3 py-2.5">
        <span aria-hidden="true" className="ml-1 flex gap-1.5">
          <span className="size-3 rounded-full bg-[#ff5f57]" />
          <span className="size-3 rounded-full bg-[#febc2e]" />
          <span className="size-3 rounded-full bg-[#28c840]" />
        </span>
        <div role="tablist" aria-label="Customers demo" className="ml-3 flex gap-1">
          {TABS.map((t, i) => (
            <button
              key={t.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${id}-${t.id}-tab`}
              aria-selected={tab === t.id}
              aria-controls={`${id}-${t.id}-panel`}
              tabIndex={tab === t.id ? 0 : -1}
              onClick={() => setTab(t.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={`rounded-md px-2.5 py-1 font-mono text-xs transition-colors focus-visible:outline-white ${
                tab === t.id ? "bg-white/10 text-white" : "text-white/55 hover:text-white/85"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <span className="ml-auto hidden font-mono text-[11px] text-white/40 sm:block">/lab/customers</span>
      </div>

      {TABS.map((t) => (
        <div
          key={t.id}
          role="tabpanel"
          id={`${id}-${t.id}-panel`}
          aria-labelledby={`${id}-${t.id}-tab`}
          hidden={tab !== t.id}
        >
          {t.id === "preview" ? preview : code}
        </div>
      ))}

      <figcaption className="flex items-center justify-between gap-3 border-t border-white/10 px-4 py-3 text-xs text-white/65">
        <span>
          {tab === "preview" ? "Built from the same data as the demo." : "Static shell first, then the table streams in."}
        </span>
        <Link href="/lab/customers" className="shrink-0 font-medium text-white underline underline-offset-4">
          Open the live demo
        </Link>
      </figcaption>
    </figure>
  );
}
