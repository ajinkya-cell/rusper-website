"use client";

import React, { useState, useMemo, useEffect, useRef } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Search, Plus, X } from "lucide-react";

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
  { id: "Speed, Privacy & $0 BYOK Model", label: "Speed, Privacy & BYOK", icon: "⚡" },
];

const FAQ_DATA: FAQItem[] = [
  // Category 1: Smart Prompt Engines & Dynamic Personas
  {
    id: "q1-1",
    category: "Smart Prompt Engines & Dynamic Personas",
    categoryIcon: "🧠",
    question: "How do Rusper's different prompt engines format the same raw voice recording?",
    answer: (
      <div className="space-y-3 text-ink-2  text-sm leading-relaxed">
        <p>
          Rusper doesn&apos;t just transcribe raw speech; it refines your spoken stream-of-consciousness through specialized LLM prompt personas. You can switch personas with one click in the Dashboard or create your own custom prompt:
        </p>
        <ul className="space-y-2 pl-2">
          <li className="flex items-start gap-2">
            <span className="text-rec mt-1 shrink-0">•</span>
            <div>
              <strong className="text-ink">💻 Developer &amp; Technical Specification:</strong> Preserves code signatures, camelCase, JSON formats, wraps variables in backticks (<code className="px-1.5 py-0.5 rounded-[8px] bg-panel text-rec text-xs font-mono">`userId`</code>), and detects spoken length/expansion cues.
            </div>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-rec mt-1 shrink-0">•</span>
            <div>
              <strong className="text-ink">🔥 Smart Self-Correction &amp; Emotion Stripping (Banger):</strong> Erases verbal venting, frustration, and throat-clearing while seamlessly resolving mid-sentence plan revisions.
            </div>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-rec mt-1 shrink-0">•</span>
            <div>
              <strong className="text-ink">✉️ Professional Email &amp; Workplace Message:</strong> Formats spoken rambles into clean, structured corporate emails or Slack updates with proper paragraphs, bullet points, and greetings.
            </div>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-rec mt-1 shrink-0">•</span>
            <div>
              <strong className="text-ink">📝 Executive Summary &amp; Action Items:</strong> Condenses meetings and brain dumps into scannable markdown bullet points.
            </div>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-rec mt-1 shrink-0">•</span>
            <div>
              <strong className="text-ink">✍️ Clean Verbatim:</strong> Minimal polish that fixes spelling, punctuation, and stutters while keeping 100% of your exact spoken words intact.
            </div>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-rec mt-1 shrink-0">•</span>
            <div>
              <strong className="text-ink">⚙️ Custom Persona:</strong> Write your own system instructions to format text however your specific workflow demands.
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
      <div className="space-y-3.5 text-ink-2  text-sm leading-relaxed">
        <p>
          In Developer Mode, the engine listens for spoken length and detail directives (e.g., <em className="text-ink">&quot;make it 50 words&quot;</em>, <em className="text-ink">&quot;enhance this prompt to more words&quot;</em>, <em className="text-ink">&quot;condense to 20 words&quot;</em>, <em className="text-ink">&quot;make a full spec&quot;</em>).
        </p>
        <p>When detected, Rusper:</p>
        <ol className="list-decimal list-inside space-y-1.5 pl-2 text-ink-2">
          <li>Strips out the spoken command trigger phrase entirely.</li>
          <li>Extracts your seed technical concept.</li>
          <li>Dynamically enriches it into a comprehensive developer specification matching your target length, incorporating inputs/outputs, edge case considerations, and architectural structure.</li>
        </ol>

        <div className="p-3.5 rounded-[18px] bg-panel border border-line space-y-2 text-xs">
          <div className="flex items-start gap-2">
            <span className="text-muted shrink-0">🗣️ Spoken Input:</span>
            <span className="text-ink-2 font-bold">&quot;create a fast api endpoint for uploading images make it 50 words&quot;</span>
          </div>
          <div className="flex items-start gap-2 pt-2 border-t border-line">
            <span className="text-rec shrink-0 font-bold">✨ Rusper Output:</span>
            <span className="text-ink leading-relaxed">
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
      <div className="space-y-3.5 text-ink-2  text-sm leading-relaxed">
        <p>
          When speaking naturally, we often backtrack, vent, or change our mind mid-sentence. Rusper&apos;s default <em className="text-ink">Banger</em> engine automatically resolves your final chosen thought while erasing discarded attempts and emotional commentary.
        </p>
        <div className="p-3.5 rounded-[18px] bg-panel border border-line space-y-2 text-xs">
          <div className="flex items-start gap-2">
            <span className="text-muted shrink-0">🗣️ Spoken Input:</span>
            <span className="text-ink-2 font-bold">&quot;Ugh I&apos;m so annoyed with this bug, wait no, let&apos;s actually just fix the database query by adding an index on user_id, yeah that should do it, oh wait also tell John to deploy it by 5pm.&quot;</span>
          </div>
          <div className="flex items-start gap-2 pt-2 border-t border-line">
            <span className="text-rec shrink-0 font-bold">✨ Rusper Output:</span>
            <span className="text-ink font-bold">&quot;Add an index on user_id to fix the database query, and tell John to deploy it by 5:00 PM.&quot;</span>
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
      <p className="text-ink-2  text-sm leading-relaxed">
        Yes! In the <strong className="text-ink">Prompts</strong> tab of the Rusper Dashboard, you can edit existing presets or write your own custom system prompt. You can configure it to output Markdown tables, JSON payloads, Jira ticket descriptions, or any custom persona your workflow requires.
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
      <div className="space-y-3 text-ink-2  text-sm leading-relaxed">
        <p>
          Voice Smart Editing is Rusper&apos;s superpower for rewriting existing text anywhere in Windows without manual copy-pasting:
        </p>
        <ol className="list-decimal list-inside space-y-1.5 pl-2">
          <li><strong className="text-ink">Highlight</strong> any text in any application (VS Code, Word, Chrome, Slack, Notion, etc.).</li>
          <li><strong className="text-ink">Press your Smart Edit hotkey</strong> (default <kbd className="px-1.5 py-0.5 rounded-[8px] bg-panel text-ink font-mono text-xs">Ctrl + Alt + Space</kbd> or custom key).</li>
          <li><strong className="text-ink">Speak your instruction</strong> (e.g., <em className="text-ink">&quot;translate this to Spanish&quot;</em>, <em className="text-ink">&quot;make this punchy&quot;</em>, <em className="text-ink">&quot;turn into bullet points&quot;</em>, <em className="text-ink">&quot;fix spelling and grammar&quot;</em>).</li>
          <li><strong className="text-ink">Release:</strong> Rusper sends your selection + voice instruction to Google Gemini (Gemini 3.5 Flash-Lite), transforms the text, and instantly replaces the highlighted selection in-place.</li>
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
      <div className="space-y-3 text-ink-2  text-sm leading-relaxed">
        <p>Any instruction you would give to an AI coding assistant or copy editor:</p>
        <div className="overflow-x-auto rounded-[18px] border border-line bg-panel">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-line bg-panel">
                <th className="p-3 text-ink-2 font-bold">Spoken Cue</th>
                <th className="p-3 text-ink-2 font-bold">What Rusper Does to Highlighted Text</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              <tr>
                <td className="p-3 text-ink font-bold">🗣️ &quot;Make it shorter and more direct&quot;</td>
                <td className="p-3 text-ink-2 ">Condenses verbose text into clear, punchy prose.</td>
              </tr>
              <tr>
                <td className="p-3 text-ink font-bold">🗣️ &quot;Translate this error handler to TypeScript&quot;</td>
                <td className="p-3 text-ink-2 ">Rewrites the highlighted code block into TypeScript.</td>
              </tr>
              <tr>
                <td className="p-3 text-ink font-bold">🗣️ &quot;Turn this paragraph into a 3-bullet action list&quot;</td>
                <td className="p-3 text-ink-2 ">Converts narrative text into structured markdown bullets.</td>
              </tr>
              <tr>
                <td className="p-3 text-ink font-bold">🗣️ &quot;Fix grammar and make the tone professional&quot;</td>
                <td className="p-3 text-ink-2 ">Polishes tone and syntax while preserving core meaning.</td>
              </tr>
              <tr>
                <td className="p-3 text-ink font-bold">🗣️ &quot;Add JSDoc documentation to this function&quot;</td>
                <td className="p-3 text-ink-2 ">Injects parameter and return types above the highlighted function.</td>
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
      <p className="text-ink-2  text-sm leading-relaxed">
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
      <p className="text-ink-2  text-sm leading-relaxed">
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
      <div className="space-y-3 text-ink-2  text-sm leading-relaxed">
        <p>
          Standard speech models frequently mishear specialized tech stacks, uncommon proper nouns, and niche jargon. Rusper features a dedicated Custom Vocabulary engine with <strong className="text-ink">Sounds-Like (Phonetic) Mapping</strong>:
        </p>
        <div className="overflow-x-auto rounded-[18px] border border-line bg-panel">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-line bg-panel">
                <th className="p-3 text-ink-2 font-bold">Spoken / Heard As</th>
                <th className="p-3 text-ink-2 font-bold">Phonetic Rule</th>
                <th className="p-3 text-ink-2 font-bold">Replaced Injected Term</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              <tr>
                <td className="p-3 text-ink-2">&quot;cube cuddle&quot;</td>
                <td className="p-3 text-muted text-[11px]">sounds_like: &quot;cube cuddle&quot;</td>
                <td className="p-3 text-rec font-bold">kubectl</td>
              </tr>
              <tr>
                <td className="p-3 text-ink-2">&quot;pie torch&quot;</td>
                <td className="p-3 text-muted text-[11px]">sounds_like: &quot;pie torch&quot;</td>
                <td className="p-3 text-rec font-bold">PyTorch</td>
              </tr>
              <tr>
                <td className="p-3 text-ink-2">&quot;taw-ree&quot;</td>
                <td className="p-3 text-muted text-[11px]">sounds_like: &quot;taw-ree&quot;</td>
                <td className="p-3 text-rec font-bold">Tauri</td>
              </tr>
              <tr>
                <td className="p-3 text-ink-2">&quot;post gres&quot;</td>
                <td className="p-3 text-muted text-[11px]">sounds_like: &quot;post gres&quot;</td>
                <td className="p-3 text-rec font-bold">PostgreSQL</td>
              </tr>
              <tr>
                <td className="p-3 text-ink-2">&quot;super base&quot;</td>
                <td className="p-3 text-muted text-[11px]">sounds_like: &quot;super base&quot;</td>
                <td className="p-3 text-rec font-bold">Supabase</td>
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
      <div className="space-y-2 text-ink-2  text-sm leading-relaxed">
        <p>
          The moment you trigger dictation, Rusper&apos;s native Rust engine queries the Windows Win32 API to inspect the active foreground window&apos;s process name, window title, and application category:
        </p>
        <ul className="space-y-1.5 pl-2">
          <li className="flex items-start gap-2">
            <span className="text-rec mt-1 shrink-0">•</span>
            <div><strong className="text-ink">In VS Code / Terminal:</strong> Automatically optimizes for technical formatting, code variables, camelCase/snake_case, and backtick wrapping.</div>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-rec mt-1 shrink-0">•</span>
            <div><strong className="text-ink">In Slack / Teams / Discord:</strong> Optimizes for quick, direct workplace communication.</div>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-rec mt-1 shrink-0">•</span>
            <div><strong className="text-ink">In Outlook / Word / Google Docs:</strong> Optimizes for structured executive emails and formal documents.</div>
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
      <div className="space-y-2.5 text-ink-2  text-sm leading-relaxed">
        <p>Rusper supports single-key hardware triggers and custom modifier combinations:</p>
        <ul className="space-y-2 pl-2">
          <li className="flex items-start gap-2">
            <span className="text-rec mt-1 shrink-0">•</span>
            <div>
              <strong className="text-ink">Dedicated Single Keys (Zero Hand Strain):</strong>{" "}
              <kbd className="px-1.5 py-0.5 rounded-[8px] bg-panel text-ink font-mono text-[11px]">ScrollLock</kbd> (Default),{" "}
              <kbd className="px-1.5 py-0.5 rounded-[8px] bg-panel text-ink font-mono text-[11px]">Pause / Break</kbd>,{" "}
              <kbd className="px-1.5 py-0.5 rounded-[8px] bg-panel text-ink font-mono text-[11px]">Insert</kbd>,{" "}
              <kbd className="px-1.5 py-0.5 rounded-[8px] bg-panel text-ink font-mono text-[11px]">F8</kbd>,{" "}
              <kbd className="px-1.5 py-0.5 rounded-[8px] bg-panel text-ink font-mono text-[11px]">F9</kbd>,{" "}
              <kbd className="px-1.5 py-0.5 rounded-[8px] bg-panel text-ink font-mono text-[11px]">F12</kbd>.
            </div>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-rec mt-1 shrink-0">•</span>
            <div>
              <strong className="text-ink">Modifier Combinations:</strong>{" "}
              <kbd className="px-1.5 py-0.5 rounded-[8px] bg-panel text-ink font-mono text-[11px]">Ctrl + Shift + Space</kbd>,{" "}
              <kbd className="px-1.5 py-0.5 rounded-[8px] bg-panel text-ink font-mono text-[11px]">Alt + Space</kbd>,{" "}
              <kbd className="px-1.5 py-0.5 rounded-[8px] bg-panel text-ink font-mono text-[11px]">Ctrl + Alt + D</kbd>,{" "}
              <kbd className="px-1.5 py-0.5 rounded-[8px] bg-panel text-ink font-mono text-[11px]">Ctrl + Alt + S</kbd>, or any custom key builder.
            </div>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-rec mt-1 shrink-0">•</span>
            <div>
              <strong className="text-ink">Separate Smart Edit Hotkey:</strong> You can assign an independent shortcut specifically for Voice Smart Editing (e.g. <kbd className="px-1.5 py-0.5 rounded-[8px] bg-panel text-ink font-mono text-[11px]">Ctrl + Alt + Space</kbd>).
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
      <p className="text-ink-2  text-sm leading-relaxed">
        Most productivity apps do not use <code className="text-ink font-mono">ScrollLock</code> or <code className="text-ink font-mono">Pause</code>. Using a single dedicated physical key lets you tap or hold with a single finger without contorting your hand for 3-key chord shortcuts (<kbd className="px-1.5 py-0.5 rounded-[8px] bg-panel text-ink font-mono text-[11px]">Ctrl+Alt+Shift+...</kbd>).
      </p>
    ),
  },
  {
    id: "q4-3",
    category: "Global Hotkeys & Native Windows Injection",
    categoryIcon: "⌨️",
    question: "How does Win32 HWND Caret Restoration guarantee accurate auto-pasting?",
    answer: (
      <p className="text-ink-2  text-sm leading-relaxed">
        When you press your hotkey, Rusper immediately captures your active application&apos;s foreground window handle (<code className="text-rec font-mono">HWND</code>) and text caret position. When transcription finishes, Rusper restores focus back to your exact window before dispatching native Win32 <code className="text-ink font-mono">SendInput</code> keyboard events, preventing lost focus or misplaced text.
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
      <div className="space-y-3 text-ink-2  text-sm leading-relaxed">
        <ul className="space-y-2 pl-2">
          <li className="flex items-start gap-2">
            <span className="text-rec mt-1 shrink-0">•</span>
            <div>
              <strong className="text-ink">Push-to-Talk Capsule (Speed Mode):</strong> Hold your hotkey while talking. Releasing the key automatically transcribes and pastes the text directly at your cursor, about 1 second end to end.
            </div>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-rec mt-1 shrink-0">•</span>
            <div>
              <strong className="text-ink">Interactive Review Mode (Control Mode):</strong> Tap your hotkey once to record. A sleek, floating glassmorphic pill appears with live controls:
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-2 text-xs">
                <div className="p-2 rounded-[8px] bg-panel border border-line flex items-center gap-1.5 text-ink-2">
                  <kbd className="px-1.5 py-0.5 rounded-[8px] bg-panel text-ink text-[10px]">Enter</kbd>
                  <span className="text-[11px]">Inject Text</span>
                </div>
                <div className="p-2 rounded-[8px] bg-panel border border-line flex items-center gap-1.5 text-ink-2">
                  <kbd className="px-1.5 py-0.5 rounded-[8px] bg-panel text-ink text-[10px]">Ctrl+C</kbd>
                  <span className="text-[11px]">Copy Text</span>
                </div>
                <div className="p-2 rounded-[8px] bg-panel border border-line flex items-center gap-1.5 text-ink-2">
                  <kbd className="px-1.5 py-0.5 rounded-[8px] bg-panel text-ink text-[10px]">R</kbd>
                  <span className="text-[11px]">Re-record</span>
                </div>
                <div className="p-2 rounded-[8px] bg-panel border border-line flex items-center gap-1.5 text-ink-2">
                  <kbd className="px-1.5 py-0.5 rounded-[8px] bg-panel text-ink text-[10px]">Esc</kbd>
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
      <div className="space-y-2 text-ink-2  text-sm leading-relaxed">
        <p>Rusper includes multi-layered hardware safeguards:</p>
        <ul className="space-y-1.5 pl-2">
          <li className="flex items-start gap-2">
            <span className="text-rec mt-1 shrink-0">•</span>
            <div><strong className="text-ink">90-Second Runaway Protection:</strong> Automatically caps recordings to prevent runaway memory/API usage.</div>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-rec mt-1 shrink-0">•</span>
            <div><strong className="text-ink">15-Second Silence Detection:</strong> Automatically stops recording if no vocal signal is detected.</div>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-rec mt-1 shrink-0">•</span>
            <div><strong className="text-ink">Hallucination &amp; Empty Audio Filter:</strong> If you sneeze, clear your throat, or say nothing, Rusper leaves your text field completely untouched instead of pasting AI hallucinations.</div>
          </li>
        </ul>
      </div>
    ),
  },

  // Category 6: Speed, Privacy & $0 BYOK Model
  {
    id: "q6-1",
    category: "Speed, Privacy & $0 BYOK Model",
    categoryIcon: "⚡",
    question: "How fast is Rusper?",
    answer: (
      <p className="text-ink-2  text-sm leading-relaxed">
        <strong className="text-ink">About 1 second, end to end</strong>, from letting go of the key to text at your cursor. Rusper streams your voice to Google&apos;s <strong className="text-rec">Gemini 3.5 Transcribe Live</strong> <strong className="text-ink">while you are still talking</strong>, so the transcript is already finished the moment you let go of the key. The cleanup pass runs on the fast <strong className="text-ink">Gemini 3.5 Flash-Lite</strong> model. It all happens in the cloud, so there&apos;s no heavy local model heating up your computer. If Gemini ever hiccups, Rusper falls back automatically (and to Groq, if you&apos;ve added an optional backup key).
      </p>
    ),
  },
  {
    id: "q6-2",
    category: "Speed, Privacy & $0 BYOK Model",
    categoryIcon: "⚡",
    question: "Why is Rusper 100% Free Forever with no monthly subscription?",
    answer: (
      <p className="text-ink-2  text-sm leading-relaxed">
        Commercial dictation apps charge $12 to $20 every month primarily to cover their centralized server markups and paywalls. Rusper operates on the <strong className="text-ink">BYOK (Bring Your Own Key)</strong> model—you plug in your own free Gemini API key from <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener noreferrer" className="text-rec hover:underline">Google AI Studio</a>. Its free tier is plenty for everyday dictation.
      </p>
    ),
  },
  {
    id: "q6-3",
    category: "Speed, Privacy & $0 BYOK Model",
    categoryIcon: "⚡",
    question: "Where is my voice audio stored, and who can access it?",
    answer: (
      <p className="text-ink-2  text-sm leading-relaxed">
        Your audio is never sent to any third-party SaaS middleman, database, or telemetry service. It streams over encrypted HTTPS directly from your PC to Google Gemini using your own API key. Rusper stores zero audio logs on disk or in the cloud.
      </p>
    ),
  },
  {
    id: "q6-4",
    category: "Speed, Privacy & $0 BYOK Model",
    categoryIcon: "⚡",
    question: "Why does Rusper use only ~25 MB of RAM compared to 300+ MB on Electron?",
    answer: (
      <p className="text-ink-2  text-sm leading-relaxed">
        Competitors package entire Chromium browsers and Node.js runtimes using Electron. Rusper is engineered natively in <strong className="text-ink">Rust</strong> using <strong className="text-ink">Tauri v2</strong> and the native Windows WASAPI audio subsystem, running at near-zero CPU and just <strong className="text-rec">~25 MB of memory</strong>.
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

  // Keyboard first: "/" jumps to search.
  const searchRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "/" && !(e.target as HTMLElement).closest("input, textarea")) {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-20 text-left">
        <div className="grid grid-cols-1 lg:grid-cols-[290px_1fr] gap-6 lg:gap-8 items-start">
          {/* Sidebar */}
          <aside className="lg:sticky lg:top-28 self-start space-y-4">
            <div className="anim-rise px-1">
              <span className="kicker text-rec">Help desk</span>
              <h1 className="mt-2 text-[40px] sm:text-[48px] font-black tracking-[-.04em] leading-[1]">Questions? Ask away.</h1>
              <p className="mt-3 text-[16px] text-ink-2">Everything people ask about Rusper, in plain words.</p>
            </div>

            <div className="relative anim-rise" style={{ animationDelay: ".05s" }}>
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" strokeWidth={3} />
              <input
                ref={searchRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search…"
                className="field !rounded-full !pl-11 !pr-12"
                aria-label="Search questions"
              />
              {searchQuery ? (
                <button
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full grid place-items-center text-muted hover:text-rec hover:bg-rec-soft hover:rotate-90 transition-all duration-300"
                  style={{ transitionTimingFunction: "var(--spring)" }}
                >
                  <X className="w-4 h-4" strokeWidth={3} />
                </button>
              ) : (
                <span className="kbd absolute right-3 top-1/2 -translate-y-1/2">/</span>
              )}
            </div>

            <nav className="flex lg:flex-col gap-2 overflow-x-auto no-scrollbar lg:overflow-visible pb-1 lg:pb-0 lg:rounded-[34px] lg:bg-panel lg:p-2.5">
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    aria-pressed={isActive}
                    onClick={() => {
                      setActiveCategory(cat.id);
                      setSearchQuery("");
                    }}
                    className="chip lg:w-full lg:justify-between lg:!h-12 shrink-0"
                  >
                    <span className="flex items-center gap-2.5 truncate">
                      <span>{cat.icon}</span>
                      <span className="truncate">{cat.label}</span>
                    </span>
                    <span className="count">{categoryCounts[cat.id] || 0}</span>
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Board */}
          <div className="min-w-0 space-y-8">
            {groupedFAQs.length === 0 ? (
              <div className="anim-pop rounded-[34px] bg-panel py-16 px-6 text-center">
                <div className="relative w-24 h-24 mx-auto mb-5 anim-float">
                  <span className="absolute inset-0 rounded-full border-[3px] border-dashed border-line anim-spin-slow" />
                  <span className="absolute inset-4 rounded-full bg-card grid place-items-center">
                    <span className="w-4 h-4 rounded-full bg-rec" />
                  </span>
                </div>
                <p className="text-[30px] font-black tracking-[-.02em]">Nothing yet.</p>
                <p className="mt-2 text-[16px] text-ink-2">Try another word, or ask us on the report page.</p>
              </div>
            ) : (
              groupedFAQs.map(([category, items], gi) => (
                <section key={category} className="anim-rise" style={{ animationDelay: `${gi * 0.05}s` }}>
                  <div className="flex items-center gap-2.5 px-2 mb-3">
                    <span className="text-lg">{items[0]?.categoryIcon}</span>
                    <h2 className="kicker text-muted">{category}</h2>
                    <span className="tag !h-6 !text-[11px]">{items.length}</span>
                  </div>

                  <div className="rounded-[34px] lg:rounded-[38px] bg-panel p-2.5 sm:p-3 space-y-2.5">
                    {items.map((item) => {
                      const isOpen = !!openItems[item.id];
                      return (
                        <div key={item.id} className={`rounded-[26px] bg-card transition-shadow duration-300 ${isOpen ? "shadow-[0_14px_30px_-18px_rgba(0,0,0,.35)]" : ""}`}>
                          <button
                            onClick={() => toggleItem(item.id)}
                            className="w-full flex items-start justify-between gap-4 text-left group p-4 sm:p-5"
                            aria-expanded={isOpen}
                          >
                            <h3 className="text-[18px] sm:text-[20px] font-extrabold tracking-[-.01em] leading-[1.25]">
                              {item.question}
                            </h3>
                            <span
                              className={`shrink-0 w-9 h-9 rounded-full grid place-items-center transition-all duration-300 ${
                                isOpen ? "bg-rec text-white rotate-45" : "bg-lime text-lime-ink group-hover:scale-110"
                              }`}
                              style={{ transitionTimingFunction: "var(--spring)" }}
                            >
                              <Plus className="w-5 h-5" strokeWidth={3} />
                            </span>
                          </button>

                          {isOpen && (
                            <div className="anim-drop px-4 sm:px-5 pb-5 text-ink-2 text-[15px] leading-[1.5] [&_strong]:text-ink [&_strong]:font-black">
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
      </main>

      <Footer />
    </div>
  );
}
