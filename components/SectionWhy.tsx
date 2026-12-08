"use client";

import React, { useEffect, useState } from "react";
import { Reveal, SectionHead, Tick, ProgressRing } from "@/components/ui";
import { useToast } from "@/components/Providers";

type Rival = "wispr" | "windows";

const REASONS: { title: string; rusper: string; vs?: Record<Rival, string>; body: string }[] = [
  {
    title: "Costs nothing",
    rusper: "Free forever (BYOK)",
    vs: { wispr: "$12–20 / month", windows: "Free, but basic" },
    body: "Your own free Gemini key. No paywall, no token markup.",
  },
  {
    title: "Keeps up with you",
    rusper: "About 1 s, end to end",
    body: "Gemini hears you while you talk, so text lands about a second after you stop.",
  },
  {
    title: "Barely there",
    rusper: "~25 MB RAM",
    vs: { wispr: "~350 MB (Electron)", windows: "Background service" },
    body: "Native Rust + Tauri v2. No Electron.",
  },
  {
    title: "Hears you right",
    rusper: "Gemini 3.5 Transcribe",
    vs: { wispr: "Proprietary Whisper", windows: "Microsoft Speech SDK" },
    body: "State-of-the-art, multilingual, great with accents.",
  },
  {
    title: "Keeps it private",
    rusper: "Zero telemetry",
    vs: { wispr: "Cloud SaaS logging", windows: "Microsoft diagnostics" },
    body: "Straight from your PC to your own Gemini account over HTTPS.",
  },
  {
    title: "Edits by voice",
    rusper: "Highlight + speak",
    vs: { wispr: "Limited", windows: "None" },
    body: "Select text, say “make it punchy” or “translate to Spanish”.",
  },
  {
    title: "Knows the room",
    rusper: "App-aware formatting",
    vs: { wispr: "Limited", windows: "None" },
    body: "Code in VS Code, commands in the shell, polish in Gmail.",
  },
  {
    title: "Grows prompts",
    rusper: "“Make it 50 words”",
    vs: { wispr: "Basic formatting", windows: "None" },
    body: "Speak a seed thought, get a full spec back.",
  },
];

export function SectionWhy() {
  const toast = useToast();
  const [rival, setRival] = useState<Rival>("wispr");
  const [ticked, setTicked] = useState<Set<number>>(new Set());
  const [fresh, setFresh] = useState<number | null>(null);
  const n = ticked.size;

  useEffect(() => {
    if (n === REASONS.length) toast("All clear! You're convinced. 🎉");
  }, [n, toast]);

  const toggle = (i: number) => {
    setTicked((s) => {
      const next = new Set(s);
      if (next.has(i)) next.delete(i);
      else {
        next.add(i);
        setFresh(i);
      }
      return next;
    });
  };

  return (
    <section id="why" className="relative px-4 sm:px-6 py-16 sm:py-24 scroll-mt-24">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="[&>div]:!mb-0">
            <SectionHead
              kicker="Why Rusper"
              title="Eight reasons. Tick the ones you like."
              sub="Spoiler: it's all of them."
            />
          </div>
          <Reveal className="flex items-center gap-4 rounded-[34px] bg-panel p-3 pr-5 shrink-0 self-start lg:self-auto">
            <ProgressRing
              value={n / REASONS.length}
              size={72}
              stroke={8}
              label={<span className="text-[18px] tracking-[-.03em]">{n}/{REASONS.length}</span>}
            />
            <div>
              <div className="kicker text-muted text-[11px] mb-1.5">Compare with</div>
              <div className="seg !p-1">
                <button aria-pressed={rival === "wispr"} onClick={() => setRival("wispr")} className="!h-8 !px-3 !text-[13px]">
                  Wispr Flow
                </button>
                <button aria-pressed={rival === "windows"} onClick={() => setRival("windows")} className="!h-8 !px-3 !text-[13px]">
                  Windows
                </button>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="rounded-[34px] lg:rounded-[38px] bg-panel p-3 sm:p-4">
          <div className="masonry">
            {REASONS.map((r, i) => {
              const done = ticked.has(i);
              return (
                <Reveal key={r.title} delay={(i % 4) * 0.06}>
                  <div
                    onClick={() => toggle(i)}
                    className={`task cursor-pointer select-none ${fresh === i && done ? "anim-glow" : ""}`}
                    onAnimationEnd={() => setFresh(null)}
                  >
                    <div className="flex items-start gap-3">
                      <button
                        className={`check mt-0.5 ${done ? "is-done" : ""}`}
                        aria-pressed={done}
                        aria-label={`Tick: ${r.title}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          toggle(i);
                        }}
                      >
                        <Tick />
                      </button>
                      <div className="min-w-0">
                        <h3 className="text-[22px] font-extrabold tracking-[-.01em] leading-[1.22]">{r.title}</h3>
                        <p className="mt-1 text-[15px] leading-[1.4] text-ink-2">{r.body}</p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          <span className="tag tag-accent">{r.rusper}</span>
                          {r.vs && (
                            <span key={rival} className="tag anim-pop">
                              <span className="opacity-60">vs</span> {r.vs[rival]}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
