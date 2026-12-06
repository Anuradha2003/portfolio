import { site } from "@/content/profile";
import { SectionHeading } from "./SectionHeading";

const features = [
  {
    label: "App Router",
    text: "Pages are Server Components. Only the interactive pieces (the command menu, the demo’s filters, link pending states and a few small touches) are client components.",
  },
  {
    label: "generateStaticParams",
    text: "Each case study is a statically generated page with its own title, description and link-preview image.",
  },
  {
    label: "Cache Components",
    text: "The lab page’s shell is prerendered and served straight away; the customers table streams in behind a Suspense boundary.",
  },
  {
    label: "URL as state",
    text: "Search, filters, sorting and pagination are search params, so any view can be shared or bookmarked and the back button works.",
  },
  {
    label: "useLinkStatus",
    text: "Sort and page links show a small pending indicator while the next page loads.",
  },
  {
    label: "⌘K command menu",
    text: "A native <dialog> with an ARIA combobox and listbox: arrow keys to move, Enter to open, focus returns where it was.",
  },
];

export function BuiltWith() {
  return (
    <section id="built-with" className="scroll-mt-16 border-b border-line">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <SectionHeading
          eyebrow="This site"
          title="How this site is *built*"
          intro="It’s a Next.js 16 App Router project in TypeScript and Tailwind CSS. These are the parts worth looking at."
        />
        <dl className="reveal mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.label} className="bg-card p-6">
              <dt className="font-mono text-sm font-medium text-accent">{feature.label}</dt>
              <dd className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">{feature.text}</dd>
            </div>
          ))}
        </dl>
        {site.sourceUrl ? (
          <p className="mt-6">
            <a
              href={site.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-accent underline-offset-4 hover:underline"
            >
              Read the source on GitHub →
            </a>
          </p>
        ) : null}
      </div>
    </section>
  );
}
