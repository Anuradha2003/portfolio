import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { site } from "@/content/profile";
import { eyebrow } from "@/lib/ui";
import { CustomerFilters } from "./CustomerFilters";
import { CustomerResults } from "./CustomerResults";
import { FiltersSkeleton, TableSkeleton } from "./Skeletons";

export const metadata: Metadata = {
  title: "Customers table (Next.js demo)",
  description:
    "Server-side search, filters, sorting and pagination with URL state and streaming, built with the Next.js 16 App Router.",
};

const notes = [
  {
    title: "Prerendered shell",
    text: "The heading, these notes and the filter outlines are static HTML. The table streams in behind a Suspense boundary (Cache Components).",
  },
  {
    title: "The URL is the state",
    text: "Search, filters, sort and page are search params, so any view can be shared or bookmarked, and the back button works.",
  },
  {
    title: "Work happens on the server",
    text: "Filtering, sorting and paging run in a server function. The browser only receives the ten rows it shows.",
  },
  {
    title: "Links first",
    text: "Sorting and pagination are plain links rendered on the server, so they work before JavaScript loads. useLinkStatus adds a pending dot.",
  },
  {
    title: "Transitions",
    text: "Search is debounced and runs inside startTransition, so typing never blocks.",
  },
  {
    title: "Simulated API",
    text: "240 generated customers and 300 ms of artificial latency, so you can see the streaming and pending states.",
  },
];

export default function CustomersPage({ searchParams }: PageProps<"/lab/customers">) {
  return (
    <main id="main" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
      <Link href="/#lab" className="text-sm text-ink-soft hover:text-ink">
        ← Back to the portfolio
      </Link>

      <p className={`mt-8 ${eyebrow}`}>Lab · Next.js 16</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Customers table</h1>
      <p className="mt-3 max-w-2xl text-lg leading-relaxed text-pretty text-ink-soft">
        An admin view of 240 generated customers. Search, filter, sort and page through them: everything runs on the
        server and lives in the URL.{" "}
        <a href="#how-it-works" className="text-accent underline-offset-4 hover:underline">
          How it works
        </a>
      </p>

      <div className="mt-8">
        {/* useSearchParams in the filters needs a Suspense boundary to keep the rest of the page static. */}
        <Suspense fallback={<FiltersSkeleton />}>
          <CustomerFilters />
        </Suspense>
        {/* Reading searchParams is request-time work, so the table streams in behind this boundary. */}
        <Suspense fallback={<TableSkeleton />}>
          <CustomerResults searchParams={searchParams} />
        </Suspense>
      </div>

      <section id="how-it-works" aria-labelledby="how-it-works-title" className="mt-16 scroll-mt-20 border-t border-line pt-10">
        <h2 id="how-it-works-title" className="text-xl font-semibold tracking-tight">
          How it works
        </h2>
        <dl className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {notes.map((note) => (
            <div key={note.title}>
              <dt className="text-sm font-medium">{note.title}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-ink-soft">{note.text}</dd>
            </div>
          ))}
        </dl>
        {site.sourceUrl ? (
          <a
            href={`${site.sourceUrl}/tree/main/src/app/lab/customers`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-block text-sm font-medium text-accent underline-offset-4 hover:underline"
          >
            View the source →
          </a>
        ) : null}
      </section>
    </main>
  );
}
