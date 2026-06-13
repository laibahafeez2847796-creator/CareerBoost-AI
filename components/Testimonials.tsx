"use client";

import { useEffect, useState } from "react";
import ScrollReveal from "./ScrollReveal";

const TESTIMONIALS = [
  {
    name: "Sarah Chen",
    role: "Senior Product Manager",
    company: "Google",
    avatar: "SC",
    avatarColor: "from-blue-500 to-indigo-600",
    quote:
      "CareerBoost AI transformed my resume from generic to exceptional. I landed 3 interviews within two weeks of using the Pro plan.",
    rating: 5,
  },
  {
    name: "Marcus Williams",
    role: "HR Director",
    company: "Deloitte",
    avatar: "MW",
    avatarColor: "from-accent-gold to-yellow-600",
    quote:
      "As an HR professional, I'm impressed by the ATS optimization quality. These resumes consistently pass our screening systems.",
    rating: 5,
  },
  {
    name: "Elena Rodriguez",
    role: "Full-Stack Developer",
    company: "Stripe",
    avatar: "ER",
    avatarColor: "from-purple-500 to-pink-600",
    quote:
      "The interview coach is incredible. It felt like practicing with a real senior engineer. I aced my technical interviews.",
    rating: 5,
  },
  {
    name: "James Park",
    role: "Marketing Lead",
    company: "Airbnb",
    avatar: "JP",
    avatarColor: "from-green-500 to-teal-600",
    quote:
      "LinkedIn optimizer boosted my profile views by 340%. The keyword suggestions were spot-on for my industry.",
    rating: 5,
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-4 h-4 star-glow" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="testimonials" className="py-28 px-6 relative overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <ScrollReveal className="text-center mb-16">
          <p className="text-accent-gold text-sm font-medium tracking-widest uppercase mb-4">
            Trusted by Professionals
          </p>
          <h2 className="section-heading mb-4">
            What Our <span className="gradient-text">Users Say</span>
          </h2>
        </ScrollReveal>

        <ScrollReveal variant="scale">
          <div className="relative overflow-hidden">
            <div
              className="testimonial-track"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {TESTIMONIALS.map((t) => (
                <div key={t.name} className="w-full flex-shrink-0 px-4">
                  <div className="glass-card glow-border p-10 text-center">
                    <Stars count={t.rating} />
                    <blockquote className="text-lg leading-relaxed text-text-primary mt-6 mb-8 font-[family-name:var(--font-playfair)] italic">
                      &ldquo;{t.quote}&rdquo;
                    </blockquote>
                    <div className="flex items-center justify-center gap-4">
                      <div
                        className={`w-12 h-12 rounded-full bg-gradient-to-br ${t.avatarColor} flex items-center justify-center text-sm font-bold text-white`}
                      >
                        {t.avatar}
                      </div>
                      <div className="text-left">
                        <p className="font-semibold text-sm">{t.name}</p>
                        <p className="text-text-secondary text-xs">
                          {t.role} · {t.company}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-center gap-2 mt-8">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === current
                      ? "bg-accent-gold w-6"
                      : "bg-white/20 hover:bg-white/40"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
