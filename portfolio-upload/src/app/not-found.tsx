import Link from "next/link";
import { button, eyebrow } from "@/lib/ui";

export default function NotFound() {
  return (
    <main id="main" className="mx-auto max-w-3xl px-4 py-24 sm:px-6">
      <p className={eyebrow}>404</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">That page doesn’t exist.</h1>
      <p className="mt-4 text-lg text-ink-soft">It may have moved, or the link has a typo.</p>
      <Link href="/" className={`mt-8 ${button.primary}`}>
        Back to the portfolio
      </Link>
    </main>
  );
}
