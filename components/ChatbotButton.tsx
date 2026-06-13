"use client";

import { useState } from "react";

export default function ChatbotButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {open && (
        <div className="fixed bottom-24 right-6 z-[9989] w-80 glass-card glow-border p-5 rounded-2xl shadow-2xl">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-accent-blue/20 flex items-center justify-center text-sm">
                🤖
              </div>
              <div>
                <p className="text-sm font-semibold">CareerBoost AI</p>
                <p className="text-xs text-green-400">● Online</p>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="text-text-secondary hover:text-text-primary text-lg leading-none"
              aria-label="Close chat"
            >
              ×
            </button>
          </div>
          <div className="bg-bg-primary/60 rounded-xl p-3 mb-4">
            <p className="text-sm text-text-secondary leading-relaxed">
              Hi! I&apos;m your AI career assistant. Ask me about resumes, interviews, or career planning.
            </p>
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Ask anything..."
              className="luxury-input flex-1 !py-2 !text-sm"
            />
            <button className="btn-primary !py-2 !px-3 text-sm">→</button>
          </div>
        </div>
      )}

      <button
        className="chatbot-fab"
        onClick={() => setOpen(!open)}
        aria-label="Open AI chatbot"
      >
        <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
          />
        </svg>
      </button>
    </>
  );
}
