import { showcaseData } from "@/app/lab/customers/data";
import { CodeSnippet } from "./CodeSnippet";
import { DashboardPreview } from "./DashboardPreview";
import { ShowcaseTabs } from "./ShowcaseTabs";

// Server Component: works out the numbers at build time and hands both panels,
// already rendered, to the small client component that switches between them.
export function HeroShowcase() {
  return <ShowcaseTabs preview={<DashboardPreview data={showcaseData()} />} code={<CodeSnippet />} />;
}
