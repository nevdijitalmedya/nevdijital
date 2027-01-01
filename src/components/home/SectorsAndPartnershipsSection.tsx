"use client";

import React from "react";
import Link from "next/link";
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
import { Reveal } from "@/components/MotionPrimitives";

interface SectorItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  accent: string;
  image: string;
  imageAlt: string;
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
    image: "/images/Screenshot_14.jpg",
    imageAlt: "Üretim, Fabrika ve İhracat çözümleri",
    summary:
      "Üretim ve ihracat operasyonları için pazar doğrulaması ve entegre yazılım.",
    highlights: [
      "Yeni ürün ve ihracat pazarları için 72 saatte pazar doğrulaması ve reklam bütçesi kalkanı",
      "Muhasebe, depo ve üretim programlarınız arasında çift yönlü veri akışı",
      "Bayileriniz için 7/24 açık, dinamik fiyat ve iskonto tanımlı özel sipariş portalları",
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
    image: "/images/sektor-eticaret.jpg",
    imageAlt: "E-Ticaret, Perakende ve Markalar çözümleri",
    summary:
      "Çok kanallı satış, aktif reklam verimliliği ve finansal ayrıştırma.",
    highlights: [
      "Dijital kanallarda reklam bütçesi planlaması, aktif reklam yönetimi ve reklam yorgunluğu takibi",
      "Trendyol, Hepsiburada, Amazon ve web siteniz arasında anlık stok eşitlemesi",
      "Yurt içi TL ve ihracat USD kasalarının birbirine karışmadan ayrı takip edilmesi",
    ],
    recommendedProducts: [
      { name: "NevOasis", href: "/urunler/nevoasis", color: "#F59E0B" },
      { name: "NevCore", href: "/urunler/nevcore", color: "#10B981" },
      { name: "NevPilot", href: "/urunler/nevpilot", color: "#38BDF8" },
    ],
  },
  {
    id: "ajanslar",
    label: "Ajanslar & Pazarlama Ekipleri",
    icon: Megaphone,
    accent: "#38BDF8",
    image: "/images/sektor-ajans.jpg",
    imageAlt: "Ajanslar ve Pazarlama Ekipleri çözümleri",
    summary:
      "Çoklu marka yönetimi, bütçe koruma ve dönüşüm odaklı imaj yönlendirme.",
    highlights: [
      "Kampanya yayına alınmadan önce reklam bütçesini koruyan 72 saatlik ön doğrulama ve itiraz haritası",
      "Reklam ve pazarlama araçlarında dönüşüm odaklı imaj ve mesaj yönlendirmesi",
      "Çoklu marka yönetiminde şifresiz, mobilden tek tıkla içerik onay akışı",
    ],
    recommendedProducts: [
      { name: "NevOasis", href: "/urunler/nevoasis", color: "#F59E0B" },
      { name: "NevPilot", href: "/urunler/nevpilot", color: "#38BDF8" },
    ],
  },
  {
    id: "startuplar",
    label: "Startuplar & Ar-Ge Merkezleri",
    icon: Rocket,
    accent: "#F59E0B",
    image: "/images/sektor-startup.jpg",
    imageAlt: "Startuplar ve Ar-Ge Merkezleri çözümleri",
    summary:
      "Hızlı pazar doğrulaması ve ölçeklenebilir kapalı devre yazılım mimarisi.",
    highlights: [
      "Yüksek Ar-Ge veya lansman maliyetine girmeden önce ürün-pazar ve fiyat doğrulaması",
      "Büyüyen iş modeline ayak uyduran, kapalı devre ve KVKK uyumlu özel yazılım/entegrasyon",
      "Yönetim kurulu ve karar masaları için ölçülebilir pazar riski ve bütçe çıktıları",
    ],
    recommendedProducts: [
      { name: "NevOasis", href: "/urunler/nevoasis", color: "#F59E0B" },
      { name: "NevCore", href: "/urunler/nevcore", color: "#10B981" },
    ],
  },
];

