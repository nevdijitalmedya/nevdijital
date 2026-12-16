"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
} from "lucide-react";
import { Reveal } from "@/components/MotionPrimitives";
import { CONTACT_TOPICS } from "@/data/site";

interface ContactSectionProps {
  defaultTopic?: string;
}

export function ContactSection({ defaultTopic }: ContactSectionProps) {
  const [fullName, setFullName] = useState("");
  const [company, setCompany] = useState("");
  const [contact, setContact] = useState("");
  const [topic, setTopic] = useState<string>(
    defaultTopic && CONTACT_TOPICS.includes(defaultTopic as (typeof CONTACT_TOPICS)[number])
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
      setError("Lütfen ad soyad, işletme/kurum adı ve iletişim bilginizi girin.");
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
      className="scroll-mt-24 bg-base py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left Side */}
          <Reveal className="min-w-0 lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.14em] text-brand-indigo uppercase">
              ÜCRETSİZ ÖN GÖRÜŞME &amp; DEMO
            </p>
            <h2 className="mt-3 font-display text-2xl font-extrabold text-ink sm:text-3xl lg:text-4xl">
              İşinizi Güvenle Hızlandırmanın İlk Adımını Bugün Atın.
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
              15 dakikalık ücretsiz ön görüşmede mevcut programlarınızı ve iş
              akışınızı dinliyor; size en hızlı kâr ve zaman kazandıracak net yol
              haritasını çıkarıyoruz. Hiçbir taahhüt veya ağır sözleşme
              gerekmez.
            </p>

            <div className="mt-7 inline-flex items-center gap-2.5 rounded-xl border border-brand-teal/20 bg-brand-teal/[0.07] px-4 py-3 text-xs font-medium text-brand-teal sm:text-sm">
              <Clock className="h-4 w-4 shrink-0" />
              <span>15 dakikalık sade keşif görüşmesi · Aynı iş günü dönüş</span>
            </div>

            <div className="mt-8 space-y-4 border-t border-white/[0.08] pt-7">
              <div className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-[#141C2B] text-brand-teal">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs text-ink-muted">E-Posta</p>
                  <a
                    href="mailto:info@nevdijital.com"
                    className="text-sm font-semibold text-ink transition-colors hover:text-brand-teal"
                  >
                    info@nevdijital.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-[#141C2B] text-brand-indigo">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs text-ink-muted">Telefon</p>
                  <a
                    href="tel:+905433619239"
                    className="text-sm font-semibold text-ink transition-colors hover:text-brand-indigo"
                  >
                    +90 543 361 92 39
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-[#141C2B] text-brand-amber">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs text-ink-muted">Ofis</p>
                  <p className="text-sm font-semibold text-ink">İstanbul</p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Side Interactive Form */}
          <Reveal delay={0.1} className="min-w-0 lg:col-span-7">
            <div className="rounded-3xl border border-white/[0.1] bg-[#141C2B] p-6 shadow-2xl shadow-black/40 sm:p-8 lg:p-9">
              {submitted ? (
                <div className="py-8 text-center">
                  <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-brand-emerald/30 bg-brand-emerald/15 text-brand-emerald">
                    <CheckCircle2 className="h-7 w-7" />
                  </span>
                  <h3 className="mt-5 font-display text-2xl font-bold text-ink">
                    Talebiniz Başarıyla Alındı
                  </h3>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink-secondary">
                    Teşekkür ederiz, <strong className="text-ink">{fullName}</strong>.{" "}
                    <strong className="text-ink">{company}</strong> için{" "}
                    <span className="text-brand-teal">{topic}</span> konusundaki
                    talebiniz uzman ekibimize iletildi. En kısa sürede{" "}
                    <strong className="text-ink">{contact}</strong> üzerinden sizinle
                    iletişime geçeceğiz.
                  </p>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="mt-7 inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-white/[0.12] bg-white/[0.04] px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-white/[0.08]"
                  >
                    <RotateCcw className="h-4 w-4" />
                    <span>Yeni Talep Oluştur</span>
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="font-display text-xl font-bold text-ink">
                      Ücretsiz Demo ve Ön Görüşme Formu
                    </h3>
                    <p className="mt-1 text-xs text-ink-muted">
                      Bilgilerinizi bırakın, aynı iş günü içinde uygun zamanı
                      birlikte belirleyelim.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="nev-fullname"
                        className="mb-2 block text-xs font-semibold text-ink-secondary"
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
                        className="w-full rounded-xl border border-white/[0.1] bg-[#0B101D] px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 transition-colors focus:border-brand-indigo focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="nev-company"
                        className="mb-2 block text-xs font-semibold text-ink-secondary"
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
                        className="w-full rounded-xl border border-white/[0.1] bg-[#0B101D] px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 transition-colors focus:border-brand-indigo focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="nev-contact"
                      className="mb-2 block text-xs font-semibold text-ink-secondary"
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
                      className="w-full rounded-xl border border-white/[0.1] bg-[#0B101D] px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 transition-colors focus:border-brand-indigo focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="nev-topic"
                      className="mb-2 block text-xs font-semibold text-ink-secondary"
                    >
                      İlgilendiğiniz Konu *
                    </label>
                    <select
                      id="nev-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full rounded-xl border border-white/[0.1] bg-[#0B101D] px-4 py-3 text-sm text-ink transition-colors focus:border-brand-indigo focus:outline-none"
                    >
                      {CONTACT_TOPICS.map((option) => (
                        <option
                          key={option}
                          value={option}
                          className="bg-[#0B101D] text-ink"
                        >
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="nev-note"
                      className="mb-2 block text-xs font-semibold text-ink-secondary"
                    >
                      Kısa Notunuz{" "}
                      <span className="font-normal text-ink-muted">
                        (Opsiyonel)
                      </span>
                    </label>
                    <textarea
                      id="nev-note"
                      rows={3}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Öncelikli ihtiyacınızı veya kullandığınız programları kısaca yazabilirsiniz."
                      className="w-full resize-none rounded-xl border border-white/[0.1] bg-[#0B101D] px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 transition-colors focus:border-brand-indigo focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="rounded-xl border border-brand-coral/30 bg-brand-coral/10 px-4 py-2.5 text-xs font-medium text-brand-coral"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-brand-indigo px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-brand-indigo/25 transition-all hover:bg-[#5558E8] hover:shadow-brand-indigo/40"
                  >
                    <span>Ücretsiz Ön Görüşme Talep Et</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <p className="text-center text-[11px] text-ink-muted">
                    Verileriniz yalnızca görüşme planlaması için kullanılır; asla
                    üçüncü taraflarla paylaşılmaz.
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

