import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { caseStudies, type CaseStudy } from "@/content/case-studies";
import { SectionHeading } from "./SectionHeading";
import { SpotlightItem } from "./SpotlightItem";

const imageSizes = "(min-width: 1024px) 23rem, (min-width: 640px) 50vw, 100vw";

/** A real screenshot when there is one; otherwise the case study's key result, set large. */
function Cover({ study }: { study: CaseStudy }) {
  if (study.image) {
    const zoom = "object-cover object-top transition duration-500 group-hover:scale-[1.03] motion-reduce:transition-none";
    return (
      <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-paper">
        <Image
          src={study.image.src}
          alt={study.image.alt}
          fill
          sizes={imageSizes}
          className={`${zoom} ${study.image.darkSrc ? "dark:hidden" : ""}`}
        />
        {study.image.darkSrc ? (
          <Image src={study.image.darkSrc} alt={study.image.alt} fill sizes={imageSizes} className={`hidden ${zoom} dark:block`} />
        ) : null}
        {study.image.caption ? (
          <span className="absolute bottom-3 left-3 rounded-full bg-black/70 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
            {study.image.caption}
          </span>
        ) : null}
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="cover-tint grid aspect-[16/10] place-items-center border-b border-line px-6 text-center"
      style={{ "--tint": study.cover.tint } as CSSProperties}
    >
      <div>
        <p className="font-serif text-5xl leading-none tracking-tight italic sm:text-[3.4rem]">{study.cover.big}</p>
        <p className="mt-3 font-mono text-[11px] tracking-[0.16em] text-ink-soft uppercase">{study.cover.small}</p>
      </div>
    </div>
  );
}

export function SelectedWork() {
  return (
    <section id="work" className="scroll-mt-16 border-b border-line">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <SectionHeading
          eyebrow="Selected work"
          title="Case *studies*"
          intro="Production work for clients and products. Most of it is private, so each project is written up: the problem, what I built, the result, and how I’d build it with Next.js today."
        />

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {caseStudies.map((study) => (
            <SpotlightItem
              key={study.slug}
              className="reveal group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-card transition hover:border-ink/25 hover:shadow-[0_12px_32px_-16px_rgb(0_0_0/0.25)]"
            >
              <Cover study={study} />
              <div className="flex flex-1 flex-col p-6">
                <p className="flex items-center justify-between font-mono text-xs text-ink-soft">
                  <span>{study.company}</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  >
                    ↗
                  </span>
                </p>
                <h3 className="mt-3 text-lg font-semibold tracking-tight">
                  <Link
                    href={`/work/${study.slug}`}
                    className="after:absolute after:inset-0 after:rounded-2xl after:content-[''] focus-visible:outline-none"
                  >
                    {study.title}
                  </Link>
                </h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">{study.summary}</p>
                <ul className="mt-auto flex flex-wrap gap-1.5 pt-6" aria-label="Stack">
                  {study.stack.map((tag) => (
                    <li key={tag} className="rounded-md border border-line px-2 py-0.5 font-mono text-[11px] text-ink-soft">
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </SpotlightItem>
          ))}
        </ul>
      </div>
    </section>
  );
}
