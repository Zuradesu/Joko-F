import { ArrowUpRight, Check } from "lucide-react";
import Reveal from "@/components/ui/reveal";
import { pricingIncludes, pricingNote, startingPrice } from "@/data/pricing";

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="bg-pink px-6 py-24 text-ink lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em]">
              Our Pricing
            </p>

            <h2 className="font-display text-5xl font-bold leading-[1.05] tracking-[-0.06em] md:text-7xl">
              Great websites.
              <br />
              Fair prices.
            </h2>

            <p className="mt-6 max-w-md text-base leading-relaxed text-ink/70">
              Setiap ide punya kebutuhan yang berbeda. Ceritakan website yang
              kamu inginkan, dan kita akan cari solusi sesuai budgetmu.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-card-lg border-2 border-ink bg-cream p-8 shadow-hard md:p-10 lg:rotate-1">
              <p className="text-sm font-medium">Website mulai dari</p>

              <p className="mt-3 font-display text-[clamp(3.5rem,7vw,6rem)] font-bold leading-none tracking-[-0.07em]">
                {startingPrice}
                <span className="ml-2 text-base font-normal tracking-normal">
                  / project
                </span>
              </p>

              <ul className="mt-8 space-y-3 border-t-2 border-ink/15 pt-8">
                {pricingIncludes.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm md:text-base">
                    <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-lime">
                      <Check size={14} strokeWidth={3} aria-hidden="true" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-xs leading-relaxed text-ink/60">
                {pricingNote}
              </p>

              <a
                href="#contact"
                className="mt-8 inline-flex items-center gap-3 rounded-full bg-ink px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-brand hover:text-ink"
              >
                Discuss Your Project
                <ArrowUpRight size={18} />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
