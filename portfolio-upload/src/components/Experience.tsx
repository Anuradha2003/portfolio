import { education, experience } from "@/content/profile";
import { SectionHeading } from "./SectionHeading";

/** Bolds the numbers in a sentence, such as "40%", "20+" or "350+". */
function emphasiseNumbers(text: string) {
  return text.split(/(\d[\d,.]*[%+]?)/g).map((part, i) =>
    i % 2 ? (
      <strong key={i} className="font-semibold text-ink">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-16 border-b border-line">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <SectionHeading eyebrow="Experience" title="Where I’ve *worked*" />
        <ol className="mt-12 space-y-12">
          {experience.map((job) => (
            <li key={job.company} className="reveal grid gap-3 sm:grid-cols-[12rem_1fr] sm:gap-8">
              <p className="font-mono text-xs leading-7 text-ink-soft">{job.period}</p>
              <div>
                <h3 className="text-lg font-semibold tracking-tight">
                  {job.role} <span className="font-normal text-ink-soft">at</span> {job.company}
                </h3>
                <ul className="mt-4 space-y-3">
                  {job.points.map((point) => (
                    <li key={point} className="flex gap-3 leading-relaxed text-ink-soft">
                      <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-line" />
                      {point}
                    </li>
                  ))}
                </ul>
                {job.impact ? (
                  <p className="mt-5 flex flex-col gap-1.5 rounded-xl border border-line bg-card px-4 py-3.5 text-[0.95rem] leading-relaxed sm:flex-row sm:gap-4">
                    <span className="shrink-0 pt-0.5 font-mono text-xs font-medium tracking-[0.14em] text-accent uppercase">
                      Impact
                    </span>
                    <span className="text-ink-soft">{emphasiseNumbers(job.impact)}</span>
                  </p>
                ) : null}
                {job.also ? <p className="mt-4 text-sm text-ink-soft">{job.also}</p> : null}
              </div>
            </li>
          ))}
          <li className="reveal grid gap-3 sm:grid-cols-[12rem_1fr] sm:gap-8">
            <p className="font-mono text-xs leading-7 text-ink-soft">{education.period}</p>
            <div>
              <h3 className="text-lg font-semibold tracking-tight">{education.degree}</h3>
              <p className="mt-1 text-ink-soft">
                {education.school} · {education.score}
              </p>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
