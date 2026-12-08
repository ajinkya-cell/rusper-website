"use client";

import React, { useEffect, useRef, useState } from "react";
import { Play, RotateCcw, Laptop, Server, X, Cloud } from "lucide-react";
import { SectionHead } from "@/components/ui";

/* ==========================================================================
   A bento of what Rusper is. One hero (voice smart-edit), mixed with big
   numbers, a collection, a diagram and two small working components.
   Each tile does one small thing as it scrolls in; nothing loops forever.
   ========================================================================== */

function useInView<T extends Element>(margin = "0px 0px -15% 0px") {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: margin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [margin]);
  return [ref, inView] as const;
}

function useCountUp(target: number, run = true, ms = 450) {
  const [v, setV] = useState(run ? 0 : target);
  const from = useRef(0);
  useEffect(() => {
    if (!run) return;
    const start = performance.now();
    const a = from.current;
    let raf = 0;
    const step = (t: number) => {
      const k = Math.min(1, (t - start) / ms);
      const e = 1 - Math.pow(1 - k, 3);
      const cur = Math.round(a + (target - a) * e);
      setV(cur);
      from.current = cur;
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, run, ms]);
  return v;
}

/** One tile: shared radius, padding and copy position. Copy always on top. */
function Tile({
  title,
  sub,
  className = "",
  children,
  delay = 0,
  inView,
  tileRef,
  pictureMin,
}: {
  title: string;
  sub: string;
  className?: string;
  children: React.ReactNode;
  delay?: number;
  inView: boolean;
  tileRef: React.Ref<HTMLDivElement>;
  pictureMin?: number;
}) {
  return (
    <div
      ref={tileRef}
      className={`relative flex flex-col rounded-[34px] bg-panel overflow-hidden sm:min-h-[320px] ${inView ? "anim-rise" : "opacity-0"} ${className}`}
      style={{ "--d": `${delay}s` } as React.CSSProperties}
    >
      <p className="relative z-10 px-6 pt-6 text-[19px] sm:text-[20px] leading-[1.3] tracking-[-.01em] font-extrabold max-w-[460px]">
        <span className="text-ink font-black">{title}</span> <span className="text-muted">{sub}</span>
      </p>
      <div className="relative flex-1 flex flex-col" style={{ minHeight: pictureMin }}>
        {children}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------ hero: edit */

const BEFORE = "so basically the launch is kind of maybe happening next week if everything goes ok";
const AFTER = "We launch next week.";

function SmartEdit({ run }: { run: boolean }) {
  // 0 rest, 1 selected, 2 voice pill, 3 rewritten
  const [beat, setBeat] = useState(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const play = () => {
    timers.current.forEach(clearTimeout);
    setBeat(0);
    timers.current = [
      setTimeout(() => setBeat(1), 500),
      setTimeout(() => setBeat(2), 1300),
      setTimeout(() => setBeat(3), 3000),
    ];
  };

  useEffect(() => {
    if (run) play();
    return () => timers.current.forEach(clearTimeout);
  }, [run]);

  return (
    <div className="absolute inset-0">
      {/* The doc, cropped off the right and bottom edges */}
      <div className="absolute left-6 top-6 -right-10 -bottom-10 rounded-[26px] bg-card shadow-[0_24px_50px_-30px_rgba(0,0,0,.45)]">
        <div className="flex items-center gap-2 px-5 h-12">
          <span className="w-3 h-3 rounded-full bg-line" />
          <span className="w-3 h-3 rounded-full bg-line" />
          <span className="w-3 h-3 rounded-full bg-line" />
          <span className="ml-3 text-[13px] font-extrabold text-muted">Launch notes</span>
        </div>
        <div className="px-6 pt-2 pb-6 pr-16 space-y-3.5">
          <div className="h-3 w-[38%] rounded-full bg-panel" />
          <div className="h-3 w-[72%] rounded-full bg-panel" />
          <p className="text-[17px] sm:text-[19px] font-extrabold leading-[1.4] tracking-[-.01em] min-h-[54px]">
            {beat < 3 ? (
              <span
                className="rounded-[7px] px-0.5 -mx-0.5 transition-colors duration-300"
                style={{
                  background: beat >= 1 ? "color-mix(in srgb, var(--rec) 22%, transparent)" : "transparent",
                  boxShadow: beat >= 1 ? "0 0 0 2px color-mix(in srgb, var(--rec) 22%, transparent)" : "none",
                  WebkitBoxDecorationBreak: "clone",
                  boxDecorationBreak: "clone",
                }}
              >
                {BEFORE}
              </span>
            ) : (
              <span className="anim-pop inline-block rounded-[7px] px-1 -mx-1 bg-lime text-lime-ink">{AFTER}</span>
            )}
            {beat >= 1 && beat < 3 && <span className="inline-block w-[3px] h-[20px] align-[-3px] ml-0.5 rounded-full bg-rec" />}
          </p>
          <div className="h-3 w-[64%] rounded-full bg-panel" />
          <div className="h-3 w-[48%] rounded-full bg-panel" />
          <div className="h-3 w-[58%] rounded-full bg-panel" />
        </div>
      </div>

      {/* Voice instruction: a satellite straddling the doc's lower edge */}
      <div
        className="absolute left-10 sm:left-14 bottom-7 transition-all duration-500"
        style={{
          opacity: beat >= 2 ? 1 : 0,
          transform: beat >= 2 ? "none" : "translateY(14px) scale(.94)",
          transitionTimingFunction: "var(--spring)",
        }}
        aria-hidden={beat < 2}
      >
        <div className="flex items-center gap-3 h-14 pl-2 pr-5 rounded-full bg-wave text-white shadow-[0_20px_40px_-18px_rgba(0,0,0,.6)]">
          <span className="w-10 h-10 rounded-full bg-rec grid place-items-center">
            <span className={`w-3.5 h-3.5 bg-white ${beat === 2 ? "rounded-[4px]" : "rounded-full"}`} />
          </span>
          <span className="text-[15px] font-extrabold whitespace-nowrap">&ldquo;make it punchier&rdquo;</span>
          <span className="flex items-center gap-[3px] h-5" aria-hidden>
            {[0.5, 0.9, 0.6, 1, 0.7].map((h, i) => (
              <span
                key={i}
                className="w-[4px] rounded-full bg-rec"
                style={{
                  height: `${h * 100}%`,
                  animation: beat === 2 ? `float .6s ease-in-out ${i * 0.08}s infinite` : "none",
                  opacity: beat === 2 ? 1 : 0.45,
                }}
              />
            ))}
          </span>
        </div>
      </div>

      <button
        onClick={play}
        className="press absolute z-10 inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full bg-ink text-bg text-[13px] font-black"
        // Sits inside the doc's title bar (doc top 24 + bar 48: centre 48), level with the dots.
        style={{ top: 30, right: 20, opacity: beat === 3 ? 1 : 0, pointerEvents: beat === 3 ? "auto" : "none", transition: "opacity .3s var(--ease)" }}
      >
        <RotateCcw className="w-3.5 h-3.5" strokeWidth={3} /> Again
      </button>
    </div>
  );
}

/* --------------------------------------------------------------- stats */

function BigStat({ run, lead, value, unit, note }: { run: boolean; lead: string; value: number; unit: string; note: React.ReactNode }) {
  const v = useCountUp(value, run, 900);
  return (
    <div className="flex-1 px-6 pt-5 pb-6 flex flex-col">
      <div className="kicker text-muted text-[11px]">{lead}</div>
      <div className="mt-1 whitespace-nowrap font-black tracking-[-.05em] leading-[.9] text-ink">
        <span className="text-[84px] sm:text-[96px] lg:text-[112px] tabular-nums">{v}</span>
        <span className="text-[40px] sm:text-[44px] tracking-[-.03em] text-rec ml-1">{unit}</span>
      </div>
      <div className="mt-auto pt-6">{note}</div>
    </div>
  );
}

/* -------------------------------------------------------------- savings */

function Savings() {
  const [months, setMonths] = useState(12);
  const paid = months * 15;
  const shown = useCountUp(paid, true);
  return (
    <div className="mt-auto px-5 pt-6 pb-5 flex flex-col gap-4">
      <div className="rounded-[26px] bg-card p-4">
        <div className="flex items-end justify-between gap-3">
          <div>
            <div className="kicker text-muted text-[11px]">Others</div>
            <div className="text-[40px] font-black tracking-[-.04em] leading-none mt-1 tabular-nums whitespace-nowrap">${shown}</div>
          </div>
          <div className="text-right">
            <div className="kicker text-rec text-[11px]">Rusper</div>
            <div className="text-[40px] font-black tracking-[-.04em] leading-none mt-1 text-rec">$0</div>
          </div>
        </div>
      </div>
      <div className="px-1">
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
          <span>1 mo</span>
          <span className="text-ink">
            {months} {months === 1 ? "month" : "months"}
          </span>
          <span>3 yrs</span>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------ collection */

const APPS = ["slack", "gmail", "notion", "figma", "github", "linear", "google-docs", "google-sheets", "zoom", "google-meet"];

function AppMarks({ run }: { run: boolean }) {
  const rows = [APPS.slice(0, 5), APPS.slice(5)];
  return (
    <div className="absolute left-6 -right-8 bottom-6 flex flex-col gap-3">
      {rows.map((row, r) => (
        <div key={r} className="flex gap-3" style={{ marginLeft: r ? 34 : 0 }}>
          {row.map((b, i) => (
            <span
              key={b}
              className={`shrink-0 w-[68px] h-[68px] rounded-[22px] bg-white grid place-items-center shadow-[0_10px_24px_-16px_rgba(0,0,0,.45)] transition-transform duration-300 hover:-translate-y-1 hover:-rotate-6 ${
                run ? "anim-pop" : "opacity-0"
              }`}
              style={{ "--d": `${0.15 + (r * 5 + i) * 0.05}s`, transitionTimingFunction: "var(--spring)" } as React.CSSProperties}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/brands/${b}.svg`} alt={b.replace("-", " ")} className="w-9 h-9 object-contain" />
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

/* --------------------------------------------------------------- diagram */

function NoMiddleman({ run }: { run: boolean }) {
  return (
    <div className="mt-auto px-6 pb-12" style={{ paddingTop: 136 }}>
      {/* PC ——— Gemini: the line sits exactly on the circles' centres */}
      <div className="relative flex items-center">
        <Node label="Your PC" icon={<Laptop className="w-7 h-7" strokeWidth={2.4} />} />
        <div className="relative flex-1 h-[4px] -mx-1 rounded-full bg-line overflow-hidden">
          {run && (
            <span
              className="absolute top-0 h-full w-10 rounded-full bg-rec"
              style={{ animation: "packet 2.4s var(--ease) .6s 3 both" }}
            />
          )}
        </div>
        <Node label="Gemini" accent icon={<Cloud className="w-7 h-7" strokeWidth={2.4} />} />

        {/* The middleman: a dashed detour that ends on the line, never used */}
        <div className="absolute flex flex-col items-center" style={{ left: "50%", bottom: "50%", transform: "translateX(-50%)" }}>
          <span className="relative w-14 h-14 rounded-full border-[3px] border-dashed border-line grid place-items-center text-muted">
            <Server className="w-6 h-6" strokeWidth={2.2} />
            <span
              className={`absolute -right-1.5 -top-1.5 w-6 h-6 rounded-full bg-rec text-white grid place-items-center ${run ? "anim-pop" : "opacity-0"}`}
              style={{ "--d": "1.2s" } as React.CSSProperties}
            >
              <X className="w-3.5 h-3.5" strokeWidth={4} />
            </span>
          </span>
          <span className="mt-1 text-[12px] font-extrabold text-muted line-through decoration-2 decoration-rec">middleman</span>
          <span className="mt-1 h-6 border-l-[3px] border-dashed border-line" aria-hidden />
        </div>
      </div>
    </div>
  );
}

function Node({ label, icon, accent }: { label: string; icon: React.ReactNode; accent?: boolean }) {
  return (
    <div className="relative z-10 shrink-0">
      <span
        className={`w-[76px] h-[76px] rounded-full grid place-items-center ${accent ? "bg-ink text-bg" : "bg-card text-ink"}`}
        style={accent ? undefined : { boxShadow: "0 10px 24px -16px rgba(0,0,0,.4)" }}
      >
        {icon}
      </span>
      {/* label hangs below, so it never shifts the circle off the line */}
      <span className="absolute left-1/2 -translate-x-1/2 top-full mt-2 text-[13px] font-black whitespace-nowrap">{label}</span>
    </div>
  );
}

/* ---------------------------------------------------------- one second */

// Rusper's own end-to-end figure. No rival numbers: we haven't measured them.
const END_TO_END_MS = 1000;

function OneSecond({ autoRun }: { autoRun: boolean }) {
  const [run, setRun] = useState(0);
  const [started, setStarted] = useState(false);
  const [done, setDone] = useState(false);
  const [t, setT] = useState(0);
  const raf = useRef(0);

  const go = () => {
    cancelAnimationFrame(raf.current);
    setStarted(false);
    setDone(false);
    setT(0);
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        setStarted(true);
        setRun((r) => r + 1);
        const t0 = performance.now();
        const tick = (now: number) => {
          const el = Math.min(END_TO_END_MS, now - t0);
          setT(el);
          if (el < END_TO_END_MS) raf.current = requestAnimationFrame(tick);
          else setDone(true);
        };
        raf.current = requestAnimationFrame(tick);
      })
    );
  };

  useEffect(() => {
    if (!autoRun) return;
    const id = setTimeout(go, 500);
    return () => {
      clearTimeout(id);
      cancelAnimationFrame(raf.current);
    };
  }, [autoRun]);

  return (
    <div className="mt-auto px-6 pt-5 pb-6 flex flex-col gap-4">
      <div className="flex items-end justify-between gap-4">
        <div className="whitespace-nowrap font-black tracking-[-.04em] leading-none tabular-nums">
          <span className="text-[56px] sm:text-[64px]">{(t / 1000).toFixed(1)}</span>
          <span className="text-[26px] text-rec ml-1">s</span>
        </div>
        <span className={`tag ${done ? "tag-accent anim-pop" : ""}`}>{done ? "Text lands at your cursor" : started ? "Tidying…" : "Ready"}</span>
      </div>

      {/* One lane: let go -> text lands */}
      <div>
        <div className="relative h-12 rounded-full bg-card overflow-hidden">
          <div
            className="absolute inset-y-0 left-0 rounded-full bg-rec"
            style={{
              width: started ? "100%" : "0%",
              transition: started ? `width ${END_TO_END_MS}ms linear` : "none",
            }}
          />
          <div className="relative h-full flex items-center justify-between px-4 text-[14px] font-black">
            <span className={started ? "text-white" : "text-ink"}>Let go of the key</span>
            <span className={done ? "text-white" : "text-muted"}>Text lands</span>
          </div>
        </div>
        <div className="flex justify-between mt-2 px-1 text-[12px] font-extrabold text-muted tabular-nums">
          <span>0 s</span>
          <span>0.5 s</span>
          <span>~1 s</span>
        </div>
      </div>

      <button
        key={run > 0 ? "again" : "first"}
        onClick={go}
        className="press self-start h-11 px-5 rounded-full bg-ink text-bg inline-flex items-center gap-2 text-[14px] font-black"
      >
        {run > 0 ? <RotateCcw className="w-4 h-4" strokeWidth={3} /> : <Play className="w-4 h-4" strokeWidth={3} fill="currentColor" />}
        {run > 0 ? "Again" : "Time it"}
      </button>
    </div>
  );
}

/* --------------------------------------------------------------- section */

export function SectionWhat() {
  const [r1, v1] = useInView<HTMLDivElement>();
  const [r2, v2] = useInView<HTMLDivElement>();
  const [r3, v3] = useInView<HTMLDivElement>();
  const [r4, v4] = useInView<HTMLDivElement>();
  const [r5, v5] = useInView<HTMLDivElement>();
  const [r6, v6] = useInView<HTMLDivElement>();
  const [r7, v7] = useInView<HTMLDivElement>();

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
          sub="A tiny Windows app that turns talking into tidy text, wherever the cursor is."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Row 1: the hero + a number */}
          <Tile
            tileRef={r1}
            inView={v1}
            className="md:col-span-2 min-h-[400px] sm:min-h-[420px]"
            pictureMin={300}
            title="Highlight. Say it. Done."
            sub="Select text, say what to change, and it rewrites in place."
          >
            <SmartEdit run={v1} />
          </Tile>

          <Tile tileRef={r2} inView={v2} delay={0.1} title="Barely there." sub="Native Rust and Tauri, not Electron.">
            <BigStat
              run={v2}
              lead="Uses about"
              value={25}
              unit="MB"
              note={<span className="tag">Typical Electron app: ~350 MB</span>}
            />
          </Tile>

          {/* Row 2: component, collection, diagram */}
          <Tile tileRef={r3} inView={v3} title="Free. Like, actually." sub="Bring your own free Gemini key.">
            <Savings />
          </Tile>

          <Tile tileRef={r4} inView={v4} delay={0.1} pictureMin={190} title="Works everywhere you type." sub="If it has a cursor, it works.">
            <AppMarks run={v4} />
          </Tile>

          <Tile tileRef={r5} inView={v5} delay={0.2} title="No middleman." sub="Audio goes from your PC straight to Gemini.">
            <NoMiddleman run={v5} />
          </Tile>

          {/* Row 3: a number + the race */}
          <Tile
            tileRef={r6}
            inView={v6}
            className="md:col-span-2 lg:col-span-1"
            title="Talk, don't type."
            sub="Typing averages about 40 words a minute."
          >
            <BigStat
              run={v6}
              lead="Speak up to"
              value={200}
              unit="wpm"
              note={
                <div className="flex items-center gap-2">
                  <span className="h-3 rounded-full bg-rec" style={{ width: "100%", maxWidth: 200 }} />
                  <span className="h-3 rounded-full bg-line shrink-0" style={{ width: 40 }} />
                </div>
              }
            />
          </Tile>

          <Tile
            tileRef={r7}
            inView={v7}
            delay={0.1}
            className="md:col-span-2"
            title="About 1 second, end to end."
            sub="Gemini hears you while you talk, so only the tidy-up is left when you stop."
          >
            <OneSecond autoRun={v7} />
          </Tile>
        </div>
      </div>
    </section>
  );
}
