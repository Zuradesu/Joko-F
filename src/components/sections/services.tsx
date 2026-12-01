import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/ui/reveal";
import { services } from "@/data/services";

export default function Services() {
  return (
    <section
      id="services"
      className="bg-cream px-6 py-24 text-ink lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em]">
              What We Do
            </p>

            <h2 className="font-display text-5xl font-bold leading-tight tracking-[-0.06em] md:text-7xl">
              Small details.
              <br />
              Big impressions.
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-ink/65 md:text-base">
            Dari ide sederhana sampai website yang siap digunakan. Kami
            membantu mewujudkan kebutuhan digitalmu dengan desain yang
            thoughtful dan fungsional.
          </p>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {services.map((service, i) => {
            const Icon = service.icon;

            return (
              <Reveal key={service.number} delay={(i % 2) * 0.1}>
                <a
                  href="#contact"
                  className="group flex h-full flex-col rounded-card-lg border-2 border-ink bg-white p-8 transition-all duration-300 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-hard md:p-10"
                >
                  <div className="mb-14 flex items-start justify-between">
                    <span
                      className={`flex size-14 items-center justify-center rounded-2xl border-2 border-ink ${service.accent} transition-transform duration-300 group-hover:rotate-12`}
                    >
                      <Icon size={26} strokeWidth={1.75} aria-hidden="true" />
                    </span>

                    <span className="text-xs font-semibold tracking-widest text-ink/50">
                      {service.number} / SERVICE
                    </span>
                  </div>

                  <div className="mt-auto flex items-end justify-between gap-4">
                    <div>
                      <h3 className="font-display text-3xl font-semibold tracking-[-0.05em] md:text-4xl">
                        {service.title}
                      </h3>

                      <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink/60 md:text-base">
                        {service.description}
                      </p>
                    </div>

                    <span className="flex size-12 shrink-0 items-center justify-center rounded-full border-2 border-ink transition-colors group-hover:bg-ink group-hover:text-white">
                      <ArrowUpRight
                        size={22}
                        aria-hidden="true"
                        className="transition-transform duration-300 group-hover:rotate-45"
                      />
                    </span>
                  </div>
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
