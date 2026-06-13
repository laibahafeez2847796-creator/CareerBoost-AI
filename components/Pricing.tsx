import ScrollReveal from "./ScrollReveal";
import Link from "next/link";

const PLANS = [
  {
    name: "Basic",
    price: "$19",
    period: "/month",
    description: "Perfect for getting started with AI-powered resumes.",
    features: [
      "AI Resume Builder",
      "ATS optimization",
      "Limited AI suggestions",
      "PDF export",
      "Email support",
    ],
    highlighted: false,
    cta: "Get Started",
  },
  {
    name: "Pro",
    price: "$49",
    period: "/month",
    description: "The complete AI career suite for ambitious professionals.",
    features: [
      "Everything in Basic",
      "Full AI career suite",
      "Interview AI Coach",
      "LinkedIn Optimizer",
      "Career Roadmap AI",
      "Smart Job Matching",
      "Priority support",
    ],
    highlighted: true,
    cta: "Start Free Trial",
    badge: "Most Popular",
  },
  {
    name: "Enterprise",
    price: "$149",
    period: "/month",
    description: "Advanced tools for teams and organizations.",
    features: [
      "Everything in Pro",
      "Team access (up to 25)",
      "Advanced analytics",
      "Custom branding",
      "API access",
      "Dedicated account manager",
      "Priority AI support",
    ],
    highlighted: false,
    cta: "Contact Sales",
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-28 px-6 bg-bg-secondary/30 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.04)_0%,transparent_60%)]" />

      <div className="max-w-7xl mx-auto relative">
        <ScrollReveal className="text-center mb-16">
          <p className="text-accent-gold text-sm font-medium tracking-widest uppercase mb-4">
            Investment in Your Future
          </p>
          <h2 className="section-heading mb-4">
            Premium <span className="gradient-text">Pricing Plans</span>
          </h2>
          <p className="section-subheading mx-auto">
            Choose the plan that matches your career ambitions. All plans include a 14-day free trial.
          </p>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-6 items-center max-w-5xl mx-auto">
          {PLANS.map((plan, i) => (
            <ScrollReveal key={plan.name} delay={i * 120} variant="scale">
              <div
                className={`glass-card p-8 h-full flex flex-col relative ${
                  plan.highlighted ? "pricing-pro glow-border" : ""
                }`}
              >
                {plan.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 bg-accent-gold text-bg-primary text-xs font-bold rounded-full whitespace-nowrap">
                    {plan.badge}
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="font-[family-name:var(--font-sora)] text-xl font-semibold mb-1">
                    {plan.name}
                  </h3>
                  <p className="text-text-secondary text-sm">{plan.description}</p>
                </div>

                <div className="mb-8">
                  <span className="text-4xl font-bold font-[family-name:var(--font-playfair)]">
                    {plan.price}
                  </span>
                  <span className="text-text-secondary text-sm">{plan.period}</span>
                </div>

                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-text-secondary">
                      <svg
                        className="w-4 h-4 text-accent-gold flex-shrink-0 mt-0.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>

                <Link
                  href={plan.name === "Enterprise" ? "/contact" : "#"}
                  className={`text-center ${plan.highlighted ? "btn-primary" : "btn-secondary"} w-full`}
                >
                  {plan.cta}
                </Link>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
