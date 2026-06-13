"use client";

import { useEffect, useState } from "react";

type Particle = {
  id: number;
  size: number;
  left: number;
  delay: number;
  duration: number;
  opacity: number;
};

function createParticles(): Particle[] {
  return Array.from({ length: 30 }, (_, i) => ({
    id: i,
    size: ((i * 7 + 3) % 40) / 10 + 2,
    left: ((i * 13 + 5) % 100),
    delay: ((i * 11) % 150) / 10,
    duration: ((i * 17) % 100) / 10 + 12,
    opacity: ((i * 19) % 50) / 100 + 0.2,
  }));
}

export default function FloatingParticles() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    setParticles(createParticles());
  }, []);

  if (particles.length === 0) return null;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.left}%`,
            bottom: "-10px",
            background:
              p.id % 3 === 0
                ? "var(--accent-gold)"
                : p.id % 3 === 1
                  ? "var(--accent-blue)"
                  : "#ffffff",
            opacity: p.opacity,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
