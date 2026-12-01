"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

const words = ["ideas", "brand", "wedding", "bisnis"];

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), 2400);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="home"
      className="overflow-hidden bg-brand px-6 pb-20 pt-36 text-ink lg:px-12 lg:pb-28 lg:pt-44"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-16 lg:grid-cols-[1.35fr_1fr]">
          <div>
            <p className="mb-8 inline-flex items-center gap-2 rounded-full border-2 border-ink bg-lime px-4 py-2 text-xs font-bold uppercase tracking-[0.2em]">
              <span className="size-2 rounded-full bg-ink" aria-hidden="true" />
              Independent Creative Web Studio
            </p>

            <h1 className="font-display text-[clamp(3rem,7.4vw,7rem)] font-bold leading-[0.98] tracking-[-0.07em]">
              Your{" "}
              <span className="relative inline-block">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={words[index]}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -24 }}
                    transition={{ duration: 0.28 }}
                    className="inline-block"
                  >
                    {words[index]}
                  </motion.span>
                </AnimatePresence>
              </span>
              .
              <br />
              <span className="text-cream">Our pixels.</span>
              <br />
              Let&apos;s make
              <br />
              it happen.
            </h1>

            <p className="mt-9 max-w-xl text-base leading-relaxed md:text-lg">
              Kami membuat website modern, kreatif, dan terjangkau untuk
              membantu bisnis serta kebutuhan personalmu tampil lebih
              profesional.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-3 rounded-full border-2 border-ink bg-ink px-7 py-4 text-sm font-semibold text-white shadow-hard-sm transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-pink hover:text-ink hover:shadow-hard"
              >
                Start a Project
                <ArrowUpRight size={18} />
              </a>

              <a
                href="#services"
                className="inline-flex items-center gap-3 rounded-full border-2 border-ink px-7 py-4 text-sm font-semibold transition-colors hover:bg-ink hover:text-white"
              >
                Explore Services
                <ArrowDownRight size={18} />
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md" aria-hidden="true">
            <div className="rotate-3 overflow-hidden rounded-card border-2 border-ink bg-cream shadow-hard transition-transform duration-500 hover:rotate-0">
              <div className="flex items-center gap-2 border-b-2 border-ink bg-white px-4 py-3">
                <span className="size-3 rounded-full border-2 border-ink bg-pink" />
                <span className="size-3 rounded-full border-2 border-ink bg-lime" />
                <span className="size-3 rounded-full border-2 border-ink bg-brand" />
                <span className="ml-3 h-5 flex-1 rounded-full border-2 border-ink/20 bg-cream" />
              </div>

              <div className="space-y-4 p-5">
                <div className="rounded-2xl border-2 border-ink bg-lime p-5">
                  <p className="font-display text-3xl font-bold tracking-[-0.06em]">
                    Hello, world!
                  </p>
                  <p className="mt-1 text-sm">Website barumu, siap tayang.</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="h-24 rounded-2xl border-2 border-ink bg-pink" />
                  <div className="h-24 rounded-2xl border-2 border-ink bg-white" />
                </div>

                <div className="space-y-2">
                  <div className="h-3 w-full rounded-full bg-ink/10" />
                  <div className="h-3 w-4/5 rounded-full bg-ink/10" />
                </div>

                <div className="inline-flex rounded-full bg-ink px-5 py-2.5 text-xs font-semibold text-white">
                  Hubungi Kami
                </div>
              </div>
            </div>

            <div className="absolute -top-6 -left-4 rotate-[-8deg] animate-float rounded-full border-2 border-ink bg-pink px-4 py-2 text-xs font-bold shadow-hard-sm sm:-left-8">
              Mulai Rp300K
            </div>

            <div className="absolute -right-2 -bottom-6 flex size-24 rotate-12 animate-float items-center justify-center rounded-full border-2 border-ink bg-lime text-center font-display text-sm font-bold leading-tight shadow-hard-sm [animation-delay:1s] sm:-right-6">
              Open for
              <br />
              projects
            </div>
          </div>
        </div>

        <div className="mt-20 flex items-center justify-between border-t-2 border-ink/20 pt-5 text-xs font-medium uppercase tracking-widest">
          <span>Designed to stand out.</span>
          <span className="hidden sm:block">Scroll to explore ↓</span>
        </div>
      </div>
    </section>
  );
}
