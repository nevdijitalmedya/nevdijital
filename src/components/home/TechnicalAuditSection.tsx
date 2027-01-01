"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ShieldAlert } from "lucide-react";
import { SystemAuditVisual } from "@/components/EditorialVisuals";
import { Reveal } from "@/components/MotionPrimitives";

export function TechnicalAuditSection() {
  const selectAuditTopic = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("nev:select-topic", {
          detail: "Aktif Reklam Yönetimi & Canlı Optimizasyon",
        })
      );
    }
  };

  return (
    <section className="relative overflow-hidden bg-[#161D27] py-12 text-white lg:py-14">
      <div
        aria-hidden="true"
        className="dot-matrix-dark pointer-events-none absolute inset-0 opacity-80"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#F59E0B] px-3.5 py-1 text-[11px] font-bold tracking-[0.1em] text-[#111827] uppercase">
                <ShieldAlert className="h-3.5 w-3.5" />
                <span>CANLI ÇALIŞMA RİTMİMİZ</span>
              </div>

              <h2 className="mt-4 font-display text-2xl font-semibold leading-[1.2] tracking-[-0.02em] text-white [text-wrap:balance] sm:text-3xl lg:text-4xl">
                Tek Seferlik Rapor Değil, Gerçek Satış Verisiyle Yaşayan Bir
                Verimlilik Sistemi.
              </h2>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                Sıradan analizler rafa kalkar; piyasa ise her hafta değişir. İlk
                72 saatte teşhisi koyuyor, reklam ve pazarlama araçlarınızı
                hizalayıp bütçenizi devreye alıyoruz. Ardından 15. gün hızlı saha
                nabzı ve ay sonu gerçek satış verisi kalibrasyonuyla reklam
                yorgunluğu başlamadan önce önlemler almanızı sağlıyoruz.
              </p>

              <div className="mt-7">
                <Link
                  href="#iletisim"
                  onClick={selectAuditTopic}
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#F59E0B] px-6 py-3.5 text-sm font-semibold text-[#111827] shadow-sm transition-colors hover:bg-[#FBBF24]"
                >
                  <span>Ücretsiz Ön İnceleme Talep Edin</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-5">
              <SystemAuditVisual />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

