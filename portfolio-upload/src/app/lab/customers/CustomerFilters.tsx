"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useTransition } from "react";
import { PLANS, STATUSES, hrefFor, parseQuery, type Query } from "./params";

const field =
  "h-10 rounded-lg border border-line bg-card px-3 text-sm text-ink outline-none transition focus:border-accent focus-visible:outline-none";

export function CustomerFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const timer = useRef<number | undefined>(undefined);
  const searchRef = useRef<HTMLInputElement>(null);
  const statusRef = useRef<HTMLSelectElement>(null);
  const planRef = useRef<HTMLSelectElement>(null);

  const query = parseQuery(Object.fromEntries(searchParams.entries()));
  const filtered = query.q !== "" || query.status !== "all" || query.plan !== "all";

  // The inputs are uncontrolled so typing stays instant. When the URL changes from
  // elsewhere (back button, "clear all filters"), copy it into the inputs, but never
  // overwrite the search box while someone is typing in it.
  useEffect(() => {
    if (searchRef.current && document.activeElement !== searchRef.current) searchRef.current.value = query.q;
    if (statusRef.current) statusRef.current.value = query.status;
    if (planRef.current) planRef.current.value = query.plan;
  }, [query.q, query.status, query.plan]);

  const navigate = (changes: Partial<Query>) => {
    // Read the live URL so a debounced search never undoes a newer change.
    const current = parseQuery(Object.fromEntries(new URLSearchParams(window.location.search).entries()));
    startTransition(() => {
      router.replace(hrefFor(current, { ...changes, page: 1 }), { scroll: false });
    });
  };

  return (
    <div role="search" aria-label="Filter customers" className="flex flex-wrap items-end gap-3">
      <label className="flex min-w-48 flex-1 flex-col gap-1.5">
        <span className="text-xs font-medium text-ink-soft">Search</span>
        <input
          ref={searchRef}
          type="search"
          defaultValue={query.q}
          placeholder="Name, company or email"
          autoComplete="off"
          spellCheck={false}
          onChange={(e) => {
            const value = e.target.value;
            window.clearTimeout(timer.current);
            timer.current = window.setTimeout(() => navigate({ q: value.trim() }), 300);
          }}
          className={field}
        />
      </label>
      <label className="flex flex-col gap-1.5">
        <span className="text-xs font-medium text-ink-soft">Status</span>
        <select
          ref={statusRef}
          defaultValue={query.status}
          onChange={(e) => navigate({ status: e.target.value as Query["status"] })}
          className={field}
        >
          <option value="all">All statuses</option>
          {STATUSES.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-1.5">
        <span className="text-xs font-medium text-ink-soft">Plan</span>
        <select
          ref={planRef}
          defaultValue={query.plan}
          onChange={(e) => navigate({ plan: e.target.value as Query["plan"] })}
          className={field}
        >
          <option value="all">All plans</option>
          {PLANS.map((plan) => (
            <option key={plan} value={plan}>
              {plan}
            </option>
          ))}
        </select>
      </label>
      <div className="flex h-10 items-center gap-3">
        <button
          type="button"
          disabled={!filtered}
          onClick={() => {
            window.clearTimeout(timer.current);
            navigate({ q: "", status: "all", plan: "all" });
          }}
          className="rounded-md px-1 text-sm font-medium text-accent underline-offset-4 enabled:hover:underline disabled:cursor-not-allowed disabled:text-ink-soft/50"
        >
          Reset
        </button>
        <span aria-live="polite" className="w-16 text-xs text-ink-soft">
          {isPending ? "Updating…" : ""}
        </span>
      </div>
    </div>
  );
}
