import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Read — Rusper | A Letter from the Lone Engineer",
  description:
    "A letter from the creator on why Rusper was built in a month, why voice dictation should be free, how to contribute, and hiring details.",
};

export default function ReadPage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Navbar */}
      <Navbar />

      {/* Pure Text Letter Canvas */}
      <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-16 text-left">
        
        {/* Header */}
        <header className="mb-8 px-1 anim-rise">
          <span className="kicker text-rec">A letter</span>
          <h1 className="mt-2 text-[44px] sm:text-[64px] font-black tracking-[-.04em] leading-[.98]">
            To the community
          </h1>
          <div className="mt-5 flex items-center gap-3">
            <span className="w-12 h-12 rounded-full bg-lime text-lime-ink grid place-items-center text-[18px] font-black">A</span>
            <div className="leading-tight">
              <div className="text-[16px] font-black">Ajinkya</div>
              <div className="text-[13px] font-extrabold text-muted">Solo developer · March 2026</div>
            </div>
          </div>
        </header>

        {/* Letter Body */}
        <article className="anim-sheet rounded-[34px] lg:rounded-[38px] bg-panel p-3 sm:p-4"><div className="rounded-[26px] bg-card p-6 sm:p-10 space-y-6 text-[17px] leading-[1.6] text-ink-2">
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
            <h2 className="text-[24px] font-black tracking-[-.02em] text-ink">
              Project Artifacts
            </h2>
            <ul className="space-y-2">
              <li className="flex flex-wrap items-center gap-x-2 rounded-[18px] bg-panel px-4 py-3">
                Source Code:{" "}
                <a
                  href="https://github.com/ajinkya-cell/rusper"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink underline decoration-rec decoration-[3px] underline-offset-4 hover:text-rec transition-colors"
                >
                  GitHub Repository (AGPL-3.0)
                </a>
              </li>
              <li className="flex flex-wrap items-center gap-x-2 rounded-[18px] bg-panel px-4 py-3">
                Windows Installer:{" "}
                <a
                  href="https://github.com/ajinkya-cell/rusper/releases"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink underline decoration-rec decoration-[3px] underline-offset-4 hover:text-rec transition-colors"
                >
                  Download Latest Release (.exe)
                </a>
              </li>
              <li className="flex flex-wrap items-center gap-x-2 rounded-[18px] bg-panel px-4 py-3">
                Knowledge Base:{" "}
                <Link
                  href="/faqs"
                  className="text-ink underline decoration-rec decoration-[3px] underline-offset-4 hover:text-rec transition-colors"
                >
                  Frequently Asked Questions
                </Link>
              </li>
              <li className="flex flex-wrap items-center gap-x-2 rounded-[18px] bg-panel px-4 py-3">
                Issue Tracker:{" "}
                <Link
                  href="/report"
                  className="text-ink underline decoration-rec decoration-[3px] underline-offset-4 hover:text-rec transition-colors"
                >
                  Submit a Bug Report or Feedback
                </Link>
              </li>
            </ul>
          </div>

          <div className="pt-2 space-y-3">
            <h2 className="text-[24px] font-black tracking-[-.02em] text-ink">
              How to Contribute
            </h2>
            <p>
              Rusper is fully open source. You can contribute by writing Rust for cross-platform support (macOS/Linux), integrating offline transcription via whisper.cpp, crafting custom prompt personas, submitting phonetic vocabulary mappings, testing edge cases on different hardware, or simply starring the project on{" "}
              <a
                href="https://github.com/ajinkya-cell/rusper"
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink underline decoration-rec decoration-[3px] underline-offset-4 hover:text-rec transition-colors"
              >
                GitHub
              </a>.
            </p>
          </div>

          <div className="pt-2 space-y-3">
            <h2 className="text-[24px] font-black tracking-[-.02em] text-ink">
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
                className="text-ink underline decoration-rec decoration-[3px] underline-offset-4 hover:text-rec transition-colors"
              >
                portfolio
              </a>, view my other work on{" "}
              <a
                href="https://github.com/ajinkya-cell"
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink underline decoration-rec decoration-[3px] underline-offset-4 hover:text-rec transition-colors"
              >
                GitHub
              </a>, or reach me directly at{" "}
              <a
                href="mailto:ajinkyaadharkar@gmail.com"
                className="text-ink underline decoration-rec decoration-[3px] underline-offset-4 hover:text-rec transition-colors"
              >
                ajinkyaadharkar@gmail.com
              </a>.
            </p>
          </div>

          <div className="pt-6 space-y-0.5">
            <p className="text-ink text-[20px] font-black">— Ajinkya</p>
            <p className="text-[14px] font-extrabold text-muted">Creator of Rusper</p>
          </div>
        </div></article>

      </main>
      <Footer />
    </div>
  );
}
