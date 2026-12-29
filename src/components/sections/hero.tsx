import { ButtonLink, Eyebrow, Wrap } from "@/components/ui/primitives";
import { SystemsDiagram } from "./systems-diagram";

export function Hero() {
  return (
    <section className="palette-classic bg-ink text-paper">
      <Wrap className="pt-16 md:pt-24 pb-16 md:pb-20">
        <div className="grid grid-cols-12 gap-x-4 md:gap-x-10 gap-y-12 items-center">
          <div className="col-span-12 lg:col-span-7">
            <Eyebrow tone="dark" className="mb-8 rise">
              Enterprise software architecture &amp; engineering
            </Eyebrow>
            <h1 className="display-tight text-paper text-[clamp(2.75rem,5.4vw,5.5rem)] rise rise-1">
              The systems your enterprise runs on,{" "}
              <span className="text-accent">engineered to last.</span>
            </h1>
            <p className="lede mt-8 max-w-[40rem] text-paper/80 rise rise-2">
              We help enterprises design, modernize and integrate their core
              platforms. Enterprise architecture, legacy modernization, systems
              integration and business-critical applications, delivered by senior
              teams accountable from strategy to operations.
            </p>
            <div className="mt-10 flex flex-wrap gap-3 rise rise-3">
              <ButtonLink href="/contact" variant="accent">
                Book a free 15-min call
              </ButtonLink>
              <ButtonLink href="/portfolio" variant="outline-inv">
                View case studies
              </ButtonLink>
            </div>
            <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-4 rise rise-3">
              <p id="trust" className="text-sm text-paper-dim">
                Trusted by companies from
              </p>
              <ul aria-labelledby="trust" className="flex items-center gap-7">
                <li className="flex items-center gap-2 text-[17px] font-semibold tracking-tight text-paper">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/logos/ycombinator.svg" alt="" width={22} height={22} />
                  Y Combinator
                </li>
                <li className="flex items-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/logos/techstars.svg" alt="Techstars" width={100} height={23} />
                </li>
              </ul>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-5 rise rise-2">
            <SystemsDiagram />
          </div>
        </div>

      </Wrap>
    </section>
  );
}
