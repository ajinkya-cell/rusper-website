"use client";

import React, { useState, useMemo } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Search, Plus, Minus, HelpCircle } from "lucide-react";

interface FAQItem {
  id: string;
  category: string;
  categoryIcon: string;
  question: string;
  answer: React.ReactNode;
}

const CATEGORIES = [
  { id: "all", label: "All Questions", icon: "✨" },
  { id: "Smart Prompt Engines & Dynamic Personas", label: "Smart Prompt Engines", icon: "🧠" },
  { id: "Voice Smart Editing", label: "Voice Smart Editing", icon: "✂️" },
  { id: "Custom Vocabulary & App-Aware Context", label: "Custom Vocabulary", icon: "📚" },
  { id: "Global Hotkeys & Native Windows Injection", label: "Global Hotkeys", icon: "⌨️" },
  { id: "Operating Modes & Glassmorphic HUD", label: "Operating Modes", icon: "🎙️" },
  { id: "Sub-300ms Speed, Privacy & $0 BYOK Model", label: "Speed, Privacy & BYOK", icon: "⚡" },
];

const FAQ_DATA: FAQItem[] = [
  // Category 1: Smart Prompt Engines & Dynamic Personas
  {
    id: "q1-1",
    category: "Smart Prompt Engines & Dynamic Personas",
    categoryIcon: "🧠",
    question: "How do Rusper's different prompt engines format the same raw voice recording?",
    answer: (
      <div className="space-y-3 text-zinc-300 font-sans text-sm leading-relaxed">
        <p>
          Rusper doesn&apos;t just transcribe raw speech; it refines your spoken stream-of-consciousness through specialized LLM prompt personas. You can switch personas with one click in the Dashboard or create your own custom prompt:
        </p>
        <ul className="space-y-2 pl-2">
          <li className="flex items-start gap-2">
            <span className="text-[#FE551E] mt-1 shrink-0">•</span>
            <div>
              <strong className="text-white">💻 Developer &amp; Technical Specification:</strong> Preserves code signatures, camelCase, JSON formats, wraps variables in backticks (<code className="px-1.5 py-0.5 rounded bg-white/10 text-[#FF6E3A] text-xs font-mono">`userId`</code>), and detects spoken length/expansion cues.
            </div>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#FE551E] mt-1 shrink-0">•</span>
            <div>
              <strong className="text-white">🔥 Smart Self-Correction &amp; Emotion Stripping (Banger):</strong> Erases verbal venting, frustration, and throat-clearing while seamlessly resolving mid-sentence plan revisions.
            </div>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#FE551E] mt-1 shrink-0">•</span>
            <div>
              <strong className="text-white">✉️ Professional Email &amp; Workplace Message:</strong> Formats spoken rambles into clean, structured corporate emails or Slack updates with proper paragraphs, bullet points, and greetings.
            </div>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#FE551E] mt-1 shrink-0">•</span>
            <div>
              <strong className="text-white">📝 Executive Summary &amp; Action Items:</strong> Condenses meetings and brain dumps into scannable markdown bullet points.
            </div>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#FE551E] mt-1 shrink-0">•</span>
            <div>
              <strong className="text-white">✍️ Clean Verbatim:</strong> Minimal polish that fixes spelling, punctuation, and stutters while keeping 100% of your exact spoken words intact.
            </div>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#FE551E] mt-1 shrink-0">•</span>
            <div>
              <strong className="text-white">⚙️ Custom Persona:</strong> Write your own system instructions to format text however your specific workflow demands.
            </div>
          </li>
        </ul>
      </div>
    ),
  },
  {
    id: "q1-2",
    category: "Smart Prompt Engines & Dynamic Personas",
    categoryIcon: "🧠",
    question: "How does Developer Mode expand prompts from spoken cues like \"make it 50 words\"?",
    answer: (
      <div className="space-y-3.5 text-zinc-300 font-sans text-sm leading-relaxed">
        <p>
          In Developer Mode, the engine listens for spoken length and detail directives (e.g., <em className="text-zinc-100">&quot;make it 50 words&quot;</em>, <em className="text-zinc-100">&quot;enhance this prompt to more words&quot;</em>, <em className="text-zinc-100">&quot;condense to 20 words&quot;</em>, <em className="text-zinc-100">&quot;make a full spec&quot;</em>).
        </p>
        <p>When detected, Rusper:</p>
        <ol className="list-decimal list-inside space-y-1.5 pl-2 text-zinc-300">
          <li>Strips out the spoken command trigger phrase entirely.</li>
          <li>Extracts your seed technical concept.</li>
          <li>Dynamically enriches it into a comprehensive developer specification matching your target length, incorporating inputs/outputs, edge case considerations, and architectural structure.</li>
        </ol>

        <div className="p-3.5 rounded-lg bg-white/[0.03] border border-white/[0.06] space-y-2 font-mono text-xs">
          <div className="flex items-start gap-2">
            <span className="text-zinc-500 shrink-0">🗣️ Spoken Input:</span>
            <span className="text-zinc-300 font-light">&quot;create a fast api endpoint for uploading images make it 50 words&quot;</span>
          </div>
          <div className="flex items-start gap-2 pt-2 border-t border-white/[0.04]">
            <span className="text-[#FE551E] shrink-0 font-medium">✨ Rusper Output:</span>
            <span className="text-white leading-relaxed">
              Create a FastAPI endpoint /upload/image that accepts multipart image files (PNG, JPEG, WebP) with a 10MB size limit. Validate MIME types, generate unique UUID filenames, stream chunks asynchronously to local storage or an S3 bucket, and return a JSON payload with the file URL and upload timestamp.
            </span>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "q1-3",
    category: "Smart Prompt Engines & Dynamic Personas",
    categoryIcon: "🧠",
    question: "How does the \"Banger\" engine strip emotional venting and mid-sentence backtracks?",
    answer: (
      <div className="space-y-3.5 text-zinc-300 font-sans text-sm leading-relaxed">
        <p>
          When speaking naturally, we often backtrack, vent, or change our mind mid-sentence. Rusper&apos;s default <em className="text-white">Banger</em> engine automatically resolves your final chosen thought while erasing discarded attempts and emotional commentary.
        </p>
        <div className="p-3.5 rounded-lg bg-white/[0.03] border border-white/[0.06] space-y-2 font-mono text-xs">
          <div className="flex items-start gap-2">
            <span className="text-zinc-500 shrink-0">🗣️ Spoken Input:</span>
            <span className="text-zinc-300 font-light">&quot;Ugh I&apos;m so annoyed with this bug, wait no, let&apos;s actually just fix the database query by adding an index on user_id, yeah that should do it, oh wait also tell John to deploy it by 5pm.&quot;</span>
          </div>
          <div className="flex items-start gap-2 pt-2 border-t border-white/[0.04]">
            <span className="text-[#FE551E] shrink-0 font-medium">✨ Rusper Output:</span>
            <span className="text-white font-medium">&quot;Add an index on user_id to fix the database query, and tell John to deploy it by 5:00 PM.&quot;</span>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "q1-4",
    category: "Smart Prompt Engines & Dynamic Personas",
    categoryIcon: "🧠",
    question: "Can I create custom prompt engines with my own rules?",
    answer: (
      <p className="text-zinc-300 font-sans text-sm leading-relaxed">
        Yes! In the <strong className="text-white">Prompts</strong> tab of the Rusper Dashboard, you can edit existing presets or write your own custom system prompt. You can configure it to output Markdown tables, JSON payloads, Jira ticket descriptions, or any custom persona your workflow requires.
      </p>
    ),
  },

  // Category 2: Voice Smart Editing (Transform Text In-Place)
  {
    id: "q2-1",
    category: "Voice Smart Editing",
    categoryIcon: "✂️",
    question: "What is Voice Smart Editing and how does it work across all Windows apps?",
    answer: (
      <div className="space-y-3 text-zinc-300 font-sans text-sm leading-relaxed">
        <p>
          Voice Smart Editing is Rusper&apos;s superpower for rewriting existing text anywhere in Windows without manual copy-pasting:
        </p>
        <ol className="list-decimal list-inside space-y-1.5 pl-2">
          <li><strong className="text-white">Highlight</strong> any text in any application (VS Code, Word, Chrome, Slack, Notion, etc.).</li>
          <li><strong className="text-white">Press your Smart Edit hotkey</strong> (default <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white font-mono text-xs">Ctrl + Alt + Space</kbd> or custom key).</li>
          <li><strong className="text-white">Speak your instruction</strong> (e.g., <em className="text-zinc-100">&quot;translate this to Spanish&quot;</em>, <em className="text-zinc-100">&quot;make this punchy&quot;</em>, <em className="text-zinc-100">&quot;turn into bullet points&quot;</em>, <em className="text-zinc-100">&quot;fix spelling and grammar&quot;</em>).</li>
          <li><strong className="text-white">Release:</strong> Rusper sends your selection + voice instruction to Groq, transforms the text, and instantly replaces the highlighted selection in-place.</li>
        </ol>
      </div>
    ),
  },
  {
    id: "q2-2",
    category: "Voice Smart Editing",
    categoryIcon: "✂️",
    question: "What kind of transformation instructions can I speak in Smart Edit mode?",
    answer: (
      <div className="space-y-3 text-zinc-300 font-sans text-sm leading-relaxed">
        <p>Any instruction you would give to an AI coding assistant or copy editor:</p>
        <div className="overflow-x-auto rounded-lg border border-white/[0.06] bg-white/[0.02]">
          <table className="w-full text-left border-collapse text-xs font-mono">
            <thead>
              <tr className="border-b border-white/[0.06] bg-white/[0.02]">
                <th className="p-3 text-zinc-400 font-medium">Spoken Cue</th>
                <th className="p-3 text-zinc-400 font-medium">What Rusper Does to Highlighted Text</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04]">
              <tr>
                <td className="p-3 text-white font-medium">🗣️ &quot;Make it shorter and more direct&quot;</td>
                <td className="p-3 text-zinc-300 font-sans">Condenses verbose text into clear, punchy prose.</td>
              </tr>
              <tr>
                <td className="p-3 text-white font-medium">🗣️ &quot;Translate this error handler to TypeScript&quot;</td>
                <td className="p-3 text-zinc-300 font-sans">Rewrites the highlighted code block into TypeScript.</td>
              </tr>
              <tr>
                <td className="p-3 text-white font-medium">🗣️ &quot;Turn this paragraph into a 3-bullet action list&quot;</td>
                <td className="p-3 text-zinc-300 font-sans">Converts narrative text into structured markdown bullets.</td>
              </tr>
              <tr>
                <td className="p-3 text-white font-medium">🗣️ &quot;Fix grammar and make the tone professional&quot;</td>
                <td className="p-3 text-zinc-300 font-sans">Polishes tone and syntax while preserving core meaning.</td>
              </tr>
              <tr>
                <td className="p-3 text-white font-medium">🗣️ &quot;Add JSDoc documentation to this function&quot;</td>
                <td className="p-3 text-zinc-300 font-sans">Injects parameter and return types above the highlighted function.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: "q2-3",
    category: "Voice Smart Editing",
    categoryIcon: "✂️",
    question: "What happens if I trigger Smart Edit without highlighting any text?",
    answer: (
      <p className="text-zinc-300 font-sans text-sm leading-relaxed">
        Rusper has built-in graceful fallback. If no text selection is detected within ~270ms, it automatically transitions to standard voice dictation so your spoken thought is never lost.
      </p>
    ),
  },
  {
    id: "q2-4",
    category: "Voice Smart Editing",
    categoryIcon: "✂️",
    question: "Does Smart Edit destroy or overwrite my existing clipboard?",
    answer: (
      <p className="text-zinc-300 font-sans text-sm leading-relaxed">
        No. Rusper snapshots your clipboard before capturing the highlighted selection. If the dictation is cancelled, no speech is detected, or an error occurs, your original clipboard content is automatically restored.
      </p>
    ),
  },

  // Category 3: Custom Vocabulary & App-Aware Context
  {
    id: "q3-1",
    category: "Custom Vocabulary & App-Aware Context",
    categoryIcon: "📚",
    question: "How does the Custom Vocabulary phonetic sound-alike engine work?",
    answer: (
      <div className="space-y-3 text-zinc-300 font-sans text-sm leading-relaxed">
        <p>
          Standard speech models frequently mishear specialized tech stacks, uncommon proper nouns, and niche jargon. Rusper features a dedicated Custom Vocabulary engine with <strong className="text-white">Sounds-Like (Phonetic) Mapping</strong>:
        </p>
        <div className="overflow-x-auto rounded-lg border border-white/[0.06] bg-white/[0.02]">
          <table className="w-full text-left border-collapse text-xs font-mono">
            <thead>
              <tr className="border-b border-white/[0.06] bg-white/[0.02]">
                <th className="p-3 text-zinc-400 font-medium">Spoken / Heard As</th>
                <th className="p-3 text-zinc-400 font-medium">Phonetic Rule</th>
                <th className="p-3 text-zinc-400 font-medium">Replaced Injected Term</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04]">
              <tr>
                <td className="p-3 text-zinc-300">&quot;cube cuddle&quot;</td>
                <td className="p-3 text-zinc-500 font-mono text-[11px]">sounds_like: &quot;cube cuddle&quot;</td>
                <td className="p-3 text-[#FE551E] font-bold">kubectl</td>
              </tr>
              <tr>
                <td className="p-3 text-zinc-300">&quot;pie torch&quot;</td>
                <td className="p-3 text-zinc-500 font-mono text-[11px]">sounds_like: &quot;pie torch&quot;</td>
                <td className="p-3 text-[#FE551E] font-bold">PyTorch</td>
              </tr>
              <tr>
                <td className="p-3 text-zinc-300">&quot;taw-ree&quot;</td>
                <td className="p-3 text-zinc-500 font-mono text-[11px]">sounds_like: &quot;taw-ree&quot;</td>
                <td className="p-3 text-[#FE551E] font-bold">Tauri</td>
              </tr>
              <tr>
                <td className="p-3 text-zinc-300">&quot;post gres&quot;</td>
                <td className="p-3 text-zinc-500 font-mono text-[11px]">sounds_like: &quot;post gres&quot;</td>
                <td className="p-3 text-[#FE551E] font-bold">PostgreSQL</td>
              </tr>
              <tr>
                <td className="p-3 text-zinc-300">&quot;super base&quot;</td>
                <td className="p-3 text-zinc-500 font-mono text-[11px]">sounds_like: &quot;super base&quot;</td>
                <td className="p-3 text-[#FE551E] font-bold">Supabase</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: "q3-2",
    category: "Custom Vocabulary & App-Aware Context",
    categoryIcon: "📚",
    question: "How does App-Aware Context Detection work?",
    answer: (
      <div className="space-y-2 text-zinc-300 font-sans text-sm leading-relaxed">
        <p>
          The moment you trigger dictation, Rusper&apos;s native Rust engine queries the Windows Win32 API to inspect the active foreground window&apos;s process name, window title, and application category:
        </p>
        <ul className="space-y-1.5 pl-2">
          <li className="flex items-start gap-2">
            <span className="text-[#FE551E] mt-1 shrink-0">•</span>
            <div><strong className="text-white">In VS Code / Terminal:</strong> Automatically optimizes for technical formatting, code variables, camelCase/snake_case, and backtick wrapping.</div>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#FE551E] mt-1 shrink-0">•</span>
            <div><strong className="text-white">In Slack / Teams / Discord:</strong> Optimizes for quick, direct workplace communication.</div>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#FE551E] mt-1 shrink-0">•</span>
            <div><strong className="text-white">In Outlook / Word / Google Docs:</strong> Optimizes for structured executive emails and formal documents.</div>
          </li>
        </ul>
      </div>
    ),
  },

  // Category 4: Global Hotkeys & Native Windows Injection
  {
    id: "q4-1",
    category: "Global Hotkeys & Native Windows Injection",
    categoryIcon: "⌨️",
    question: "Which hotkeys are supported for dictation and Smart Edit?",
    answer: (
      <div className="space-y-2.5 text-zinc-300 font-sans text-sm leading-relaxed">
        <p>Rusper supports single-key hardware triggers and custom modifier combinations:</p>
        <ul className="space-y-2 pl-2">
          <li className="flex items-start gap-2">
            <span className="text-[#FE551E] mt-1 shrink-0">•</span>
            <div>
              <strong className="text-white">Dedicated Single Keys (Zero Hand Strain):</strong>{" "}
              <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white font-mono text-[11px]">ScrollLock</kbd> (Default),{" "}
              <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white font-mono text-[11px]">Pause / Break</kbd>,{" "}
              <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white font-mono text-[11px]">Insert</kbd>,{" "}
              <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white font-mono text-[11px]">F8</kbd>,{" "}
              <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white font-mono text-[11px]">F9</kbd>,{" "}
              <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white font-mono text-[11px]">F12</kbd>.
            </div>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#FE551E] mt-1 shrink-0">•</span>
            <div>
              <strong className="text-white">Modifier Combinations:</strong>{" "}
              <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white font-mono text-[11px]">Ctrl + Shift + Space</kbd>,{" "}
              <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white font-mono text-[11px]">Alt + Space</kbd>,{" "}
              <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white font-mono text-[11px]">Ctrl + Alt + D</kbd>,{" "}
              <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white font-mono text-[11px]">Ctrl + Alt + S</kbd>, or any custom key builder.
            </div>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#FE551E] mt-1 shrink-0">•</span>
            <div>
              <strong className="text-white">Separate Smart Edit Hotkey:</strong> You can assign an independent shortcut specifically for Voice Smart Editing (e.g. <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white font-mono text-[11px]">Ctrl + Alt + Space</kbd>).
            </div>
          </li>
        </ul>
      </div>
    ),
  },
  {
    id: "q4-2",
    category: "Global Hotkeys & Native Windows Injection",
    categoryIcon: "⌨️",
    question: "Why are single keys like ScrollLock and Pause recommended?",
    answer: (
      <p className="text-zinc-300 font-sans text-sm leading-relaxed">
        Most productivity apps do not use <code className="text-white font-mono">ScrollLock</code> or <code className="text-white font-mono">Pause</code>. Using a single dedicated physical key lets you tap or hold with a single finger without contorting your hand for 3-key chord shortcuts (<kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white font-mono text-[11px]">Ctrl+Alt+Shift+...</kbd>).
      </p>
    ),
  },
  {
    id: "q4-3",
    category: "Global Hotkeys & Native Windows Injection",
    categoryIcon: "⌨️",
    question: "How does Win32 HWND Caret Restoration guarantee accurate auto-pasting?",
    answer: (
      <p className="text-zinc-300 font-sans text-sm leading-relaxed">
        When you press your hotkey, Rusper immediately captures your active application&apos;s foreground window handle (<code className="text-[#FE551E] font-mono">HWND</code>) and text caret position. When transcription finishes, Rusper restores focus back to your exact window before dispatching native Win32 <code className="text-white font-mono">SendInput</code> keyboard events, preventing lost focus or misplaced text.
      </p>
    ),
  },

  // Category 5: Operating Modes & Glassmorphic HUD
  {
    id: "q5-1",
    category: "Operating Modes & Glassmorphic HUD",
    categoryIcon: "🎙️",
    question: "What is the difference between Push-to-Talk and Interactive Review Mode?",
    answer: (
      <div className="space-y-3 text-zinc-300 font-sans text-sm leading-relaxed">
        <ul className="space-y-2 pl-2">
          <li className="flex items-start gap-2">
            <span className="text-[#FE551E] mt-1 shrink-0">•</span>
            <div>
              <strong className="text-white">Push-to-Talk Capsule (Speed Mode):</strong> Hold your hotkey while talking. Releasing the key automatically transcribes and pastes the text directly at your cursor in under 300ms.
            </div>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#FE551E] mt-1 shrink-0">•</span>
            <div>
              <strong className="text-white">Interactive Review Mode (Control Mode):</strong> Tap your hotkey once to record. A sleek, floating glassmorphic pill appears with live controls:
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-2 font-mono text-xs">
                <div className="p-2 rounded bg-white/[0.03] border border-white/[0.06] flex items-center gap-1.5 text-zinc-300">
                  <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white text-[10px]">Enter</kbd>
                  <span className="text-[11px]">Inject Text</span>
                </div>
                <div className="p-2 rounded bg-white/[0.03] border border-white/[0.06] flex items-center gap-1.5 text-zinc-300">
                  <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white text-[10px]">Ctrl+C</kbd>
                  <span className="text-[11px]">Copy Text</span>
                </div>
                <div className="p-2 rounded bg-white/[0.03] border border-white/[0.06] flex items-center gap-1.5 text-zinc-300">
                  <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white text-[10px]">R</kbd>
                  <span className="text-[11px]">Re-record</span>
                </div>
                <div className="p-2 rounded bg-white/[0.03] border border-white/[0.06] flex items-center gap-1.5 text-zinc-300">
                  <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white text-[10px]">Esc</kbd>
                  <span className="text-[11px]">Dismiss</span>
                </div>
              </div>
            </div>
          </li>
        </ul>
      </div>
    ),
  },
  {
    id: "q5-2",
    category: "Operating Modes & Glassmorphic HUD",
    categoryIcon: "🎙️",
    question: "What safeguards prevent runaway recordings or infinite loops?",
    answer: (
      <div className="space-y-2 text-zinc-300 font-sans text-sm leading-relaxed">
        <p>Rusper includes multi-layered hardware safeguards:</p>
        <ul className="space-y-1.5 pl-2">
          <li className="flex items-start gap-2">
            <span className="text-[#FE551E] mt-1 shrink-0">•</span>
            <div><strong className="text-white">90-Second Runaway Protection:</strong> Automatically caps recordings to prevent runaway memory/API usage.</div>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#FE551E] mt-1 shrink-0">•</span>
            <div><strong className="text-white">15-Second Silence Detection:</strong> Automatically stops recording if no vocal signal is detected.</div>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#FE551E] mt-1 shrink-0">•</span>
            <div><strong className="text-white">Hallucination &amp; Empty Audio Filter:</strong> If you sneeze, clear your throat, or say nothing, Rusper leaves your text field completely untouched instead of pasting AI hallucinations.</div>
          </li>
        </ul>
      </div>
    ),
  },

  // Category 6: Sub-300ms Speed, Privacy & $0 BYOK Model
  {
    id: "q6-1",
    category: "Sub-300ms Speed, Privacy & $0 BYOK Model",
    categoryIcon: "⚡",
    question: "How does Rusper achieve sub-300ms transcription latency?",
    answer: (
      <p className="text-zinc-300 font-sans text-sm leading-relaxed">
        Rusper runs on <strong className="text-white">Groq&apos;s specialized Language Processing Units (LPUs)</strong>. Groq LPUs execute OpenAI&apos;s <strong className="text-[#FE551E]">Whisper Large v3 Turbo</strong> model in the cloud at <strong className="text-white">~216x real-time speed</strong>, giving you instantaneous transcription faster than local GPUs and without heating up your computer.
      </p>
    ),
  },
  {
    id: "q6-2",
    category: "Sub-300ms Speed, Privacy & $0 BYOK Model",
    categoryIcon: "⚡",
    question: "Why is Rusper 100% Free Forever with no monthly subscription?",
    answer: (
      <p className="text-zinc-300 font-sans text-sm leading-relaxed">
        Commercial dictation apps charge $12 to $20 every month primarily to cover their centralized server markups and paywalls. Rusper operates on the <strong className="text-white">BYOK (Bring Your Own Key)</strong> model—you plug in your own free API key from <a href="https://console.groq.com/keys" target="_blank" rel="noopener noreferrer" className="text-[#FE551E] hover:underline font-mono">console.groq.com</a>. Groq offers generous free-tier quotas that are more than enough for daily voice dictation.
      </p>
    ),
  },
  {
    id: "q6-3",
    category: "Sub-300ms Speed, Privacy & $0 BYOK Model",
    categoryIcon: "⚡",
    question: "Where is my voice audio stored, and who can access it?",
    answer: (
      <p className="text-zinc-300 font-sans text-sm leading-relaxed">
        Your audio is never sent to any third-party SaaS middleman, database, or telemetry service. It streams over encrypted HTTPS directly from your PC to your private Groq account. Rusper stores zero audio logs on disk or in the cloud.
      </p>
    ),
  },
  {
    id: "q6-4",
    category: "Sub-300ms Speed, Privacy & $0 BYOK Model",
    categoryIcon: "⚡",
    question: "Why does Rusper use only ~25 MB of RAM compared to 300+ MB on Electron?",
    answer: (
      <p className="text-zinc-300 font-sans text-sm leading-relaxed">
        Competitors package entire Chromium browsers and Node.js runtimes using Electron. Rusper is engineered natively in <strong className="text-white">Rust</strong> using <strong className="text-white">Tauri v2</strong> and the native Windows WASAPI audio subsystem, running at near-zero CPU and just <strong className="text-[#FE551E]">~25 MB of memory</strong>.
      </p>
    ),
  },
];

export default function FAQsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({
    "q1-1": true,
    "q2-1": true,
    "q6-1": true,
  });

  const toggleItem = (id: string) => {
    setOpenItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const filteredFAQs = useMemo(() => {
    return FAQ_DATA.filter((item) => {
      const matchesCategory =
        activeCategory === "all" || item.category === activeCategory;
      const matchesQuery =
        searchQuery.trim() === "" ||
        item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [searchQuery, activeCategory]);

  // Group filtered items by category
  const groupedFAQs = useMemo(() => {
    const map = new Map<string, FAQItem[]>();
    filteredFAQs.forEach((item) => {
      if (!map.has(item.category)) {
        map.set(item.category, []);
      }
      map.get(item.category)!.push(item);
    });
    return Array.from(map.entries());
  }, [filteredFAQs]);

  // Count items per category for sidebar badges
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: FAQ_DATA.length };
    FAQ_DATA.forEach((item) => {
      counts[item.category] = (counts[item.category] || 0) + 1;
    });
    return counts;
  }, []);

  return (
    <div className="relative min-h-screen bg-[#000000] text-[#f3f4f8] selection:bg-[#FE551E]/30 selection:text-white flex flex-col justify-between">
      
      {/* Top Navbar */}
      <Navbar />

      {/* Main Container */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-20 text-left">
        
        {/* Sleek Minimal Header */}
        <div className="mb-8 sm:mb-10 max-w-2xl">
          <h1 className="text-3xl sm:text-5xl font-barriecito text-white tracking-normal mb-1">
            Frequently Asked Questions
          </h1>
        </div>

        {/* Mobile Category Bar */}
        <div className="md:hidden mb-6 flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                  isActive
                    ? "skeuo-sidebar-active text-white font-semibold"
                    : "bg-white/[0.04] text-zinc-400 hover:text-white border border-white/[0.06]"
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Two Column Layout (Left Sticky Sidebar + Right Subtle Minimal Accordion) */}
        <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] lg:grid-cols-[270px_1fr] gap-8 lg:gap-14 items-start">
          
          {/* Left Sticky Sidebar */}
          <aside className="hidden md:flex flex-col gap-5 sticky top-24 self-start">
            
            {/* Search Input */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search topics..."
                className="w-full pl-9 pr-3 py-2 rounded-lg bg-white/[0.03] border border-white/[0.08] text-xs font-mono text-white placeholder-zinc-500 focus:border-[#FE551E]/60 focus:outline-none transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] font-mono text-zinc-500 hover:text-white"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Category Navigation Links */}
            <nav className="flex flex-col space-y-1.5">
              <div className="text-[11px] font-mono text-zinc-500 uppercase tracking-wider px-3 pb-1">
                Categories
              </div>
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.id;
                const count = categoryCounts[cat.id] || 0;
                return (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setActiveCategory(cat.id);
                      setSearchQuery("");
                    }}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 text-xs font-mono text-left transition-all ${
                      isActive
                        ? "skeuo-sidebar-active text-white font-semibold"
                        : "rounded-lg text-zinc-400 hover:text-white hover:bg-white/[0.03]"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 truncate">
                      <span className="text-xs shrink-0">{cat.icon}</span>
                      <span className={`truncate ${isActive ? "text-white font-semibold" : "text-zinc-300"}`}>
                        {cat.label}
                      </span>
                    </div>
                    <span className={`text-[11px] font-mono shrink-0 ml-1 ${isActive ? "text-zinc-300 font-semibold" : "text-zinc-500"}`}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Right Minimal Subtle Accordion Content */}
          <div className="min-w-0 space-y-10">
            {groupedFAQs.length === 0 ? (
              <div className="py-12 text-center text-zinc-500 font-mono text-xs space-y-2 border border-dashed border-white/[0.08] rounded-xl">
                <p className="text-zinc-300 font-medium">No questions matched your search query.</p>
                <p>Try searching for a different keyword or switch categories.</p>
              </div>
            ) : (
              groupedFAQs.map(([category, items]) => (
                <section key={category} className="space-y-1">
                  
                  {/* Category Header */}
                  <div className="flex items-center gap-2 pb-2.5 border-b border-white/[0.12] mb-1">
                    <span className="text-base">{items[0]?.categoryIcon}</span>
                    <h2 className="text-sm font-mono font-semibold uppercase tracking-wider text-zinc-200">
                      {category}
                    </h2>
                  </div>

                  {/* Minimal Subtle Accordion Items */}
                  <div className="divide-y divide-white/[0.06]">
                    {items.map((item) => {
                      const isOpen = !!openItems[item.id];
                      return (
                        <div key={item.id} className="py-3.5 transition-colors">
                          <button
                            onClick={() => toggleItem(item.id)}
                            className="w-full flex items-start justify-between gap-4 text-left group py-1"
                            aria-expanded={isOpen}
                          >
                            <h3 className={`text-sm sm:text-[15px] font-medium leading-snug transition-colors ${
                              isOpen
                                ? "text-white font-semibold"
                                : "text-zinc-300 group-hover:text-white"
                            }`}>
                              {item.question}
                            </h3>

                            <div className={`mt-0.5 shrink-0 transition-transform duration-200 ${
                              isOpen ? "text-[#FE551E]" : "text-zinc-500 group-hover:text-zinc-300"
                            }`}>
                              {isOpen ? (
                                <Minus className="w-4 h-4" />
                              ) : (
                                <Plus className="w-4 h-4" />
                              )}
                            </div>
                          </button>

                          {isOpen && (
                            <div className="pt-2.5 pb-2 pr-6 text-zinc-300 animate-in fade-in slide-in-from-top-1 duration-150">
                              {item.answer}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                </section>
              ))
            )}
          </div>

        </div>

        {/* Subtle 5XL Divider Line */}
        <div className="w-full max-w-5xl mx-auto border-t border-white/[0.08] mt-16 sm:mt-24" />

      </main>

      {/* Footer */}
      <Footer />

    </div>
  );
}
