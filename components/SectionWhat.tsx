"use client";

import React, { useEffect, useRef, useState } from "react";
import { Zap, Feather, KeyRound, Play, RotateCcw } from "lucide-react";
import { Reveal, SectionHead, Tick } from "@/components/ui";

/* ---------------------------------------------------------------- latency */

const LANES = [
  { name: "Rusper", ms: 260, you: true },
  { name: "Wispr Flow", ms: 600 },
  { name: "Windows dictation", ms: 2200 },
];

function LatencyRace() {
  const [run, setRun] = useState(0);
  const [done, setDone] = useState<Record<string, boolean>>({});
  const [started, setStarted] = useState(false);

  const race = () => {
    setStarted(false);
    setDone({});
    // Two frames: snap bars back to zero, then let them run.
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        setStarted(true);
        setRun((r) => r + 1);
      })
    );
  };

  useEffect(() => {
    if (!run) return;
    setDone({});
    const ts = LANES.map((l) => setTimeout(() => setDone((d) => ({ ...d, [l.name]: true })), l.ms + 60));
    return () => ts.forEach(clearTimeout);
  }, [run]);

  return (
    <div className="space-y-2.5">
      {LANES.map((l) => (
        <div key={l.name} className="relative h-12 rounded-full bg-card overflow-hidden">
          <div
            className={`absolute inset-y-0 left-0 rounded-full ${l.you ? "bg-rec" : "bg-line"}`}
            style={{
              width: started ? "100%" : "0%",
              transition: started ? `width ${l.ms}ms cubic-bezier(.45,.05,.55,.95)` : "none",
            }}
          />
          <div className="relative h-full flex items-center justify-between pl-4 pr-1.5">
            <span className={`text-[14px] font-black ${started && l.you ? "text-white" : "text-ink"}`}>{l.name}</span>
            <span
              className={`h-9 min-w-9 px-3 rounded-full grid place-items-center text-[13px] font-black transition-colors ${
                done[l.name] ? (l.you ? "bg-white text-rec anim-pop" : "bg-card text-ink anim-pop") : "text-transparent"
              }`}
            >
              {l.ms < 1000 ? `${l.ms} ms` : `${(l.ms / 1000).toFixed(1)} s`}
            </span>
          </div>
        </div>
      ))}
      <button onClick={race} className="press w-full h-12 rounded-full bg-ink text-bg inline-flex items-center justify-center gap-2 text-[15px] font-black">
        {run > 0 ? <RotateCcw className="w-4 h-4" strokeWidth={3} /> : <Play className="w-4 h-4" strokeWidth={3} fill="currentColor" />}
        {run > 0 ? "Race again" : "Race them"}
      </button>
    </div>
  );
}

/* -------------------------------------------------------------------- RAM */

