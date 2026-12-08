"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  AlertCircle,
  Copy,
  Check,
  Send,
  Loader2,
  Sparkles,
} from "lucide-react";

const CATEGORIES = [
  { id: "audio", label: "Audio & Microphone", icon: "🎙️" },
  { id: "inference", label: "Inference & Gemini API", icon: "⚡" },
  { id: "hotkey", label: "Hotkeys & Windows Injection", icon: "⌨️" },
  { id: "smart-edit", label: "Voice Smart Editing", icon: "✂️" },
  { id: "prompts", label: "Prompt Personas & LLM", icon: "🧠" },
  { id: "ui", label: "HUD Pill & Desktop UI", icon: "🖥️" },
  { id: "feature", label: "Feature Request", icon: "💡" },
];

const SEVERITY_LEVELS = [
  { id: "low", label: "Low", desc: "Cosmetic / Minor" },
  { id: "medium", label: "Medium", desc: "Intermittent / Has workaround" },
  { id: "high", label: "High", desc: "Feature broken" },
  { id: "critical", label: "Critical", desc: "App crash / Unusable" },
];

function Label({ children, req }: { children: React.ReactNode; req?: boolean }) {
  return (
    <span className="block text-[14px] font-extrabold text-ink-2 mb-2 px-1">
      {children} {req && <span className="text-rec">*</span>}
    </span>
  );
}

function Group({ n, title, sub, children }: { n: number; title: string; sub?: string; children: React.ReactNode }) {
  return (
    <section className="rounded-[34px] bg-panel p-4 sm:p-6 anim-rise" style={{ animationDelay: `${n * 0.04}s` }}>
      <div className="flex items-center gap-3 mb-5">
        <span className="w-10 h-10 rounded-full bg-card grid place-items-center text-[15px] font-black text-rec">{n}</span>
        <div>
          <h2 className="text-[22px] font-black tracking-[-.02em] leading-tight">{title}</h2>
          {sub && <p className="text-[13px] font-extrabold text-muted">{sub}</p>}
        </div>
      </div>
      <div className="space-y-5">{children}</div>
    </section>
  );
}

