"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Github, Download, Menu, X, Sun, Moon, Monitor } from "lucide-react";
import { Wordmark } from "@/components/ui";
import { useTheme } from "@/components/Providers";
import { THEMES, type Mode } from "@/lib/themes";

const LINKS = [
  { href: "/#what", label: "What" },
  { href: "/#try", label: "Try it" },
  { href: "/#how", label: "How" },
  { href: "/#why", label: "Why" },
  { href: "/faqs", label: "FAQs" },
  { href: "/read", label: "Read" },
  { href: "/report", label: "Report" },
];

function ThemePicker({ onClose }: { onClose: () => void }) {
  const { theme, mode, setTheme, setMode } = useTheme();
  const modes: { id: Mode; label: string; Icon: typeof Sun }[] = [
    { id: "light", label: "Light", Icon: Sun },
    { id: "dark", label: "Dark", Icon: Moon },
    { id: "system", label: "Auto", Icon: Monitor },
  ];
  return (
    <div
      role="dialog"
      aria-label="Pick your vibe"
      className="anim-sheet absolute right-0 top-[calc(100%+12px)] w-[300px] rounded-[30px] bg-card p-5 shadow-[0_24px_60px_-20px_rgba(0,0,0,.45)] z-50"
    >
      <div className="flex items-center justify-between mb-4">
        <span className="text-xl font-black tracking-[-.02em]">Pick your vibe</span>
        <button onClick={onClose} aria-label="Close" className="press press-round w-9 h-9 rounded-full bg-panel grid place-items-center">
          <X className="w-4 h-4" strokeWidth={3} />
        </button>
      </div>
      <div className="grid grid-cols-1 gap-2">
        {THEMES.map((t, i) => (
          <button
            key={t.id}
            onClick={(e) => setTheme(t.id, { x: e.clientX, y: e.clientY })}
            className={`press anim-pop flex items-center gap-3 h-14 px-3 rounded-[20px] text-left ${
              theme === t.id ? "bg-ink text-bg" : "bg-panel text-ink"
            }`}
            style={{ "--d": `${i * 0.04}s` } as React.CSSProperties}
          >
            <span
              className="w-8 h-8 rounded-full shrink-0 ring-2 ring-white/40"
              style={{ background: `conic-gradient(${t.rec} 0 50%, ${t.pop} 0 100%)` }}
            />
            <span className="text-[15px] font-extrabold">{t.name}</span>
          </button>
        ))}
      </div>
      <div className="seg w-full mt-4">
        {modes.map(({ id, label, Icon }) => (
          <button
            key={id}
            aria-pressed={mode === id}
            onClick={(e) => setMode(id, { x: e.clientX, y: e.clientY })}
            className="flex-1 inline-flex items-center justify-center gap-1.5"
          >
            <Icon className="w-4 h-4" strokeWidth={2.6} />
            {label}
          </button>
        ))}
      </div>
      <p className="mt-3 text-[13px] text-muted text-center font-bold">
        Tip: press <span className="kbd">T</span> for theme, <span className="kbd">D</span> for dark
      </p>
    </div>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [picker, setPicker] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pickerRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!picker) return;
    const onDown = (e: MouseEvent) => {
      if (!pickerRef.current?.contains(e.target as Node)) setPicker(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPicker(false);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [picker]);

  return (
    <header className="sticky top-0 z-50 px-3 sm:px-6 pt-3">
      <div
        className={`max-w-6xl mx-auto h-[68px] pl-5 pr-2.5 rounded-full flex items-center justify-between transition-all duration-500 ${
          scrolled
            ? "bg-card/85 backdrop-blur-xl shadow-[0_16px_40px_-24px_rgba(0,0,0,.45)]"
            : "bg-transparent"
        }`}
        style={{ transitionTimingFunction: "var(--ease)" }}
      >
        <Link href="/" className="press" aria-label="Rusper home">
          <Wordmark size={26} />
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {LINKS.map((l) => {
            const active = pathname !== "/" && l.href === pathname;
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`press h-10 px-4 rounded-full inline-flex items-center text-[15px] font-extrabold ${
                  active ? "bg-ink text-bg" : "text-ink-2 hover:text-ink hover:bg-panel"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <div ref={pickerRef} className="relative">
            <button
              onClick={() => setPicker((v) => !v)}
              aria-label="Change theme"
              aria-expanded={picker}
              className="group press press-round w-[52px] h-[52px] rounded-full bg-panel grid place-items-center"
            >
              <span
                className="w-6 h-6 rounded-full transition-transform duration-500 group-hover:rotate-180"
                style={{
                  background: "conic-gradient(var(--rec) 0 50%, var(--lime) 0 100%)",
                  transitionTimingFunction: "var(--spring)",
                }}
              />
            </button>
            {picker && <ThemePicker onClose={() => setPicker(false)} />}
          </div>

          <a
            href="https://github.com/ajinkya-cell/rusper"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Rusper on GitHub"
            className="press press-round hidden sm:grid w-[52px] h-[52px] rounded-full bg-panel place-items-center text-ink"
          >
            <Github className="w-5 h-5" strokeWidth={2.4} />
          </a>

          <a
            href="https://github.com/ajinkya-cell/rusper/releases"
            target="_blank"
            rel="noopener noreferrer"
            className="press hidden sm:inline-flex h-[52px] px-5 rounded-full bg-ink text-bg items-center gap-2 text-[15px] font-black"
          >
            <Download className="w-4 h-4" strokeWidth={3} />
            Get it free
          </a>

          <button
            onClick={() => setOpen((v) => !v)}
            className="press press-round lg:hidden w-[52px] h-[52px] rounded-full bg-panel grid place-items-center"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            <span className="transition-transform duration-300" style={{ transform: open ? "rotate(90deg)" : "none", transitionTimingFunction: "var(--spring)" }}>
              {open ? <X className="w-5 h-5" strokeWidth={3} /> : <Menu className="w-5 h-5" strokeWidth={3} />}
            </span>
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden anim-sheet max-w-6xl mx-auto mt-2 p-3 rounded-[34px] bg-card shadow-[0_24px_60px_-24px_rgba(0,0,0,.45)]">
          <div className="grid grid-cols-2 gap-2">
            {LINKS.map((l, i) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="press anim-pop h-14 px-5 rounded-full bg-panel inline-flex items-center text-[17px] font-extrabold"
                style={{ "--d": `${i * 0.03}s` } as React.CSSProperties}
              >
                {l.label}
              </Link>
            ))}
          </div>
          <a
            href="https://github.com/ajinkya-cell/rusper/releases"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary w-full mt-2"
          >
            <Download className="w-5 h-5" strokeWidth={3} /> Download for Windows
          </a>
        </div>
      )}
    </header>
  );
}
