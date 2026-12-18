"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Factory,
  Handshake,
  Megaphone,
  Rocket,
  ShoppingBag,
} from "lucide-react";
import { SectorVisual } from "@/components/EditorialVisuals";
import { Reveal } from "@/components/MotionPrimitives";

interface SectorItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  accent: string;
  softBg: string;
  summary: string;
  highlights: string[];
  recommendedProducts: { name: string; href: string; color: string }[];
}

const SECTORS: SectorItem[] = [
  {
    id: "uretim",
    label: "Üretim, Fabrika & İhracat",
    icon: Factory,
    accent: "#10B981",
    softBg: "#ECFDF5",
    summary:
      "İhracat ve üretim bandı öncesi NevOasis risk testi, bayi sipariş portalları ve muhasebe/stok programlarıyla tam entegrasyon.",
    highlights: [
      "Yeni pazar veya yeni ürün yatırımı öncesi 1–2 iş gününde risk doğrulaması",
      "Bayileriniz için 7/24 açık, dinamik fiyat ve iskonto tanımlı sipariş ekranları",
      "Mevcut muhasebe ve depo programlarınızla çift yönlü, hatasız veri akışı",
    ],
    recommendedProducts: [
      { name: "NevOasis", href: "/urunler/nevoasis", color: "#F59E0B" },
      { name: "NevCore", href: "/urunler/nevcore", color: "#10B981" },
    ],
  },
  {
    id: "eticaret",
    label: "E-Ticaret, Perakende & Markalar",
    icon: ShoppingBag,
    accent: "#F59E0B",
    softBg: "#FFFBEB",
    summary:
      "NevPilot ile aksamayan içerik ve mesaj yönetimi; NevCore ile pazaryeri, canlı stok ve çift kasa kontrolü.",
    highlights: [
      "Trendyol, ÇiçekSepeti, Amazon ve kendi sitenizde anlık otomatik stok düşümü",
      "Yurt içi TL ve yurt dışı USD kasa dengesinin birbirine karışmadan takibi",
      "Marka dilinize sadık düzenli sosyal medya, SEO içeriği ve tek gelen kutusu",
    ],
    recommendedProducts: [
      { name: "NevPilot", href: "/urunler/nevpilot", color: "#1C8BF2" },
      { name: "NevCore", href: "/urunler/nevcore", color: "#10B981" },
    ],
  },
  {
    id: "ajanslar",
    label: "Ajanslar & Pazarlama Ekipleri",
    icon: Megaphone,
    accent: "#1C8BF2",
    softBg: "#EFF6FF",
    summary:
      "NevPilot ajans bayiliği ile şifresiz müşteri onay akışı ve NevOasis ile müşteri reklam bütçelerini koruyan ön analiz gücü.",
    highlights: [
      "Müşteri şifrelerine ihtiyaç duymadan mobilden tek tıkla içerik onay süreci",
      "Kampanya yayına alınmadan önce reklam bütçesini koruyan ön risk testi",
      "Çoklu marka yönetiminde sıfır dil kayması sağlayan yasaklı kelime kalkanı",
    ],
    recommendedProducts: [
      { name: "NevPilot", href: "/urunler/nevpilot", color: "#1C8BF2" },
      { name: "NevOasis", href: "/urunler/nevoasis", color: "#F59E0B" },
    ],
  },
  {
    id: "startuplar",
    label: "Startuplar & Ar-Ge Merkezleri",
    icon: Rocket,
    accent: "#0F172A",
    softBg: "#F1F5F9",
    summary:
      "Büyük yatırımlara girmeden önce ürün-pazar uyumunu günler içinde doğrulama ve ölçeklenebilir, güvenli yazılım altyapısı.",
    highlights: [
      "Yüksek geliştirme maliyetine girmeden önce senaryo ve fiyatlandırma doğrulaması",
      "Büyüyen iş modeline ayak uyduran esnek, KVKK uyumlu özel yazılım mimarisi",
      "Yatırımcı sunumları için net, ölçülebilir doğrulama ve aksiyon çıktıları",
    ],
    recommendedProducts: [
      { name: "NevOasis", href: "/urunler/nevoasis", color: "#F59E0B" },
      { name: "NevPilot", href: "/urunler/nevpilot", color: "#1C8BF2" },
    ],
  },
];

