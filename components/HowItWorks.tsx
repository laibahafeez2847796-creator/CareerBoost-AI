import ScrollReveal from "./ScrollReveal";

const STEPS = [
  {
    number: "01",
    title: "Input Profile",
    description:
      "Upload your resume or connect your LinkedIn profile. Our AI instantly parses your experience, skills, and achievements.",
    icon: "📤",
  },
  {
    number: "02",
    title: "AI Analysis",
    description:
      "Advanced AI analyzes your skills, identifies gaps, benchmarks against industry standards, and scores your profile.",
    icon: "🧠",
  },
  {
    number: "03",
    title: "Career Growth Plan",
    description:
      "Receive a personalized roadmap with resume improvements, LinkedIn optimizations, and curated job suggestions.",
    icon: "🚀",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-28 px-6 bg-bg-secondary/50 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.05)_0%,transparent_70%)]" />

      <div className="max-w-7xl mx-auto relative">
        <ScrollReveal className="text-center mb-20">
          <p className="text-accent-gold text-sm font-medium tracking-widest uppercase mb-4">
            Simple Process
          </p>
          <h2 className="section-heading mb-4">
            How <span className="gradient-text">CareerBoost AI</span> Works
          </h2>
          <p className="section-subheading mx-auto">
            Three elegant steps from profile to professional excellence.
          </p>
        </ScrollReveal>

        <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-4">
          {STEPS.map((step, i) => (
            <div key={step.number} className="flex items-center gap-4 lg:gap-0">
              <ScrollReveal delay={i * 150} variant="scale">
                <div className="glass-card glow-border p-8 w-full lg:w-72 text-center relative">
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-accent-gold text-bg-primary text-xs font-bold rounded-full">
                    Step {step.number}
                  </div>
                  <div className="text-4xl mb-4 mt-2">{step.icon}</div>
                  <h3 className="font-[family-name:var(--font-sora)] text-xl font-semibold mb-3">
                    {step.title}
                  </h3>
                  <p className="text-text-secondary text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </ScrollReveal>

              {i < STEPS.length - 1 && (
                <div className="hidden lg:block step-connector flex-shrink-0" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
