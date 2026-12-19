"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  RotateCcw,
} from "lucide-react";
import { Reveal } from "@/components/MotionPrimitives";
import { COMPANY_CONTACT, CONTACT_TOPICS } from "@/data/site";

interface ContactSectionProps {
  defaultTopic?: string;
}

export function ContactSection({ defaultTopic }: ContactSectionProps) {
  const [fullName, setFullName] = useState("");
  const [company, setCompany] = useState("");
  const [contact, setContact] = useState("");
  const [topic, setTopic] = useState<string>(
    defaultTopic &&
      CONTACT_TOPICS.includes(defaultTopic as (typeof CONTACT_TOPICS)[number])
      ? defaultTopic
      : CONTACT_TOPICS[0]
  );
  const [note, setNote] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const handleSelectTopic = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      if (
        customEvent.detail &&
        CONTACT_TOPICS.includes(
          customEvent.detail as (typeof CONTACT_TOPICS)[number]
        )
      ) {
        setTopic(customEvent.detail);
        setSubmitted(false);
      }
    };
    window.addEventListener("nev:select-topic", handleSelectTopic);
    return () =>
      window.removeEventListener("nev:select-topic", handleSelectTopic);
  }, []);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!fullName.trim() || !company.trim() || !contact.trim()) {
      setError(
        "Lütfen ad soyad, işletme/kurum adı ve iletişim bilginizi girin."
      );
      return;
    }
    setError("");
    setSubmitted(true);
  };

  const resetForm = () => {
    setFullName("");
    setCompany("");
    setContact("");
    setNote("");
    setError("");
    setSubmitted(false);
  };

  return (
    <section
      id="iletisim"
      className="scroll-mt-24 border-t border-[#CBD5E1] bg-[#ECEFF4] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Side: Heading + Portrait Photo + Direct Contact Info */}
          <Reveal className="min-w-0 lg:col-span-5">
            <h2 className="font-display text-2xl font-extrabold text-[#181D24] sm:text-3xl lg:text-4xl">
              İşinizi Hızlandırmanın İlk Adımını Bugün Atın.
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-[#47515E] sm:text-base">
              Teknik ekibimiz sistemi canlı olarak göstersin, mevcut
              programlarınıza en uygun yol haritasını birlikte çıkaralım.
            </p>

            <div className="mt-5 inline-flex items-center gap-2.5 rounded-xl border border-[#BFDBFE] bg-[#DBEAFE] px-4 py-2.5 text-xs font-semibold text-[#1E40AF] sm:text-sm">
              <Clock className="h-4 w-4 shrink-0" />
              <span>15 dakikalık canlı demo · Aynı iş günü dönüş</span>
            </div>

            {/* Vertical Portrait Image */}
            <div className="mt-6 overflow-hidden rounded-2xl border border-[#CBD5E1] bg-[#F8F9FB] shadow-sm">
              <img
                src="/images/Screenshot_27.jpg"
                alt="NEV Dijital kurumsal danışmanlık ve canlı demo görüşmesi"
                className="aspect-[3/4] max-h-[340px] w-full object-cover"
              />
            </div>

            {/* Direct Contact Details */}
            <div className="mt-5 space-y-3 rounded-2xl border border-[#CBD5E1] bg-[#F8F9FB] p-5 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#1E242B] text-[#10B981]">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[11px] font-medium text-[#47515E]">
                      Telefon / WhatsApp
                    </p>
                    <a
                      href={COMPANY_CONTACT.phoneHref}
                      className="text-sm font-bold text-[#181D24] transition-colors hover:text-[#1C8BF2]"
                    >
                      {COMPANY_CONTACT.phoneDisplay}
                    </a>
                  </div>
                </div>
                <a
                  href={COMPANY_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#A7F3D0] bg-[#D1FAE5] px-3 py-1.5 text-xs font-bold text-[#065F46] transition-colors hover:bg-[#A7F3D0]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>

              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#1E242B] text-[#1C8BF2]">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[11px] font-medium text-[#47515E]">
                    E-Posta
                  </p>
                  <a
                    href={`mailto:${COMPANY_CONTACT.email}`}
                    className="text-sm font-bold text-[#181D24] transition-colors hover:text-[#1C8BF2]"
                  >
                    {COMPANY_CONTACT.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#1E242B] text-[#F59E0B]">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[11px] font-medium text-[#47515E]">Ofis</p>
                  <p className="text-xs font-semibold leading-relaxed text-[#181D24] sm:text-sm">
                    {COMPANY_CONTACT.shortAddress}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Side Interactive Form */}
          <Reveal delay={0.1} className="min-w-0 lg:col-span-7">
            <div className="rounded-3xl border border-[#CBD5E1] bg-[#F8F9FB] p-6 shadow-md sm:p-8 lg:p-9">
              {submitted ? (
                <div className="py-8 text-center">
                  <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#A7F3D0] bg-[#D1FAE5] text-[#065F46]">
                    <CheckCircle2 className="h-7 w-7" />
                  </span>
                  <h3 className="mt-5 font-display text-2xl font-bold text-[#181D24]">
                    Talebiniz Başarıyla Alındı
                  </h3>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#47515E]">
                    Teşekkür ederiz,{" "}
                    <strong className="text-[#181D24]">{fullName}</strong>.{" "}
                    <strong className="text-[#181D24]">{company}</strong> için{" "}
                    <span className="font-semibold text-[#1C8BF2]">{topic}</span>{" "}
                    konusundaki talebiniz uzman ekibimize iletildi. En kısa
                    sürede{" "}
                    <strong className="text-[#181D24]">{contact}</strong>{" "}
                    üzerinden sizinle iletişime geçeceğiz.
                  </p>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="mt-7 inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-[#CBD5E1] bg-white px-5 py-2.5 text-sm font-semibold text-[#181D24] transition-colors hover:bg-[#ECEFF4]"
                  >
                    <RotateCcw className="h-4 w-4" />
                    <span>Yeni Talep Oluştur</span>
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#181D24]">
                      Ücretsiz Canlı Demo ve Ön Görüşme Formu
                    </h3>
                    <p className="mt-1 text-xs text-[#47515E]">
                      Bilgilerinizi bırakın, aynı iş günü içinde uygun zamanı
                      birlikte belirleyelim.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="nev-fullname"
                        className="mb-2 block text-xs font-semibold text-[#181D24]"
                      >
                        Adınız Soyadınız *
                      </label>
                      <input
                        id="nev-fullname"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Örn. Ahmet Yılmaz"
                        className="w-full rounded-xl border border-[#94A3B8] bg-white px-4 py-3 text-sm text-[#181D24] placeholder:text-[#64748B] transition-colors focus:border-[#1C8BF2] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="nev-company"
                        className="mb-2 block text-xs font-semibold text-[#181D24]"
                      >
                        İşletme / Kurum Adı *
                      </label>
                      <input
                        id="nev-company"
                        type="text"
                        required
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Örn. Anadolu Makina A.Ş."
                        className="w-full rounded-xl border border-[#94A3B8] bg-white px-4 py-3 text-sm text-[#181D24] placeholder:text-[#64748B] transition-colors focus:border-[#1C8BF2] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="nev-contact"
                      className="mb-2 block text-xs font-semibold text-[#181D24]"
                    >
                      Telefon veya E-Posta *
                    </label>
                    <input
                      id="nev-contact"
                      type="text"
                      required
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="05XX XXX XX XX veya ad@sirketiniz.com"
                      className="w-full rounded-xl border border-[#94A3B8] bg-white px-4 py-3 text-sm text-[#181D24] placeholder:text-[#64748B] transition-colors focus:border-[#1C8BF2] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="nev-topic"
                      className="mb-2 block text-xs font-semibold text-[#181D24]"
                    >
                      İlgilendiğiniz Konu *
                    </label>
                    <select
                      id="nev-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full rounded-xl border border-[#94A3B8] bg-white px-4 py-3 text-sm text-[#181D24] transition-colors focus:border-[#1C8BF2] focus:outline-none"
                    >
                      {CONTACT_TOPICS.map((option) => (
                        <option
                          key={option}
                          value={option}
                          className="bg-white text-[#181D24]"
                        >
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="nev-note"
                      className="mb-2 block text-xs font-semibold text-[#181D24]"
                    >
                      Kısa Notunuz{" "}
                      <span className="font-normal text-[#47515E]">
                        (Opsiyonel)
                      </span>
                    </label>
                    <textarea
                      id="nev-note"
                      rows={3}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Öncelikli ihtiyacınızı veya kullandığınız programları kısaca yazabilirsiniz."
                      className="w-full resize-none rounded-xl border border-[#94A3B8] bg-white px-4 py-3 text-sm text-[#181D24] placeholder:text-[#64748B] transition-colors focus:border-[#1C8BF2] focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-4 py-2.5 text-xs font-semibold text-[#B91C1C]"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#1C8BF2] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1474CF]"
                  >
                    <span>Ücretsiz Canlı Demo Talep Et</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <p className="text-center text-xs leading-relaxed text-[#47515E]">
                    Verileriniz yalnızca görüşme planlaması için kullanılır;{" "}
                    <Link
                      href="/kvkk-aydinlatma-metni"
                      className="font-semibold text-[#181D24] underline decoration-[#94A3B8] underline-offset-2 transition-colors hover:text-[#1C8BF2]"
                    >
                      KVKK Aydınlatma Metni
                    </Link>{" "}
                    kapsamında korunur ve asla üçüncü taraflarla paylaşılmaz.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
