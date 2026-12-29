"use client";

import { Plus } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { Eyebrow, SectionHeader, Wrap } from "@/components/ui/primitives";
import { CalendlyEmbed } from "@/components/booking/calendly-embed";
import { siteConfig, faq } from "@/data/site";

const nextSteps = [
  { h: "Free 15-minute consultation", b: "Pick a time that suits you. We talk through your objectives, current systems and constraints. No preparation needed." },
  { h: "Discovery session", b: "If there is a fit, a deeper session on the landscape, risks and timeline, with the architect who would lead the work." },
  { h: "Proposal", b: "A written proposal covering approach, architecture, team, timeline and commercial model." },
];

export function ContactPageClient() {
  return (
    <>
      <PageHero
        eyebrow="Book a consultation"
        title="Speak with a senior architect."
        description="Book a free 15-minute consultation directly in Yash's calendar. Talk through your systems, objectives and constraints. No forms, no sales handoff."
      />

      <section className="border-b border-line">
        <Wrap className="py-16 md:py-24">
          <div className="grid grid-cols-12 gap-x-4 md:gap-x-12 gap-y-14">
            <div className="col-span-12 lg:col-span-7">
              <h2 className="display text-[1.75rem] text-ink mb-8">Choose a time</h2>
              <CalendlyEmbed source="contact" />
            </div>

            <aside className="col-span-12 lg:col-span-4 lg:col-start-9 space-y-10">
              <div>
                <Eyebrow className="mb-5">What happens next</Eyebrow>
                <ol className="space-y-6">
                  {nextSteps.map((s, i) => (
                    <li key={s.h} className="grid grid-cols-[2rem_1fr] gap-3">
                      <span className="display text-xl text-accent-ink leading-none pt-0.5">{i + 1}</span>
                      <div>
                        <div className="text-[16px] font-medium text-ink">{s.h}</div>
                        <p className="mt-1 text-[15px] leading-relaxed text-ink-soft">{s.b}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="border-t border-line pt-8">
                <Eyebrow className="mb-5">Direct contact</Eyebrow>
                <dl className="space-y-4 text-[15px]">
                  <div>
                    <dt className="text-ink-mute text-sm">Email</dt>
                    <dd className="mt-1">
                      <a href={`mailto:${siteConfig.email}`} className="text-ink link-underline">
                        {siteConfig.email}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-ink-mute text-sm">Headquarters</dt>
                    <dd className="mt-1 text-ink">{siteConfig.location} · working with clients worldwide</dd>
                  </div>
                  <div>
                    <dt className="text-ink-mute text-sm">LinkedIn</dt>
                    <dd className="mt-1">
                      <a href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer" className="text-ink link-underline">
                        Jaypore Labs
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </aside>
          </div>
        </Wrap>
      </section>

      <section id="faq" className="bg-paper-deep border-b border-line">
        <Wrap className="py-20 md:py-28">
          <SectionHeader eyebrow="FAQ" title="Frequently asked questions." />
          <div className="border-t border-line-strong">
            {faq.map((item, i) => (
              <details key={item.question} className="group border-b border-line-strong" open={i === 0}>
                <summary className="flex cursor-pointer items-center justify-between gap-6 py-6">
                  <span className="display text-[1.25rem] md:text-[1.5rem] text-ink">{item.question}</span>
                  <Plus className="h-5 w-5 shrink-0 text-ink transition-transform group-open:rotate-45" />
                </summary>
                <p className="pb-8 max-w-3xl text-[16px] leading-relaxed text-ink-soft">{item.answer}</p>
              </details>
            ))}
          </div>
        </Wrap>
      </section>
    </>
  );
}
