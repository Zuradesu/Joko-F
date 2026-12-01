import Reveal from "@/components/ui/reveal";

const steps = [
  {
    number: "01",
    title: "Let's Talk",
    description:
      "Ceritakan ide, kebutuhan, dan referensi website yang kamu inginkan. Kita diskusikan semuanya terlebih dahulu.",
    accent: "bg-brand",
  },
  {
    number: "02",
    title: "Plan & Deal",
    description:
      "Kami menyusun konsep, estimasi harga, timeline, dan ruang lingkup pengerjaan sebelum proyek dimulai.",
    accent: "bg-lime",
  },
  {
    number: "03",
    title: "Design & Build",
    description:
      "Website mulai dirancang dan dikembangkan. Kamu bisa memberikan feedback sesuai kesepakatan revisi.",
    accent: "bg-pink",
  },
  {
    number: "04",
    title: "Ready to Launch",
    description:
      "Setelah website disetujui dan pembayaran diselesaikan, website dipublikasikan dan siap digunakan.",
    accent: "bg-cream",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="bg-ink px-6 py-24 text-cream lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-16 grid gap-6 lg:grid-cols-2">
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-lime">
              Our Process
            </p>

            <h2 className="font-display text-5xl font-bold leading-[1.05] tracking-[-0.06em] md:text-7xl">
              How we
              <br />
              work.
            </h2>
          </div>

          <p className="max-w-md self-end text-base leading-relaxed text-cream/65">
            Dari obrolan pertama sampai website online, semuanya dibuat
            sederhana, jelas, dan transparan. Kamu selalu tahu apa yang sedang
            kami kerjakan.
          </p>
        </Reveal>

        <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.number}>
              <Reveal delay={i * 0.08} className="h-full">
                <div
                  className={`flex h-full flex-col rounded-card border-2 border-cream/0 ${step.accent} p-7 text-ink transition-transform duration-300 hover:-translate-y-2 ${i % 2 ? "lg:mt-10" : ""}`}
                >
                  <span className="font-display text-6xl font-bold leading-none tracking-[-0.08em]">
                    {step.number}
                  </span>

                  <h3 className="mt-14 font-display text-2xl font-semibold tracking-[-0.05em] md:text-3xl">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-ink/70">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
