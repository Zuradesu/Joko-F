import { ArrowUpRight } from "lucide-react";
import { whatsappLink } from "@/lib/whatsapp";

const links = [
  { label: "Services", href: "#services" },
  { label: "Pricing", href: "#pricing" },
  { label: "How We Work", href: "#how-it-works" },
  { label: "FAQ", href: "#faq" },
];

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-ink px-6 pt-20 text-cream lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
          <p className="max-w-xs font-display text-2xl font-semibold leading-snug tracking-[-0.04em]">
            Good websites.
            <br />
            Good impressions.
            <br />
            Good business.
          </p>

          <nav aria-label="Footer navigation" className="flex flex-col gap-3">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-cream/70 transition-colors hover:text-lime"
              >
                {link.label}
              </a>
            ))}

            <a
              href={whatsappLink("Halo JOKO!")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-lime"
            >
              WhatsApp
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </nav>
        </div>

        <p
          aria-hidden="true"
          className="mt-16 -mb-[0.14em] select-none font-display text-[clamp(7rem,30vw,26rem)] font-bold leading-none tracking-[-0.08em] text-brand"
        >
          JOKO.
        </p>
      </div>

      <div className="mx-auto flex max-w-7xl justify-between border-t border-cream/15 py-5 text-xs text-cream/50">
        <span>© 2026 JOKO. All rights reserved.</span>
        <span>Independent Creative Web Studio</span>
      </div>
    </footer>
  );
}
