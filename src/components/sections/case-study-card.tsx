import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { caseStudies, type CaseStudy } from "@/data/case-studies";

export const caseHref = (c: CaseStudy) => `/portfolio/${c.slug}`;

/** Two-digit position in the case-study list, used as a quiet index mark. */
export const caseNumber = (c: CaseStudy) =>
  String(caseStudies.findIndex((x) => x.slug === c.slug) + 1).padStart(2, "0");

/** Stack as small mono labels; the rest folds into "+n". */
export function StackList({ items, max = 4 }: { items: string[]; max?: number }) {
  const shown = items.slice(0, max);
  const more = items.length - shown.length;
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
      {shown.map((t) => (
        <li
          key={t}
          className="border border-line px-2 py-1 font-mono text-[11px] leading-none tracking-wide text-ink-soft"
        >
          {t}
        </li>
      ))}
      {more > 0 && (
        <li className="px-1 py-1 font-mono text-[11px] leading-none text-ink-mute">+{more}</li>
      )}
    </ul>
  );
}

/**
 * Case-study card: the headline leads, the anonymized client sits under it,
 * a short summary explains the work, and the stack closes the card. The
 * footer is pinned to the bottom so cards in a row line up.
 */
export function CaseStudyCard({ cs }: { cs: CaseStudy }) {
  return (
    <Link
      href={caseHref(cs)}
      className="group relative flex h-full flex-col border border-line bg-paper-light p-6 md:p-7 transition-colors duration-200 hover:border-line-strong hover:bg-[#1a1a1a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      {/* Accent rule that draws across the top on hover. */}
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100"
      />

      <div className="flex items-center justify-between gap-4">
        <span className="eyebrow text-accent-ink">{cs.sector}</span>
        <span className="flex items-center gap-2 font-mono text-xs text-ink-mute">
          {caseNumber(cs)}
          <ArrowUpRight
            aria-hidden
            className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
          />
        </span>
      </div>

      <h3 className="display mt-8 text-[1.375rem] md:text-[1.5rem] leading-[1.25] text-ink text-pretty">
        {cs.headline}
      </h3>
      <p className="mt-3 text-[13px] text-ink-mute">{cs.client}</p>
      <p className="mt-5 line-clamp-3 text-[15px] leading-relaxed text-ink-soft">{cs.summary}</p>

      <div className="mt-auto pt-8">
        <div className="border-t border-line pt-5">
          <StackList items={cs.technologies} max={3} />
          <span className="mt-5 inline-flex items-center gap-2 text-[14px] font-medium text-ink">
            Read the case study
            <ArrowRight className="h-4 w-4 text-accent transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </Link>
  );
}
