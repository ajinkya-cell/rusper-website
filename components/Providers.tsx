"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { THEMES, THEME_KEY, MODE_KEY, type Mode, type ThemeId } from "@/lib/themes";

/* --------------------------------------------------------------------------
   Toasts: inverted pills that spring up from the bottom, optional Undo.
   -------------------------------------------------------------------------- */

type Toast = {
  id: number;
  text: string;
  action?: { label: string; run: () => void };
  leaving?: boolean;
};

type ToastCtx = (text: string, action?: Toast["action"]) => void;
const ToastContext = createContext<ToastCtx>(() => {});
export const useToast = () => useContext(ToastContext);

/* --------------------------------------------------------------------------
   Theme + mode, applied with a ripple from the exact spot you clicked.
   -------------------------------------------------------------------------- */

type ThemeCtx = {
  theme: ThemeId;
  mode: Mode;
  isDark: boolean;
  setTheme: (id: ThemeId, origin?: { x: number; y: number }) => void;
  setMode: (m: Mode, origin?: { x: number; y: number }) => void;
  cycleTheme: () => void;
};
const ThemeContext = createContext<ThemeCtx | null>(null);
export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside <Providers>");
  return ctx;
}

function reducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function withRipple(apply: () => void, origin?: { x: number; y: number }) {
  type VTDoc = Document & {
    startViewTransition?: (cb: () => void) => { ready: Promise<void> };
  };
  const doc = document as VTDoc;
  if (!doc.startViewTransition || reducedMotion()) {
    apply();
    return;
  }
  const x = origin?.x ?? window.innerWidth / 2;
  const y = origin?.y ?? 0;
  const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
  const vt = doc.startViewTransition(apply);
  vt.ready.then(() => {
    document.documentElement.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
      { duration: 650, easing: "cubic-bezier(.22, 1, .36, 1)", pseudoElement: "::view-transition-new(root)" }
    );
  });
}

export function Providers({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeId>("rusper");
  const [mode, setModeState] = useState<Mode>("system");
  const [isDark, setIsDark] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const nextId = useRef(1);

  const toast = useCallback<ToastCtx>((text, action) => {
    const id = nextId.current++;
    setToasts((t) => [...t.slice(-2), { id, text, action }]);
    setTimeout(() => setToasts((t) => t.map((x) => (x.id === id ? { ...x, leaving: true } : x))), 3400);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3800);
  }, []);

  // Read what the no-flash script already applied.
  useEffect(() => {
    const t = (localStorage.getItem(THEME_KEY) as ThemeId) || "rusper";
    const m = (localStorage.getItem(MODE_KEY) as Mode) || "system";
    setThemeState(t);
    setModeState(m);
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  // Follow the system when mode is "system".
  useEffect(() => {
    if (mode !== "system") return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      document.documentElement.classList.toggle("dark", mq.matches);
      setIsDark(mq.matches);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [mode]);

  const setTheme = useCallback<ThemeCtx["setTheme"]>(
    (id, origin) => {
      withRipple(() => {
        const root = document.documentElement;
        if (id === "rusper") root.removeAttribute("data-theme");
        else root.setAttribute("data-theme", id);
        localStorage.setItem(THEME_KEY, id);
        setThemeState(id);
      }, origin);
      toast(`Theme: ${THEMES.find((t) => t.id === id)?.name}`);
    },
    [toast]
  );

  const setMode = useCallback<ThemeCtx["setMode"]>((m, origin) => {
    const dark = m === "dark" || (m === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
    withRipple(() => {
      document.documentElement.classList.toggle("dark", dark);
      localStorage.setItem(MODE_KEY, m);
      setModeState(m);
      setIsDark(dark);
    }, origin);
  }, []);

  const cycleTheme = useCallback(() => {
    const i = THEMES.findIndex((t) => t.id === theme);
    setTheme(THEMES[(i + 1) % THEMES.length].id, { x: window.innerWidth - 60, y: 40 });
  }, [theme, setTheme]);

  // Keyboard first: T cycles theme, D flips light/dark.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (el?.closest?.("input, textarea, select, [contenteditable=true]")) return;
      if (e.key === "t" || e.key === "T") cycleTheme();
      if (e.key === "d" || e.key === "D") setMode(isDark ? "light" : "dark", { x: window.innerWidth - 110, y: 40 });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cycleTheme, setMode, isDark]);

  return (
    <ThemeContext.Provider value={{ theme, mode, isDark, setTheme, setMode, cycleTheme }}>
      <ToastContext.Provider value={toast}>
        {children}
        <div
          aria-live="polite"
          className="fixed inset-x-0 bottom-6 z-[100] flex flex-col items-center gap-2 pointer-events-none px-4"
        >
          {toasts.map((t) => (
            <div
              key={t.id}
              role="status"
              className="pointer-events-auto flex items-center gap-3 h-12 pl-5 pr-2 rounded-full bg-ink text-bg text-[15px] font-extrabold shadow-[0_18px_40px_-16px_rgba(0,0,0,.5)]"
              style={{
                animation: t.leaving
                  ? "toast-out .35s var(--ease) forwards"
                  : "toast-in .45s var(--spring) both",
                paddingRight: t.action ? 6 : 20,
              }}
            >
              <span>{t.text}</span>
              {t.action && (
                <button
                  onClick={() => {
                    t.action?.run();
                    setToasts((all) => all.filter((x) => x.id !== t.id));
                  }}
                  className="press h-9 px-4 rounded-full bg-rec text-white text-sm font-black"
                >
                  {t.action.label}
                </button>
              )}
            </div>
          ))}
        </div>
      </ToastContext.Provider>
    </ThemeContext.Provider>
  );
}
