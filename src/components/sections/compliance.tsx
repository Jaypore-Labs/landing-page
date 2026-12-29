import { complianceReadiness } from "@/data/site";
import { SectionHeader, Wrap } from "@/components/ui/primitives";

export function Compliance({
  eyebrow = "Compliance readiness",
  title = "HIPAA, SOC 2 and GDPR, built into the software.",
  className = "",
}: {
  eyebrow?: string;
  title?: string;
  className?: string;
}) {
  return (
    <section id="compliance" className={`scroll-mt-20 border-b border-line ${className}`}>
      <Wrap className="py-20 md:py-28">
        <SectionHeader
          eyebrow={eyebrow}
          title={title}
          intro="We design, build and support the technical controls these frameworks require, then hand your compliance team and auditor the evidence and documentation to match."
          action={{ href: "/contact", label: "Discuss your compliance needs" }}
        />
        <ul className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-line-strong">
          {complianceReadiness.map((c) => (
            <li
              key={c.mark}
              className="flex flex-col border-r border-b border-line-strong bg-paper p-8 md:p-10"
            >
              <span className="inline-flex w-fit items-center border border-accent px-3 py-1 text-sm font-semibold tracking-wide text-accent-ink">
                {c.mark}
              </span>
              <h3 className="display mt-6 text-[1.6rem] text-ink">{c.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{c.summary}</p>
              <div className="mt-8 border-t border-line pt-6">
                <div className="eyebrow text-ink-mute mb-3">What we build</div>
                <ul className="space-y-2">
                  {c.build.map((b) => (
                    <li key={b} className="text-[15px] leading-snug text-ink">
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-ink-mute">
          Certification and attestation come from your auditor. We are not an
          audit firm and do not issue HIPAA, SOC 2 or GDPR certifications; we
          build and operate the systems that have to pass those audits.
        </p>
      </Wrap>
    </section>
  );
}
