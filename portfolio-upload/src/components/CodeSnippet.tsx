import type { ReactNode } from "react";

// A simplified excerpt of src/app/lab/customers, with tiny inline markup for colours:
// {k:keyword} {f:function} {g:component} {a:attribute} {c:comment}
const CODE = [
  "{c:// app/lab/customers/page.tsx, simplified}",
  "{k:export} {k:default} {k:function} {f:Page}({ searchParams }) {",
  "  {k:return} (",
  "    <{g:Suspense} {a:fallback}={<{g:TableSkeleton} />}>",
  "      <{g:CustomerResults} {a:searchParams}={searchParams} />",
  "    </{g:Suspense}>",
  "  );",
  "}",
  "",
  "{k:async} {k:function} {f:CustomerResults}({ searchParams }) {",
  "  {k:const} query = {f:parseQuery}({k:await} searchParams);",
  "  {k:const} result = {k:await} {f:getCustomers}(query);",
  "  {k:return} <{g:CustomersTable} {a:result}={result} {a:query}={query} />;",
  "}",
];

const TOKEN = /\{([kfgac]):([^}]*)\}/g;
const COLOUR: Record<string, string> = {
  k: "text-[#ff7ab2]",
  f: "text-[#82aaff]",
  g: "text-[#7ee787]",
  a: "text-[#ffcb6b]",
  c: "text-[#8b949e]",
};

function highlight(line: string) {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const match of line.matchAll(TOKEN)) {
    const start = match.index ?? 0;
    if (start > last) parts.push(line.slice(last, start));
    parts.push(
      <span key={start} className={COLOUR[match[1]]}>
        {match[2]}
      </span>,
    );
    last = start + match[0].length;
  }
  if (last < line.length) parts.push(line.slice(last));
  return parts;
}

export function CodeSnippet() {
  return (
    <pre className="overflow-x-auto p-4 font-mono text-[11.5px] leading-6 text-[#e6edf3] sm:p-5 sm:text-[12.5px]">
      <code>
        {CODE.map((line, i) => (
          <span key={i} className="block min-h-6">
            {highlight(line)}
          </span>
        ))}
      </code>
    </pre>
  );
}
