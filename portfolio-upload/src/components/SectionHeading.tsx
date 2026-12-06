import { eyebrow as eyebrowClass } from "@/lib/ui";
import { Emphasis } from "./Emphasis";

/** Section title; wrap a word in *asterisks* to set it in the italic serif. */
export function SectionHeading({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <div className="reveal max-w-2xl">
      <p className={eyebrowClass}>{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
        <Emphasis text={title} />
      </h2>
      {intro ? <p className="mt-4 text-lg leading-relaxed text-pretty text-ink-soft">{intro}</p> : null}
    </div>
  );
}
