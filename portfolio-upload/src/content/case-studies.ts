import type { Stat } from "./profile";

/**
 * One entry per case study. Each becomes a statically generated page at /work/[slug].
 * Everything here comes from the resume; "nextjs" is how you'd approach the same
 * problem with the App Router today, so make sure you can talk about it.
 */
export type CaseStudy = {
  slug: string;
  title: string;
  company: string;
  role: string;
  summary: string;
  problem: string;
  built: string[];
  outcome: string;
  nextjs: string;
  related?: { href: string; label: string };
  metric?: Stat;
  stack: string[];
  /** Shown on the card when there is no screenshot: a big result and a short label. */
  cover: { big: string; small: string; tint: string };
  /**
   * A real screenshot for the card and the case-study page. Put files in public/work/.
   * Only use images you're allowed to show publicly (your own demos, public app-store shots).
   */
  image?: { src: string; darkSrc?: string; alt: string; width: number; height: number; caption?: string };
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "crm-dashboards",
    cover: { big: "3 roles", small: "one shared component library", tint: "#6366f1" },
    image: {
      src: "/work/customers-demo.png",
      darkSrc: "/work/customers-demo-dark.png",
      alt: "The customers table demo from this site: search, filters, sortable columns and status badges.",
      width: 1600,
      height: 1000,
      caption: "Live demo of this pattern",
    },
    title: "Role-based CRM dashboards",
    company: "Chetu",
    role: "Frontend developer",
    summary:
      "An internal CRM with separate dashboards for Super Admin, Admin and Standard User accounts, built on one shared component library.",
    problem:
      "Three kinds of users worked in the same product but needed different views and actions. Other teams also needed the same dashboard pieces for their own modules.",
    built: [
      "Role-based rendering driven by a single shared component library, so each role only sees the views and actions it is allowed to use.",
      "Reusable dashboard building blocks (sortable data tables, charts and dynamic filters), documented for other teams.",
      "Redux state and REST API integration behind the multi-level dashboard workflows.",
    ],
    outcome: "The tables, charts and filters were adopted by multiple engineering teams for other modules.",
    nextjs:
      "I’d check roles on the server, in proxy.ts and in Server Components, so users never download screens they can’t use. Tables would render on the server with sorting and filters kept in the URL, and only the interactive controls would be client components.",
    related: { href: "/lab/customers", label: "See that pattern in the customers demo" },
    stack: ["React", "Redux", "REST APIs", "Role-based access"],
  },
  {
    slug: "config-driven-modules",
    cover: { big: "40%", small: "faster content updates", tint: "#8b5cf6" },
    title: "Config-driven modules for Macmillan",
    company: "Mentor Nest Animation",
    role: "Frontend developer",
    summary: "20+ interactive maths modules for Macmillan, where the content lives in JSON config instead of code.",
    problem:
      "Editors change scenes and questions often. When content is written into components, every change waits for a developer and a release.",
    built: [
      "Modules on a centralised JSON config architecture: each one reads its content from config, so editors update it without code changes.",
      "A shared UI shell and asset-preloading pipeline (React, TypeScript, React Context, Vite) that gives 20+ independent modules the same scoring, timers and navigation.",
      "Git branching (main and develop) for the live module library, and fixes for defects raised in weekly stakeholder QA.",
    ],
    outcome: "Content-update turnaround dropped by 40%.",
    nextjs:
      "Each module would be a statically generated route built from its config with generateStaticParams, and the shared shell would be a layout, so navigation and scoring persist between modules without remounting.",
    metric: { value: "40%", label: "faster content updates" },
    stack: ["React", "TypeScript", "React Context", "Vite"],
  },
  {
    slug: "trading-marketplace",
    cover: { big: "Instant", small: "optimistic offers and counter-offers", tint: "#0ea5e9" },
    title: "Peer-to-peer trading marketplace",
    company: "Chetu",
    role: "Frontend developer, plus backend APIs",
    summary:
      "A sports-card marketplace where collectors browse a catalogue, list their cards and negotiate trades with each other.",
    problem:
      "A trade goes back and forth through offers, counter-offers and an acceptance, and every step is a network request. Users shouldn’t have to wait on each one to see their action.",
    built: [
      "Catalogue browsing, inventory listings and multi-party negotiation screens.",
      "The trade flow (offer, counter-offer, accept) with optimistic UI: each action appears immediately while the request completes in the background.",
      "REST APIs and database queries in Node.js and MongoDB for the same flows.",
    ],
    outcome: "Writing both the UI and the APIs for the trade flow cleared a cross-team bottleneck.",
    nextjs:
      "Offers and counter-offers would be Server Actions with useOptimistic, revalidating the listing after each change. The catalogue would be server-rendered, with search and filters in the URL.",
    stack: ["React", "Redux", "Node.js", "MongoDB", "REST APIs"],
  },
  {
    slug: "literacy-app-performance",
    cover: { big: "30%", small: "faster first load", tint: "#10b981" },
    title: "30% faster first load for a literacy app",
    company: "Mentor Nest Animation",
    role: "Frontend developer",
    summary: "Performance and layout work on Hindi Pathshala, an audio-heavy literacy app.",
    problem: "The app loaded a lot of audio and media up front, which held up the first screen.",
    built: [
      "Lazy-loading for audio, so files load when a lesson needs them rather than at start-up.",
      "Compressed media assets.",
      "Portrait and fullscreen layouts, and fixes for iOS and Android platform bugs.",
    ],
    outcome: "Initial load time dropped by 30%.",
    nextjs:
      "Heavy lesson screens would load with next/dynamic and route-level code splitting, the next lesson’s audio would preload while the current one plays, and useReportWebVitals would track load times from real users.",
    metric: { value: "30%", label: "faster initial load" },
    stack: ["React", "Performance", "HTML5 Audio", "Mobile web"],
  },
  {
    slug: "nutrition-platform",
    cover: { big: "350+", small: "users tracking meals", tint: "#f59e0b" },
    title: "Nutrition tracking platform",
    company: "Chetu",
    role: "Frontend developer",
    summary: "A single-page app where 350+ users track daily macronutrients, log meals and customise their diets.",
    problem:
      "Most of the product is data entry: meals, portions and goals. Long forms with fields that depend on each other are where users make mistakes.",
    built: [
      "Data-entry flows across the core modules with Formik and React Select, using conditional fields, custom validation schemas and simple edit flows to cut input errors.",
      "Centralised Redux state with REST API integration, keeping profiles, food logs and nutrition calculations in sync.",
      "The app itself, in React and TypeScript.",
    ],
    outcome: "Fewer input errors in the core data-entry flows, for 350+ users.",
    nextjs:
      "Entries would save through Server Actions. One validation schema (Zod, for example) would run in the browser for instant feedback and on the server for safety, with useActionState handling pending and error states.",
    metric: { value: "350+", label: "users" },
    stack: ["React", "TypeScript", "Redux", "Formik", "React Select"],
  },
  {
    slug: "learn-and-play",
    cover: { big: "iOS + Android", small: "one React codebase", tint: "#f43f5e" },
    title: "Learn and Play on iOS and Android",
    company: "Mentor Nest Animation",
    role: "Frontend developer",
    summary: "A children’s learning app launched on iOS and Android from one React and TypeScript codebase.",
    problem:
      "Parents and children use the same app differently. Parents need onboarding, security and a view of progress; children need simple profiles of their own.",
    built: [
      "Parent onboarding, passkey sign-in and child profiles.",
      "A parent dashboard that tracks every child in one place.",
      "Native iOS and Android builds with Ionic React and Capacitor.",
    ],
    outcome: "Launched on both the App Store and Google Play.",
    nextjs:
      "A Next.js web dashboard for parents could share the design system and API layer with the Capacitor app, with passkey sign-in on both.",
    stack: ["React", "TypeScript", "Ionic React", "Capacitor", "Passkeys"],
  },
];

export function findCaseStudy(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}
