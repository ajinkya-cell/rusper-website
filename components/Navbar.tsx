"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Github, Download, Menu, X } from "lucide-react";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 pt-3 px-3 sm:px-6">
      <div className="max-w-5xl rounded-full mx-auto skeuo-nav-deck px-4 sm:px-6 h-14 flex items-center justify-between">
        
        {/* Brand: Logo without background + Rusper Serif Italic */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="relative w-6 h-6 sm:w-7 sm:h-7 flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
            <Image
              src="/logo.png"
              alt="Rusper"
              width={26}
              height={26}
              className="w-full h-full object-contain"
              priority
            />
          </div>
          <span className="font-serif italic text-lg sm:text-xl tracking-tight text-white group-hover:text-[#FE551E] transition-colors">
            Rusper
          </span>
        </Link>

        {/* Center Nav: What, How, Why, FAQs, Report */}
        <nav className="hidden md:flex items-center gap-7 text-xs font-mono text-zinc-400">
          <Link
            href="/#what"
            className="hover:text-white transition-colors duration-150 py-1 hover:text-[#FE551E]"
          >
            What
          </Link>
          <Link
            href="/#how"
            className="hover:text-white transition-colors duration-150 py-1 hover:text-[#FE551E]"
          >
            How
          </Link>
          <Link
            href="/#why"
            className="hover:text-white transition-colors duration-150 py-1 hover:text-[#FE551E]"
          >
            Why
          </Link>
          <Link
            href="/faqs"
            className="hover:text-white transition-colors duration-150 py-1 hover:text-[#FE551E]"
          >
            FAQs
          </Link>
          <Link
            href="/read"
            className="hover:text-white transition-colors duration-150 py-1 hover:text-[#FE551E]"
          >
            Read
          </Link>
          <Link
            href="/report"
            className="hover:text-white transition-colors duration-150 py-1 hover:text-[#FE551E]"
          >
            Report
          </Link>
        </nav>

        {/* Right Actions: Recessed GitHub & Tactile Raised Download */}
        <div className="flex items-center gap-2.5">
          <a
            href="https://github.com/ajinkya-cell/rusper"
            target="_blank"
            rel="noopener noreferrer"
            className="w-8 h-8 rounded-lg skeuo-inner-socket-hover flex items-center justify-center text-zinc-300 hover:text-white transition-all"
            aria-label="GitHub Repository"
          >
            <Github className="w-4 h-4" />
          </a>

          <a
            href="https://github.com/ajinkya-cell/rusper/releases"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-mono font-semibold text-white skeuo-button-raised"
          >
            <Download className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>Download</span>
          </a>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-8 h-8 rounded-lg skeuo-inner-socket flex items-center justify-center text-zinc-400 hover:text-white"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4 text-zinc-300" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden max-w-6xl mx-auto mt-2 p-4 skeuo-bevel-card flex flex-col gap-3 font-mono text-xs animate-in fade-in slide-in-from-top-2 duration-150">
          <Link
            href="/#what"
            onClick={() => setMobileMenuOpen(false)}
            className="px-3 py-2 rounded-lg text-zinc-300 hover:text-white hover:bg-white/5"
          >
            What
          </Link>
          <Link
            href="/#how"
            onClick={() => setMobileMenuOpen(false)}
            className="px-3 py-2 rounded-lg text-zinc-300 hover:text-white hover:bg-white/5"
          >
            How
          </Link>
          <Link
            href="/#why"
            onClick={() => setMobileMenuOpen(false)}
            className="px-3 py-2 rounded-lg text-zinc-300 hover:text-white hover:bg-white/5"
          >
            Why
          </Link>
          <Link
            href="/faqs"
            onClick={() => setMobileMenuOpen(false)}
            className="px-3 py-2 rounded-lg text-zinc-300 hover:text-white hover:bg-white/5"
          >
            FAQs
          </Link>
          <Link
            href="/read"
            onClick={() => setMobileMenuOpen(false)}
            className="px-3 py-2 rounded-lg text-zinc-300 hover:text-white hover:bg-white/5"
          >
            Read
          </Link>
          <Link
            href="/report"
            onClick={() => setMobileMenuOpen(false)}
            className="px-3 py-2 rounded-lg text-zinc-300 hover:text-white hover:bg-white/5 text-[#FE551E]"
          >
            Report Bug
          </Link>
          <div className="pt-2 border-t border-white/10 flex items-center justify-between">
            <a
              href="https://github.com/ajinkya-cell/rusper"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-white flex items-center gap-1.5"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href="https://github.com/ajinkya-cell/rusper/releases"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-1.5 rounded-lg text-xs text-white skeuo-button-raised font-semibold"
            >
              Download .EXE
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
