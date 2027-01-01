import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { CompatiblePlatformsSection } from "@/components/home/CompatiblePlatformsSection";
import { TransformationSection } from "@/components/home/TransformationSection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { ReferencesMarqueeSection } from "@/components/home/ReferencesMarqueeSection";
import { ProductsSection } from "@/components/home/ProductsSection";
import { TechnicalAuditSection } from "@/components/home/TechnicalAuditSection";
import { SectorsAndPartnershipsSection } from "@/components/home/SectorsAndPartnershipsSection";
import { WhyNevSection } from "@/components/home/WhyNevSection";
import { ContactSection } from "@/components/home/ContactSection";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#161D27]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <CompatiblePlatformsSection />
        <TransformationSection />
        <ProcessSection />
        <ReferencesMarqueeSection />
        <ProductsSection />
        <TechnicalAuditSection />
        <SectorsAndPartnershipsSection />
        <WhyNevSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
