"use client";

import React, { useState } from "react";
import { Download, Github, ArrowDown } from "lucide-react";
import { RecordDemo } from "@/components/RecordDemo";

const PROOF = [
  { big: "<300", small: "ms to text" },
  { big: "25", small: "MB of RAM" },
  { big: "$0", small: "forever" },
];

/* "Ramble" with every letter tilted its own way, like it was said in a hurry.
   Hover a letter and it springs; click the word to shake up the tilt. */
const TILTS: [number, number][] = [
  [-8, 0],
  [7, -0.05],
  [-4, 0.04],
  [9, -0.07],
  [-7, 0.03],
  [5, -0.04],
];

function RambleWord() {
  const [tilts, setTilts] = useState(TILTS);
  const shuffle = () =>
    setTilts((t) => t.map(([r]) => [(r > 0 ? -1 : 1) * (4 + Math.round(Math.random() * 7)), +(Math.random() * 0.12 - 0.06).toFixed(3)]));
  return (
    <span
      aria-label="Ramble"
      role="text"
      onClick={shuffle}
      className="inline-block whitespace-nowrap cursor-pointer select-none"
    >
      {"Ramble".split("").map((ch, i) => (
        <span
          key={i}
          aria-hidden
          className="anim-pop inline-block"
          style={{ "--d": `${0.08 + i * 0.05}s` } as React.CSSProperties}
        >
          <span
            className="ramble-letter"
            style={{ "--r": `${tilts[i][0]}deg`, "--y": `${tilts[i][1]}em` } as React.CSSProperties}
          >
            {ch}
          </span>
        </span>
      ))}
    </span>
  );
}

export function Hero() {
  return (
    <section className="relative px-4 sm:px-6 pt-10 sm:pt-16 pb-16 sm:pb-24 overflow-clip">
      {/* Soft drifting blobs, way in the back */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="anim-drift absolute -top-20 -left-24 w-[420px] h-[420px] rounded-full bg-rec opacity-[.10] blur-3xl" />
        <div
          className="anim-drift absolute top-40 -right-24 w-[360px] h-[360px] rounded-full bg-lime opacity-[.22] blur-3xl"
          style={{ "--d": "-6s" } as React.CSSProperties}
        />
      </div>

      <div className="relative max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-12 lg:gap-10 items-center">
        <div className="text-center lg:text-left">
          <span className="anim-pop inline-flex items-center gap-2 h-9 pl-2 pr-4 rounded-full bg-card text-[14px] font-extrabold text-ink-2">
            <span className="w-6 h-6 rounded-full bg-lime text-lime-ink grid place-items-center text-[11px] font-black">new</span>
            Voice smart-editing is here
          </span>

          <h1
            className="anim-rise mt-6 text-[48px] sm:text-[64px] lg:text-[76px] font-black tracking-[-.045em] leading-[.95] text-ink"
            style={{ "--d": ".05s" } as React.CSSProperties}
          >
            <RambleWord /> in.
            <br />
            Clean text{" "}
            out.
          </h1>

          <p
            className="anim-rise mt-6 text-[18px] sm:text-[20px] leading-[1.45] text-ink-2 max-w-[520px] mx-auto lg:mx-0"
            style={{ "--d": ".12s" } as React.CSSProperties}
          >
            It&apos;s easier to speak than type. Press <span className="kbd">Insert</span> in any Windows app, talk like
            you would to a friend — ums, &ldquo;no wait—&rdquo;, all fine — and tidy text lands right at your cursor.
          </p>

          <div
            className="anim-rise mt-8 flex flex-col sm:flex-row items-center gap-3 justify-center lg:justify-start"
            style={{ "--d": ".18s" } as React.CSSProperties}
          >
            <a
              href="https://github.com/ajinkya-cell/rusper/releases"
              target="_blank"
              rel="noopener noreferrer"
              className="press w-full sm:w-auto inline-flex items-center justify-center gap-2.5 h-[60px] px-7 rounded-full bg-ink text-bg text-[17px] font-black"
            >
              <Download className="w-5 h-5" strokeWidth={3} />
              Download for Windows
            </a>
            <a
              href="https://github.com/ajinkya-cell/rusper"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary w-full sm:w-auto !h-[60px]"
            >
              <Github className="w-5 h-5" strokeWidth={2.6} />
              Star on GitHub
            </a>
          </div>

          <div
            className="anim-rise mt-10 flex items-center justify-center lg:justify-start gap-2.5 flex-wrap"
            style={{ "--d": ".24s" } as React.CSSProperties}
          >
            {PROOF.map((p) => (
              <div key={p.small} className="inline-flex items-center h-12 px-5 rounded-full bg-panel">
                <span className="inline-flex items-baseline gap-1.5 leading-none">
                  <span className="text-[20px] font-black tracking-[-.03em]">{p.big}</span>
                  <span className="text-[13px] font-extrabold text-muted">{p.small}</span>
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="anim-sheet" style={{ animationDelay: ".15s" }}>
          <RecordDemo />
        </div>
      </div>

      <div className="relative mt-14 flex justify-center">
        <a href="#what" className="press inline-flex items-center gap-2 h-11 px-5 rounded-full bg-panel text-[14px] font-extrabold text-ink-2" aria-label="Scroll down">
          See what it does
          <ArrowDown className="w-4 h-4 anim-float" strokeWidth={3} />
        </a>
      </div>
    </section>
  );
}
