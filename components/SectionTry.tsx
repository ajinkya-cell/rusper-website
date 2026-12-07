"use client";

import React, { useMemo, useState } from "react";
import { Plus, X, Sparkles } from "lucide-react";
import { Reveal, SectionHead } from "@/components/ui";
import { useToast } from "@/components/Providers";

/* ------------------------------------------------------- persona switcher */

const RAMBLE =
  "okay so um the login page is kinda broken on mobile like the button goes off screen no wait it's the input that overflows and honestly it's been annoying me all week can we fix it before the release on friday";

const PERSONAS = [
  {
    id: "dev",
    emoji: "💻",
    name: "Developer",
    out: (
      <>
        <b>Bug:</b> login form overflows on mobile.
        <br />
        The <code>&lt;input&gt;</code> exceeds the viewport width (not the submit button). Fix before Friday&apos;s release.
      </>
    ),
  },
  {
    id: "banger",
    emoji: "🔥",
    name: "Banger",
    out: <>The login input overflows on mobile. Let&apos;s fix it before Friday&apos;s release.</>,
  },
  {
    id: "email",
    emoji: "✉️",
    name: "Email",
    out: (
      <>
        Hi team,
        <br />
        <br />
        Quick flag: the login page input overflows on mobile screens. Could we fix this before the release on Friday?
        <br />
        <br />
        Thanks!
      </>
    ),
  },
  {
    id: "summary",
    emoji: "📝",
    name: "Summary",
    out: (
      <ul className="space-y-1.5">
        <li>• Login input overflows on mobile</li>
        <li>• Ongoing all week</li>
        <li>
          • <b>Action:</b> fix before Friday release
        </li>
      </ul>
    ),
  },
  {
    id: "verbatim",
    emoji: "✍️",
    name: "Verbatim",
    out: (
      <>
        Okay, so the login page is kinda broken on mobile. The button goes off screen — no wait, it&apos;s the input that
        overflows. Honestly, it&apos;s been annoying me all week. Can we fix it before the release on Friday?
      </>
    ),
  },
];

function PersonaSwitcher() {
  const [pid, setPid] = useState("dev");
  const p = PERSONAS.find((x) => x.id === pid)!;
  return (
    <Reveal className="rounded-[34px] lg:rounded-[38px] bg-panel p-4 sm:p-5 flex flex-col">
      <div className="px-1 pt-1">
        <h3 className="text-[26px] font-black tracking-[-.03em]">One ramble, five vibes</h3>
        <p className="mt-1 text-[15px] text-ink-2">Same messy sentence. Pick a persona, watch it change shape.</p>
      </div>

      {/* What I heard */}
      <div className="mt-4 rounded-[22px] border-[2.5px] border-dashed border-line p-4">
        <div className="kicker text-muted text-[11px] mb-1.5">What I heard</div>
        <p className="text-[15px] leading-[1.45] text-ink-2">
          {RAMBLE.split(" ").map((w, i) => {
            const filler = ["um", "like", "kinda", "honestly", "okay", "so"].includes(w);
            const fix = w === "no" || w === "wait";
            return (
              <span key={i} className={filler ? "line-through decoration-rec decoration-2 text-muted" : fix ? "text-rec" : ""}>
                {w}{" "}
              </span>
            );
          })}
        </p>
      </div>

      <div className="flex gap-2 overflow-x-auto no-scrollbar py-4 -mx-1 px-1">
        {PERSONAS.map((x) => (
          <button key={x.id} aria-pressed={pid === x.id} onClick={() => setPid(x.id)} className="chip">
            <span>{x.emoji}</span>
            {x.name}
          </button>
        ))}
      </div>

      <div key={pid} className="anim-pop task mt-auto min-h-[150px]">
        <div className="flex items-center justify-between mb-2">
          <span className="kicker text-rec text-[11px]">
            {p.emoji} {p.name}
          </span>
          <span className="tag !h-6 !text-[11px]">
            <Sparkles className="w-3 h-3" strokeWidth={3} /> tidied
          </span>
        </div>
        <div className="text-[18px] leading-[1.4] font-extrabold tracking-[-.01em] [&_code]:font-mono [&_code]:text-[15px] [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded-md [&_code]:bg-panel [&_code]:text-rec [&_b]:font-black">
          {p.out}
        </div>
      </div>
    </Reveal>
  );
}

/* ---------------------------------------------------------- vocab fixer */

const STARTER: [string, string][] = [
  ["cube cuddle", "kubectl"],
  ["pie torch", "PyTorch"],
  ["taw ree", "Tauri"],
  ["post gres", "Postgres"],
  ["super base", "Supabase"],
  ["next js", "Next.js"],
  ["rust per", "Rusper"],
];

