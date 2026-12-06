import { site } from "@/content/profile";

export const initials = site.name
  .split(/\s+/)
  .map((word) => word[0])
  .join("")
  .slice(0, 2)
  .toUpperCase();

export function Monogram({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="14" className="fill-ink" />
      <text x="32" y="44" textAnchor="middle" fontSize="32" fontStyle="italic" className="fill-paper font-serif">
        {initials}
      </text>
    </svg>
  );
}
