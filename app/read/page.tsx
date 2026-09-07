import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Read — Rusper | A Letter from the Lone Engineer",
  description:
    "A letter from the creator on why Rusper was built in a month, why voice dictation should be free, how to contribute, and hiring details.",
};

export default function ReadPage() {
  return (
    <div className="min-h-screen bg-black text-zinc-300 font-sans selection:bg-[#FE551E]/30 selection:text-white">
      {/* Top Navbar */}
      <Navbar />

      {/* Pure Text Letter Canvas */}
      <main className="max-w-2xl mx-auto px-6 pt-12 pb-24 text-left">
        
        {/* Header */}
        <header className="mb-10 space-y-2">
          <h1 className="text-3xl sm:text-4xl font-serif italic text-white tracking-tight">
            To Community
          </h1>
          <p className="text-xs text-zinc-500 font-mono">
            By Ajinkya • Solo Developer • March 2026
          </p>
        </header>

        {/* Letter Body */}
        <article className="space-y-6 text-[15px] sm:text-base leading-relaxed text-zinc-300">
          <p>
            Voice dictation is one of the most powerful ways to think, write, and code at the speed of thought. But when I looked at the existing landscape, nearly every tool charged $12 to $20 a month for what was essentially a simple API wrapper bundled inside a 400MB Electron app that routed private microphone audio through centralized servers.
          </p>

          <p>
            I believed the entire concept could—and should—be completely free. With OpenAI&apos;s open-weights Whisper Large v3 Turbo and Groq&apos;s high-speed LPUs running inference at ~216x real-time speed, high-speed transcription can run directly on a personal, free API key for zero cost.
          </p>

          <p>
            As a lone engineer, I spent the last month building Rusper from scratch. I built it natively in Rust using Tauri v2 so it would consume only ~25 MB of RAM, deliver sub-300ms end-to-end latency, preserve your active window focus, and inject text cleanly into any Windows application via native Win32 APIs with zero telemetry.
          </p>

          <div className="pt-2 space-y-3">
            <h2 className="text-base font-semibold text-white">
              Project Artifacts
            </h2>
            <ul className="list-disc list-inside space-y-2 text-zinc-300 pl-1">
              <li>
                Source Code:{" "}
                <a
                  href="https://github.com/ajinkya-cell/rusper"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white underline underline-offset-4 hover:text-[#FE551E] transition-colors"
                >
                  GitHub Repository (AGPL-3.0)
                </a>
              </li>
              <li>
                Windows Installer:{" "}
                <a
                  href="https://github.com/ajinkya-cell/rusper/releases"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white underline underline-offset-4 hover:text-[#FE551E] transition-colors"
                >
                  Download Latest Release (.exe)
                </a>
              </li>
              <li>
                Knowledge Base:{" "}
                <Link
                  href="/faqs"
                  className="text-white underline underline-offset-4 hover:text-[#FE551E] transition-colors"
                >
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                Issue Tracker:{" "}
                <Link
                  href="/report"
                  className="text-white underline underline-offset-4 hover:text-[#FE551E] transition-colors"
                >
                  Submit a Bug Report or Feedback
                </Link>
              </li>
            </ul>
          </div>

          <div className="pt-2 space-y-3">
            <h2 className="text-base font-semibold text-white">
              How to Contribute
            </h2>
            <p>
              Rusper is fully open source. You can contribute by writing Rust for cross-platform support (macOS/Linux), integrating offline transcription via whisper.cpp, crafting custom prompt personas, submitting phonetic vocabulary mappings, testing edge cases on different hardware, or simply starring the project on{" "}
              <a
                href="https://github.com/ajinkya-cell/rusper"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white underline underline-offset-4 hover:text-[#FE551E] transition-colors"
              >
                GitHub
              </a>.
            </p>
          </div>

          <div className="pt-2 space-y-3">
            <h2 className="text-base font-semibold text-white">
              Available for Hire
            </h2>
            <p>
              I am an engineer available for full-time roles and contract work. I specialize in building high-performance desktop systems in Rust, low-latency AI inference pipelines, and fast web applications with React and Next.js.
            </p>
            <p>
              You can explore my{" "}
              <a
                href="https://www.ajinkya.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white underline underline-offset-4 hover:text-[#FE551E] transition-colors"
              >
                portfolio
              </a>, view my other work on{" "}
              <a
                href="https://github.com/ajinkya-cell"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white underline underline-offset-4 hover:text-[#FE551E] transition-colors"
              >
                GitHub
              </a>, or reach me directly at{" "}
              <a
                href="mailto:ajinkyaadharkar@gmail.com"
                className="text-white underline underline-offset-4 hover:text-[#FE551E] transition-colors"
              >
                ajinkyaadharkar@gmail.com
              </a>.
            </p>
          </div>

          <div className="pt-8 border-t border-zinc-900 space-y-1 text-zinc-400">
            <p className="text-white font-medium">Ajinkya</p>
            <p className="text-xs text-zinc-500 font-mono">Creator of Rusper</p>
          </div>
        </article>

      </main>
    </div>
  );
}
