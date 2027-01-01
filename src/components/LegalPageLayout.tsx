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
    <div className="flex min-h-screen flex-col bg-[#F4F6F9] text-[#161D27]">
      <Navbar />

      <main className="flex-1 bg-[#F4F6F9] py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 whitespace-nowrap text-xs font-semibold text-[#475569] transition-colors hover:text-[#1C8BF2]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Ana Sayfaya Dön</span>
          </Link>

          <article className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#1C8BF2] uppercase">
              {eyebrow}
            </p>
            <h1 className="mt-3 font-display text-2xl font-bold leading-[1.24] tracking-[-0.01em] text-[#161D27] sm:text-3xl lg:text-4xl">
              {title}
            </h1>
            <p className="mt-2 text-xs font-medium text-[#64748B]">
              Son Güncelleme: {updatedAt}
            </p>

            <div className="mt-8 space-y-6 border-t border-slate-200 pt-8 text-sm leading-relaxed text-[#475569] sm:text-[15px] [&_h2]:font-display [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-[#161D27] [&_strong]:text-[#161D27] [&_a]:text-[#1C8BF2]">
              {children}
            </div>

            {/* Data Controller Contact Box */}
            <div className="mt-10 rounded-2xl border border-slate-200 bg-[#F4F6F9] p-5 sm:p-6">
              <p className="font-display text-sm font-bold text-[#161D27]">
                Veri Sorumlusu ve İletişim Bilgileri
              </p>
              <div className="mt-3 space-y-2 text-xs text-[#475569] sm:text-sm">
                <p className="font-semibold text-[#161D27]">
                  {COMPANY_CONTACT.brandName}
                </p>
                <p className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]" />
                  <span>{COMPANY_CONTACT.address}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="h-4 w-4 shrink-0 text-[#059669]" />
                  <a
                    href={COMPANY_CONTACT.phoneHref}
                    className="font-medium text-[#161D27] hover:text-[#1C8BF2]"
                  >
                    {COMPANY_CONTACT.phoneDisplay}
                  </a>
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="h-4 w-4 shrink-0 text-[#1C8BF2]" />
                  <a
                    href={`mailto:${COMPANY_CONTACT.email}`}
                    className="font-medium text-[#161D27] hover:text-[#1C8BF2]"
                  >
                    {COMPANY_CONTACT.email}
                  </a>
                </p>
              </div>
            </div>

            {/* Other Legal Links */}
            <div className="mt-8 flex flex-wrap gap-3 border-t border-slate-200 pt-6">
              {LEGAL_LINKS.filter((l) => l.href !== currentPath).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-full border border-slate-200 bg-[#F4F6F9] px-4 py-2 text-xs font-semibold text-[#161D27] transition-colors hover:border-[#1C8BF2] hover:text-[#1C8BF2]"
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
