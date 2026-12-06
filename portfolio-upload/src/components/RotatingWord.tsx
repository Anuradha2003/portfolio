"use client";

import { useEffect, useState } from "react";

/**
 * Cycles through words in the hero headline. All words sit in the same grid cell,
 * so the box is always as wide as the longest one and nothing around it shifts.
 * Hidden from screen readers; the heading carries a plain sentence for them.
 */
export function RotatingWord({ words, interval = 2600 }: { words: string[]; interval?: number }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
    return () => window.clearInterval(timer);
  }, [words.length, interval]);

  const previous = (index - 1 + words.length) % words.length;

  // The outgoing word slides up and fades quickly; the incoming one waits a beat and
  // rises from below, so the two never sit on top of each other half-faded.
  const stateFor = (i: number) => {
    if (i === index) return "translate-y-0 opacity-100 duration-500 delay-200";
    if (i === previous) return "-translate-y-[0.35em] opacity-0 duration-300";
    return "translate-y-[0.35em] opacity-0 duration-300";
  };

  return (
    <span aria-hidden="true" className="inline-grid">
      {words.map((word, i) => (
        <span
          key={word}
          className={`col-start-1 row-start-1 bg-linear-to-r from-indigo-600 via-violet-600 to-sky-500 bg-clip-text pr-[0.12em] pb-[0.08em] font-serif text-[1.18em] font-normal tracking-normal text-transparent italic transition ease-out motion-reduce:transition-none dark:from-indigo-300 dark:via-violet-300 dark:to-sky-300 ${stateFor(i)}`}
        >
          {word}
        </span>
      ))}
    </span>
  );
}
