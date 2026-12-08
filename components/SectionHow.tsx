"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ExternalLink, Share2, Play } from "lucide-react";
import { Reveal, SectionHead, Tick, Waveform } from "@/components/ui";
import { useToast } from "@/components/Providers";

const DEMO_YOUTUBE_ID = "JMUou0KCJAM";

const STEPS = [
  { title: "Press Insert", body: "In any app, any text box. Rusper remembers which window you were in." },
  { title: "Just talk", body: "200+ words a minute, pauses and all. Audio streams live to Google Gemini as you speak." },
  { title: "It lands", body: "Tidied for the app you're in — code, shell, email, chat — right at your cursor." },
];

const MODES = [
  { id: "ptt", name: "Push-to-talk", body: "Hold the key, talk, let go. Text pastes itself the moment you release." },
  { id: "review", name: "Review first", body: "Tap once. A little card shows the text — copy, redo with R, or send with Enter." },
  { id: "toggle", name: "Tap to toggle", body: "Tap to start, tap again to stop. Great for long rants." },
];

const TYPED = "Hey, can we move standup to 10?";

export function SectionHow() {
  const toast = useToast();
  const [step, setStep] = useState(0); // 0 idle, 1..3 progress
  const [typed, setTyped] = useState("");
  const [keyDown, setKeyDown] = useState(false);
  const [mode, setMode] = useState("ptt");
  const [playing, setPlaying] = useState(false);
  const level = useRef(0.7);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const run = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setTyped("");
    setStep(1);
    setKeyDown(true);
    timers.current.push(setTimeout(() => setKeyDown(false), 180));
    timers.current.push(setTimeout(() => setStep(2), 600));
    timers.current.push(setTimeout(() => setStep(3), 2200));
    TYPED.split("").forEach((_, i) =>
      timers.current.push(setTimeout(() => setTyped(TYPED.slice(0, i + 1)), 2300 + i * 28))
    );
  }, []);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const share = async () => {
    try {
      await navigator.clipboard.writeText(`https://www.youtube.com/watch?v=${DEMO_YOUTUBE_ID}`);
      toast("Link copied. Go spread the word.");
    } catch {
      toast("Couldn't copy. Try the YouTube button instead.");
    }
  };

  return (
    <section id="how" className="relative px-4 sm:px-6 py-16 sm:py-24 scroll-mt-24">
      <div className="max-w-6xl mx-auto">
        <SectionHead kicker="How it works" title="Press. Talk. Done." sub="Three steps, about one second. Smash the key to see it." />

        <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-4 items-stretch">
          {/* The big key */}
          <Reveal className="rounded-[34px] bg-panel p-6 flex flex-col items-center justify-center gap-5 min-h-[300px]">
            <button
              onClick={run}
              onPointerDown={() => setKeyDown(true)}
              onPointerUp={() => setKeyDown(false)}
              onPointerLeave={() => setKeyDown(false)}
              aria-label="Press the Insert key"
              className="relative w-[200px] h-[150px] rounded-[34px] bg-card grid place-items-center"
              style={{
                boxShadow: keyDown
                  ? "inset 0 -2px 0 var(--line), 0 2px 0 var(--line)"
                  : "inset 0 -8px 0 var(--line), 0 18px 30px -20px rgba(0,0,0,.5)",
                transform: keyDown ? "translateY(6px) scale(.98)" : "none",
                transition: "transform .2s var(--spring), box-shadow .2s var(--spring)",
              }}
            >
              <span className="text-[34px] font-black tracking-[-.03em]">Insert</span>
              <span
                className={`absolute top-4 right-4 w-3 h-3 rounded-full ${step > 0 && step < 3 ? "bg-rec anim-blink" : "bg-line"}`}
              />
            </button>
            <p className="text-[14px] font-extrabold text-muted text-center">
              {step === 0 ? "Go on. Press it." : step === 3 ? "Again? Press it again." : "Listening…"}
            </p>
          </Reveal>

          {/* The three steps */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {STEPS.map((s, i) => {
              const n = i + 1;
              const on = step >= n;
              const now = step === n;
              return (
                <Reveal
                  key={s.title}
                  delay={i * 0.08}
                  className={`rounded-[34px] p-5 flex flex-col transition-colors duration-500 ${on ? "bg-card" : "bg-panel"} ${
                    now ? "ring-4 ring-rec/35" : "ring-0 ring-transparent"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`w-11 h-11 rounded-full grid place-items-center text-[15px] font-black transition-colors duration-300 ${
                        on ? "bg-rec text-white" : "bg-card text-muted"
                      }`}
                    >
                      {step > n ? <Tick size={16} /> : `0${n}`}
                    </span>
                    {now && <span className="kicker text-rec text-[11px] anim-pop">now</span>}
                  </div>
                  <h3 className="mt-5 text-[24px] font-black tracking-[-.02em]">{s.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-[1.45] text-ink-2">{s.body}</p>

                  <div className="mt-auto pt-5 min-h-[86px] flex items-end">
                    {n === 1 && (
                      <div className="flex gap-1.5">
                        {["Ins", "Home", "PgUp"].map((k) => (
                          <span key={k} className={`kbd !h-9 !px-3 ${k === "Ins" && on ? "!bg-rec !text-white !shadow-none" : ""}`}>
                            {k}
                          </span>
                        ))}
                      </div>
                    )}
                    {n === 2 && (
                      <div className="w-full rounded-[20px] bg-wave px-3 py-2">
                        <Waveform level={level} active={step === 2} bars={22} height={34} />
                      </div>
                    )}
                    {n === 3 && (
                      <div className="w-full rounded-[18px] bg-panel px-3.5 py-3 text-[15px] font-extrabold min-h-[48px]">
                        {typed}
                        <span className="inline-block w-[3px] h-[16px] align-[-2px] ml-0.5 rounded-full bg-rec anim-blink" />
                      </div>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Modes */}
        <Reveal className="mt-4 rounded-[34px] bg-panel p-4 sm:p-5 flex flex-col md:flex-row md:items-center gap-4">
          <div className="seg self-start shrink-0 max-w-full overflow-x-auto no-scrollbar">
            {MODES.map((m) => (
              <button key={m.id} aria-pressed={mode === m.id} onClick={() => setMode(m.id)}>
                {m.name}
              </button>
            ))}
          </div>
          <p key={mode} className="anim-pop text-[16px] text-ink-2 px-1">
            {MODES.find((m) => m.id === mode)?.body}
          </p>
        </Reveal>

        {/* The demo video */}
        <Reveal className="mt-16 sm:mt-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
            <h3 className="text-[32px] font-black tracking-[-.03em] leading-none">See it for real</h3>
            <div className="flex gap-2">
              <button onClick={share} className="press inline-flex items-center gap-2 h-11 px-4 rounded-full bg-panel text-[14px] font-extrabold">
                <Share2 className="w-4 h-4" strokeWidth={2.8} /> Share
              </button>
              <a
                href={`https://www.youtube.com/watch?v=${DEMO_YOUTUBE_ID}`}
                target="_blank"
                rel="noopener noreferrer"
                className="press inline-flex items-center gap-2 h-11 px-4 rounded-full bg-panel text-[14px] font-extrabold"
              >
                YouTube <ExternalLink className="w-4 h-4" strokeWidth={2.8} />
              </a>
            </div>
          </div>
          <div className="rounded-[34px] lg:rounded-[40px] bg-panel p-2.5 sm:p-3">
            <div className="relative aspect-video rounded-[26px] lg:rounded-[30px] overflow-hidden bg-wave">
              {playing ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${DEMO_YOUTUBE_ID}?rel=0&modestbranding=1&autoplay=1`}
                  title="Rusper demo"
                  className="absolute inset-0 w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              ) : (
                <button onClick={() => setPlaying(true)} className="group absolute inset-0 w-full h-full" aria-label="Play the demo video">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`https://i.ytimg.com/vi/${DEMO_YOUTUBE_ID}/maxresdefault.jpg`}
                    alt=""
                    className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:opacity-85 transition-opacity duration-500"
                  />
                  <span className="absolute inset-0 grid place-items-center">
                    <span
                      className="w-[84px] h-[84px] rounded-full bg-rec grid place-items-center transition-transform duration-300 group-hover:scale-110 group-active:scale-90"
                      style={{ animation: "breathe 3s ease-in-out infinite", transitionTimingFunction: "var(--spring)" }}
                    >
                      <Play className="w-8 h-8 text-white translate-x-0.5" fill="currentColor" />
                    </span>
                  </span>
                </button>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