export default function ReportPage() {
  const [formData, setFormData] = useState({
    title: "",
    category: "audio",
    severity: "medium",
    osVersion: "Windows 11 24H2",
    rusperVersion: "v0.1.0",
    targetApp: "",
    contact: "",
    stepsToReproduce: "",
    expectedBehavior: "",
    actualBehavior: "",
    additionalNotes: "",
    logs: "",
    customModel: "gemini-3.5-transcribe-live",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successData, setSuccessData] = useState<{
    referenceId: string;
    message: string;
    mock?: boolean;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.stepsToReproduce.trim()) {
      setError("Almost there — add a short title and the steps, then send.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to submit report. Please try again.");
      }

      setSuccessData({
        referenceId: data.referenceId,
        message: data.message,
        mock: data.mock,
      });
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  const copyRefId = () => {
    if (successData?.referenceId) {
      navigator.clipboard.writeText(successData.referenceId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const resetForm = () => {
    setSuccessData(null);
    setError(null);
    setFormData({
      title: "",
      category: "audio",
      severity: "medium",
      osVersion: "Windows 11 24H2",
      rusperVersion: "v0.1.0",
      targetApp: "",
      contact: "",
      stepsToReproduce: "",
      expectedBehavior: "",
      actualBehavior: "",
      additionalNotes: "",
      logs: "",
      customModel: "gemini-3.5-transcribe-live",
    });
  };

  const set = (k: keyof typeof formData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setFormData({ ...formData, [k]: e.target.value });

  return (
    <div className="relative min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-20 text-left">
        <div className="mb-8 px-1 anim-rise">
          <span className="kicker text-rec">Report</span>
          <h1 className="mt-2 text-[40px] sm:text-[56px] font-black tracking-[-.04em] leading-[1]">Something broke? Tell me.</h1>
          <p className="mt-3 text-[17px] text-ink-2">Bugs, weird moments, wild feature ideas — all welcome. Takes two minutes.</p>
        </div>

        {successData ? (
          <div className="anim-sheet rounded-[34px] bg-panel p-6 sm:p-10 text-center">
            <div className="w-24 h-24 rounded-full bg-rec mx-auto grid place-items-center" style={{ animation: "check-pop .6s var(--spring)", boxShadow: "0 12px 30px -10px var(--rec)" }}>
              <svg width="44" height="44" viewBox="0 0 14 14" fill="none" aria-hidden>
                <path d="M2.5 7.4 5.6 10.3 11.5 3.8" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1" style={{ animation: "draw .5s var(--ease) .25s both" }} />
              </svg>
            </div>
            <h2 className="mt-6 text-[32px] font-black tracking-[-.03em]">Got it. Thank you!</h2>
            <p className="mt-2 text-[16px] text-ink-2 max-w-md mx-auto">{successData.message}</p>

            <div className="mt-6 max-w-sm mx-auto rounded-full bg-card p-2 pl-5 flex items-center justify-between gap-3">
              <div className="text-left">
                <div className="kicker text-muted text-[10px]">Ticket</div>
                <div className="text-[16px] font-black text-rec tracking-wide">{successData.referenceId}</div>
              </div>
              <button onClick={copyRefId} className="press h-11 px-4 rounded-full bg-panel text-[14px] font-extrabold inline-flex items-center gap-1.5">
                {copied ? <Check className="w-4 h-4 text-synced" strokeWidth={3} /> : <Copy className="w-4 h-4" strokeWidth={2.6} />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>

            {successData.mock && (
              <div className="mt-4 max-w-sm mx-auto rounded-[18px] bg-rec-soft text-rec p-3.5 text-left text-[13px] font-extrabold">
                <div className="flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" strokeWidth={2.6} /> Not saved yet
                </div>
                <p className="mt-1 opacity-80">
                  Add your Neon connection string as <code className="font-mono">DATABASE_URL</code> in <code className="font-mono">.env.local</code> to keep reports.
                </p>
              </div>
            )}

            <button onClick={resetForm} className="btn-secondary mt-7">
              Send another
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div key={error} className="anim-drop rounded-[22px] bg-rec-soft text-rec p-4 flex items-start gap-3 font-extrabold text-[15px]" role="alert">
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" strokeWidth={2.6} />
                {error}
              </div>
            )}

            <Group n={1} title="What happened?">
              <label className="block">
                <Label req>Short title</Label>
                <input type="text" required value={formData.title} onChange={set("title")} placeholder="e.g. Text lands in the wrong place in VS Code terminal" className="field" />
              </label>

              <div>
                <Label req>Where does it hurt?</Label>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map((cat) => (
                    <button type="button" key={cat.id} aria-pressed={formData.category === cat.id} onClick={() => setFormData({ ...formData, category: cat.id })} className="chip">
                      <span>{cat.icon}</span>
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <Label>How bad?</Label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {SEVERITY_LEVELS.map((sev, i) => {
                    const on = formData.severity === sev.id;
                    return (
                      <button
                        type="button"
                        key={sev.id}
                        aria-pressed={on}
                        onClick={() => setFormData({ ...formData, severity: sev.id })}
                        className={`press text-left rounded-[22px] p-3.5 ${on ? "bg-ink text-bg" : "bg-card text-ink"}`}
                      >
                        <div className="flex gap-1 mb-2">
                          {[0, 1, 2, 3].map((b) => (
                            <span key={b} className={`h-1.5 flex-1 rounded-full ${b <= i ? (on ? "bg-rec" : "bg-ink-2") : on ? "bg-bg/25" : "bg-line"}`} />
                          ))}
                        </div>
                        <div className="text-[15px] font-black">{sev.label}</div>
                        <div className={`text-[12px] font-extrabold truncate ${on ? "opacity-70" : "text-muted"}`}>{sev.desc}</div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </Group>

            <Group n={2} title="Your setup">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block">
                  <Label>Windows version</Label>
                  <select value={formData.osVersion} onChange={set("osVersion")} className="field appearance-none cursor-pointer">
                    <option value="Windows 11 24H2">Windows 11 (24H2)</option>
                    <option value="Windows 11 23H2">Windows 11 (23H2)</option>
                    <option value="Windows 11 Earlier">Windows 11 (earlier)</option>
                    <option value="Windows 10 22H2">Windows 10 (22H2)</option>
                    <option value="Windows 10 Earlier">Windows 10 (earlier)</option>
                    <option value="Other / Windows Server">Other / Windows Server</option>
                  </select>
                </label>
                <label className="block">
                  <Label>Rusper version</Label>
                  <input type="text" value={formData.rusperVersion} onChange={set("rusperVersion")} placeholder="v0.1.0" className="field" />
                </label>
                <label className="block">
                  <Label>Which app were you typing into?</Label>
                  <input type="text" value={formData.targetApp} onChange={set("targetApp")} placeholder="VS Code, Chrome, Slack…" className="field" />
                </label>
                <label className="block">
                  <Label>Email or GitHub (optional)</Label>
                  <input type="text" value={formData.contact} onChange={set("contact")} placeholder="So I can say thanks" className="field" />
                </label>
              </div>
            </Group>

            <Group n={3} title="Walk me through it">
              <label className="block">
                <Label req>Steps to make it happen</Label>
                <textarea rows={4} required value={formData.stepsToReproduce} onChange={set("stepsToReproduce")} placeholder={"1. Open VS Code as admin\n2. Press Insert and talk\n3. Text shows up somewhere odd"} className="field resize-y leading-[1.45]" />
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block">
                  <Label>What you expected</Label>
                  <textarea rows={3} value={formData.expectedBehavior} onChange={set("expectedBehavior")} placeholder="What should've happened…" className="field resize-y leading-[1.45]" />
                </label>
                <label className="block">
                  <Label>What actually happened</Label>
                  <textarea rows={3} value={formData.actualBehavior} onChange={set("actualBehavior")} placeholder="What it did instead…" className="field resize-y leading-[1.45]" />
                </label>
              </div>
            </Group>

            <Group n={4} title="Anything else?" sub="Hardware, use case, wild ideas. All good.">
              <textarea rows={3} value={formData.additionalNotes} onChange={set("additionalNotes")} placeholder="Type it. You do you." className="field resize-y leading-[1.45]" aria-label="Anything else" />
              <label className="block">
                <Label>Logs (optional)</Label>
                <textarea rows={3} value={formData.logs} onChange={set("logs")} placeholder="Paste error messages or Gemini API status codes…" className="field resize-y font-mono !text-[13px] leading-[1.5]" />
              </label>
            </Group>

            <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-4 pt-2 px-1">
              <p className="text-[14px] font-extrabold text-muted">No voice audio is recorded or stored.</p>
              <button type="submit" disabled={loading} className="btn-primary w-full sm:w-auto disabled:opacity-60 disabled:pointer-events-none">
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 anim-spin" strokeWidth={3} /> Sending…
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" strokeWidth={2.6} /> Send report
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </main>

      <Footer />
    </div>
  );
}
