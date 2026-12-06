import type { Status } from "./params";

const STYLE: Record<Status, string> = {
  Active: "bg-emerald-500/12 text-emerald-700 dark:text-emerald-300",
  Trial: "bg-sky-500/12 text-sky-700 dark:text-sky-300",
  "Past due": "bg-amber-500/15 text-amber-800 dark:text-amber-300",
  Cancelled: "bg-neutral-500/12 text-neutral-600 dark:text-neutral-400",
};

export function StatusBadge({ status }: { status: Status }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium whitespace-nowrap ${STYLE[status]}`}>
      {status}
    </span>
  );
}
