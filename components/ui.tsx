"use client";

import React, { useEffect, useRef, useState } from "react";
import { RusperMark } from "@/components/RusperMark";

/** The R mark tile + `rusper.` in Pally. */
export function Wordmark({ size = 26, onAccent = false }: { size?: number; onAccent?: boolean }) {
  return (
    <span className="group/mark inline-flex items-center gap-2 select-none" style={{ fontSize: size }}>
      <RusperMark
        size={Math.round(size * 1.3)}
        tile={onAccent ? "#fff" : "var(--rec)"}
        color={onAccent ? "var(--rec)" : "#fff"}
        dot={onAccent ? "#18171b" : "var(--lime)"}
        className="shrink-0 transition-transform duration-300 group-hover/mark:-rotate-6 group-hover/mark:scale-105"
      />
      <span className="font-brand leading-none tracking-[-.02em]" style={{ color: onAccent ? "#fff" : "var(--ink)" }}>
        rusper<span style={{ color: onAccent ? "var(--lime)" : "var(--rec)" }}>.</span>
      </span>
    </span>
  );
}

/** Rises into view once, when scrolled to. */
export function Reveal({
  children,
  className = "",
  delay = 0,
  as: Tag = "div",
  ...rest
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: React.ElementType;
} & React.HTMLAttributes<HTMLElement>) {
  const ref = useRef<HTMLElement>(null);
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
      { rootMargin: "0px 0px -10% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag
      ref={ref}
      className={`reveal ${inView ? "is-in" : ""} ${className}`}
      style={{ "--d": `${delay}s` } as React.CSSProperties}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Section heading: accent kicker, big chunky title, friendly sub line. */
export function SectionHead({
  kicker,
  title,
  sub,
  center = false,
}: {
  kicker: string;
  title: React.ReactNode;
  sub?: React.ReactNode;
  center?: boolean;
}) {
  return (
    <Reveal className={`mb-10 sm:mb-12 ${center ? "text-center mx-auto" : ""} max-w-2xl`}>
      <span className="kicker inline-flex items-center gap-2 h-8 px-3.5 rounded-full bg-rec-soft text-rec">{kicker}</span>
      <h2 className="mt-4 text-[38px] sm:text-[52px] font-black tracking-[-.04em] leading-[1] text-ink">{title}</h2>
      {sub && <p className="mt-4 text-[17px] sm:text-lg text-ink-2 leading-[1.45]">{sub}</p>}
    </Reveal>
  );
}

/** Tick mark used inside check rings. */
export function Tick({ size = 14, color = "#fff" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" aria-hidden>
      <path
        d="M2.5 7.4 5.6 10.3 11.5 3.8"
        stroke={color}
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="20"
      />
    </svg>
  );
}

/** Progress ring with an eased fill. */
export function ProgressRing({ value, size = 84, stroke = 9, label }: { value: number; size?: number; stroke?: number; label?: React.ReactNode }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} stroke="var(--panel)" strokeWidth={stroke} fill="none" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke="var(--rec)"
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - Math.min(1, Math.max(0, value)))}
          style={{ transition: "stroke-dashoffset .9s var(--ease)" }}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-ink font-black">{label}</div>
    </div>
  );
}

/** 36 rounded bars that follow a level (0–1), with a gentle sine wobble. */
export function Waveform({
  level,
  active,
  bars = 36,
  color = "var(--rec)",
  height = 56,
}: {
  level: React.MutableRefObject<number>;
  active: boolean;
  bars?: number;
  color?: string;
  height?: number;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    let t = 0;
    const els = Array.from(wrap.current?.children ?? []) as HTMLElement[];
    const loop = () => {
      t += 0.06;
      const lv = active ? level.current : 0;
      els.forEach((el, i) => {
        const centre = 1 - Math.abs(i - bars / 2) / (bars / 2);
        const wob = (Math.sin(t * 2 + i * 0.55) + 1) / 2;
        const wob2 = (Math.sin(t * 3.3 + i * 1.7) + 1) / 2;
        const h = active ? 0.12 + lv * (0.35 + 0.65 * centre) * (0.45 + 0.55 * wob * wob2) : 0.08 + 0.04 * wob;
        el.style.transform = `scaleY(${Math.min(1, h)})`;
      });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [active, bars, level]);
  return (
    <div ref={wrap} className="flex items-center justify-center gap-[4px]" style={{ height }} aria-hidden>
      {Array.from({ length: bars }).map((_, i) => (
        <span
          key={i}
          className="block w-[5px] rounded-full"
          style={{ height, background: color, transform: "scaleY(.1)", transition: "transform .08s linear" }}
        />
      ))}
    </div>
  );
}
