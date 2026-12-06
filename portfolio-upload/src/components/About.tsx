import Image from "next/image";
import { education, site } from "@/content/profile";
import { initials } from "./Monogram";
import { SectionHeading } from "./SectionHeading";

const cities = new Intl.ListFormat("en-GB", { style: "long", type: "disjunction" }).format(site.openTo);

const facts = [
  { label: "Notice period", value: site.noticePeriod },
  { label: "Languages", value: site.languages.join(", ") },
  { label: "Education", value: `${education.degree}, ${education.score}` },
  { label: "Open to", value: cities },
];

export function About() {
  return (
    <section id="about" className="scroll-mt-16 border-b border-line">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 py-20 sm:px-6 lg:grid-cols-[22rem_1fr] lg:gap-16 lg:py-28">
        <div className="reveal relative mx-auto w-full max-w-[18rem] sm:max-w-[22rem]">
          <div aria-hidden="true" className="absolute -inset-3 rounded-[2.4rem] border border-line" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-line bg-card shadow-[0_24px_60px_-30px_rgb(0_0_0/0.35)]">
            {site.photo ? (
              <Image
                src={site.photo}
                alt={`Portrait of ${site.name}`}
                fill
                sizes="(min-width: 1024px) 22rem, 18rem"
                className="object-cover"
              />
            ) : (
              <div aria-hidden="true" className="cover-tint grid size-full place-items-center">
                <span className="font-serif text-[7rem] leading-none italic">{initials}</span>
              </div>
            )}
          </div>
        </div>

        <div>
          <SectionHeading eyebrow="About" title="A little about *me*" />
          <div className="reveal mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-pretty text-ink-soft">
            {site.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <dl className="reveal mt-8 grid max-w-2xl gap-x-10 gap-y-5 border-t border-line pt-6 sm:grid-cols-2">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className="font-mono text-xs tracking-[0.14em] text-ink-soft uppercase">{fact.label}</dt>
                <dd className="mt-1 font-medium">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
