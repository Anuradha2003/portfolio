/**
 * Renders a title where words wrapped in *asterisks* are set in the italic display serif,
 * e.g. "Case *studies*". Everything else keeps the surrounding font.
 */
export function Emphasis({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*[^*]+\*)/g).map((part, i) =>
        part.startsWith("*") && part.endsWith("*") ? (
          <em key={i} className="font-serif text-[1.12em] font-normal tracking-normal italic">
            {part.slice(1, -1)}
          </em>
        ) : (
          part
        ),
      )}
    </>
  );
}