export function SectorsAndPartnershipsSection() {
  const [activeId, setActiveId] = useState<string>(SECTORS[0].id);
  const activeSector =
    SECTORS.find((sector) => sector.id === activeId) ?? SECTORS[0];
  const ActiveIcon = activeSector.icon;

  return (
    <section
      id="sektorler"
      className="scroll-mt-24 border-b border-[#E2E8F0] bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#1C8BF2] uppercase">
            SEKTÖRLER VE STRATEJİK ORTAKLIKLAR
          </p>
          <h2 className="mt-3 font-display text-2xl font-extrabold text-[#0F172A] sm:text-3xl lg:text-4xl">
            Her Sektörün İşleyişine Uygun Çözümler.
          </h2>
        </Reveal>

        {/* Interactive Sector Tabs */}
        <div className="mt-10">
          <div
            role="tablist"
            aria-label="Sektör çözümleri"
            className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {SECTORS.map((sector) => {
              const Icon = sector.icon;
              const isSelected = sector.id === activeSector.id;
              return (
                <button
                  key={sector.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`sector-panel-${sector.id}`}
                  onClick={() => setActiveId(sector.id)}
                  className={`relative flex items-center gap-3 rounded-xl border px-4 py-3.5 text-left text-sm font-semibold transition-all ${
                    isSelected
                      ? "border-[#0F172A] bg-[#0F172A] text-white shadow-sm"
                      : "border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-[#CBD5E1] hover:bg-white hover:text-[#0F172A]"
                  }`}
                >
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                    style={{
                      backgroundColor: isSelected
                        ? "rgba(255,255,255,0.12)"
                        : "#FFFFFF",
                      color: isSelected ? "#FFFFFF" : sector.accent,
                    }}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0 leading-snug">{sector.label}</span>
                </button>
              );
            })}
          </div>

          <div
            id={`sector-panel-${activeSector.id}`}
            role="tabpanel"
            className="mt-5 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs sm:p-8"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSector.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12"
              >
                <div className="min-w-0 lg:col-span-7">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1 text-xs font-semibold text-[#0F172A]">
                    <ActiveIcon className="h-3.5 w-3.5 text-[#1C8BF2]" />
                    <span>{activeSector.label}</span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold text-[#0F172A] sm:text-2xl">
                    {activeSector.summary}
                  </h3>

                  <ul className="mt-5 space-y-3">
                    {activeSector.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm leading-relaxed text-[#475569]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0"
                          style={{ color: activeSector.accent }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[#E2E8F0] pt-5">
                    <span className="text-xs font-semibold text-[#475569]">
                      Öne Çıkan Ürünler:
                    </span>
                    {activeSector.recommendedProducts.map((prod) => (
                      <Link
                        key={prod.href}
                        href={prod.href}
                        className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#0F172A] hover:bg-white"
                      >
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: prod.color }}
                        />
                        <span>{prod.name}</span>
                        <ArrowRight className="h-3 w-3 text-[#475569]" />
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="min-w-0 lg:col-span-5">
                  <SectorVisual sectorId={activeSector.id} />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Strategic Dark Band #2: Kurumsal İş Birliği Kutusu (#0B1120) */}
        <Reveal delay={0.1} className="mt-12">
          <div
            id="is-birlikleri"
            className="scroll-mt-24 relative overflow-hidden rounded-3xl border border-white/10 bg-[#0B1120] p-7 text-white shadow-xl shadow-slate-900/15 sm:p-10"
          >
            <div className="dot-matrix-dark pointer-events-none absolute inset-0 opacity-80" />

            <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="min-w-0 lg:col-span-8">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#10B981]/35 bg-[#10B981]/15 px-3.5 py-1 text-[11px] font-semibold tracking-[0.12em] text-[#34D399] uppercase">
                  <Handshake className="h-3.5 w-3.5" />
                  <span>KURUMSAL İŞ BİRLİĞİ PROGRAMI</span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-extrabold text-white sm:text-3xl">
                  STK&apos;lar, İhracatçı Birlikleri ve Teknoparklar İçin Ortak
                  Simülasyon Merkezi
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                  Sabit yazılım veya teknik ekip maliyeti üstlenmeden
                  üyelerinize kendi logonuzla ihracat ve pazar doğrulama hizmeti
                  sunun; ortak merkez kurun veya kuluçka gruplarınızı toplu test
                  edin. Protokol öncesi seçeceğiniz 1 üye firmanız veya
                  girişiminiz için 1–2 iş gününde ücretsiz örnek simülasyon
                  hazırlıyoruz.
                </p>
              </div>

              <div className="flex flex-col items-start gap-4 lg:col-span-4 lg:items-end">
                <div className="w-full rounded-2xl border border-white/15 bg-[#111A2E] p-4 lg:max-w-xs">
                  <div className="flex items-center gap-2.5 text-xs font-semibold text-white">
                    <Building2 className="h-4 w-4 text-[#10B981]" />
                    <span>Protokol Öncesi Ücretsiz Örnek</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#CBD5E1]">
                    Seçeceğiniz 1 üye firma için 1–2 iş gününde örnek simülasyon
                    raporu.
                  </p>
                </div>

                <Link
                  href="#iletisim"
                  onClick={() => {
                    if (typeof window !== "undefined") {
                      window.dispatchEvent(
                        new CustomEvent("nev:select-topic", {
                          detail:
                            "Kurumsal İş Birliği — Dernek, İhracatçı Birliği, Teknopark, Fon",
                        })
                      );
                    }
                  }}
                  className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-white px-5 py-3.5 text-sm font-semibold text-[#0F172A] shadow-sm transition-colors hover:bg-[#F8FAFC] lg:w-auto"
                >
                  <span>Kurumsal İş Birliği Görüşmesi Planlayın</span>
                  <ArrowRight className="h-4 w-4 text-[#10B981]" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
