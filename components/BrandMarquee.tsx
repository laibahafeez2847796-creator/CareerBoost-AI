import ScrollReveal from "./ScrollReveal";

const BRANDS = [
  "Google",
  "Microsoft",
  "Amazon",
  "Meta",
  "Apple",
  "Netflix",
  "Stripe",
  "Deloitte",
  "McKinsey",
  "Goldman Sachs",
];

export default function BrandMarquee() {
  return (
    <section className="py-16 border-y border-white/5 relative overflow-hidden">
      <ScrollReveal className="text-center mb-10 px-6">
        <p className="text-text-secondary text-sm tracking-widest uppercase">
          Trusted by professionals at world-class companies
        </p>
      </ScrollReveal>

      <div className="marquee-wrapper relative">
        <div className="marquee-fade-left" />
        <div className="marquee-fade-right" />
        <div className="marquee-track">
          {[...BRANDS, ...BRANDS].map((brand, i) => (
            <span
              key={`${brand}-${i}`}
              className="marquee-item font-[family-name:var(--font-sora)] text-lg font-semibold text-white/20 hover:text-accent-gold/60 transition-colors whitespace-nowrap"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
