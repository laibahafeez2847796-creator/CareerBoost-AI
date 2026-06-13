import ScrollReveal from "./ScrollReveal";

const SIDEBAR_ITEMS = [
  { icon: "📊", label: "Dashboard", active: true },
  { icon: "📄", label: "Resume", active: false },
  { icon: "💼", label: "LinkedIn", active: false },
  { icon: "🎙️", label: "Interviews", active: false },
  { icon: "🗺️", label: "Roadmap", active: false },
  { icon: "🎯", label: "Jobs", active: false },
];

const SUGGESTIONS = [
  { title: "Add quantified achievements", impact: "High", type: "Resume" },
  { title: "Optimize headline keywords", impact: "Medium", type: "LinkedIn" },
  { title: "Practice behavioral questions", impact: "High", type: "Interview" },
];

export default function DashboardPreview() {
  return (
    <section id="dashboard" className="py-28 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal className="text-center mb-16">
          <p className="text-accent-gold text-sm font-medium tracking-widest uppercase mb-4">
            Command Center
          </p>
          <h2 className="section-heading mb-4">
            Your Career <span className="gradient-text">Command Center</span>
          </h2>
          <p className="section-subheading mx-auto">
            A premium dashboard that puts your entire career journey at your fingertips.
          </p>
        </ScrollReveal>

        <ScrollReveal variant="scale">
          <div className="glass-card glow-border rounded-[var(--radius-xl)] overflow-hidden max-w-5xl mx-auto">
            <div className="flex items-center gap-2 px-6 py-3 border-b border-white/5 bg-bg-primary/40">
              <div className="w-3 h-3 rounded-full bg-red-500/60" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
              <div className="w-3 h-3 rounded-full bg-green-500/60" />
              <span className="ml-3 text-xs text-text-secondary">app.careerboost.ai/dashboard</span>
            </div>

            <div className="flex min-h-[420px]">
              {/* Sidebar */}
              <div className="w-48 bg-bg-primary/60 border-r border-white/5 p-4 hidden sm:block">
                <div className="flex items-center gap-2 mb-6 px-2">
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-accent-gold to-accent-gold-light flex items-center justify-center text-bg-primary text-xs font-bold">
                    CB
                  </div>
                  <span className="text-xs font-semibold">CareerBoost</span>
                </div>
                <nav className="space-y-1">
                  {SIDEBAR_ITEMS.map((item) => (
                    <div
                      key={item.label}
                      className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs transition-colors ${
                        item.active
                          ? "bg-accent-gold/10 text-accent-gold border border-accent-gold/20"
                          : "text-text-secondary hover:text-text-primary"
                      }`}
                    >
                      <span>{item.icon}</span>
                      {item.label}
                    </div>
                  ))}
                </nav>
              </div>

              {/* Main panel */}
              <div className="flex-1 p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="font-[family-name:var(--font-sora)] font-semibold text-lg">
                      Welcome back, Alex
                    </h3>
                    <p className="text-text-secondary text-xs mt-0.5">
                      Your career score improved 12% this week
                    </p>
                  </div>
                  <div className="px-3 py-1.5 rounded-full bg-accent-gold/10 border border-accent-gold/20 text-accent-gold text-xs font-medium">
                    Pro Plan
                  </div>
                </div>

                {/* Score meters */}
                <div className="grid sm:grid-cols-3 gap-4 mb-6">
                  {[
                    { label: "Resume Score", score: 94, color: "accent-gold" },
                    { label: "LinkedIn Strength", score: 87, color: "accent-blue" },
                    { label: "Interview Readiness", score: 91, color: "green-500" },
                  ].map((meter) => (
                    <div key={meter.label} className="bg-bg-primary/50 rounded-xl p-4 border border-white/5">
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-xs text-text-secondary">{meter.label}</span>
                        <span className={`text-lg font-bold text-${meter.color}`}>{meter.score}%</span>
                      </div>
                      <div className="progress-bar">
                        <div
                          className="progress-fill"
                          style={{
                            width: `${meter.score}%`,
                            background:
                              meter.color === "accent-gold"
                                ? "linear-gradient(90deg, var(--accent-gold), var(--accent-gold-light))"
                                : meter.color === "accent-blue"
                                  ? "linear-gradient(90deg, var(--accent-blue), #60a5fa)"
                                  : "linear-gradient(90deg, #22c55e, #4ade80)",
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* AI Suggestions */}
                <div>
                  <p className="text-xs text-text-secondary uppercase tracking-wider mb-3">
                    AI Suggestions
                  </p>
                  <div className="space-y-2">
                    {SUGGESTIONS.map((s) => (
                      <div
                        key={s.title}
                        className="flex items-center justify-between bg-bg-primary/40 rounded-xl px-4 py-3 border border-white/5 hover:border-accent-gold/20 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-accent-blue/10 flex items-center justify-center text-sm">
                            💡
                          </div>
                          <div>
                            <p className="text-sm font-medium">{s.title}</p>
                            <p className="text-xs text-text-secondary">{s.type}</p>
                          </div>
                        </div>
                        <span
                          className={`text-xs px-2 py-0.5 rounded-full ${
                            s.impact === "High"
                              ? "bg-accent-gold/10 text-accent-gold"
                              : "bg-accent-blue/10 text-accent-blue"
                          }`}
                        >
                          {s.impact}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
