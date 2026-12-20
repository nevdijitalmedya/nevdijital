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
          detail: "Mevcut Sistem Denetimi, Güvenlik ve İyileştirme",
        })
      );
    }
  };

  return (
    <section className="relative overflow-hidden bg-[#161D27] py-16 text-white lg:py-20">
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
                <span>MEVCUT ALTYAPINIZ İÇİN TEKNİK DENETİM</span>
              </div>

              <h2 className="mt-4 font-display text-2xl font-extrabold leading-tight text-white sm:text-3xl lg:text-4xl">
                Aksayan Yazılım ve Otomasyon Kurulumlarını Sıfırdan Başlamadan
                Onarıyoruz.
              </h2>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                Kendi imkânlarınızla veya bakımsız bırakılmış araçlarla
                kurduğunuz web siteleri, otomasyonlar ve yazılımlar performans
                kaybı ya da veri riski yaratıyorsa sıfırdan başlamak zorunda
                değilsiniz. Mevcut sisteminizi baştan sona denetliyor; güvenlik
                açıklarını, hız sorunlarını ve kopuk entegrasyonları onararak
                kurumsal standarda taşıyoruz.
              </p>

              <div className="mt-7">
                <Link
                  href="#iletisim"
                  onClick={selectAuditTopic}
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#F59E0B] px-6 py-3.5 text-sm font-semibold text-[#111827] shadow-sm transition-colors hover:bg-[#FBBF24]"
                >
                  <span>Sistem Denetimi Talep Edin</span>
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
