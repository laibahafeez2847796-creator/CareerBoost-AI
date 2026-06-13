import Link from "next/link";
import ScrollReveal from "./ScrollReveal";

export default function CTASection() {
  return (
    <section className="py-28 px-6 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.08)_0%,transparent_65%)]" />

      <div className="max-w-4xl mx-auto relative">
        <ScrollReveal variant="scale">
          <div className="cta-luxury-card glow-border text-center p-12 md:p-16 rounded-[var(--radius-xl)]">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent-gold/30 bg-accent-gold/5 mb-8">
              <span className="text-xs text-accent-gold font-medium tracking-wide uppercase">
                Limited Time Offer
              </span>
            </div>

            <h2 className="font-[family-name:var(--font-playfair)] text-[clamp(2rem,5vw,3.5rem)] font-bold leading-tight mb-6">
              Ready to Build Your{" "}
              <span className="gradient-text">World-Class Career?</span>
            </h2>

            <p className="text-text-secondary text-lg max-w-xl mx-auto mb-10 leading-relaxed">
              Join 50,000+ professionals who transformed their careers with AI.
              Start your 14-day free trial — no credit card required.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/#pricing" className="btn-primary text-base">
                Start Free Trial
              </Link>
              <Link href="/contact" className="btn-secondary text-base">
                Talk to Sales
              </Link>
            </div>

            <div className="flex flex-wrap justify-center gap-8 mt-10 pt-8 border-t border-white/5">
              {["14-day free trial", "No credit card", "Cancel anytime"].map((item) => (
                <span key={item} className="flex items-center gap-2 text-sm text-text-secondary">
                  <svg className="w-4 h-4 text-accent-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {item}
                </span>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
