import Link from "next/link";
import { caseStudies } from "@/content/case-studies";
import { site } from "@/content/profile";
import { CommandMenu, type CommandItem } from "./CommandMenu";
import { Monogram } from "./Monogram";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#lab", label: "Lab" },
  { href: "/#about", label: "About" },
  { href: "/#experience", label: "Experience" },
  { href: "/#contact", label: "Contact" },
];

// Everything the ⌘K menu can do. Built on the server and passed down as plain data.
const commands: CommandItem[] = [
  { id: "go-home", group: "Go to", label: "Home", href: "/", keywords: "start top intro" },
  { id: "go-work", group: "Go to", label: "Case studies", href: "/#work", keywords: "projects work portfolio" },
  {
    id: "go-lab",
    group: "Go to",
    label: "Customers table demo",
    hint: "Next.js",
    href: "/lab/customers",
    keywords: "lab demo table search filter sort",
  },
  { id: "go-about", group: "Go to", label: "About", href: "/#about", keywords: "me photo bio languages" },
  { id: "go-experience", group: "Go to", label: "Experience", href: "/#experience", keywords: "jobs history companies" },
  { id: "go-skills", group: "Go to", label: "Skills", href: "/#skills", keywords: "stack tech tools" },
  { id: "go-contact", group: "Go to", label: "Contact", href: "/#contact", keywords: "hire email reach" },
  ...caseStudies.map((study) => ({
    id: `case-${study.slug}`,
    group: "Case studies",
    label: study.title,
    hint: study.company,
    href: `/work/${study.slug}`,
    keywords: study.stack.join(" "),
  })),
  { id: "copy-email", group: "Actions", label: "Copy email address", copy: site.email, keywords: "contact mail" },
  { id: "send-email", group: "Actions", label: "Send an email", external: `mailto:${site.email}`, keywords: "contact hire" },
  { id: "resume", group: "Actions", label: "Open resume (PDF)", external: site.resume, keywords: "cv download" },
  { id: "linkedin", group: "Actions", label: "Open LinkedIn", external: site.linkedin, keywords: "profile social" },
  ...(site.github
    ? [{ id: "github", group: "Actions", label: "Open GitHub", external: site.github, keywords: "code source" }]
    : []),
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 rounded-md text-[15px] font-semibold tracking-tight">
          <Monogram className="size-7" />
          <span>{site.name}</span>
        </Link>
        <nav aria-label="Main" className="flex items-center gap-1.5">
          <ul className="hidden items-center gap-1 lg:flex">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="rounded-full px-3 py-2 text-sm text-ink-soft transition-colors hover:bg-card hover:text-ink"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <CommandMenu items={commands} />
          <a
            href={site.resume}
            target="_blank"
            rel="noopener"
            className="ml-1 rounded-full bg-ink px-4 py-1.5 text-sm font-medium text-paper transition-opacity hover:opacity-85"
          >
            Resume
          </a>
        </nav>
      </div>
    </header>
  );
}
