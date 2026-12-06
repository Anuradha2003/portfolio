import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import { caseStudies, findCaseStudy } from "@/content/case-studies";
import { eyebrow } from "@/lib/ui";

type Params = PageProps<"/work/[slug]">["params"];

// Every case study is known at build time, so each page is prerendered as static HTML.
export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const study = findCaseStudy(slug);
  if (!study) return {};
  return {
    title: study.title,
    description: study.summary,
    openGraph: { title: study.title, description: study.summary, type: "article" },
    twitter: { card: "summary_large_image", title: study.title, description: study.summary },
  };
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      <div className="mt-3 text-[1.05rem] leading-relaxed text-ink-soft">{children}</div>
    </section>
  );
}

// The page itself never awaits params, so its shell renders instantly on navigation.
// The case study reads params inside a Suspense boundary; for the slugs returned by
// generateStaticParams that work happens at build time, so the HTML is fully static.
export default function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  return (
    <main id="main" className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:py-20">
      <Link href="/#work" className="text-sm text-ink-soft hover:text-ink">
        ← All case studies
      </Link>
      <Suspense fallback={<CaseStudySkeleton />}>
        <CaseStudy params={params} />
      </Suspense>
    </main>
  );
}

function CaseStudySkeleton() {
  return (
    <div aria-hidden="true" className="mt-10">
      <div className="h-3 w-40 animate-pulse rounded bg-line motion-reduce:animate-none" />
      <div className="mt-5 h-10 w-3/4 animate-pulse rounded bg-line motion-reduce:animate-none" />
      <div className="mt-6 h-5 w-full animate-pulse rounded bg-line motion-reduce:animate-none" />
      <div className="mt-3 h-5 w-2/3 animate-pulse rounded bg-line motion-reduce:animate-none" />
    </div>
  );
}

async function CaseStudy({ params }: { params: Params }) {
  const { slug } = await params;
  const study = findCaseStudy(slug);
  if (!study) notFound();

  const index = caseStudies.findIndex((s) => s.slug === study.slug);
  const next = caseStudies[(index + 1) % caseStudies.length];

  return (
    <article>
      <p className={`mt-10 ${eyebrow}`}>Case study · {study.company}</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">{study.title}</h1>
      <p className="mt-5 text-xl leading-relaxed text-pretty text-ink-soft">{study.summary}</p>

      {study.image ? (
        <figure className="mt-10">
          <div className="overflow-hidden rounded-2xl border border-line bg-paper">
            <Image
              src={study.image.src}
              alt={study.image.alt}
              width={study.image.width}
              height={study.image.height}
              sizes="(min-width: 768px) 48rem, 100vw"
              className={study.image.darkSrc ? "dark:hidden" : undefined}
            />
            {study.image.darkSrc ? (
              <Image
                src={study.image.darkSrc}
                alt={study.image.alt}
                width={study.image.width}
                height={study.image.height}
                sizes="(min-width: 768px) 48rem, 100vw"
                className="hidden dark:block"
              />
            ) : null}
          </div>
          {study.image.caption ? (
            <figcaption className="mt-3 text-sm text-ink-soft">{study.image.caption}.</figcaption>
          ) : null}
        </figure>
      ) : null}

      <dl className="mt-10 grid gap-6 border-y border-line py-6 sm:grid-cols-3">
        <div>
          <dt className="text-xs font-medium tracking-wider text-ink-soft uppercase">Company</dt>
          <dd className="mt-1 font-medium">{study.company}</dd>
        </div>
        <div>
          <dt className="text-xs font-medium tracking-wider text-ink-soft uppercase">Role</dt>
          <dd className="mt-1 font-medium">{study.role}</dd>
        </div>
        <div>
          <dt className="text-xs font-medium tracking-wider text-ink-soft uppercase">Stack</dt>
          <dd className="mt-1 font-medium">{study.stack.join(", ")}</dd>
        </div>
      </dl>

      <Section title="The problem">
        <p>{study.problem}</p>
      </Section>

      <Section title="What I built">
        <ul className="space-y-3">
          {study.built.map((item) => (
            <li key={item} className="flex gap-3">
              <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
              {item}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Outcome">
        {study.metric ? (
          <p className="mb-2 text-4xl font-semibold tracking-tight text-ink">
            {study.metric.value} <span className="text-lg font-normal text-ink-soft">{study.metric.label}</span>
          </p>
        ) : null}
        <p>{study.outcome}</p>
      </Section>

      <section className="mt-12 rounded-2xl border border-line bg-card p-6 sm:p-8">
        <p className={eyebrow}>Next.js</p>
        <h2 className="mt-2 text-xl font-semibold tracking-tight">How I’d build it with Next.js today</h2>
        <p className="mt-3 leading-relaxed text-ink-soft">{study.nextjs}</p>
        {study.related ? (
          <p className="mt-4">
            <Link href={study.related.href} className="text-sm font-medium text-accent underline-offset-4 hover:underline">
              {study.related.label} →
            </Link>
          </p>
        ) : null}
      </section>

      <nav aria-label="Next case study" className="mt-16 border-t border-line pt-8">
        <p className="text-sm text-ink-soft">Next case study</p>
        <Link
          href={`/work/${next.slug}`}
          className="mt-1 inline-block text-xl font-semibold tracking-tight transition-colors hover:text-accent"
        >
          {next.title} →
        </Link>
      </nav>
    </article>
  );
}
