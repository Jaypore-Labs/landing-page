import { techLogos } from "@/data/tech-logos";
import { SectionHeader, Wrap } from "@/components/ui/primitives";

/** Monochrome grid of the platforms we build on. Marks only, no partnership claim. */
export function TechLogoGrid() {
  return (
    <div>
      <ul className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 border-t border-l border-line">
        {techLogos.map((t) => (
          <li
            key={t.name}
            className="flex h-32 flex-col items-center justify-center gap-3 border-r border-b border-line px-3 text-ink-soft"
          >
            {t.path ? (
              <svg
                viewBox="0 0 24 24"
                width={34}
                height={34}
                fill="currentColor"
                aria-hidden="true"
              >
                <path d={t.path} />
              </svg>
            ) : (
              <span aria-hidden="true" className="flex h-[34px] items-center text-[20px] font-semibold tracking-tight whitespace-nowrap">
                {t.wordmark ?? t.name}
              </span>
            )}
            <span className="text-[14px] text-ink-mute">{t.name}</span>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-xs text-ink-mute">
        Trademarks and logos belong to their respective owners and indicate the
        platforms we build on. They do not imply partnership or endorsement.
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
          title="The platforms and models we build on."
          intro="We work across the major clouds and AI model providers, and in the stack you already run."
          action={{ href: "/services", label: "Our services" }}
        />
        <TechLogoGrid />
      </Wrap>
    </section>
  );
}