function escapeRe(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function VocabFixer() {
  const toast = useToast();
  const [rules, setRules] = useState<[string, string][]>(STARTER);
  const [text, setText] = useState("deploy it with cube cuddle then train the pie torch model and store it in super base");
  const [heard, setHeard] = useState("");
  const [want, setWant] = useState("");

  const parts = useMemo(() => {
    if (!rules.length) return [{ t: text, fix: false }];
    const re = new RegExp(`\\b(${rules.map(([a]) => escapeRe(a)).join("|")})\\b`, "gi");
    const out: { t: string; fix: boolean; from?: string }[] = [];
    let last = 0;
    for (const m of text.matchAll(re)) {
      if (m.index! > last) out.push({ t: text.slice(last, m.index), fix: false });
      const rule = rules.find(([a]) => a.toLowerCase() === m[0].toLowerCase());
      out.push({ t: rule ? rule[1] : m[0], fix: true, from: m[0] });
      last = m.index! + m[0].length;
    }
    out.push({ t: text.slice(last), fix: false });
    return out;
  }, [text, rules]);

  const fixes = parts.filter((p) => p.fix).length;

  const add = (e: React.FormEvent) => {
    e.preventDefault();
    if (!heard.trim() || !want.trim()) return;
    const rule: [string, string] = [heard.trim().toLowerCase(), want.trim()];
    setRules((r) => [rule, ...r.filter(([a]) => a !== rule[0])]);
    setText((t) => `${t} and ${rule[0]}`);
    setHeard("");
    setWant("");
    toast(`Got it: "${rule[0]}" → ${rule[1]}`);
  };

  const remove = (a: string) => {
    const before = rules;
    setRules((r) => r.filter(([x]) => x !== a));
    toast(`Removed "${a}"`, { label: "Undo", run: () => setRules(before) });
  };

  return (
    <Reveal delay={0.08} className="rounded-[34px] lg:rounded-[38px] bg-panel p-4 sm:p-5 flex flex-col">
      <div className="px-1 pt-1">
        <h3 className="text-[26px] font-black tracking-[-.03em]">Names we should nail</h3>
        <p className="mt-1 text-[15px] text-ink-2">
          Teach it your words once. Type like you&apos;d say it — the fixes happen live.
        </p>
      </div>

      <label className="mt-4 block">
        <span className="sr-only">Say something</span>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={2}
          className="field resize-none !rounded-[22px] text-[16px] leading-[1.45]"
          placeholder="Type it. You do you."
        />
      </label>

      <div className="task mt-3 min-h-[92px]">
        <div className="flex items-center justify-between mb-1.5">
          <span className="kicker text-muted text-[11px]">What lands</span>
          <span className={`tag !h-6 !text-[11px] ${fixes ? "tag-accent" : ""}`}>
            {fixes} {fixes === 1 ? "fix" : "fixes"}
          </span>
        </div>
        <p className="text-[18px] leading-[1.45] font-extrabold tracking-[-.01em] break-words">
          {parts.map((p, i) =>
            p.fix ? (
              <span
                key={`${i}-${p.t}`}
                title={`heard "${p.from}"`}
                className="anim-pop inline-block px-2 rounded-[8px] bg-lime text-lime-ink"
              >
                {p.t}
              </span>
            ) : (
              <span key={i}>{p.t}</span>
            )
          )}
        </p>
      </div>

      <div className="flex flex-wrap gap-1.5 mt-4">
        {rules.map(([a, b]) => (
          <span key={a} className="anim-pop group inline-flex items-center gap-1.5 h-9 pl-3.5 pr-1 rounded-full bg-card text-[13px] font-extrabold">
            <button className="text-muted hover:text-ink" onClick={() => setText((t) => `${t} ${a}`)} title="Say it">
              {a}
            </button>
            <span className="text-rec">→</span>
            <span>{b}</span>
            <button
              onClick={() => remove(a)}
              aria-label={`Remove ${a}`}
              className="w-7 h-7 rounded-full grid place-items-center text-muted opacity-60 group-hover:opacity-100 hover:text-rec hover:bg-rec-soft hover:rotate-90 transition-all duration-300"
              style={{ transitionTimingFunction: "var(--spring)" }}
            >
              <X className="w-3.5 h-3.5" strokeWidth={3} />
            </button>
          </span>
        ))}
      </div>

      <form onSubmit={add} className="mt-4 flex flex-col sm:flex-row sm:items-center gap-2 p-1.5 rounded-[26px] sm:rounded-full bg-card">
        <input
          value={heard}
          onChange={(e) => setHeard(e.target.value)}
          placeholder="sounds like…"
          className="min-w-0 sm:flex-1 h-11 px-4 rounded-full bg-panel text-[15px] font-extrabold placeholder:text-muted outline-none focus:ring-2 focus:ring-rec"
          aria-label="What it sounds like"
        />
        <input
          value={want}
          onChange={(e) => setWant(e.target.value)}
          placeholder="should be…"
          className="min-w-0 sm:flex-1 h-11 px-4 rounded-full bg-panel text-[15px] font-extrabold placeholder:text-muted outline-none focus:ring-2 focus:ring-rec"
          aria-label="What it should become"
        />
        <button
          type="submit"
          aria-label="Add word"
          className="press press-round shrink-0 w-full sm:w-11 h-11 rounded-full bg-lime text-lime-ink grid place-items-center"
        >
          <Plus className="w-5 h-5" strokeWidth={3.2} />
        </button>
      </form>
    </Reveal>
  );
}

export function SectionTry() {
  return (
    <section id="try" className="relative px-4 sm:px-6 py-16 sm:py-24 scroll-mt-24">
      <div className="max-w-6xl mx-auto">
        <SectionHead
          kicker="Play with it"
          title="Talk messy. Read neat."
          sub="Rusper doesn't just transcribe. It knows where you're typing, fixes the names you use, and drops the waffle."
        />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <PersonaSwitcher />
          <VocabFixer />
        </div>
      </div>
    </section>
  );
}
