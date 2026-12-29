import { techLogos } from "@/data/tech-logos";
import { SectionHeader, Wrap } from "@/components/ui/primitives";

/** Monochrome grid of the technologies we build with. Marks only, no partnership claim. */
export function TechLogoGrid() {
  return (
    <div>
      <ul className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-7 border-t border-l border-line">
        {techLogos.map((t) => (
          <li
            key={t.name}
            className="flex h-28 flex-col items-center justify-center gap-3 border-r border-b border-line px-3 text-ink-soft"
          >
            {t.path ? (
              <svg
                viewBox="0 0 24 24"
                width={28}
                height={28}
                fill="currentColor"
                aria-hidden="true"
              >
                <path d={t.path} />
              </svg>
            ) : (
              <span aria-hidden="true" className="flex h-7 items-center text-[17px] font-semibold tracking-tight">
                {t.name}
              </span>
            )}
            <span className="text-[13px] text-ink-mute">{t.name}</span>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-xs text-ink-mute">
        Trademarks and logos belong to their respective owners and indicate the
        technologies we build with. They do not imply partnership or endorsement.
      </p>
    </div>
  );
}

export function TechLogos() {
  return (
    <section className="border-b border-line">
      <Wrap className="py-20 md:py-28">
        <SectionHeader
          eyebrow="Technology"
          title="The platforms and models we build with."
          intro="Vendor-neutral by default. We pick models, frameworks and clouds for fit, security and longevity, and we can work in the stack you already run."
          action={{ href: "/services", label: "Our services" }}
        />
        <TechLogoGrid />
      </Wrap>
    </section>
  );
}
