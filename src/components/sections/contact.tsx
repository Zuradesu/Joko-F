"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import Reveal from "@/components/ui/reveal";
import { services } from "@/data/services";
import { whatsappLink } from "@/lib/whatsapp";

const projectTypes = [...services.map((s) => s.title), "Lainnya"];

export default function Contact() {
  const [type, setType] = useState(projectTypes[0]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit() {
    const text = [
      "Halo JOKO!",
      name.trim() && `Aku ${name.trim()}.`,
      `Aku tertarik bikin ${type}.`,
      message.trim(),
    ]
      .filter(Boolean)
      .join(" ");

    window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
  }

  const field =
    "w-full rounded-2xl border-2 border-ink bg-white px-5 py-4 text-base placeholder:text-ink/40 focus:outline-none focus:shadow-hard-sm";

  return (
    <section
      id="contact"
      className="bg-lime px-6 py-24 text-ink lg:px-12 lg:py-32"
    >
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <Reveal>
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em]">
            Let&apos;s Talk
          </p>

          <h2 className="font-display text-5xl font-bold leading-[1.05] tracking-[-0.06em] md:text-7xl">
            Punya ide?
            <br />
            Ayo ngobrol.
          </h2>

          <p className="mt-6 max-w-md text-base leading-relaxed text-ink/70">
            Pilih jenis website, tulis sedikit tentang kebutuhanmu, lalu kirim
            lewat WhatsApp. Tanpa ribet, tanpa komitmen.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-card-lg border-2 border-ink bg-cream p-6 shadow-hard md:p-9">
            <fieldset>
              <legend className="mb-3 text-sm font-semibold">
                Kamu butuh apa?
              </legend>

              <div className="flex flex-wrap gap-2">
                {projectTypes.map((item) => (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={type === item}
                    onClick={() => setType(item)}
                    className={`rounded-full border-2 border-ink px-4 py-2 text-sm font-medium transition-colors ${type === item ? "bg-ink text-white" : "bg-white hover:bg-pink"}`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="mt-6 space-y-4">
              <label className="block">
                <span className="sr-only">Nama</span>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Namamu"
                  autoComplete="name"
                  className={field}
                />
              </label>

              <label className="block">
                <span className="sr-only">Ceritakan kebutuhanmu</span>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ceritakan sedikit tentang idemu…"
                  rows={4}
                  className={`${field} resize-none`}
                />
              </label>
            </div>

            <button
              type="button"
              onClick={handleSubmit}
              className="mt-6 inline-flex w-full items-center justify-center gap-3 rounded-full bg-ink px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-brand hover:text-ink"
            >
              <MessageCircle size={18} aria-hidden="true" />
              Kirim via WhatsApp
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
