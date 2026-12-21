import React from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { MenuSection } from "@/components/MenuSection";
import { CateringSection } from "@/components/CateringSection";
import { LocationSection } from "@/components/LocationSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-brand-bg text-white">
      <Navbar />
      <main>
        <Hero />
        <MenuSection />
        <CateringSection />
        <LocationSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
