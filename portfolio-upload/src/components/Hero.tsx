import Image from "next/image";
import Link from "next/link";
import { site, stats } from "@/content/profile";
import { button } from "@/lib/ui";
import { CommandHint } from "./CommandMenu";
import { HeroShowcase } from "./HeroShowcase";
import { RotatingWord } from "./RotatingWord";

export function Hero() {
  return (
    <>
      <section id="top" className="relative overflow-hidden border-b border-line">
        <div aria-hidden="true" className="aurora" />
        <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0" />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-4 pt-14 pb-16 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:pt-20 lg:pb-24">
          <div>
            <div className="flex items-center gap-3">
              {site.photo ? (
                <Image
                  src={site.photo}
                  alt=""
                  width={40}
                  height={40}
                  className="size-10 rounded-full object-cover ring-2 ring-card"
                />
              ) : null}
              <p className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-3 py-1 text-xs font-medium text-ink-soft">
                <span aria-hidden="true" className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-good opacity-60 motion-reduce:animate-none" />
                  <span className="relative inline-flex size-2 rounded-full bg-good" />
                </span>
                Open to frontend roles · {site.noticePeriod} notice period
              </p>
            </div>

            <h1 className="mt-7 font-serif text-[3.75rem] leading-[0.92] tracking-tight text-balance sm:text-[5.25rem] lg:text-[5.6rem]">
              {site.name}
            </h1>
            <p className="mt-5 font-mono text-xs font-medium tracking-[0.16em] text-ink-soft uppercase">
              {site.role} · React · Next.js · TypeScript
            </p>

            <p className="mt-7 text-2xl leading-snug font-medium tracking-tight sm:text-[1.9rem]">
              <span className="sr-only">{site.headline}</span>
              <span aria-hidden="true">{site.headlineLead} </span>
              <RotatingWord words={site.headlineWords} />
            </p>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-pretty text-ink-soft">{site.intro}</p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/#work" className={button.primary}>
                See case studies
              </Link>
              <a href={site.resume} target="_blank" rel="noopener" className={button.secondary}>
                Resume (PDF)
              </a>
              <CommandHint />
            </div>
          </div>
          <HeroShowcase />
        </div>
      </section>

      <section aria-label="Highlights" className="border-b border-line">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`flex flex-col-reverse px-4 py-8 sm:px-6 ${i % 2 ? "border-l border-line" : ""} ${
                i > 1 ? "border-t border-line lg:border-t-0" : ""
              } ${i === 2 ? "lg:border-l" : ""}`}
            >
              <dt className="mt-1 text-sm leading-snug text-ink-soft">{stat.label}</dt>
              <dd className="font-serif text-5xl leading-none tracking-tight">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