export function SectorsAndPartnershipsSection() {
  return (
    <section
      id="sektorler"
      className="scroll-mt-24 border-y border-slate-200 bg-[#F4F6F9] py-12 lg:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-6 max-w-4xl">
          <h2 className="font-display text-2xl font-semibold leading-[1.2] tracking-[-0.02em] text-[#161D27] [text-wrap:balance] sm:text-3xl lg:whitespace-nowrap lg:text-[2.1rem]">
            Her Sektörün İşleyişine Uygun Çözümler.
          </h2>
        </Reveal>

        {/* All 4 Sectors Visible Simultaneously (Compact 4-Column Single-Row Grid) */}
        <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SECTORS.map((sector) => {
            const Icon = sector.icon;
            return (
              <article
                key={sector.id}
                className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-colors hover:border-slate-300"
              >
                <div className="relative h-32 w-full overflow-hidden bg-slate-100">
                  <img
                    src={sector.image}
                    alt={sector.imageAlt}
                    loading="eager"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-[#F4F6F9] px-2.5 py-1 text-xs font-semibold text-[#161D27]">
                      <span style={{ color: sector.accent }}>
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                      <span>{sector.label}</span>
                    </div>

                    <h3 className="mt-3 font-display text-sm font-semibold leading-snug text-[#161D27]">
                      {sector.summary}
                    </h3>

                    <ul className="mt-3 space-y-1.5">
                      {sector.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs leading-snug text-[#475569]"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-3.5 w-3.5 shrink-0"
                            style={{ color: sector.accent }}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-3 border-t border-slate-200 pt-3">
                    <span className="block text-[11px] font-semibold text-[#64748B]">
                      İlgili Çözümler
                    </span>
                    <div className="mt-2 flex flex-nowrap items-center gap-1">
                      {sector.recommendedProducts.map((prod) => (
                        <Link
                          key={prod.href}
                          href={prod.href}
                          className="inline-flex items-center gap-1 whitespace-nowrap rounded-md border border-slate-200 bg-[#F4F6F9] px-1.5 py-0.5 text-[10.5px] font-semibold text-[#161D27] transition-colors hover:border-[#1C8BF2] hover:text-[#1C8BF2]"
                        >
                          <span
                            className="h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{ backgroundColor: prod.color }}
                          />
                          <span>{prod.name}</span>
                          <ArrowRight className="h-2.5 w-2.5 shrink-0 text-[#64748B]" />
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Strategic Dark Band: Kurumsal İş Birliği Kutusu */}
        <Reveal delay={0.1} className="mt-10">
          <div
            id="is-birlikleri"
            className="scroll-mt-24 relative overflow-hidden rounded-3xl border border-white/10 bg-[#161D27] p-7 text-white shadow-xl shadow-slate-900/15 sm:p-10"
          >
            <div className="dot-matrix-dark pointer-events-none absolute inset-0 opacity-80" />

            <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="min-w-0 lg:col-span-8">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#F59E0B] px-3.5 py-1 text-[11px] font-bold tracking-[0.1em] text-[#111827] uppercase">
                  <Handshake className="h-3.5 w-3.5" />
                  <span>KURUMSAL İŞ BİRLİĞİ PROGRAMI</span>
                </div>

                <h3 className="mt-4 max-w-3xl font-display text-2xl font-semibold leading-[1.2] tracking-[-0.02em] text-white [text-wrap:balance] sm:text-3xl">
                  İş Dernekleri, İhracatçı Birlikleri ve Ajanslar İçin Ortak
                  Doğrulama Merkezi
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                  Sabit yazılım veya teknik ekip maliyeti üstlenmeden
                  üyelerinize veya müşterilerinize kendi kurumsal çatınız
                  altında pazar, ihracat ve bütçe doğrulama hizmeti sunun;
                  ortak merkez kurun veya toplu değerlendirme programları
                  oluşturun.
                </p>
              </div>

              <div className="flex flex-col items-start gap-4 lg:col-span-4 lg:items-end">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#F59E0B]/40 bg-[#1E2633] px-4 py-2 text-xs font-semibold text-[#F59E0B]">
                  <Building2 className="h-4 w-4 shrink-0" />
                  <span>72 Saatte Ücretsiz Örnek Çalışma</span>
                </div>

                <Link
                  href="#iletisim"
                  onClick={() => {
                    if (typeof window !== "undefined") {
                      window.dispatchEvent(
                        new CustomEvent("nev:select-topic", {
                          detail:
                            "Kurumsal İş Birliği & Ortak Doğrulama Merkezi",
                        })
                      );
                    }
                  }}
                  className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#F59E0B] px-5 py-2.5 text-[13px] font-semibold text-[#111827] shadow-sm transition-colors hover:bg-[#FBBF24] lg:w-auto"
                >
                  <span>Kurumsal İş Birliği Görüşmesi Planlayın</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
