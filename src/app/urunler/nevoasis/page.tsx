import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ContactSection } from "@/components/home/ContactSection";
import { NevOasisPageContent } from "@/components/products/NevOasisPageContent";

export const metadata: Metadata = {
  title: "NevOasis — Stratejik Karar Mimarisi",
  description:
    "Yeni ürün, kampanya ve ihracat adımlarınızı harcama öncesi 72 saatte analiz edin; dijital vitrininizi hizalayıp reklam bütçenizi 15 günlük saha nabzı ve aylık canlı kalibrasyonla yönetin.",
};

export default function NevOasisPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0F172A]">
      <Navbar />
      <main className="flex-1">
        <NevOasisPageContent />
        <ContactSection
          defaultTopic="Pazar Analizi, Reklam Bütçesi & İmaj Yönlendirme (NevOasis)"
          showOfficeImage={false}
        />
      </main>
      <Footer />
    </div>
  );
}
