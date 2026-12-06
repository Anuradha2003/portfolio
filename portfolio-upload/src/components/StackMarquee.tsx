import { site } from "@/content/profile";

function Track({ items, serif }: { items: string[]; serif: boolean }) {
  return (
    <ul className="marquee-track flex shrink-0 items-center">
      {items.map((item) => (
        <li key={item} className="flex items-center">
          <span
            className={`whitespace-nowrap transition-colors hover:text-ink ${
              serif ? "font-serif text-3xl italic sm:text-4xl" : "text-2xl font-medium tracking-tight sm:text-3xl"
            }`}
          >
            {item}
          </span>
          <span className="mx-6 text-sm text-accent sm:mx-8">✦</span>
        </li>
      ))}
    </ul>
  );
}

/**
 * Two slow rows of the stack scrolling in opposite directions; hovering a row pauses it.
 * Pure CSS. Decorative, so hidden from screen readers (the Skills section lists everything).
 */
export function StackMarquee() {
  return (
    <section
      aria-hidden="true"
      className="overflow-hidden border-b border-line py-10 text-ink-soft [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]"
    >
      {site.marquee.map((row, i) => (
        <div key={i} className={`marquee flex ${i % 2 ? "marquee-reverse mt-5" : ""}`}>
          <Track items={row} serif={i % 2 === 1} />
          <Track items={row} serif={i % 2 === 1} />
        </div>
      ))}
    </section>
  );
}
