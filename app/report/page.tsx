"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  Send,
  Loader2,
  Sparkles,
} from "lucide-react";

const CATEGORIES = [
  { id: "audio", label: "Audio & Microphone", icon: "🎙️" },
  { id: "inference", label: "Inference & Groq API", icon: "⚡" },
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
    customModel: "whisper-large-v3-turbo",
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
      setError("Please fill in the required fields (Issue Title and Steps to Reproduce).");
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
      customModel: "whisper-large-v3-turbo",
    });
  };

  return (
    <div className="relative min-h-screen bg-[#000000] text-[#f3f4f8] selection:bg-[#FE551E]/30 selection:text-white flex flex-col justify-between">
      
      {/* Top Navbar */}
      <Navbar />

      {/* Main Canvas */}
      <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 pt-10 pb-24 text-left">
        
        {/* Clean Header */}
        <div className="mb-10 sm:mb-12">
          <h1 className="text-3xl sm:text-5xl font-barriecito text-white tracking-normal">
            Submit a Bug Report / Feedback
          </h1>
        </div>

        {/* Success Confirmation View */}
        {successData ? (
          <div className="p-6 sm:p-10 rounded-2xl bg-white/[0.02] border border-white/[0.08] text-center space-y-6 animate-in fade-in zoom-in-95 duration-200">
            <div className="w-14 h-14 rounded-full bg-[#FE551E]/10 border border-[#FE551E]/30 flex items-center justify-center mx-auto text-[#FE551E]">
              <CheckCircle2 className="w-7 h-7" />
            </div>

            <div className="space-y-1.5 max-w-md mx-auto">
              <h2 className="text-xl font-mono font-semibold text-white">
                Report Submitted Successfully
              </h2>
              <p className="text-xs font-mono text-zinc-400 font-light">
                {successData.message}
              </p>
            </div>

            {/* Reference ID Chip */}
            <div className="max-w-md mx-auto p-4 rounded-xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-between gap-3">
              <div className="text-left font-mono">
                <div className="text-[10px] text-zinc-500 uppercase tracking-wider">Ticket Reference ID</div>
                <div className="text-sm font-bold text-[#FE551E] tracking-wider">
                  {successData.referenceId}
                </div>
              </div>
              <button
                onClick={copyRefId}
                className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-mono text-zinc-300 hover:text-white flex items-center gap-1.5 transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? "Copied" : "Copy ID"}</span>
              </button>
            </div>

            {successData.mock && (
              <div className="max-w-md mx-auto p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 text-left text-xs font-mono text-amber-300 space-y-1">
                <div className="font-semibold flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>Neon Database Setup:</span>
                </div>
                <p className="text-[11px] text-zinc-400 font-light">
                  Add your Neon connection string as <code className="text-amber-200">DATABASE_URL</code> in <code className="text-amber-200">.env.local</code> to persist queries automatically.
                </p>
              </div>
            )}

            <div className="pt-2 flex justify-center">
              <button
                onClick={resetForm}
                className="px-6 py-2.5 rounded-lg text-xs font-mono font-medium text-white bg-[#FE551E] hover:bg-[#FF6E3A] transition-all"
              >
                Submit Another Report
              </button>
            </div>
          </div>
        ) : (
          /* Clean Modern Form */
          <form onSubmit={handleSubmit} className="space-y-10 font-sans text-sm">
            
            {/* Error Message */}
            {error && (
              <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 flex items-start gap-3">
                <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <div className="text-xs leading-relaxed">{error}</div>
              </div>
            )}

            {/* SECTION 1: Issue Classification */}
            <div className="space-y-5">
              <h2 className="text-sm font-mono font-semibold uppercase tracking-wider text-zinc-200 border-b border-white/[0.1] pb-2">
                1. Issue Summary &amp; Category
              </h2>

              {/* Title Input */}
              <div className="space-y-1.5">
                <label className="block text-xs font-mono text-zinc-300 font-medium">
                  Issue Title <span className="text-[#FE551E]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g. Caret focus lost when pasting into VS Code Terminal"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white/[0.03] border border-white/[0.1] text-white placeholder-zinc-500 focus:border-[#FE551E] focus:bg-white/[0.05] focus:outline-none transition-all text-sm"
                />
              </div>

              {/* Category Pills */}
              <div className="space-y-2">
                <label className="block text-xs font-mono text-zinc-300 font-medium">
                  Category <span className="text-[#FE551E]">*</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map((cat) => {
                    const isSelected = formData.category === cat.id;
                    return (
                      <button
                        type="button"
                        key={cat.id}
                        onClick={() => setFormData({ ...formData, category: cat.id })}
                        className={`px-3 py-2 rounded-lg text-xs font-mono transition-all border flex items-center gap-1.5 ${
                          isSelected
                            ? "bg-[#FE551E] border-[#FE551E] text-white font-semibold shadow-sm"
                            : "bg-white/[0.03] border-white/[0.08] text-zinc-400 hover:text-white hover:border-white/20"
                        }`}
                      >
                        <span>{cat.icon}</span>
                        <span>{cat.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Severity Selector */}
              <div className="space-y-2 pt-1">
                <label className="block text-xs font-mono text-zinc-300 font-medium">Severity</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {SEVERITY_LEVELS.map((sev) => {
                    const isSelected = formData.severity === sev.id;
                    return (
                      <button
                        type="button"
                        key={sev.id}
                        onClick={() => setFormData({ ...formData, severity: sev.id })}
                        className={`p-2.5 rounded-lg text-left transition-all border ${
                          isSelected
                            ? "border-[#FE551E] bg-[#FE551E]/10 text-white font-medium"
                            : "bg-white/[0.02] border-white/[0.08] text-zinc-400 hover:text-zinc-200"
                        }`}
                      >
                        <div className="text-xs font-mono font-semibold">{sev.label}</div>
                        <div className="text-[10px] text-zinc-500 truncate mt-0.5">{sev.desc}</div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* SECTION 2: Environment Details */}
            <div className="space-y-5 pt-2">
              <h2 className="text-sm font-mono font-semibold uppercase tracking-wider text-zinc-200 border-b border-white/[0.1] pb-2">
                2. Environment &amp; Target Application
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Windows Version */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-mono text-zinc-300 font-medium">Windows Version</label>
                  <select
                    value={formData.osVersion}
                    onChange={(e) => setFormData({ ...formData, osVersion: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white/[0.03] border border-white/[0.1] text-white focus:border-[#FE551E] focus:outline-none transition-all text-sm font-mono"
                  >
                    <option value="Windows 11 24H2" className="bg-[#121212]">Windows 11 (24H2)</option>
                    <option value="Windows 11 23H2" className="bg-[#121212]">Windows 11 (23H2)</option>
                    <option value="Windows 11 Earlier" className="bg-[#121212]">Windows 11 (Earlier)</option>
                    <option value="Windows 10 22H2" className="bg-[#121212]">Windows 10 (22H2)</option>
                    <option value="Windows 10 Earlier" className="bg-[#121212]">Windows 10 (Earlier)</option>
                    <option value="Other / Windows Server" className="bg-[#121212]">Other / Windows Server</option>
                  </select>
                </div>

                {/* Rusper Version */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-mono text-zinc-300 font-medium">Rusper App Version</label>
                  <input
                    type="text"
                    value={formData.rusperVersion}
                    onChange={(e) => setFormData({ ...formData, rusperVersion: e.target.value })}
                    placeholder="v0.1.0"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white/[0.03] border border-white/[0.1] text-white placeholder-zinc-500 focus:border-[#FE551E] focus:bg-white/[0.05] focus:outline-none transition-all text-sm font-mono"
                  />
                </div>

                {/* Target App Affected */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-mono text-zinc-300 font-medium">Target App Affected</label>
                  <input
                    type="text"
                    value={formData.targetApp}
                    onChange={(e) => setFormData({ ...formData, targetApp: e.target.value })}
                    placeholder="e.g. VS Code, Chrome, Slack, Obsidian"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white/[0.03] border border-white/[0.1] text-white placeholder-zinc-500 focus:border-[#FE551E] focus:bg-white/[0.05] focus:outline-none transition-all text-sm font-mono"
                  />
                </div>

                {/* Reporter Contact */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-mono text-zinc-300 font-medium">
                    Email or GitHub <span className="text-zinc-500 font-normal">(Optional)</span>
                  </label>
                  <input
                    type="text"
                    value={formData.contact}
                    onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                    placeholder="you@example.com or @username"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white/[0.03] border border-white/[0.1] text-white placeholder-zinc-500 focus:border-[#FE551E] focus:bg-white/[0.05] focus:outline-none transition-all text-sm font-mono"
                  />
                </div>
              </div>
            </div>

            {/* SECTION 3: Steps & Behavior */}
            <div className="space-y-5 pt-2">
              <h2 className="text-sm font-mono font-semibold uppercase tracking-wider text-zinc-200 border-b border-white/[0.1] pb-2">
                3. Reproduction &amp; Behavior
              </h2>

              {/* Steps to Reproduce */}
              <div className="space-y-1.5">
                <label className="block text-xs font-mono text-zinc-300 font-medium">
                  Steps to Reproduce <span className="text-[#FE551E]">*</span>
                </label>
                <textarea
                  rows={4}
                  required
                  value={formData.stepsToReproduce}
                  onChange={(e) => setFormData({ ...formData, stepsToReproduce: e.target.value })}
                  placeholder="1. Open VS Code as Administrator&#10;2. Press ScrollLock and speak&#10;3. Observe where cursor text is placed"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white/[0.03] border border-white/[0.1] text-white placeholder-zinc-500 focus:border-[#FE551E] focus:bg-white/[0.05] focus:outline-none transition-all text-sm leading-relaxed"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Expected Behavior */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-mono text-zinc-300 font-medium">Expected Behavior</label>
                  <textarea
                    rows={3}
                    value={formData.expectedBehavior}
                    onChange={(e) => setFormData({ ...formData, expectedBehavior: e.target.value })}
                    placeholder="What should have happened..."
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white/[0.03] border border-white/[0.1] text-white placeholder-zinc-500 focus:border-[#FE551E] focus:bg-white/[0.05] focus:outline-none transition-all text-sm leading-relaxed"
                  />
                </div>

                {/* Actual Behavior */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-mono text-zinc-300 font-medium">Actual Behavior</label>
                  <textarea
                    rows={3}
                    value={formData.actualBehavior}
                    onChange={(e) => setFormData({ ...formData, actualBehavior: e.target.value })}
                    placeholder="What actually happened..."
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white/[0.03] border border-white/[0.1] text-white placeholder-zinc-500 focus:border-[#FE551E] focus:bg-white/[0.05] focus:outline-none transition-all text-sm leading-relaxed"
                  />
                </div>
              </div>
            </div>

            {/* SECTION 4: Anything else you think I should know? */}
            <div className="space-y-3 pt-2">
              <h2 className="text-sm font-mono font-semibold uppercase tracking-wider text-zinc-200 border-b border-white/[0.1] pb-2">
                4. Anything else you think I should know?
              </h2>

              <div className="space-y-1.5">
                <textarea
                  rows={3}
                  value={formData.additionalNotes}
                  onChange={(e) => setFormData({ ...formData, additionalNotes: e.target.value })}
                  placeholder="Share any extra context, hardware setup, specific use-case notes, or feature thoughts..."
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white/[0.03] border border-white/[0.1] text-white placeholder-zinc-500 focus:border-[#FE551E] focus:bg-white/[0.05] focus:outline-none transition-all text-sm leading-relaxed"
                />
              </div>
            </div>

            {/* SECTION 5: Optional Diagnostic Logs */}
            <div className="space-y-3 pt-2">
              <h2 className="text-sm font-mono font-semibold uppercase tracking-wider text-zinc-200 border-b border-white/[0.1] pb-2">
                5. Diagnostic Logs <span className="text-zinc-500 font-normal text-xs lowercase">(optional)</span>
              </h2>

              <div className="space-y-1.5">
                <textarea
                  rows={3}
                  value={formData.logs}
                  onChange={(e) => setFormData({ ...formData, logs: e.target.value })}
                  placeholder="Paste any relevant console error messages, stack traces, or Groq API status codes..."
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white/[0.03] border border-white/[0.1] text-white font-mono text-xs placeholder-zinc-600 focus:border-[#FE551E] focus:bg-white/[0.05] focus:outline-none transition-all leading-relaxed"
                />
              </div>
            </div>

            {/* Submit Action */}
            <div className="pt-4 flex items-center justify-between gap-4 border-t border-white/[0.1]">
              <p className="text-xs text-zinc-500 font-mono">
                No voice audio is recorded or stored.
              </p>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center gap-2 px-7 py-3 rounded-lg text-xs font-mono font-semibold text-white bg-[#FE551E] hover:bg-[#FF6E3A] disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Submitting...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>Submit Report</span>
                  </>
                )}
              </button>
            </div>

          </form>
        )}

        {/* Subtle 5XL Divider Line */}
        <div className="w-full max-w-5xl mx-auto border-t border-white/[0.08] mt-16 sm:mt-24" />

      </main>

      {/* Footer */}
      <Footer />

    </div>
  );
}
