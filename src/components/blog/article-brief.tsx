import type { Heading } from "@/lib/blog";

/** H2s that close an article; they add nothing to a contents list. */
const SKIP = new Set(["related reading", "close"]);

/** Contents lists only help on long articles: 5+ sections and 1,000+ words. */
const MIN_HEADINGS_FOR_CONTENTS = 5;
const MIN_WORDS_FOR_CONTENTS = 1000;

export function contentsFor(headings: Heading[], source: string): Heading[] {
  const parts = headings.filter((h) => !SKIP.has(h.text.toLowerCase()));
  const words = source.replace(/```[\s\S]*?```/g, "").split(/\s+/).length;
  return parts.length >= MIN_HEADINGS_FOR_CONTENTS && words >= MIN_WORDS_FOR_CONTENTS ? parts : [];
}

/**
 * Under the intro: hand-written key takeaways (when the article has them) and
 * an "On this page" list built from the article's own H2s.
 */
export function ArticleBrief({ takeaways, contents }: { takeaways?: string[]; contents: Heading[] }) {
  const hasTakeaways = !!takeaways && takeaways.length > 0;
  if (!hasTakeaways && contents.length === 0) return null;
  // Headings that already carry their own number ("1. n8n") keep it; the list adds none.
  const numbered = contents.some((h) => /^\d+[.)]\s/.test(h.text));

  return (
    <div className="mb-12 space-y-8">
      {hasTakeaways && (
        <section aria-labelledby="key-takeaways" className="border-t-[3px] border-accent bg-paper-light p-6 md:p-7">
          <h2 id="key-takeaways" className="eyebrow text-accent-ink">
            Key takeaways
          </h2>
          <ul className="mt-4 space-y-3">
            {takeaways!.map((t) => (
              <li key={t} className="flex gap-3 text-[16px] leading-relaxed text-ink">
                <span aria-hidden className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {contents.length > 0 && (
        <nav aria-labelledby="on-this-page" className="border-y border-line py-6">
          <p id="on-this-page" className="eyebrow text-ink-mute">
            On this page
          </p>
          <ol className="mt-4 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
            {contents.map((h, i) => (
              <li key={h.id} className={numbered ? "text-[15px] leading-snug" : "grid grid-cols-[1.75rem_1fr] text-[15px] leading-snug"}>
                {!numbered && <span className="text-ink-mute tabular-nums">{String(i + 1).padStart(2, "0")}</span>}
                <a href={`#${h.id}`} className="text-ink-soft hover:text-accent-ink underline-offset-4 hover:underline">
                  {h.text}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      )}
    </div>
  );
}
