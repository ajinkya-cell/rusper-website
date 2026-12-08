"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Mic, MessageSquare, Code2, Mail, TerminalSquare, RotateCcw } from "lucide-react";
import { Waveform } from "@/components/ui";
import { useToast } from "@/components/Providers";

type Phase = "idle" | "listening" | "thinking" | "done";

const APPS = [
  {
    id: "slack",
    name: "Slack",
    Icon: MessageSquare,
    persona: "Casual chat",
    rant: "um so hey team just a heads up the uh deploy is gonna be like friday no wait thursday afternoon and can someone check the staging logs before that",
    out: "Hey team, heads up: the deploy is Thursday afternoon. Can someone check the staging logs before then?",
  },
  {
    id: "code",
    name: "VS Code",
    Icon: Code2,
    persona: "Developer",
    rant: "okay so make a function called get user by id that takes the user id and uh returns the user from the database or null if it's not there",
    out: "export async function getUserById(userId: string): Promise<User | null> {\n  return (await db.user.findUnique({ where: { id: userId } })) ?? null;\n}",
  },
  {
    id: "mail",
    name: "Gmail",
    Icon: Mail,
    persona: "Email polish",
    rant: "hey priya so um thanks for the call today I'll send the deck by monday actually make that tuesday and let me know if the pricing works for you",
    out: "Hi Priya,\n\nThanks for the call today. I'll send the deck over by Tuesday.\n\nLet me know if the pricing works for you.\n\nBest,\nSam",
  },
  {
    id: "term",
    name: "Terminal",
    Icon: TerminalSquare,
    persona: "Shell",
    rant: "uh show me all the docker containers including like the stopped ones",
    out: "docker ps -a",
  },
] as const;

type AppId = (typeof APPS)[number]["id"];

