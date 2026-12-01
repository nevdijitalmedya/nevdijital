import React from 'react';
import SEO from '../components/SEO';
import Header from '../components/Header';
import Footer from '../components/Footer';

import HeroSection from '../components/home/HeroSection';
import DigitalTransformationSection from '../components/home/DigitalTransformationSection';
import ProcessSection from '../components/home/ProcessSection';
import SectoralSolutionsSection from '../components/home/SectoralSolutionsSection';
import RealProjectsSection from '../components/home/RealProjectsSection';
import AboutSection from '../components/home/AboutSection';
import FaqSection from '../components/home/FaqSection';
import ContactSection from '../components/home/ContactSection';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FA] dark:bg-[#090D14] text-[#0F172A] dark:text-slate-100 selection:bg-[#FFD23F] selection:text-[#0F172A] transition-colors duration-300">
      <SEO
        title="NEV DİJİTAL | Dijital Dönüşüm, Özel Yazılım & AI Otomasyon"
        description="NEV DİJİTAL; CRM ve teklif takip sistemleri, ERP/muhasebe API entegrasyonları, şirkete özel yazılım, bayi portalları ve 7/24 AI iş akışı otomasyonları geliştirir."
      />

      <Header />

      <main className="flex-1">
        <HeroSection />
        <DigitalTransformationSection />
        <ProcessSection />
        <SectoralSolutionsSection />
        <RealProjectsSection />
        <AboutSection />
        <FaqSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
