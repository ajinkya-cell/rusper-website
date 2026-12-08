"use client";

import React, { useState } from "react";
import { Download, Heart } from "lucide-react";
import { Reveal, Tick, Wordmark } from "@/components/ui";
import { useSiteStats } from "@/components/useSiteStats";
import { useToast } from "@/components/Providers";

const FLOATERS = [
  { text: "Reply to Maya", done: true, cls: "top-[14%] left-[5%] -rotate-3", d: "0s" },
  { text: "Write the spec", done: false, cls: "bottom-[16%] left-[9%] rotate-2", d: "-1.4s" },
  { text: "Fix login on mobile", done: true, cls: "top-[18%] right-[6%] rotate-3", d: "-2.6s" },
];

function LikeButton() {
  const { likes, visits, liked, loading, toggleLike } = useSiteStats();
  const toast = useToast();
  const [burst, setBurst] = useState(0);
  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => {
          if (!liked) setBurst((b) => b + 1);
          toggleLike();
          toast(liked ? "Un-loved. We'll live." : "Aww. Thank you! 💛");
        }}
        aria-pressed={liked}
        aria-label={liked ? "Remove your love" : "Show some love"}
        className="press press-round relative w-14 h-14 rounded-full grid place-items-center bg-white/15 hover:bg-white/25"
      >
        {burst > 0 && liked && (
          <span key={burst} className="absolute inset-0 rounded-full bg-lime" style={{ animation: "ripple .7s var(--ease) forwards" }} />
        )}
        <Heart
          className={`relative w-6 h-6 transition-transform duration-300 ${liked ? "scale-110" : ""}`}
          strokeWidth={2.8}
          fill={liked ? "var(--lime)" : "none"}
          color={liked ? "var(--lime)" : "#fff"}
          style={{ transitionTimingFunction: "var(--spring)" }}
        />
      </button>
      <div className="text-white leading-tight">
        <div className="text-[18px] font-black tabular-nums">{loading ? "…" : likes.toLocaleString()} loves</div>
        <div className="text-[13px] font-extrabold text-white/70 tabular-nums">
          {loading ? " " : `${visits.toLocaleString()} visits so far`}
        </div>
      </div>
    </div>
  );
}

export function SectionCTA() {
  return (
    <section className="relative px-4 sm:px-6 py-10 sm:py-16">
      <Reveal className="relative max-w-6xl mx-auto rounded-[40px] bg-rec overflow-clip px-6 py-16 sm:py-24 text-center">
        {/* drifting blurry blobs */}
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-[40px]">
          <div className="anim-drift absolute -top-24 -left-10 w-[340px] h-[340px] rounded-full bg-lime/40 blur-3xl" />
          <div
            className="anim-drift absolute -bottom-32 right-0 w-[420px] h-[420px] rounded-full bg-white/25 blur-3xl"
            style={{ "--d": "-7s" } as React.CSSProperties}
          />
        </div>

        {/* floating to-dos */}
        {FLOATERS.map((f) => (
          <div key={f.text} aria-hidden className={`hidden md:block absolute ${f.cls}`}>
            <div
              className="anim-float flex items-center gap-2.5 h-14 pl-3 pr-5 rounded-full bg-card text-ink shadow-[0_20px_40px_-20px_rgba(0,0,0,.5)]"
              style={{ "--d": f.d } as React.CSSProperties}
            >
              <span className={`check !w-7 !h-7 ${f.done ? "is-done" : ""}`}>
                <Tick size={12} />
              </span>
              <span className={`text-[15px] font-extrabold ${f.done ? "line-through decoration-2 text-muted" : ""}`}>{f.text}</span>
            </div>
          </div>
        ))}

        <div className="relative">
          <Wordmark size={30} onAccent />
          <h2 className="mt-6 text-[44px] sm:text-[72px] font-black tracking-[-.045em] leading-[.95] text-white">
            Make your keyboard
            <br /> a little jealous.
          </h2>
          <p className="mt-5 text-[18px] text-white/85 max-w-md mx-auto">
            Free forever. Windows 10 &amp; 11. About 25 MB. Set up in two minutes with a free Gemini key.
          </p>
          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-5">
            <a
              href="https://github.com/ajinkya-cell/rusper/releases"
              target="_blank"
              rel="noopener noreferrer"
              className="press inline-flex items-center gap-2.5 h-[64px] px-8 rounded-full bg-white text-ink text-[18px] font-black shadow-[0_18px_40px_-16px_rgba(0,0,0,.45)]"
            >
              <Download className="w-5 h-5" strokeWidth={3} />
              Download for Windows
            </a>
            <LikeButton />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
