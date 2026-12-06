import Link from "next/link";
import type { ReactNode } from "react";
import { getCustomers, type CustomerPage } from "./data";
import { BASE_PATH, hrefFor, parseQuery, type Query, type SortKey } from "./params";
import { PendingHint } from "./PendingHint";
import { StatusBadge } from "./StatusBadge";

const inr = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

const SORT_LABEL: Record<SortKey, string> = { name: "name", company: "company", mrr: "MRR", joined: "join date" };

/** Server Component: reads the URL, runs the query on the server and renders the result. */
export async function CustomerResults({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = parseQuery(await searchParams);
  const result = await getCustomers(query);
  return <CustomersTable result={result} query={query} />;
}

function CustomersTable({ result, query }: { result: CustomerPage; query: Query }) {
  const { rows, total, page, pages, start, mrr } = result;

  if (total === 0) {
    return (
      <div className="mt-6 rounded-xl border border-dashed border-line px-6 py-14 text-center">
        <p className="font-medium">No customers match these filters.</p>
        <p className="mt-1 text-sm text-ink-soft">
          Try a different search, or{" "}
          <Link href={BASE_PATH} scroll={false} className="text-accent underline-offset-4 hover:underline">
            clear all filters
          </Link>
          .
        </p>
      </div>
    );
  }

  return (
    <div className="mt-6">
      <p className="text-sm text-ink-soft">
        <span className="font-medium text-ink">{total}</span> {total === 1 ? "customer" : "customers"} ·{" "}
        <span className="font-medium text-ink">{inr.format(mrr)}</span> monthly revenue
      </p>
      {/* relative: makes this the containing block for the sr-only text in the headers, so it is clipped
          by the scroll box instead of widening the whole page on phones. */}
      <div className="relative mt-3 overflow-x-auto rounded-xl border border-line bg-card">
        <table className="w-full min-w-[46rem] text-left text-sm">
          <caption className="sr-only">
            Customers, sorted by {SORT_LABEL[query.sort]}, {query.dir === "asc" ? "ascending" : "descending"}. Page{" "}
            {page} of {pages}.
          </caption>
          <thead className="border-b border-line text-xs text-ink-soft">
            <tr>
              <SortHeader query={query} column="name" label="Customer" />
              <SortHeader query={query} column="company" label="Company" />
              <th scope="col" className="px-4 py-3 font-medium">
                Plan
              </th>
              <th scope="col" className="px-4 py-3 font-medium">
                Status
              </th>
              <SortHeader query={query} column="mrr" label="MRR" alignRight />
              <SortHeader query={query} column="joined" label="Joined" alignRight />
            </tr>
          </thead>
          <tbody>
            {rows.map((customer) => (
              <tr key={customer.id} className="border-b border-line last:border-b-0">
                <td className="px-4 py-3">
                  <div className="font-medium">{customer.name}</div>
                  <div className="text-xs text-ink-soft">{customer.email}</div>
                </td>
                <td className="px-4 py-3 text-ink-soft">{customer.company}</td>
                <td className="px-4 py-3 whitespace-nowrap">
                  {customer.plan}
                  {customer.plan !== "Free" ? <span className="text-ink-soft"> · {customer.seats} seats</span> : null}
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={customer.status} />
                </td>
                <td className="px-4 py-3 text-right tabular-nums">{inr.format(customer.mrr)}</td>
                <td className="px-4 py-3 text-right whitespace-nowrap text-ink-soft tabular-nums">{customer.joined}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Pagination query={query} page={page} pages={pages} start={start} shown={rows.length} total={total} />
    </div>
  );
}

function SortHeader({
  query,
  column,
  label,
  alignRight = false,
}: {
  query: Query;
  column: SortKey;
  label: string;
  alignRight?: boolean;
}) {
  const active = query.sort === column;
  const textColumn = column === "name" || column === "company";
  const nextDir = active ? (query.dir === "asc" ? "desc" : "asc") : textColumn ? "asc" : "desc";
  return (
    <th
      scope="col"
      aria-sort={active ? (query.dir === "asc" ? "ascending" : "descending") : undefined}
      className={`px-4 py-3 font-medium ${alignRight ? "text-right" : ""}`}
    >
      {/* A real link rendered on the server, so sorting works before JavaScript loads. */}
      <Link
        href={hrefFor(query, { sort: column, dir: nextDir, page: 1 })}
        scroll={false}
        prefetch={false}
        className={`inline-flex items-center gap-1.5 rounded transition-colors hover:text-ink ${active ? "text-ink" : ""}`}
      >
        {alignRight ? <PendingHint /> : null}
        {label}
        <span aria-hidden="true">{active ? (query.dir === "asc" ? "↑" : "↓") : "↕"}</span>
        <span className="sr-only">, sort {nextDir === "asc" ? "ascending" : "descending"}</span>
        {alignRight ? null : <PendingHint />}
      </Link>
    </th>
  );
}

function Pagination({
  query,
  page,
  pages,
  start,
  shown,
  total,
}: {
  query: Query;
  page: number;
  pages: number;
  start: number;
  shown: number;
  total: number;
}) {
  const first = Math.max(1, Math.min(page - 2, pages - 4));
  const numbers = Array.from({ length: Math.min(5, pages) }, (_, i) => first + i);
  return (
    <nav aria-label="Pagination" className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
      <p className="text-ink-soft">
        Showing {start + 1}–{start + shown} of {total}
      </p>
      <div className="flex items-center gap-1">
        <PageLink query={query} page={page - 1} disabled={page <= 1} label="Previous page">
          ‹
        </PageLink>
        {numbers.map((n) => (
          <PageLink key={n} query={query} page={n} current={n === page} label={`Page ${n}`}>
            {n}
          </PageLink>
        ))}
        <PageLink query={query} page={page + 1} disabled={page >= pages} label="Next page">
          ›
        </PageLink>
      </div>
    </nav>
  );
}

function PageLink({
  query,
  page,
  current = false,
  disabled = false,
  label,
  children,
}: {
  query: Query;
  page: number;
  current?: boolean;
  disabled?: boolean;
  label: string;
  children: ReactNode;
}) {
  const base = "relative grid h-9 min-w-9 place-items-center rounded-lg border px-2 tabular-nums";
  if (disabled) {
    return (
      <span aria-hidden="true" className={`${base} border-line text-ink-soft/40`}>
        {children}
      </span>
    );
  }
  if (current) {
    return (
      <span aria-current="page" className={`${base} border-ink bg-ink font-medium text-paper`}>
        {children}
      </span>
    );
  }
  return (
    <Link
      href={hrefFor(query, { page })}
      scroll={false}
      prefetch={false}
      aria-label={label}
      className={`${base} border-line bg-card transition-colors hover:border-ink/30`}
    >
      {children}
      <span className="absolute top-1 right-1">
        <PendingHint />
      </span>
    </Link>
  );
}
