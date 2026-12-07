"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Wordmark } from "@/components/ui";

const LINKS = [
  { href: "/#what", label: "What" },
  { href: "/#try", label: "Try it" },
  { href: "/#how", label: "How" },
  { href: "/#why", label: "Why" },
  { href: "/faqs", label: "FAQs" },
  { href: "/read", label: "Read" },
  { href: "/report", label: "Report a bug" },
];

export function Footer() {
  return (
    <footer className="px-4 sm:px-6 pt-8 pb-10">
      <div className="max-w-6xl mx-auto rounded-[34px] bg-panel p-6 sm:p-8">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-8">
          <div>
            <Wordmark size={28} />
            <p className="mt-3 text-[15px] text-ink-2 max-w-xs">It&apos;s easier to speak than type. Open source (AGPL-3.0), made by one person who got tired of typing.</p>
            <div className="mt-4 flex items-center gap-2 text-[13px] font-extrabold text-muted">
              <span className="w-2.5 h-2.5 rounded-full bg-synced" />
              v0.1.0 · Windows 10 &amp; 11
            </div>
          </div>

          <div className="flex flex-wrap gap-2 md:max-w-[460px] md:justify-end">
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} className="chip">
                {l.label}
              </Link>
            ))}
            {[
              { href: "https://github.com/ajinkya-cell/rusper", label: "GitHub" },
              { href: "https://github.com/ajinkya-cell/rusper/releases", label: "Releases" },
            ].map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="chip">
                {l.label} <ArrowUpRight className="w-4 h-4 text-muted" strokeWidth={3} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[13px] font-extrabold text-muted">
          <span>© {new Date().getFullYear()} Rusper. Free forever via BYOK.</span>
          <span className="hidden sm:flex items-center gap-2">
            Shortcuts: <span className="kbd">Insert</span> demo <span className="kbd">T</span> theme <span className="kbd">D</span> dark
          </span>
        </div>
      </div>
    </footer>
  );
}
