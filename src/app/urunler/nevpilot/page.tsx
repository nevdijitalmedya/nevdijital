import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ContactSection } from "@/components/home/ContactSection";
import { NevPilotPageContent } from "@/components/products/NevPilotPageContent";

export const metadata: Metadata = {
  title: "NevPilot — Sosyal Medya Yönetim Otomasyonu",
  description:
    "Marka dilinizi bozmadan sosyal medyayı otopilota alın. Kurumsal kurallarınıza sadık içerik üretin, mobilden tek tıkla onaylayın ve birleşik gelen kutusundan tüm mesajları yönetin.",
};

export default function NevPilotPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0F172A]">
      <Navbar />
      <main className="flex-1">
        <NevPilotPageContent />
        <ContactSection
          defaultTopic="Sistem Entegrasyonu & Otomasyon (NevCore / NevPilot)"
          showOfficeImage={false}
        />
      </main>
      <Footer />
    </div>
  );
}
