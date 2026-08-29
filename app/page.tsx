import React from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { SectionWhat } from "@/components/SectionWhat";
import { SectionHow } from "@/components/SectionHow";
import { SectionWhy } from "@/components/SectionWhy";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#000000] text-[#f3f4f8] selection:bg-[#FE551E]/30 selection:text-white flex flex-col justify-between">
      
      {/* Top Navigation Bar */}
      <Navbar />

      {/* Main Content Area */}
      <main className="flex-1 w-full flex flex-col">
        
        {/* Iconic Hero Stage */}
        <Hero />

        {/* Section 01: What */}
        <SectionWhat />

        {/* Section 02: How */}
        <SectionHow />

        {/* Section 03: Why */}
        <SectionWhy />

      </main>

      {/* Polished Typographic Footer */}
      <Footer />

    </div>
  );
}
