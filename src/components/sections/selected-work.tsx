import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { caseStudies, type CaseStudy } from "@/data/case-studies";
import { SectionHeader, Wrap } from "@/components/ui/primitives";
import { CaseStudyFilter } from "./case-study-filter";
import { CaseStudyCard, StackList, caseHref } from "./case-study-card";

export { CaseStudyCard };

/** Large feature panel used for the lead case study. */
export function LeadCaseStudy({ cs }: { cs: CaseStudy }) {
  return (
    <Link
      href={caseHref(cs)}
      className="group relative grid grid-cols-12 border border-line bg-paper-light transition-colors duration-200 hover:border-line-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <span aria-hidden className="absolute inset-x-0 top-0 h-[2px] bg-accent" />

      <div className="col-span-12 lg:col-span-7 flex flex-col p-7 md:p-10 lg:p-12">
        <div className="flex items-center gap-3">
          <span className="eyebrow text-accent-ink">Featured case study</span>
          <span aria-hidden className="h-px w-8 bg-line-strong" />
          <span className="eyebrow text-ink-mute">{cs.sector}</span>
        </div>
        <h3 className="display mt-6 text-[clamp(1.875rem,3vw,2.75rem)] leading-[1.12] text-ink text-pretty">
          {cs.headline}
        </h3>
        <p className="mt-3 text-sm text-ink-mute">{cs.client}</p>
        <p className="mt-6 max-w-[60ch] text-base md:text-[17px] leading-relaxed text-ink-soft">{cs.summary}</p>
        <span className="mt-auto pt-10 inline-flex items-center gap-2 text-[15px] font-medium text-ink">
          Read the case study
          <ArrowRight className="h-4 w-4 text-accent transition-transform group-hover:translate-x-1" />
        </span>
      </div>

      <div className="col-span-12 lg:col-span-5 flex flex-col border-t lg:border-t-0 lg:border-l border-line bg-paper-deep p-7 md:p-10 lg:p-12">
        {cs.metric && (
          <div>
            <div className="display text-accent text-[clamp(3.5rem,6vw,5.5rem)] leading-none">{cs.metric.value}</div>
            <div className="mt-3 text-[15px] text-ink">{cs.metric.label}</div>
          </div>
        )}
        <dl className={`${cs.metric ? "mt-10" : ""} grid gap-6 border-t border-line pt-6 text-sm`}>
          <div>
            <dt className="eyebrow text-ink-mute">Services</dt>
            <dd className="mt-2 text-ink-soft">{cs.services.join(" · ")}</dd>
          </div>
          <div>
            <dt className="eyebrow text-ink-mute">Technology</dt>
            <dd className="mt-3">
              <StackList items={cs.technologies} max={6} />
            </dd>
          </div>
        </dl>
      </div>
    </Link>
  );
}

/** Homepage — one lead story, three supporting, and a client quote. */
export function CaseStudyCards() {
  const lead = caseStudies.find((c) => c.slug === "clinic-management-platform")!;
  const rest = ["workplace-wellbeing-desktop-app", "clinical-documentation-platform", "research-data-analysis-tool"]
    .map((s) => caseStudies.find((c) => c.slug === s))
    .filter((c): c is CaseStudy => Boolean(c));

  return (
    <section id="work" className="border-b border-line">
      <Wrap className="py-20 md:py-28">
        <SectionHeader
          eyebrow="Case studies"
          title="Platforms in production."
          intro="Selected engagements. Client names are withheld; each study covers the business problem, the solution architecture and the outcome."
          action={{ href: "/portfolio", label: `View all ${caseStudies.length} case studies` }}
        />

        <LeadCaseStudy cs={lead} />

        <ul className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {rest.map((cs) => (
            <li key={cs.slug}>
              <CaseStudyCard cs={cs} />
            </li>
          ))}
        </ul>

      </Wrap>
    </section>
  );
}

/** Portfolio index — every case study, filterable by sector. */
export function CaseStudyIndex() {
  return (
    <section className="border-b border-line">
      <Wrap className="py-16 md:py-24">
        <LeadCaseStudy cs={caseStudies[0]} />
        <div className="mt-20">
          <CaseStudyFilter studies={caseStudies.slice(1)} />
        </div>
      </Wrap>
    </section>
  );
}
