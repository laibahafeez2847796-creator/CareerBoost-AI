"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import FloatingParticles from "./FloatingParticles";

const TYPING_TEXT = "AI Intelligence";

function AINetwork() {
  return (
    <svg className="ai-network w-full h-full absolute inset-0" viewBox="0 0 800 600">
      {[
        [100, 200, 300, 150],
        [300, 150, 500, 250],
        [500, 250, 700, 180],
        [200, 400, 400, 350],
        [400, 350, 600, 420],
        [150, 300, 350, 450],
        [550, 100, 650, 300],
      ].map(([x1, y1, x2, y2], i) => (
        <line
          key={i}
          className="ai-network-line"
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          style={{ animationDelay: `${i * 0.5}s` }}
        />
      ))}
      {[
        [100, 200], [300, 150], [500, 250], [700, 180],
        [200, 400], [400, 350], [600, 420], [150, 300],
        [350, 450], [550, 100], [650, 300],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="3" fill="#3B82F6" opacity="0.6" />
      ))}
    </svg>
  );
}

function TypingText() {
  const [ready, setReady] = useState(false);
  const [displayed, setDisplayed] = useState(TYPING_TEXT);
  const [done, setDone] = useState(true);

  useEffect(() => {
    setReady(true);
    setDisplayed("");
    setDone(false);

    let i = 0;
    const interval = setInterval(() => {
      if (i <= TYPING_TEXT.length) {
        setDisplayed(TYPING_TEXT.slice(0, i));
        i++;
      } else {
        setDone(true);
        clearInterval(interval);
      }
    }, 120);

    return () => clearInterval(interval);
  }, []);

  if (!ready) {
    return <span className="gradient-text">{TYPING_TEXT}</span>;
  }

  return (
    <span className="gradient-text">
      {displayed}
      {!done && <span className="typing-cursor" />}
    </span>
  );
}

function DashboardMockup() {
  return (
    <div className="dashboard-3d relative w-full max-w-lg mx-auto">
      <div className="glass-card glow-border p-4 rounded-[var(--radius-xl)]">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-3 h-3 rounded-full bg-red-500/70" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
          <div className="w-3 h-3 rounded-full bg-green-500/70" />
          <span className="ml-2 text-xs text-text-secondary">CareerBoost Dashboard</span>
        </div>

        <div className="grid grid-cols-3 gap-3 mb-4">
          {[
            { label: "Resume Score", value: "94%", color: "from-accent-gold to-accent-gold-light" },
            { label: "LinkedIn", value: "87%", color: "from-accent-blue to-blue-400" },
            { label: "Interview", value: "91%", color: "from-green-500 to-emerald-400" },
          ].map((stat) => (
            <div key={stat.label} className="bg-bg-primary/60 rounded-xl p-3 text-center">
              <p className="text-xs text-text-secondary mb-1">{stat.label}</p>
              <p className={`text-lg font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        <div className="space-y-2">
          <div className="h-2 bg-white/5 rounded-full overflow-hidden">
            <div className="h-full w-[94%] bg-gradient-to-r from-accent-gold to-accent-gold-light rounded-full" />
          </div>
          <div className="h-2 bg-white/5 rounded-full overflow-hidden">
            <div className="h-full w-[78%] bg-gradient-to-r from-accent-blue to-blue-400 rounded-full" />
          </div>
        </div>
      </div>

      <div
        className="absolute -left-8 top-1/4 glass-card p-3 w-36 animate-[dashboard-float_5s_ease-in-out_infinite]"
        style={{ animationDelay: "1s" }}
      >
        <div className="w-full h-1 bg-accent-gold/40 rounded mb-2" />
        <div className="space-y-1">
          <div className="h-1.5 bg-white/10 rounded w-full" />
          <div className="h-1.5 bg-white/10 rounded w-4/5" />
          <div className="h-1.5 bg-white/10 rounded w-3/5" />
        </div>
        <p className="text-[10px] text-accent-gold mt-2 font-medium">Resume.pdf</p>
      </div>

      <div
        className="absolute -right-6 bottom-1/4 glass-card p-3 w-44"
        style={{ animation: "dashboard-float 7s ease-in-out infinite", animationDelay: "2s" }}
      >
        <div className="flex items-center gap-2 mb-2">
          <div className="w-6 h-6 rounded-full bg-accent-blue/30 flex items-center justify-center text-xs">🤖</div>
          <span className="text-xs text-text-secondary">AI Coach</span>
        </div>
        <p className="text-[11px] text-text-secondary leading-relaxed">
          &quot;Great answer! Try adding a STAR method example.&quot;
        </p>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center hero-gradient overflow-hidden">
      <FloatingParticles />
      <AINetwork />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20 grid lg:grid-cols-2 gap-16 items-center w-full">
        <div>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent-gold/30 bg-accent-gold/5 mb-8">
            <span className="w-2 h-2 rounded-full bg-accent-gold animate-pulse" />
            <span className="text-xs text-accent-gold font-medium tracking-wide uppercase">
              Next-Gen Career Intelligence
            </span>
          </div>

          <h1 className="font-[family-name:var(--font-playfair)] text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-[1.1] tracking-tight mb-6">
            Build a <span className="shimmer-gold">World-Class</span> Career with{" "}
            <TypingText />
          </h1>

          <p className="text-text-secondary text-lg leading-relaxed mb-10 max-w-xl">
            Create powerful resumes, optimize LinkedIn profiles, and prepare for
            interviews using next-generation AI tools designed for professionals.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link href="/#pricing" className="btn-primary">
              Start Free Trial
            </Link>
            <Link href="/#features" className="btn-secondary">
              Explore Features
            </Link>
          </div>

          <div className="flex items-center gap-8 mt-12 pt-8 border-t border-white/5">
            {[
              { value: "50K+", label: "Resumes Built" },
              { value: "98%", label: "ATS Pass Rate" },
              { value: "4.9★", label: "User Rating" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-bold text-accent-gold font-[family-name:var(--font-sora)]">
                  {stat.value}
                </p>
                <p className="text-xs text-text-secondary mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <DashboardMockup />
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <span className="text-xs text-text-secondary tracking-widest uppercase">Scroll</span>
        <div className="w-5 h-8 rounded-full border border-white/20 flex justify-center pt-1.5">
          <div className="w-1 h-2 bg-accent-gold rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
