"use client";

import { useEffect, useState } from "react";

export default function LoadingScreen() {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    setMounted(true);
    const timer = setTimeout(() => {
      setFadeOut(true);
      setTimeout(() => setVisible(false), 600);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  if (!mounted || !visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-bg-primary transition-opacity duration-600 ${
        fadeOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="luxury-spinner mb-6" />
      <p
        className="text-accent-gold font-[family-name:var(--font-sora)] text-lg font-semibold tracking-widest uppercase"
        style={{ letterSpacing: "0.3em" }}
      >
        CareerBoost AI
      </p>
      <p className="text-text-secondary text-sm mt-2">Initializing intelligence...</p>
    </div>
  );
}
