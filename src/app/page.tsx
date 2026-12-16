import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { TransformationSection } from "@/components/home/TransformationSection";
import { ProductsSection } from "@/components/home/ProductsSection";
import { SectorsAndPartnershipsSection } from "@/components/home/SectorsAndPartnershipsSection";
import { WhyNevSection } from "@/components/home/WhyNevSection";
import { ContactSection } from "@/components/home/ContactSection";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-base text-ink">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ProcessSection />
        <TransformationSection />
        <ProductsSection />
        <SectorsAndPartnershipsSection />
        <WhyNevSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

