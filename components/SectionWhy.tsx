"use client";

import React, { useRef } from "react";
import { Check } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const FEATURES = [
  {
    feature: "Pricing Model",
    rusper: "100% Free Forever (BYOK)",
    details: "Bring your own API key with zero subscriptions, paywalls, or token markups.",
  },
  {
    feature: "Cloud Latency",
    rusper: "< 300ms End-to-End",
    details: "Near-instant speech-to-text powered by Groq LPUs at ~216x real-time speed.",
  },
  {
    feature: "System Footprint",
    rusper: "~25 MB RAM",
    details: "Native Rust and Tauri v2 desktop core with zero Electron overhead.",
  },
  {
    feature: "Speech Recognition",
    rusper: "Whisper Large v3 Turbo",
    details: "State-of-the-art multilingual acoustic model for unmatched transcription accuracy.",
  },
  {
    feature: "Privacy & Telemetry",
    rusper: "Zero Telemetry (Direct HTTPS)",
    details: "Encrypted HTTPS direct to your private Groq account with no intermediate logging servers.",
  },
  {
    feature: "Voice Smart Editing",
    rusper: "In-Place Text Transformation",
    details: "Highlight text anywhere and speak to rewrite, condense, translate, or format.",
  },
  {
    feature: "Window Integration",
    rusper: "Active Focus Restore",
    details: "Captures foreground HWND, restores focus, and injects text cleanly into the caret.",
  },
  {
    feature: "Prompt Personas",
    rusper: "Contextual LLM Formatting",
    details: "Developer syntax, tone adjustment, email polish, and spoken prompt expansion.",
  },
];

export function SectionWhy() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from(".why-anim-item", {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
        opacity: 0,
        y: 20,
        stagger: 0.1,
        duration: 0.6,
        ease: "power2.out",
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      id="why"
      ref={containerRef}
      className="relative pt-10 sm:pt-14 pb-0 overflow-hidden"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 text-left">

        {/* Headline */}
        <div className="why-anim-item mb-8 sm:mb-10">
          <h2 className="text-3xl sm:text-5xl font-barriecito text-white mb-4 tracking-normal">
            Why Rusper?
          </h2>
          <p className="text-sm sm:text-base text-zinc-300 font-light max-w-2xl leading-relaxed">
            Engineered for speed, total privacy, and seamless desktop integration. Rusper gives you direct, uncompromised voice dictation with zero monthly fees and zero bloat.
          </p>
        </div>

        {/* 3D Skeuomorphic Benchmark Console Deck */}
        <div className="why-anim-item skeuo-bevel-card p-3 sm:p-5">
          <div className="skeuo-inner-socket rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs font-mono">
                <thead>
                  <tr className="border-b border-white/[0.06] bg-black/40">
                    <th className="p-4 text-zinc-400 font-medium sm:w-1/4">Feature / Capability</th>
                    <th className="p-4 bg-[#FE551E]/[0.10] border-x border-[#FE551E]/30 text-white font-bold sm:w-1/3">
                      <div className="flex items-center gap-2">
                        <span className="text-[#FE551E]">🎙️ Rusper</span>
                        <span className="text-[10px] text-white skeuo-button-raised px-2 py-0.5 rounded font-bold">
                          BYOK
                        </span>
                      </div>
                    </th>
                    <th className="p-4 text-zinc-400 font-medium">Architecture &amp; Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.04]">
                  {FEATURES.map((row, idx) => (
                    <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                      <td className="p-4 text-zinc-200 font-medium whitespace-nowrap">
                        {row.feature}
                      </td>
                      
                      {/* Rusper */}
                      <td className="p-4 bg-[#FE551E]/[0.05] border-x border-[#FE551E]/20 text-white font-medium">
                        <div className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-[#FE551E] stroke-[2.5] shrink-0" />
                          <span className="text-[#FF6E3A] font-semibold">{row.rusper}</span>
                        </div>
                      </td>

                      {/* Details */}
                      <td className="p-4 text-zinc-400 font-light leading-relaxed">
                        {row.details}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

      </div>

      {/* Subtle 5XL Divider Line at the end of section */}
      <div className="w-full max-w-5xl mx-auto border-t border-white/[0.08] mt-12 sm:mt-16" />
    </section>
  );
}
