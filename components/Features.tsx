import ScrollReveal from "./ScrollReveal";

const FEATURES = [
  {
    icon: "📄",
    title: "AI Resume Builder",
    description: "Craft ATS-optimized resumes that pass screening systems and impress hiring managers.",
    highlights: ["ATS optimized generation", "Live preview editor", "One-click PDF export"],
    accent: "gold",
  },
  {
    icon: "💼",
    title: "LinkedIn Optimizer",
    description: "Transform your LinkedIn presence with AI-powered profile enhancements.",
    highlights: ["Headline generator", "Profile score analysis", "Keyword optimization AI"],
    accent: "blue",
  },
  {
    icon: "🎙️",
    title: "Interview AI Coach",
    description: "Practice with realistic AI interviews and receive instant, actionable feedback.",
    highlights: ["Real-time mock interviews", "Voice-based Q&A", "Feedback scoring system"],
    accent: "gold",
  },
  {
    icon: "🗺️",
    title: "Career Roadmap AI",
    description: "Get a personalized career path tailored to your skills, goals, and industry.",
    highlights: ["Personalized skill path", "Progress tracking dashboard", "Industry-based suggestions"],
    accent: "blue",
  },
  {
    icon: "🎯",
    title: "Smart Job Matching",
    description: "Discover opportunities perfectly aligned with your experience and aspirations.",
    highlights: ["AI job recommendations", "Skill matching system", "Company insights"],
    accent: "gold",
  },
  {
    icon: "📊",
    title: "Career Analytics",
    description: "Track your professional growth with intelligent insights and improvement tips.",
    highlights: ["Performance tracking", "Improvement suggestions", "Growth charts"],
    accent: "blue",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-28 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal className="text-center mb-16">
          <p className="text-accent-gold text-sm font-medium tracking-widest uppercase mb-4">
            Premium Features
          </p>
          <h2 className="section-heading mb-4">
            Everything You Need to{" "}
            <span className="gradient-text">Accelerate Your Career</span>
          </h2>
          <p className="section-subheading mx-auto">
            Six powerful AI tools designed to transform every aspect of your professional journey.
          </p>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature, i) => (
            <ScrollReveal key={feature.title} delay={i * 100}>
              <div className="glass-card glow-border p-8 h-full group">
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-6 ${
                    feature.accent === "gold"
                      ? "bg-accent-gold/10 border border-accent-gold/20"
                      : "bg-accent-blue/10 border border-accent-blue/20"
                  }`}
                >
                  {feature.icon}
                </div>
                <h3 className="font-[family-name:var(--font-sora)] text-xl font-semibold mb-3 group-hover:text-accent-gold transition-colors">
                  {feature.title}
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed mb-5">
                  {feature.description}
                </p>
                <ul className="space-y-2">
                  {feature.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2 text-sm text-text-secondary">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent-gold flex-shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
