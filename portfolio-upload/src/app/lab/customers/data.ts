import type { Plan, Query, SortKey, Status } from "./params";

export type Customer = {
  id: string;
  name: string;
  email: string;
  company: string;
  plan: Plan;
  status: Status;
  seats: number;
  /** Monthly recurring revenue, in rupees. */
  mrr: number;
  /** Days after 1 Jan 2023, used for sorting. */
  joinedDay: number;
  /** Display date, such as "12 Mar 2024". */
  joined: string;
};

/** mulberry32: a tiny seeded random generator, so the data is identical on every build. */
function seeded(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const FIRST = ["Aarav", "Ananya", "Arjun", "Diya", "Ishaan", "Kabir", "Kavya", "Meera", "Neha", "Nikhil", "Pooja", "Priya", "Rahul", "Riya", "Rohan", "Saanvi", "Sara", "Siddharth", "Vikram", "Zoya"];
const LAST = ["Bose", "Chopra", "Das", "Gupta", "Iyer", "Joshi", "Kulkarni", "Menon", "Nair", "Patel", "Rao", "Reddy", "Sharma", "Singh", "Verma"];
const COMPANIES = ["Acme Labs", "Bluebird Media", "Brightpath", "Kitepay", "Lumen Health", "Northwind", "Orbit Freight", "Pixel & Co", "Quanta Retail", "Saffron Foods", "Tidewater", "Urban Nest", "Vertex Learning", "Waypoint", "Zenith Motors"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Splits "days after 1 Jan 2023" into a calendar date without touching Date,
 *  which the prerenderer treats as request-time data. */
function calendar(offset: number) {
  let year = 2023;
  let day = offset;
  for (;;) {
    const length = year % 4 === 0 ? 366 : 365;
    if (day < length) break;
    day -= length;
    year += 1;
  }
  const months = [31, year % 4 === 0 ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  let month = 0;
  while (day >= months[month]) {
    day -= months[month];
    month += 1;
  }
  return { year, month, day: day + 1 };
}

function formatDay(offset: number) {
  const { year, month, day } = calendar(offset);
  return `${day} ${MONTHS[month]} ${year}`;
}

const domain = (company: string) => `${company.toLowerCase().replace(/[^a-z]+/g, "")}.example`;

export const CUSTOMERS: Customer[] = (() => {
  const random = seeded(2026);
  const pick = <T>(items: readonly T[]) => items[Math.floor(random() * items.length)];

  return Array.from({ length: 240 }, (_, i) => {
    const first = pick(FIRST);
    const last = pick(LAST);
    const company = pick(COMPANIES);
    const planRoll = random();
    const plan: Plan = planRoll < 0.45 ? "Free" : planRoll < 0.85 ? "Pro" : "Enterprise";
    const statusRoll = random();
    const status: Status =
      plan === "Free"
        ? statusRoll < 0.82
          ? "Active"
          : "Cancelled"
        : statusRoll < 0.62
          ? "Active"
          : statusRoll < 0.8
            ? "Trial"
            : statusRoll < 0.92
              ? "Past due"
              : "Cancelled";
    const seats = plan === "Enterprise" ? 20 + Math.floor(random() * 120) : plan === "Pro" ? 2 + Math.floor(random() * 18) : 1;
    const pricePerSeat = plan === "Enterprise" ? 1800 : plan === "Pro" ? 1200 : 0;
    const paying = status === "Active" || status === "Past due";
    const joinedDay = Math.floor(random() * 1395);
    return {
      id: `cus_${String(i + 1).padStart(3, "0")}`,
      name: `${first} ${last}`,
      email: `${first}.${last}@${domain(company)}`.toLowerCase(),
      company,
      plan,
      status,
      seats,
      mrr: paying ? seats * pricePerSeat : 0,
      joinedDay,
      joined: formatDay(joinedDay),
    };
  });
})();

const collator = new Intl.Collator("en", { sensitivity: "base" });

const compare: Record<SortKey, (a: Customer, b: Customer) => number> = {
  name: (a, b) => collator.compare(a.name, b.name),
  company: (a, b) => collator.compare(a.company, b.company) || collator.compare(a.name, b.name),
  mrr: (a, b) => a.mrr - b.mrr,
  joined: (a, b) => a.joinedDay - b.joinedDay,
};

export const PAGE_SIZE = 10;

/** Stands in for an API or database call: filter, sort and page on the server. */
export async function getCustomers(query: Query) {
  // Simulated network latency, so the streaming and pending states are visible.
  await new Promise((resolve) => setTimeout(resolve, 300));

  const needle = query.q.toLowerCase();
  const matches = CUSTOMERS.filter(
    (c) =>
      (!needle ||
        c.name.toLowerCase().includes(needle) ||
        c.company.toLowerCase().includes(needle) ||
        c.email.includes(needle)) &&
      (query.status === "all" || c.status === query.status) &&
      (query.plan === "all" || c.plan === query.plan),
  );

  const direction = query.dir === "asc" ? 1 : -1;
  matches.sort((a, b) => direction * compare[query.sort](a, b) || a.id.localeCompare(b.id));

  const total = matches.length;
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const page = Math.min(query.page, pages);
  const start = (page - 1) * PAGE_SIZE;

  return {
    rows: matches.slice(start, start + PAGE_SIZE),
    total,
    page,
    pages,
    start,
    mrr: matches.reduce((sum, c) => sum + c.mrr, 0),
  };
}

export type CustomerPage = Awaited<ReturnType<typeof getCustomers>>;

const inr = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
const inrCompact = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  notation: "compact",
  maximumFractionDigits: 1,
});

/** A small summary of the same data, for the dashboard preview on the home page. */
export function showcaseData() {
  const perMonth: number[] = [];
  for (const customer of CUSTOMERS) {
    const { year, month } = calendar(customer.joinedDay);
    const index = (year - 2023) * 12 + month;
    perMonth[index] = (perMonth[index] ?? 0) + 1;
  }

  // Running total of customers, one point per month.
  const series: number[] = [];
  let total = 0;
  for (let i = 0; i < perMonth.length; i++) {
    total += perMonth[i] ?? 0;
    series.push(total);
  }

  const last = perMonth.length - 1;
  const top = [...CUSTOMERS].sort((a, b) => b.mrr - a.mrr).slice(0, 3);

  return {
    kpis: [
      { label: "Monthly revenue", value: inrCompact.format(CUSTOMERS.reduce((sum, c) => sum + c.mrr, 0)) },
      { label: "Active", value: String(CUSTOMERS.filter((c) => c.status === "Active").length) },
      { label: "On trial", value: String(CUSTOMERS.filter((c) => c.status === "Trial").length) },
    ],
    series,
    range: `Jan 2023 – ${MONTHS[last % 12]} ${2023 + Math.floor(last / 12)}`,
    top: top.map((c) => ({ id: c.id, name: c.name, company: c.company, status: c.status, mrr: inr.format(c.mrr) })),
  };
}

export type ShowcaseData = ReturnType<typeof showcaseData>;
