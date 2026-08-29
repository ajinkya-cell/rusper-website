"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { Download, ArrowDown, Github } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(logoRef.current, {
        opacity: 0,
        scale: 0.9,
        y: 20,
        duration: 0.9,
      })
        .from(
          ".hero-title-serif",
          {
            opacity: 0,
            y: 20,
            duration: 0.75,
          },
          "-=0.5"
        )
        .from(
          ".hero-tagline",
          {
            opacity: 0,
            y: 15,
            duration: 0.65,
          },
          "-=0.4"
        )
        .from(
          ".hero-cta-strip",
          {
            opacity: 0,
            y: 12,
            duration: 0.55,
          },
          "-=0.35"
        );

      // Gentle ambient hover float
      gsap.to(logoRef.current, {
        y: -6,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative min-h-[80vh] sm:min-h-[85vh] flex flex-col items-center justify-center text-center px-4 sm:px-6 pt-10 pb-0 overflow-hidden"
    >
      {/* Subtle Ambient Radial Lighting Halo */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[750px] h-[400px] sm:h-[500px] ambient-glow-rusper-hero opacity-35 pointer-events-none" />

      <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
        
        {/* Prominent Rusper Emblem */}
        <div
          ref={logoRef}
          className="relative mb-6 sm:mb-8 flex items-center justify-center cursor-pointer group"
        >
          <div className="absolute -inset-6 rounded-full bg-[#FE551E]/20 blur-3xl opacity-75 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
          
          <div className="relative w-36 h-36 sm:w-48 sm:h-48 md:w-56 md:h-56 aspect-square shrink-0">
            <Image
              src="/logo.png"
              alt="Rusper Emblem"
              fill
              priority
              sizes="(max-width: 640px) 144px, (max-width: 768px) 192px, 224px"
              className="object-contain drop-shadow-[0_15px_35px_rgba(254,85,30,0.3)] select-none"
            />
          </div>
        </div>

        {/* Downwards "Rusper" Serif Display Typography */}
        <h1 className="hero-title-serif font-serif italic text-6xl sm:text-8xl md:text-5xl tracking-tight text-white mb-4 drop-shadow-sm font-normal select-none">
          Rusper
        </h1>

        {/* Minimal Subtitle */}
        <p className="hero-tagline text-base sm:text-lg text-zinc-300 font-light max-w-xl leading-relaxed mb-8 select-none">
          Rusper is a free, privacy-first Windows voice dictation app that turns your speech into polished text across any application with very low latency using your own Groq API key.
        </p>

        {/* Action CTAs: Raised Tactile Download Button & Sunken Socket Keycap */}
        <div className="hero-cta-strip flex flex-col sm:flex-row items-center gap-3 w-full max-w-sm justify-center mb-10">
          <a
            href="https://github.com/ajinkya-cell/rusper/releases"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl text-xs font-mono font-semibold text-white skeuo-button-raised"
          >
            <Download className="w-4 h-4 stroke-[2.5]" />
            <span>Download for Windows</span>
          </a>

          <a
            href="https://github.com/ajinkya-cell/rusper"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs font-mono font-semibold text-white skeuo-keycap hover:brightness-110 active:translate-y-[1px] transition-all"
          >
            <Github className="w-4 h-4 text-zinc-300" />
            <span>GitHub</span>
          </a>
        </div>

        {/* Subtle Scroll Down Indicator */}
        <a
          href="#what"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-500 hover:text-[#FE551E] transition-colors"
          aria-label="Scroll to What section"
        >
          <span>Explore</span>
          <ArrowDown className="w-3 h-3 animate-bounce" />
        </a>

      </div>

      {/* Subtle 5XL Divider Line at the end of section */}
      <div className="w-full max-w-5xl mx-auto border-t border-white/[0.08] mt-10 sm:mt-14" />
    </section>
  );
}
