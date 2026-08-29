"use client";

import React, { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const PHASES = [
  {
    num: "01",
    title: "Press Insert",
    description:
      "Tap the Insert key in any active application or text field. Rusper instantly locks your foreground window focus and activates audio capture with zero latency.",
  },
  {
    num: "02",
    title: "Speak",
    description:
      "Speak your thoughts naturally at 200+ WPM. Audio streams over direct encrypted HTTPS to Groq LPUs executing Whisper Large v3 Turbo in sub-300ms.",
  },
  {
    num: "03",
    title: "Get Clear-Cut Output",
    description:
      "Rusper refines syntax for your target window—formatting code, shell commands, or polished text—and injects it cleanly into your caret with 1-key undo support.",
  },
];

export function SectionHow() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from(".how-anim-item", {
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

      // Subtle ambient hover float for waveform pill
      gsap.to(".waveform-pill-glow", {
        y: -3,
        duration: 2.4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      id="how"
      ref={containerRef}
      className="relative pt-10 sm:pt-14 pb-0 overflow-hidden"
    >
      <div className="max-w-5xl lg:max-w-6xl mx-auto px-4 sm:px-6 relative z-10 text-left">

        {/* Headline */}
        <div className="how-anim-item mb-8 sm:mb-10 max-w-4xl">
          <h2 className="text-3xl sm:text-5xl font-barriecito text-white mb-4 tracking-normal">
            How does it work?
          </h2>
          <p className="text-sm sm:text-base text-zinc-300 font-light max-w-2xl leading-relaxed">
            Three simple phases from spoken thought to formatted text inside your active application.
          </p>
        </div>

        {/* Two-Column Deck + Visual Diagram Workflow */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_240px] xl:grid-cols-[1fr_270px] gap-6 lg:gap-8 items-center">
          
          {/* Left: 3D Machined Console Deck */}
          <div className="how-anim-item skeuo-bevel-card p-4 sm:p-6 space-y-3">
            {PHASES.map((phase) => (
              <div
                key={phase.num}
                className="skeuo-inner-socket-hover p-5 sm:p-6 rounded-xl flex flex-col sm:flex-row sm:items-start justify-between gap-4 sm:gap-8 group"
              >
                {/* Left Side: Sunken Number Sub-well & Phase Title */}
                <div className="flex items-center gap-3.5 sm:w-2/5 shrink-0">
                  <div className="w-8 h-8 rounded-lg skeuo-sub-well flex items-center justify-center shrink-0">
                    <span className="text-xs font-mono font-bold text-[#FE551E]">
                      {phase.num}
                    </span>
                  </div>
                  <h3 className="text-sm sm:text-base font-mono font-medium text-white group-hover:text-[#FE551E] transition-colors">
                    {phase.title}
                  </h3>
                </div>

                {/* Right Side: Description */}
                <div className="sm:w-3/5 pl-11 sm:pl-0">
                  <p className="text-xs sm:text-sm font-mono text-zinc-400 font-light leading-relaxed">
                    {phase.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Visual Illustrated Flow Diagram */}
          <div className="hidden lg:flex flex-col justify-between h-full min-h-[390px] py-2 relative select-none">
            
            {/* Top Flow: Arrow 1 -> Waveform Pill -> Arrow 2 */}
            <div className="flex flex-col items-center gap-1">
              
              {/* Arrow 1: Curve arrow from Phase 1 to Waveform (shifted left, rotated 15deg clockwise to 50deg) */}
              <div className="relative w-30 h-30 -translate-x-20">
                <Image
                  src="/curve-arrow.png"
                  alt="Curve arrow towards waveform"
                  fill
                  className="object-contain invert brightness-200 rotate-[70deg]"
                />
              </div>

              {/* Waveform Capsule Pill (shifted a little left) */}
              <div className="waveform-pill-glow relative w-36 h-10 -translate-y-4 -translate-x-8 my-1">
                <Image
                  src="/audiowaveform.png"
                  alt="Audio waveform capsule"
                  fill
                  className="object-contain drop-shadow-[0_0_15px_rgba(255,255,255,0.12)]"
                />
              </div>

              {/* Arrow 2: Rotated curve arrow from Waveform to Phase 2 (shifted a little left) */}
              <div className="relative w-30 h-30 -translate-x-18">
                <Image
                  src="/curve-arrow.png"
                  alt="Curve arrow towards speak phase"
                  fill
                  className="object-contain invert brightness-200 rotate-[180deg]"
                />
              </div>
            </div>

            {/* Bottom Flow: Arrow 3 -> 'whatever you have spoken' in Barriecito font (placed more downwards) */}
            <div className="flex flex-col items-start gap-1 pl-4 mt-6 translate-y-3">
              
              {/* Arrow 3: Arrow Right from Phase 3 pointing directly to Output text */}
              <div className="relative w-30 h-30 -translate-x-8 translate-y-10">
                <Image
                  src="/arrow-right.png"
                  alt="Arrow towards output"
                  fill
                  className="object-contain invert brightness-200 -rotate-[10deg]"
                />
              </div>

              {/* Annotation Text in Barriecito font */}
              <div className="font-barriecito translate-x-15 text-lg text-white leading-tight tracking-wide pl-6 select-none ">
                whatever 
                you have 
                spoken
              </div>
            </div>

          </div>

        </div>

        {/* Mobile/Tablet Fallback Flow Widget */}
        <div className="lg:hidden mt-6 flex flex-col items-center gap-3 p-4 rounded-xl skeuo-bevel-card">
          <div className="relative w-36 h-10">
            <Image
              src="/audiowaveform.png"
              alt="Audio waveform capsule"
              fill
              className="object-contain drop-shadow-[0_0_15px_rgba(255,255,255,0.15)]"
            />
          </div>
          <div className="font-barriecito text-lg text-white text-center">
            whatever you have spoken
          </div>
        </div>

      </div>

      {/* Subtle 5XL Divider Line at the end of section */}
      <div className="w-full max-w-5xl mx-auto border-t border-white/[0.08] mt-12 sm:mt-16" />
    </section>
  );
}
