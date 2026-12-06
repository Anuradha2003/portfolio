import type { ShowcaseData } from "@/app/lab/customers/data";
import type { Status } from "@/app/lab/customers/params";

// The preview always sits on a dark "app window", so it has its own badge colours.
const BADGE: Record<Status, string> = {
  Active: "bg-emerald-400/10 text-emerald-300",
  Trial: "bg-sky-400/10 text-sky-300",
  "Past due": "bg-amber-400/10 text-amber-300",
  Cancelled: "bg-white/10 text-white/60",
};

const W = 320;
const H = 90;

/** A product-shot summary of the customers demo. All the motion is CSS, so it starts before hydration. */
export function DashboardPreview({ data }: { data: ShowcaseData }) {
  const max = Math.max(...data.series);
  const points = data.series.map((value, i) => [(i / (data.series.length - 1)) * W, H - 4 - (value / max) * (H - 12)]);
  const line = points.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const area = `${line} L${W} ${H} L0 ${H} Z`;

  return (
    <div className="p-4 text-white sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold">Customers</p>
          <p className="text-[11px] text-white/45">240 generated accounts</p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-2 py-0.5 text-[11px] font-medium text-emerald-300">
          <span className="size-1.5 animate-pulse rounded-full bg-emerald-400 motion-reduce:animate-none" />
          Live demo
        </span>
      </div>

      <dl className="mt-4 grid grid-cols-3 gap-2">
        {data.kpis.map((kpi, i) => (
          <div
            key={kpi.label}
            className="showcase-in rounded-lg border border-white/10 bg-white/[0.03] p-2.5 sm:p-3"
            style={{ animationDelay: `${120 + i * 90}ms` }}
          >
            <dt className="truncate text-[11px] text-white/50">{kpi.label}</dt>
            <dd className="mt-1 text-base font-semibold tracking-tight tabular-nums sm:text-lg">{kpi.value}</dd>
          </div>
        ))}
      </dl>

      <div
        className="showcase-in mt-2 rounded-lg border border-white/10 bg-white/[0.03] p-3"
        style={{ animationDelay: "380ms" }}
      >
        <div className="flex items-center justify-between gap-3 text-[11px] text-white/50">
          <span>Customers over time</span>
          <span>{data.range}</span>
        </div>
        <svg viewBox={`0 0 ${W} ${H}`} className="mt-2 h-auto w-full" aria-hidden="true">
          <defs>
            <linearGradient id="showcase-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#818cf8" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#818cf8" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={area} fill="url(#showcase-area)" className="showcase-fade" />
          <path
            d={line}
            fill="none"
            stroke="#a5b4fc"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={1}
            className="showcase-draw"
          />
        </svg>
      </div>

      <ul className="mt-2 divide-y divide-white/10 rounded-lg border border-white/10 bg-white/[0.03] text-xs">
        {data.top.map((customer, i) => (
          <li
            key={customer.id}
            className="showcase-in flex items-center justify-between gap-3 px-3 py-2"
            style={{ animationDelay: `${560 + i * 90}ms` }}
          >
            <span className="min-w-0 truncate">
              <span className="font-medium">{customer.name}</span>
              <span className="text-white/45"> · {customer.company}</span>
            </span>
            <span className="flex shrink-0 items-center gap-2">
              <span className={`rounded-full px-1.5 py-0.5 text-[10px] font-medium ${BADGE[customer.status]}`}>
                {customer.status}
              </span>
              <span className="tabular-nums">{customer.mrr}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
