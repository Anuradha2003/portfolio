// Shared by the server table and the client filters: what a valid query looks like,
// how to read one from search params, and how to turn one back into a URL.

export const BASE_PATH = "/lab/customers";

export const STATUSES = ["Active", "Trial", "Past due", "Cancelled"] as const;
export const PLANS = ["Free", "Pro", "Enterprise"] as const;
export const SORT_KEYS = ["name", "company", "mrr", "joined"] as const;

export type Status = (typeof STATUSES)[number];
export type Plan = (typeof PLANS)[number];
export type SortKey = (typeof SORT_KEYS)[number];

export type Query = {
  q: string;
  status: Status | "all";
  plan: Plan | "all";
  sort: SortKey;
  dir: "asc" | "desc";
  page: number;
};

export const DEFAULT_QUERY: Query = { q: "", status: "all", plan: "all", sort: "joined", dir: "desc", page: 1 };

type RawParams = Record<string, string | string[] | undefined>;

const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value) ?? "";

const isOneOf = <T extends string>(list: readonly T[], value: string): value is T =>
  (list as readonly string[]).includes(value);

/** Turns untrusted search params into a valid query, falling back to defaults. */
export function parseQuery(raw: RawParams): Query {
  const status = first(raw.status);
  const plan = first(raw.plan);
  const sort = first(raw.sort);
  const dir = first(raw.dir);
  const page = Number.parseInt(first(raw.page), 10);
  return {
    q: first(raw.q).trim().slice(0, 60),
    status: isOneOf(STATUSES, status) ? status : "all",
    plan: isOneOf(PLANS, plan) ? plan : "all",
    sort: isOneOf(SORT_KEYS, sort) ? sort : DEFAULT_QUERY.sort,
    dir: dir === "asc" || dir === "desc" ? dir : DEFAULT_QUERY.dir,
    page: Number.isInteger(page) && page > 0 ? page : 1,
  };
}

/** The URL for a query, leaving out defaults so links stay short. */
export function hrefFor(query: Query, changes: Partial<Query> = {}) {
  const next = { ...query, ...changes };
  const params = new URLSearchParams();
  if (next.q) params.set("q", next.q);
  if (next.status !== "all") params.set("status", next.status);
  if (next.plan !== "all") params.set("plan", next.plan);
  if (next.sort !== DEFAULT_QUERY.sort || next.dir !== DEFAULT_QUERY.dir) {
    params.set("sort", next.sort);
    params.set("dir", next.dir);
  }
  if (next.page > 1) params.set("page", String(next.page));
  const search = params.toString();
  return search ? `${BASE_PATH}?${search}` : BASE_PATH;
}
