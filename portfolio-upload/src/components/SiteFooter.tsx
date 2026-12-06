import { site } from "@/content/profile";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-sm text-ink-soft sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          © {site.copyrightYear} {site.name}
        </p>
        <p>
          Built with Next.js 16, TypeScript and Tailwind CSS
          {site.sourceUrl ? (
            <>
              {" · "}
              <a href={site.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:text-ink hover:underline">
                Source
              </a>
            </>
          ) : null}
        </p>
      </div>
    </footer>
  );
}
