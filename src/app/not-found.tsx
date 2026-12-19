import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8F9FB] text-[#181D24]">
      <Navbar />
      <main className="flex flex-1 items-center justify-center px-4 py-24">
        <div className="max-w-md text-center">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#1C8BF2] uppercase">
            404 · SAYFA BULUNAMADI
          </p>
          <h1 className="mt-3 font-display text-3xl font-extrabold text-[#181D24] sm:text-4xl">
            Aradığınız Sayfa Taşınmış Olabilir.
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#47515E]">
            NEV Dijital ana sayfasına dönerek çözümlerimizi ve ürünlerimizi
            inceleyebilirsiniz.
          </p>
          <div className="mt-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-[#1C8BF2] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1474CF]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Ana Sayfaya Dön</span>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