/* A tiny on-device tidy for the real-mic mode. The real app uses an LLM. */
function tidy(raw: string) {
  let s = " " + raw.toLowerCase().trim() + " ";
  s = s.replace(/\b(um+|uh+|erm|hmm|you know|i mean|kind of|sort of|basically|literally)\b/g, " ");
  s = s.replace(/\blike\b(?= (the|a|an|really|so|just|um|uh)\b)/g, " ");
  // "friday no wait thursday" -> "thursday"
  s = s.replace(/\b(\w+)\s+(no wait|no no|actually make that|actually|sorry)\s+(\w+)/g, "$3");
  s = s.replace(/\s+/g, " ").trim();
  s = s.replace(/\bi\b/g, "I").replace(/\bi'(m|ll|ve|d)\b/g, "I'$1");
  s = s.charAt(0).toUpperCase() + s.slice(1);
  if (s && !/[.!?]$/.test(s)) s += ".";
  return s;
}

type SR = {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start: () => void;
  stop: () => void;
  onresult: ((e: { resultIndex: number; results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
};

function getSR(): (new () => SR) | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as { SpeechRecognition?: new () => SR; webkitSpeechRecognition?: new () => SR };
  return w.SpeechRecognition || w.webkitSpeechRecognition || null;
}

/* A scribbled note with a curly arrow pointing at the button. */
function Nudge({ phase }: { phase: Phase }) {
  const line = {
    idle: "press me!",
    listening: "tap to stop",
    thinking: "tidying…",
    done: "again?",
  }[phase];
  return (
    <div className="flex flex-col items-end text-right select-none" aria-hidden>
      <span
        key={phase}
        className="anim-pop inline-block text-[19px] sm:text-[22px] font-black tracking-[-.02em] leading-none text-ink"
        style={{ transform: "rotate(-7deg)" }}
      >
        {line}
      </span>
      {phase === "idle" && (
        <span className="mt-1.5 text-[12px] font-extrabold text-muted -rotate-3 whitespace-nowrap">
          or hit <span className="kbd !h-5 !min-w-0 !px-1.5 !text-[10px]">Insert</span>
        </span>
      )}
      <svg width="58" height="34" viewBox="0 0 58 34" fill="none" className="anim-float mt-0.5 mr-[-6px] text-rec">
        <path d="M4 6 C 10 26, 30 30, 50 20" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M41 14 L51 19.5 L44 28" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

/* A little speedometer: idle at rest, a live timer while you talk,
   then the needle swings to how fast the text landed. */
function SpeedDial({ phase, ms }: { phase: Phase; ms: number | null }) {
  const [secs, setSecs] = useState(0);
  useEffect(() => {
    if (phase !== "listening") return;
    setSecs(0);
    const t0 = Date.now();
    const id = setInterval(() => setSecs(Math.floor((Date.now() - t0) / 1000)), 250);
    return () => clearInterval(id);
  }, [phase]);

  // Dial runs 0 to 2 s; "about 1 s" lands at the middle.
  const v = phase === "done" && ms ? Math.min(ms / 2000, 1) : phase === "thinking" ? 0.35 : 0;
  return (
    <div className="flex flex-col items-start select-none" aria-live="polite">
      <div className="relative w-[84px] sm:w-[96px]">
        <svg viewBox="0 0 100 58" className="w-full" aria-hidden>
          <path d="M12 50 A38 38 0 0 1 88 50" stroke="var(--card)" strokeWidth="11" strokeLinecap="round" fill="none" />
          <path
            d="M12 50 A38 38 0 0 1 88 50"
            stroke="var(--lime)"
            strokeWidth="11"
            strokeLinecap="round"
            fill="none"
            pathLength={1}
            strokeDasharray="0.5 1"
          />
          <path
            d="M12 50 A38 38 0 0 1 88 50"
            stroke="var(--rec)"
            strokeWidth="11"
            strokeLinecap="round"
            fill="none"
            pathLength={1}
            strokeDasharray="1"
            style={{ strokeDashoffset: 1 - v, transition: "stroke-dashoffset .9s var(--ease)" }}
          />
          <g
            style={{
              transform: `rotate(${-90 + 180 * v}deg)`,
              transformOrigin: "50px 50px",
              transition: "transform .9s var(--spring)",
            }}
          >
            <path d="M50 50 V22" stroke="var(--ink)" strokeWidth="5" strokeLinecap="round" />
          </g>
          <circle cx="50" cy="50" r="7" fill="var(--ink)" />
        </svg>
      </div>
      <div className="mt-1 pl-1 leading-none">
        {phase === "listening" ? (
          <span className="inline-flex items-center gap-1.5 text-[17px] font-black tabular-nums">
            <span className="w-2 h-2 rounded-full bg-rec anim-blink" />
            0:{String(secs).padStart(2, "0")}
          </span>
        ) : phase === "done" && ms ? (
          <span key={ms} className="anim-pop inline-block text-[17px] font-black tabular-nums">
            ~1
            <span className="text-[12px] text-muted font-extrabold"> s</span>
          </span>
        ) : (
          <span className="text-[13px] font-extrabold text-muted">{phase === "thinking" ? "typing…" : "speed"}</span>
        )}
      </div>
    </div>
  );
}

export function RecordDemo() {
  const toast = useToast();
  const [app, setApp] = useState<AppId>("slack");
  const [phase, setPhase] = useState<Phase>("idle");
  const [words, setWords] = useState<string[]>([]);
  const [interim, setInterim] = useState("");
  const [output, setOutput] = useState<string | null>(null);
  const [ms, setMs] = useState<number | null>(null);
  const [useMic, setUseMic] = useState(false);
  const [micOk, setMicOk] = useState(false);
  const [sheetShake, setSheetShake] = useState(false);

  const level = useRef(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const raf = useRef(0);
  const stream = useRef<MediaStream | null>(null);
  const audioCtx = useRef<AudioContext | null>(null);
  const rec = useRef<SR | null>(null);
  const finalText = useRef("");
  const phaseRef = useRef<Phase>("idle");
  phaseRef.current = phase;

  const current = APPS.find((a) => a.id === app)!;

  useEffect(() => setMicOk(!!getSR() && !!navigator.mediaDevices?.getUserMedia), []);

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    cancelAnimationFrame(raf.current);
  };

  const stopMic = useCallback(() => {
    stream.current?.getTracks().forEach((t) => t.stop());
    stream.current = null;
    audioCtx.current?.close().catch(() => {});
    audioCtx.current = null;
    try {
      rec.current?.stop();
    } catch {}
  }, []);

  useEffect(() => () => {
    clearTimers();
    stopMic();
  }, [stopMic]);

  const finish = useCallback(
    (text: string) => {
      setPhase("thinking");
      level.current = 0;
      timers.current.push(
        setTimeout(() => {
          setOutput(text);
          // Rusper's real figure: about 1 second, end to end.
          setMs(1000);
          setPhase("done");
        }, 750)
      );
    },
    []
  );

  /* Scripted run: the messy rant types itself out, then gets tidied. */
  const runScripted = useCallback(() => {
    const ws = current.rant.split(" ");
    setWords([]);
    setOutput(null);
    setPhase("listening");
    let t = 0;
    const animLevel = () => {
      t += 1;
      level.current = 0.45 + 0.4 * Math.abs(Math.sin(t / 7)) * (0.6 + 0.4 * Math.random());
      raf.current = requestAnimationFrame(animLevel);
    };
    raf.current = requestAnimationFrame(animLevel);
    ws.forEach((w, i) => {
      timers.current.push(setTimeout(() => setWords((p) => [...p, w]), 260 + i * 115));
    });
    timers.current.push(
      setTimeout(() => {
        cancelAnimationFrame(raf.current);
        finish(current.out);
      }, 260 + ws.length * 115 + 500)
    );
  }, [current, finish]);

  /* Real run: your actual voice, live words via the browser's speech engine. */
  const runMic = useCallback(async () => {
    const SRClass = getSR();
    if (!SRClass) return runScripted();
    try {
      const s = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.current = s;
      const ctx = new AudioContext();
      audioCtx.current = ctx;
      const an = ctx.createAnalyser();
      an.fftSize = 512;
      ctx.createMediaStreamSource(s).connect(an);
      const buf = new Uint8Array(an.fftSize);
      const loop = () => {
        an.getByteTimeDomainData(buf);
        let sum = 0;
        for (const v of buf) sum += ((v - 128) / 128) ** 2;
        const rms = Math.sqrt(sum / buf.length);
        level.current = level.current * 0.6 + Math.min(1, rms * 5) * 0.4;
        raf.current = requestAnimationFrame(loop);
      };
      loop();
    } catch {
      toast("Microphone blocked. Allow mic access and try again.");
      setUseMic(false);
      return;
    }
    finalText.current = "";
    setWords([]);
    setInterim("");
    setOutput(null);
    setPhase("listening");
    const r = new SRClass();
    rec.current = r;
    r.continuous = true;
    r.interimResults = true;
    r.lang = "en-US";
    r.onresult = (e) => {
      let fin = "";
      let mid = "";
      for (let i = 0; i < e.results.length; i++) {
        const res = e.results[i];
        if (res.isFinal) fin += res[0].transcript + " ";
        else mid += res[0].transcript;
      }
      finalText.current = fin;
      setWords(fin.trim() ? fin.trim().split(/\s+/) : []);
      setInterim(mid);
    };
    r.onerror = (e) => {
      if (e.error === "not-allowed") toast("Microphone blocked. Allow mic access and try again.");
    };
    r.start();
  }, [runScripted, toast]);

  const stopListening = useCallback(() => {
    if (!useMic) return;
    cancelAnimationFrame(raf.current);
    const raw = (finalText.current + " " + interim).trim();
    stopMic();
    setInterim("");
    if (raw.split(/\s+/).length < 2) {
      setPhase("idle");
      setWords([]);
      setSheetShake(true);
      setTimeout(() => setSheetShake(false), 500);
      toast("That was quick — hold on a bit longer.");
      return;
    }
    finish(tidy(raw));
  }, [useMic, interim, stopMic, finish, toast]);

  const press = useCallback(() => {
    const p = phaseRef.current;
    if (p === "thinking") return;
    if (p === "listening") {
      if (useMic) stopListening();
      else {
        clearTimers();
        finish(current.out);
      }
      return;
    }
    clearTimers();
    if (useMic) runMic();
    else runScripted();
  }, [useMic, stopListening, runMic, runScripted, finish, current]);

  // Keyboard first: Insert is Rusper's real hotkey.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Insert") return;
      e.preventDefault();
      press();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [press]);

  const pickApp = (id: AppId) => {
    clearTimers();
    stopMic();
    setApp(id);
    setPhase("idle");
    setWords([]);
    setOutput(null);
  };

  const listening = phase === "listening";
  const thinking = phase === "thinking";

  return (
    <div className="relative w-full max-w-[520px] mx-auto">
      {/* The tray */}
      <div className="relative rounded-[34px] lg:rounded-[38px] bg-panel p-3 sm:p-4">
        {/* App chips */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-3 -mx-1 px-1" role="tablist" aria-label="Pick an app to dictate into">
          {APPS.map((a) => (
            <button
              key={a.id}
              role="tab"
              aria-selected={app === a.id}
              onClick={() => pickApp(a.id)}
              className="chip"
            >
              <a.Icon className="w-4 h-4" strokeWidth={2.6} />
              {a.name}
            </button>
          ))}
        </div>

        {/* The app window (paper on the tray) */}
        <div className="relative rounded-[26px] bg-card p-4 sm:p-5 min-h-[248px] overflow-hidden">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-full bg-panel grid place-items-center">
                <current.Icon className="w-[18px] h-[18px] text-ink" strokeWidth={2.6} />
              </span>
              <div className="leading-tight">
                <div className="text-[15px] font-black">{current.name}</div>
                <div className="text-[12px] text-muted font-extrabold">
                  {app === "slack" && "#launch"}
                  {app === "code" && "users.ts"}
                  {app === "mail" && "Re: today's call"}
                  {app === "term" && "PowerShell"}
                </div>
              </div>
            </div>
            <span className="tag">{current.persona}</span>
          </div>

          {/* Existing context in the app */}
          <div className="space-y-3">
            {app === "slack" && (
              <div className="flex gap-2.5">
                <span className="w-8 h-8 rounded-full bg-lime text-lime-ink grid place-items-center text-xs font-black shrink-0">M</span>
                <div>
                  <div className="text-[13px] font-black">Maya</div>
                  <div className="text-[15px] text-ink-2">when are we shipping? 👀</div>
                </div>
              </div>
            )}
            {app === "code" && (
              <pre className="font-mono text-[13px] text-muted leading-relaxed">{`import { db, type User } from "./db";`}</pre>
            )}
            {app === "mail" && (
              <div className="text-[14px] text-muted font-extrabold">To: priya@studio.co</div>
            )}
            {app === "term" && (
              <pre className="font-mono text-[13px] text-muted">PS C:\dev\api&gt;</pre>
            )}

            {/* Where the text lands */}
            {output ? (
              <div className="anim-pop">
                <div className="anim-glow rounded-[20px] bg-panel p-3.5">
                  {app === "code" || app === "term" ? (
                    <pre className="font-mono text-[13px] leading-relaxed text-ink whitespace-pre-wrap break-words">
                      {app === "term" ? <span className="text-muted">PS C:\dev\api&gt; </span> : null}
                      {output}
                    </pre>
                  ) : (
                    <p className="text-[16px] leading-[1.45] text-ink whitespace-pre-line">{output}</p>
                  )}
                </div>
                <div className="mt-2.5 flex items-center gap-2 flex-wrap">
                  <span className="tag tag-accent">⚡ About 1 s, end to end</span>
                  <span className="tag">{words.length} words in → {output.split(/\s+/).length} out</span>
                  <button
                    onClick={() => pickApp(app)}
                    className="press tag hover:text-ink"
                    aria-label="Reset demo"
                  >
                    <RotateCcw className="w-3.5 h-3.5" strokeWidth={3} /> Again
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-1 h-7 text-muted text-[15px]">
                <span className="inline-block w-[3px] h-5 rounded-full bg-rec anim-blink" />
                <span className="ml-1">{phase === "idle" ? "Your cursor is here. Say something." : ""}</span>
              </div>
            )}
          </div>

          {/* Listening sheet */}
          {(listening || thinking) && (
            <div
              className={`absolute inset-x-2 bottom-2 rounded-[28px] bg-wave p-4 sm:p-5 anim-sheet ${sheetShake ? "anim-shake" : ""}`}
              aria-live="polite"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="kicker text-white/60">{thinking ? "Got it — tidying…" : "Listening…"}</span>
                <span className="kicker text-rec">{current.persona}</span>
              </div>
              <p className="text-[16px] leading-[1.4] font-extrabold min-h-[46px] max-h-[92px] overflow-hidden">
                {words.map((w, i) => (
                  <span key={i} className={i === words.length - 1 && !useMic ? "text-white/45" : "text-white"}>
                    {w}{" "}
                  </span>
                ))}
                {interim && <span className="text-white/45">{interim} </span>}
                {listening && <span className="inline-block w-[3px] h-[18px] align-[-3px] rounded-full bg-rec anim-blink" />}
              </p>
              <Waveform level={level} active={listening} height={40} />
            </div>
          )}
        </div>

        {/* The dock: a scribbled nudge, the button, a little speed dial */}
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-3 pt-5 px-1">
          <Nudge phase={phase} />

          <div className="relative grid place-items-center">
            {listening && (
              <>
                <span className="absolute inset-0 rounded-full bg-rec" style={{ animation: "ripple 1.6s var(--ease) infinite" }} />
                <span className="absolute inset-0 rounded-full bg-rec" style={{ animation: "ripple 1.6s var(--ease) .8s infinite" }} />
              </>
            )}
            <button
              onClick={press}
              aria-label={listening ? "Stop recording" : thinking ? "Working" : "Start recording"}
              className="press press-round relative w-[72px] h-[72px] sm:w-[84px] sm:h-[84px] rounded-full bg-rec grid place-items-center"
              style={{ animation: phase === "idle" || phase === "done" ? "breathe 3s ease-in-out infinite" : undefined, boxShadow: "0 12px 30px -10px var(--rec)" }}
            >
              {thinking ? (
                <span className="w-8 h-8 rounded-full border-[4px] border-white/30 border-t-white anim-spin" />
              ) : (
                <span
                  className="bg-white transition-all duration-300"
                  style={{
                    width: listening ? 26 : 30,
                    height: listening ? 26 : 30,
                    borderRadius: listening ? 8 : 99,
                    transitionTimingFunction: "var(--spring)",
                  }}
                />
              )}
            </button>
          </div>

          <SpeedDial phase={phase} ms={ms} />
        </div>

        {micOk && (
          <div className="flex justify-center pt-4 pb-1">
            <button
              onClick={() => {
                pickApp(app);
                setUseMic((v) => !v);
                toast(useMic ? "Back to the demo voice" : "Mic on. Ramble away.");
              }}
              aria-pressed={useMic}
              className={`press inline-flex items-center gap-1.5 h-9 px-4 rounded-full text-[13px] font-extrabold ${useMic ? "bg-ink text-bg" : "bg-card text-ink"}`}
            >
              <Mic className="w-3.5 h-3.5" strokeWidth={3} />
              {useMic ? "Using your mic" : "Try your own voice"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