function RamBlob() {
  const [electron, setElectron] = useState(false);
  const mb = electron ? 350 : 25;
  // Area to scale: the blob's area is proportional to the RAM it eats.
  const size = Math.round(Math.sqrt(mb / 350) * 188);
  return (
    <div>
      <div className="relative h-[204px] rounded-[26px] bg-card grid place-items-center overflow-hidden">
        <div
          aria-hidden
          className="absolute rounded-full border-[3px] border-dashed border-line anim-spin-slow"
          style={{ width: 196, height: 196 }}
        />
        <div
          className={`relative rounded-full grid place-items-center ${electron ? "bg-ink" : "bg-rec"}`}
          style={{
            width: size,
            height: size,
            transition: "width .7s var(--spring), height .7s var(--spring), background-color .4s var(--ease)",
            boxShadow: electron ? "none" : "0 12px 30px -10px var(--rec)",
          }}
        >
          <span className={`font-black tracking-[-.03em] ${electron ? "text-bg text-[34px]" : "text-white text-[15px]"}`}>
            {mb} MB
          </span>
        </div>
      </div>
      <div className="seg w-full mt-3">
        <button aria-pressed={!electron} onClick={() => setElectron(false)} className="flex-1">
          Rusper
        </button>
        <button aria-pressed={electron} onClick={() => setElectron(true)} className="flex-1">
          Typical Electron app
        </button>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- savings */

function Savings() {
  const [months, setMonths] = useState(12);
  const paid = months * 15;
  const shown = useCountUp(paid);
  return (
    <div>
      <div className="rounded-[26px] bg-card p-4">
        <div className="flex items-end justify-between gap-3">
          <div>
            <div className="kicker text-muted text-[11px]">Others charge</div>
            <div className="text-[44px] font-black tracking-[-.04em] leading-none mt-1 tabular-nums">${shown}</div>
          </div>
          <div className="text-right">
            <div className="kicker text-rec text-[11px]">Rusper</div>
            <div className="text-[44px] font-black tracking-[-.04em] leading-none mt-1 text-rec">$0</div>
          </div>
        </div>
        <div className="mt-3 text-[14px] text-ink-2 font-extrabold">
          That&apos;s about {Math.max(1, Math.round(paid / 12))} pizzas 🍕 you get to keep.
        </div>
      </div>
      <div className="mt-4 px-1">
        <input
          type="range"
          min={1}
          max={36}
          value={months}
          onChange={(e) => setMonths(+e.target.value)}
          className="range"
          style={{ "--p": `${((months - 1) / 35) * 100}%` } as React.CSSProperties}
          aria-label="Months of dictation"
        />
        <div className="flex justify-between mt-2 text-[13px] font-extrabold text-muted">
          <span>1 month</span>
          <span className="text-ink">{months} {months === 1 ? "month" : "months"}</span>
          <span>3 years</span>
        </div>
      </div>
    </div>
  );
}

function useCountUp(target: number) {
  const [v, setV] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    const start = performance.now();
    const a = from.current;
    let raf = 0;
    const step = (t: number) => {
      const k = Math.min(1, (t - start) / 450);
      const e = 1 - Math.pow(1 - k, 3);
      const cur = Math.round(a + (target - a) * e);
      setV(cur);
      from.current = cur;
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target]);
  return v;
}

/* ---------------------------------------------------------------- section */

const CARDS = [
  {
    Icon: Zap,
    title: "Stupidly fast",
    body: "Whisper Large v3 Turbo on Groq LPUs, ~216× real time. You stop talking, the words are already there.",
    widget: <LatencyRace />,
  },
  {
    Icon: Feather,
    title: "Light as a feather",
    body: "Native Rust + Tauri v2. It sits in your tray sipping about 25 MB, not chewing through your RAM.",
    widget: <RamBlob />,
  },
  {
    Icon: KeyRound,
    title: "Free. Like, actually.",
    body: "Bring your own free Groq key. No subscription, no markup, no middleman server listening in.",
    widget: <Savings />,
  },
];

export function SectionWhat() {
  return (
    <section id="what" className="relative px-4 sm:px-6 py-16 sm:py-24 scroll-mt-24">
      <div className="max-w-6xl mx-auto">
        <SectionHead
          kicker="What is it"
          title={
            <>
              Your voice, typed
              <br className="hidden sm:block" /> anywhere you click.
            </>
          }
          sub={
            <>
              Rusper is a tiny Windows app that turns talking into tidy text — in VS Code, Slack, Gmail, your terminal, wherever
              the cursor is. Go on, poke the cards.
            </>
          }
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {CARDS.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08} className="rounded-[34px] bg-panel p-4 sm:p-5 flex flex-col gap-5">
              <div className="flex items-start gap-3.5 px-1 pt-1">
                <span className="w-12 h-12 rounded-full bg-card grid place-items-center shrink-0">
                  <c.Icon className="w-5 h-5 text-rec" strokeWidth={2.8} />
                </span>
                <div>
                  <h3 className="text-[22px] font-black tracking-[-.02em] leading-tight">{c.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-[1.45] text-ink-2">{c.body}</p>
                </div>
              </div>
              <div className="mt-auto">{c.widget}</div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-4 rounded-[34px] bg-panel p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-between">
          <div className="flex items-center gap-3">
            <span className="check is-done" aria-hidden>
              <Tick />
            </span>
            <p className="text-[17px] font-extrabold">
              Zero telemetry. Your audio goes straight from your PC to <span className="text-rec">your</span> Groq account.
            </p>
          </div>
          <a href="/faqs" className="press tag !h-10 !px-4 !text-[14px] hover:text-ink">
            How privacy works →
          </a>
        </Reveal>
      </div>
    </section>
  );
}
