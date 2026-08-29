"use client";

import React, { useRef } from "react";
import { Check, X } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const COMPARISONS = [
  { feature: "Pricing Model", rusper: "100% Free (BYOK)", wispr: "$12 – $20 / mo", windows: "Bundled" },
  { feature: "Cloud Latency", rusper: "< 300ms (Groq LPU)", wispr: "500ms – 800ms", windows: "1,500ms+" },
  { feature: "RAM Footprint", rusper: "~25 MB (Rust Native)", wispr: "350+ MB (Electron)", windows: "OS Service" },
  { feature: "Speech Model", rusper: "Whisper Large v3 Turbo", wispr: "Proprietary", windows: "MS SDK" },
  { feature: "Direct HTTPS (Zero Telemetry)", rusper: true, wispr: false, windows: false },
  { feature: "Spoken Prompt Expansion", rusper: true, wispr: false, windows: false },
  { feature: "Active Window Focus Restore", rusper: true, wispr: false, windows: false },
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
            Commercial alternatives charge $20/month for basic wrappers, consume 350+ MB of RAM with Electron, and route your voice through third-party servers. Rusper gives you direct, uncompromised speed for free.
          </p>
        </div>

        {/* 3D Skeuomorphic Benchmark Console Deck */}
        <div className="why-anim-item skeuo-bevel-card p-3 sm:p-5">
          <div className="skeuo-inner-socket rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs font-mono">
                <thead>
                  <tr className="border-b border-white/[0.06] bg-black/40">
                    <th className="p-4 text-zinc-400 font-medium">Metric / Feature</th>
                    <th className="p-4 bg-[#FE551E]/[0.10] border-x border-[#FE551E]/30 text-white font-bold">
                      <div className="flex items-center gap-2">
                        <span className="text-[#FE551E]">🎙️ Rusper</span>
                        <span className="text-[10px] text-white skeuo-button-raised px-2 py-0.5 rounded font-bold">
                          BYOK
                        </span>
                      </div>
                    </th>
                    <th className="p-4 text-zinc-400 font-medium">Wispr Flow</th>
                    <th className="p-4 text-zinc-400 font-medium">Windows Voice</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.04]">
                  {COMPARISONS.map((row, idx) => (
                    <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                      <td className="p-4 text-zinc-300">{row.feature}</td>
                      
                      {/* Rusper */}
                      <td className="p-4 bg-[#FE551E]/[0.05] border-x border-[#FE551E]/20 text-white font-medium">
                        {typeof row.rusper === "boolean" ? (
                          <div className="flex items-center gap-1.5 text-[#FE551E]">
                            <Check className="w-4 h-4 stroke-[2.5]" />
                            <span className="text-[11px] font-semibold">Included</span>
                          </div>
                        ) : (
                          <span className="text-[#FF6E3A] font-semibold">{row.rusper}</span>
                        )}
                      </td>

                      {/* Wispr */}
                      <td className="p-4 text-zinc-400">
                        {typeof row.wispr === "boolean" ? (
                          row.wispr ? <Check className="w-3.5 h-3.5 text-zinc-300" /> : <X className="w-3.5 h-3.5 text-zinc-600" />
                        ) : (
                          <span>{row.wispr}</span>
                        )}
                      </td>

                      {/* Windows */}
                      <td className="p-4 text-zinc-400">
                        {typeof row.windows === "boolean" ? (
                          row.windows ? <Check className="w-3.5 h-3.5 text-zinc-300" /> : <X className="w-3.5 h-3.5 text-zinc-600" />
                        ) : (
                          <span>{row.windows}</span>
                        )}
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
