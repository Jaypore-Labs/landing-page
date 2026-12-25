import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { industries } from "@/data/industries";
import { siteConfig } from "@/data/site";
import { PageHero } from "@/components/layout/page-hero";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { CtaBand, Wrap } from "@/components/ui/primitives";
import { ogDefaults, twitterDefaults } from "@/lib/seo";

const desc =
  "Enterprise software for healthcare, financial services, insurance, legal, manufacturing, logistics, retail and education, built around each sector's systems.";

export const metadata: Metadata = {
  title: "Enterprise Software by Industry",
  description: desc,
  alternates: { canonical: `${siteConfig.url}/industries` },
  openGraph: { ...ogDefaults, title: `Enterprise Software by Industry · ${siteConfig.name}`, description: desc, url: `${siteConfig.url}/industries` },
  twitter: { ...twitterDefaults, title: `Enterprise Software by Industry · ${siteConfig.name}`, description: desc },
};

export default function IndustriesPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", href: "/" },
          { name: "Industries", href: "/industries" },
        ]}
      />
      <PageHero
        eyebrow="Industries"
        title="Enterprise software by industry."
        description="Enterprise solutions designed around each sector's core systems, regulations and operating models."
      />
      <section className="border-b border-line">
        <Wrap className="py-16 md:py-24">
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
            {industries.map((ind) => (
              <li key={ind.slug}>
                <Link
                  href={`/industries/${ind.slug}`}
                  className="group flex items-start justify-between gap-8 border-t border-line-strong py-8"
                >
                  <div>
                    <h2 className="display text-[1.75rem] text-ink group-hover:text-accent-ink transition-colors">
                      {ind.name}
                    </h2>
                    <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{ind.short}</p>
                  </div>
                  <ArrowRight className="mt-3 h-5 w-5 shrink-0 text-accent transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </Wrap>
      </section>
      <section className="border-b border-line bg-paper-deep">
        <Wrap className="py-16 md:py-24">
          <div className="grid grid-cols-12 gap-x-4 md:gap-x-8 gap-y-10">
            <div className="col-span-12 lg:col-span-4">
              <h2 className="display text-[clamp(1.75rem,3vw,2.5rem)] text-ink">
                What changes by industry, and what doesn&apos;t.
              </h2>
            </div>
            <div className="col-span-12 lg:col-span-8 space-y-6 text-[16px] leading-relaxed text-ink-soft max-w-3xl">
              <p>
                Every sector has its own systems of record, regulators and vocabulary. A claims platform, an
                EHR integration and a warehouse management rollout fail in different ways, so each industry page
                covers the systems, constraints and use cases specific to that sector.
              </p>
              <p>
                The engineering underneath is consistent. We start with an architecture assessment of the core
                systems the business can&apos;t switch off. We modernize them in phases, with parallel running and
                controlled cutover rather than a big-bang replacement. We integrate through well-defined APIs and
                events instead of point-to-point scripts, and we build in audit trails, access control and data
                residency from the first release, because regulated industries need them on day one.
              </p>
              <p>
                AI-enabled features come in where they fit the workflow and the regulation: document intake,
                triage, search across records, and drafting for human review. They sit on the same governed
                platform as everything else, not alongside it.
              </p>
            </div>
          </div>
        </Wrap>
      </section>

      <CtaBand />
    </>
  );
}
