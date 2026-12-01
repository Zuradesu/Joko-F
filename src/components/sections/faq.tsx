"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import Reveal from "@/components/ui/reveal";

const faqs = [
  {
    question: "Berapa harga pembuatan website di JOKO?",
    answer:
      "Harga pembuatan website mulai dari Rp300.000. Biaya akhir menyesuaikan jumlah halaman, desain, fitur, dan tingkat kompleksitas proyek. Kami akan memberikan estimasi sebelum pengerjaan dimulai.",
  },
  {
    question: "Berapa lama proses pengerjaan website?",
    answer:
      "Estimasi pengerjaan website sederhana sekitar 3–7 hari kerja setelah kebutuhan dan materi lengkap. Proyek yang lebih kompleks dapat membutuhkan waktu lebih lama sesuai kesepakatan.",
  },
  {
    question: "Apakah domain dan hosting sudah termasuk?",
    answer:
      "Domain dan hosting berbayar belum termasuk dalam harga dasar. Kami dapat membantu proses setup dan publikasi website, termasuk mendiskusikan opsi hosting gratis apabila sesuai dengan kebutuhan proyek.",
  },
  {
    question: "Apakah website bisa dibuka di HP?",
    answer:
      "Ya. Website yang kami buat dirancang responsif agar nyaman digunakan melalui smartphone, tablet, maupun desktop.",
  },
  {
    question: "Apakah saya bisa meminta revisi?",
    answer:
      "Tentu. Jumlah dan cakupan revisi akan dijelaskan dalam penawaran sebelum proyek dimulai. Perubahan besar di luar ruang lingkup awal dapat dikenakan biaya tambahan.",
  },
  {
    question: "Bagaimana cara memulai proyek?",
    answer:
      "Cukup hubungi kami melalui WhatsApp dan ceritakan kebutuhan website kamu. Kami akan membantu mendiskusikan konsep, biaya, dan estimasi pengerjaannya.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="bg-cream px-6 py-24 text-ink lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <Reveal>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em]">
              Good to Know
            </p>

            <h2 className="font-display text-5xl font-bold leading-[1.05] tracking-[-0.06em] md:text-7xl">
              Questions?
              <br />
              We&apos;ve got
              <br />
              answers.
            </h2>

            <p className="mt-6 max-w-sm text-base leading-relaxed text-ink/65">
              Beberapa hal yang mungkin ingin kamu ketahui sebelum memulai
              proyek bersama JOKO.
            </p>
          </Reveal>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <div
                  key={faq.question}
                  className={`rounded-card border-2 border-ink transition-colors duration-300 ${isOpen ? "bg-lime shadow-hard-sm" : "bg-white"}`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left"
                  >
                    <span className="font-display text-lg font-semibold tracking-[-0.03em] md:text-xl">
                      {faq.question}
                    </span>

                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-cream">
                      {isOpen ? (
                        <Minus size={18} aria-hidden="true" />
                      ) : (
                        <Plus size={18} aria-hidden="true" />
                      )}
                    </span>
                  </button>

                  <div
                    id={`faq-answer-${index}`}
                    inert={!isOpen}
                    className={`grid transition-[grid-template-rows] duration-300 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-xl px-6 pb-6 text-sm leading-relaxed text-ink/70 md:text-base">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
