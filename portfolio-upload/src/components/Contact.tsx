import { site } from "@/content/profile";
import { button, eyebrow } from "@/lib/ui";
import { CopyEmailButton } from "./CopyEmailButton";
import { Emphasis } from "./Emphasis";

const cities = new Intl.ListFormat("en-GB", { style: "long", type: "disjunction" }).format(site.openTo);

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-16">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="reveal relative overflow-hidden rounded-3xl border border-line bg-card px-6 py-12 sm:px-12 sm:py-16">
          <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 opacity-70" />
          <div className="relative">
            <p className={eyebrow}>Contact</p>
            <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              <Emphasis text="Hiring for a React or Next.js role? Let’s *talk*." />
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-pretty text-ink-soft">
              Notice period: {site.noticePeriod}. Open to roles in {cities}.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`mailto:${site.email}`} className={button.primary}>
                Email me
              </a>
              <CopyEmailButton email={site.email} className={button.secondary} />
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className={button.secondary}>
                LinkedIn
              </a>
              {site.github ? (
                <a href={site.github} target="_blank" rel="noopener noreferrer" className={button.secondary}>
                  GitHub
                </a>
              ) : null}
              <a href={site.resume} target="_blank" rel="noopener" className={button.secondary}>
                Resume (PDF)
              </a>
            </div>
            <p className="mt-6 font-mono text-sm break-all text-ink-soft">{site.email}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
