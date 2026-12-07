import React from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { SectionWhat } from "@/components/SectionWhat";
import { SectionTry } from "@/components/SectionTry";
import { SectionHow } from "@/components/SectionHow";
import { SectionWhy } from "@/components/SectionWhy";
import { SectionCTA } from "@/components/SectionCTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 w-full">
        <Hero />
        <SectionWhat />
        <SectionTry />
        <SectionHow />
        <SectionWhy />
        <SectionCTA />
      </main>
      <Footer />
    </div>
  );
}
