"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative pt-10 sm:pt-14 pb-12 overflow-hidden text-left font-mono">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Machined Console Deck */}
        <div className="skeuo-bevel-card p-6 sm:p-8 mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8">
            
            {/* Brand in debossed socket */}
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl skeuo-inner-socket p-1.5 flex items-center justify-center">
                <Image
                  src="/logo.png"
                  alt="Rusper"
                  width={28}
                  height={28}
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <span className="font-serif italic text-2xl text-white block leading-none mb-1">
                  Rusper
                </span>
                <span className="text-[11px] text-zinc-500">
                  v0.1.0 • Open Source (AGPL-3.0)
                </span>
              </div>
            </div>

            {/* Nav & Ecosystem Links */}
            <div className="flex flex-wrap items-center gap-5 text-xs text-zinc-400">
              <Link href="/#what" className="hover:text-[#FE551E] transition-colors py-1">
                What
              </Link>
              <Link href="/#how" className="hover:text-[#FE551E] transition-colors py-1">
                How
              </Link>
              <Link href="/#why" className="hover:text-[#FE551E] transition-colors py-1">
                Why
              </Link>
              <Link href="/faqs" className="hover:text-[#FE551E] transition-colors py-1">
                FAQs
              </Link>
              <Link href="/read" className="hover:text-[#FE551E] transition-colors py-1">
                Read
              </Link>
              <Link href="/report" className="hover:text-[#FE551E] transition-colors py-1">
                Report Bug
              </Link>

              <a
                href="https://github.com/ajinkya-cell/rusper"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#FE551E] transition-colors inline-flex items-center gap-1 py-1"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3 h-3 text-zinc-600" />
              </a>

              <a
                href="https://github.com/ajinkya-cell/rusper/releases"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#FE551E] transition-colors inline-flex items-center gap-1 py-1"
              >
                <span>Releases</span>
                <ArrowUpRight className="w-3 h-3 text-zinc-600" />
              </a>
            </div>

          </div>
        </div>

        {/* Bottom Credits & Tag */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between text-[11px] text-zinc-500 gap-3 px-2">
          <div>
            &copy; {new Date().getFullYear()} Rusper (`flow-dictate`). 100% Free Forever via BYOK.
          </div>
          <div className="flex items-center gap-2 text-zinc-400">
            <span className="text-[#FE551E]">Rust</span>
            <span>•</span>
            <span>Tauri v2</span>
            <span>•</span>
            <span className="text-[#FE551E]">Groq LPUs</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
