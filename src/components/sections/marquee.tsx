const items = [
  "Wedding Website",
  "Business Website",
  "Landing Page",
  "Personal Portfolio",
  "Mobile Friendly",
  "Harga Terjangkau",
];

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul
      aria-hidden={hidden}
      className="flex shrink-0 items-center gap-8 pr-8"
    >
      {items.map((item) => (
        <li
          key={item}
          className="flex items-center gap-8 font-display text-2xl font-semibold tracking-[-0.04em] whitespace-nowrap md:text-3xl"
        >
          {item}
          <span className="text-lime" aria-hidden="true">
            ✦
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function Marquee() {
  return (
    <div className="overflow-hidden border-y-2 border-ink bg-ink py-5 text-cream">
      <div className="flex w-max animate-marquee">
        <Row />
        <Row hidden />
      </div>
    </div>
  );
}
