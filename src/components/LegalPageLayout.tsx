import React from "react";
import Link from "next/link";
import { ArrowLeft, Mail, MapPin, Phone } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { COMPANY_CONTACT, LEGAL_LINKS } from "@/data/site";

interface LegalPageLayoutProps {
  title: string;
  eyebrow: string;
  updatedAt: string;
  currentPath: string;
  children: React.ReactNode;
}

export function LegalPageLayout({
  title,
  eyebrow,
  updatedAt,
  currentPath,
  children,
}: LegalPageLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8F9FB] text-[#181D24]">
      <Navbar />

      <main className="flex-1 bg-[#F8F9FB] py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 whitespace-nowrap text-xs font-semibold text-[#47515E] transition-colors hover:text-[#181D24]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Ana Sayfaya Dön</span>
          </Link>

          <article className="mt-6 rounded-3xl border border-[#CBD5E1] bg-[#ECEFF4] p-6 shadow-sm sm:p-10">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#1C8BF2] uppercase">
              {eyebrow}
            </p>
            <h1 className="mt-3 font-display text-2xl font-extrabold text-[#181D24] sm:text-3xl lg:text-4xl">
              {title}
            </h1>
            <p className="mt-2 text-xs font-medium text-[#47515E]">
              Son Güncelleme: {updatedAt}
            </p>

            <div className="mt-8 space-y-6 border-t border-[#CBD5E1] pt-8 text-sm leading-relaxed text-[#47515E] sm:text-[15px]">
              {children}
            </div>

            {/* Data Controller Contact Box */}
            <div className="mt-10 rounded-2xl border border-[#CBD5E1] bg-[#F8F9FB] p-5 sm:p-6">
              <p className="font-display text-sm font-bold text-[#0F172A]">
                Veri Sorumlusu ve İletişim Bilgileri
              </p>
              <div className="mt-3 space-y-2 text-xs text-[#475569] sm:text-sm">
                <p className="font-semibold text-[#0F172A]">
                  {COMPANY_CONTACT.brandName}
                </p>
                <p className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#475569]" />
                  <span>{COMPANY_CONTACT.address}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="h-4 w-4 shrink-0 text-[#475569]" />
                  <a
                    href={COMPANY_CONTACT.phoneHref}
                    className="font-medium text-[#0F172A] hover:text-[#1C8BF2]"
                  >
                    {COMPANY_CONTACT.phoneDisplay}
                  </a>
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="h-4 w-4 shrink-0 text-[#475569]" />
                  <a
                    href={`mailto:${COMPANY_CONTACT.email}`}
                    className="font-medium text-[#0F172A] hover:text-[#1C8BF2]"
                  >
                    {COMPANY_CONTACT.email}
                  </a>
                </p>
              </div>
            </div>

            {/* Other Legal Links */}
            <div className="mt-8 flex flex-wrap gap-3 border-t border-[#E2E8F0] pt-6">
              {LEGAL_LINKS.filter((l) => l.href !== currentPath).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#0F172A] hover:bg-white"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </article>
        </div>
      </main>

      <Footer />
    </div>
  );
}

