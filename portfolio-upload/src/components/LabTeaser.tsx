import Link from "next/link";
import { StatusBadge } from "@/app/lab/customers/StatusBadge";
import type { Status } from "@/app/lab/customers/params";
import { site } from "@/content/profile";
import { button } from "@/lib/ui";
import { SectionHeading } from "./SectionHeading";

const points = [
  "Server Components filter, sort and page the data; the browser only receives the rows it shows.",
  "Search, filters, sort and page live in the URL, so every view is shareable and the back button works.",
  "The page shell is prerendered and the table streams in behind Suspense, using Next.js 16 Cache Components.",
];

const preview: { name: string; company: string; status: Status; mrr: string }[] = [
  { name: "Meera Iyer", company: "Brightpath", status: "Active", mrr: "₹24,000" },
  { name: "Kabir Rao", company: "Kitepay", status: "Trial", mrr: "₹0" },
  { name: "Ananya Das", company: "Northwind", status: "Past due", mrr: "₹9,600" },
  { name: "Rohan Gupta", company: "Lumen Health", status: "Active", mrr: "₹1,44,000" },
];

function TablePreview() {
  return (
    <div aria-hidden="true" className="reveal min-w-0 rounded-2xl border border-line bg-card p-4 shadow-[0_12px_32px_-16px_rgb(0_0_0/0.2)] sm:p-5">
      <div className="flex gap-2">
        <div className="h-9 flex-1 rounded-lg border border-line px-3 text-sm leading-9 text-ink-soft">Search customers…</div>
        <div className="hidden h-9 w-28 rounded-lg border border-line px-3 text-sm leading-9 text-ink-soft sm:block">All statuses</div>
        <div className="h-9 w-24 rounded-lg border border-line px-3 text-sm leading-9 text-ink-soft">All plans</div>
      </div>
      <div className="mt-4 text-sm">
        <div className="grid grid-cols-[1.4fr_1fr_auto] gap-3 border-b border-line pb-2 text-xs font-medium text-ink-soft sm:grid-cols-[1.4fr_1fr_6rem_5rem]">
          <span>Customer ↓</span>
          <span className="hidden sm:block">Company</span>
          <span>Status</span>
          <span className="hidden text-right sm:block">MRR</span>
        </div>
        {preview.map((row) => (
          <div
            key={row.name}
            className="grid grid-cols-[1.4fr_1fr_auto] items-center gap-3 border-b border-line py-2.5 last:border-b-0 sm:grid-cols-[1.4fr_1fr_6rem_5rem]"
          >
            <span className="truncate font-medium">{row.name}</span>
            <span className="hidden truncate text-ink-soft sm:block">{row.company}</span>
            <span>
              <StatusBadge status={row.status} />
            </span>
            <span className="hidden text-right tabular-nums sm:block">{row.mrr}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between text-xs text-ink-soft">
        <span>Showing 1–10 of 240</span>
        <span className="font-mono">‹ 1 2 3 … ›</span>
      </div>
    </div>
  );
}

export function LabTeaser() {
  return (
    <section id="lab" className="scroll-mt-16 border-b border-line">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:items-center lg:py-28">
        <div>
          <SectionHeading
            eyebrow="Lab"
            title="A Next.js demo you can *use*"
            intro="An admin view of 240 customers with search, filters, sorting and pagination, all done on the server."
          />
          <ul className="mt-8 space-y-3">
            {points.map((point) => (
              <li key={point} className="flex gap-3 leading-relaxed">
                <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
                {point}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/lab/customers" className={button.primary}>
              Open the demo
            </Link>
            {site.sourceUrl ? (
              <a href={`${site.sourceUrl}/tree/main/src/app/lab/customers`} target="_blank" rel="noopener noreferrer" className={button.secondary}>
                View the source
              </a>
            ) : null}
          </div>
        </div>
        <TablePreview />
      </div>
    </section>
  );
}
