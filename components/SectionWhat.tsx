"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const FEATURES = [
  {
    title: "Low Latency",
    description: "Powered by Groq LPUs running Whisper Large v3 Turbo at ~216x real-time speed for instantaneous voice-to-text conversion.",
  },
  {
    title: "Low RAM footprint",
    description: "Engineered in native Rust and Tauri v2. Consumes a fraction of the system resources required by Electron applications.",
  },
  {
    title: "BYOK",
    description: "Connect your free Groq API key. Zero monthly subscriptions, zero token markups, and zero intermediate logging servers.",
  },
];

export function SectionWhat() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from(".what-anim-item", {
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
      id="what"
      ref={containerRef}
      className="relative pt-10 sm:pt-14 pb-0 overflow-hidden text-left"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">

        {/* Main Title & Narrative */}
        <div className="what-anim-item mb-8 sm:mb-10">
          <h2 className="text-3xl sm:text-5xl font-barriecito text-white mb-4 tracking-normal">
            What is Rusper?
          </h2>
          <p className="text-base sm:text-lg text-zinc-300 font-light max-w-2xl leading-relaxed">
            Rusper is an ultra-fast, zero-subscription desktop voice dictation companion for Windows. Press <kbd className="px-2 py-0.5 rounded-md skeuo-keycap text-white font-mono text-xs font-medium">Insert</kbd> anywhere in any application, speak naturally at 200+ WPM, and watch your thoughts convert into clean text in sub-300ms.
          </p>
        </div>

        {/* 3D Skeuomorphic Beveled Cards */}
        <div className="what-anim-item grid grid-cols-1 md:grid-cols-3 gap-5">
          {FEATURES.map((item, idx) => (
            <div
              key={idx}
              className="skeuo-bevel-card p-6 flex flex-col justify-between group hover:border-t-white/30 transition-all duration-300"
            >
              <div>
                <h3 className="text-base font-mono font-medium text-white mb-2 group-hover:text-zinc-100 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs font-mono text-zinc-400 font-light leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Subtle 5XL Divider Line at the end of section */}
      <div className="w-full max-w-5xl mx-auto border-t border-white/[0.08] mt-12 sm:mt-16" />
    </section>
  );
}
