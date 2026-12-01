import React, { useState } from 'react';
import SEO from '../components/SEO';
import { Mail, Phone, MapPin, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useQuoteWizard } from '../context/QuoteWizardContext';

export default function IletisimPage() {
  const { openWizard } = useQuoteWizard();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await fetch('/api/growth-lead.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: formData.name,
          email: formData.email,
          phone: formData.phone,
          companyName: formData.company,
          website: formData.company || 'Doğrudan İletişim',
          goal: 'Teknik Keşif & İletişim Talebi',
          budgetRange: 'Görüşmede Belirlenecek',
          services: formData.message
        })
      });
      setSubmitted(true);
    } catch (err) {
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FA] dark:bg-[#090D14] text-[#0F172A] dark:text-slate-100 selection:bg-[#FFD23F] selection:text-[#0F172A] transition-colors duration-300">
      <SEO
        title="İletişim & Sistem Keşif Görüşmesi | NEV DİJİTAL"
        description="Özel yazılım, CRM/ERP entegrasyonu ve yapay zekâ iş akışı otomasyonları hakkında teknik keşif görüşmesi planlayın."
      />

      <Header />

      <main className="flex-1">
        {/* Page Header */}
        <section className="pt-32 sm:pt-40 pb-16 sm:pb-20 border-b border-[#E2E8F0] dark:border-white/10 bg-white dark:bg-[#0B1528] relative overflow-hidden transition-colors duration-300">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-3xl space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F8F9FA] dark:bg-white/10 border border-[#E2E8F0] dark:border-white/15 text-slate-700 dark:text-slate-200 font-mono text-[11px] font-semibold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-[#FFD23F]" />
                <span>DOĞRUDAN İLETİŞİM // TEKNİK KEŞİF GÖRÜŞMESİ</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-display font-bold tracking-tight text-[#0F172A] dark:text-white leading-tight">
                Sistem Mimarınızı <span className="hl-yellow">Birlikte Kurgulayalım</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-light">
                İstanbul’da yüz yüze veya online teknik keşif toplantısında mevcut iş süreçlerinizi masaya yatıralım; size en uygun yazılım ve otomasyon yol haritasını çıkaralım.
              </p>
            </div>
          </div>
        </section>

        {/* Content & Form */}
        <section className="py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Left Column */}
              <div className="lg:col-span-5 space-y-8">
                <div className="space-y-3">
                  <span className="font-mono text-xs text-[#0F172A] dark:text-[#FFD23F] font-bold uppercase tracking-wider block">
                    [ İLETİŞİM KANALLARI ]
                  </span>
                  <h2 className="text-xl sm:text-2xl font-display font-bold text-[#0F172A] dark:text-white tracking-tight">
                    Hızlı ve Doğrudan Erişim
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-light">
                    Teknik sorularınız ve sistem entegrasyonu talepleriniz için doğrudan arayabilir, WhatsApp’tan yazabilir veya yandaki formu doldurabilirsiniz.
                  </p>
                </div>

                <div className="space-y-4">
                  <a
                    href="tel:+905433619239"
                    className="p-5 rounded-2xl bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-white/10 hover:border-[#FFD23F] flex items-start gap-4 transition-all shadow-sm hover:shadow-md"
                  >
                    <div className="p-3 rounded-xl bg-[#0F172A] dark:bg-white/10 text-[#FFD23F] shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-mono text-xs text-slate-500 dark:text-slate-400">TELEFON &amp; WHATSAPP</div>
                      <div className="font-semibold text-[#0F172A] dark:text-white">+90 543 361 92 39</div>
                      <div className="text-xs text-emerald-600 dark:text-emerald-400 pt-0.5">Doğrudan Hat &amp; WhatsApp</div>
                    </div>
                  </a>

                  <a
                    href="mailto:info@nevdijital.com"
                    className="p-5 rounded-2xl bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-white/10 hover:border-[#FFD23F] flex items-start gap-4 transition-all shadow-sm hover:shadow-md"
                  >
                    <div className="p-3 rounded-xl bg-[#0F172A] dark:bg-white/10 text-[#FFD23F] shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-mono text-xs text-slate-500 dark:text-slate-400">E-POSTA</div>
                      <div className="font-semibold text-[#0F172A] dark:text-white">info@nevdijital.com</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 pt-0.5">En geç 1 iş günü içinde yanıt</div>
                    </div>
                  </a>

                  <div className="p-5 rounded-2xl bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-white/10 flex items-start gap-4 shadow-sm">
                    <div className="p-3 rounded-xl bg-[#0F172A] dark:bg-white/10 text-[#FFD23F] shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-mono text-xs text-slate-500 dark:text-slate-400">OPERASYON MERKEZİ</div>
                      <div className="font-semibold text-[#0F172A] dark:text-white">
                        İstanbul Operasyon &amp; Uzaktan İş Birliği
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 rounded-3xl bg-[#0B1528] text-white border border-white/10 space-y-3">
                  <div className="font-bold text-white text-sm flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#FFD23F]" />
                    Hızlı Sistem Analizi İster misiniz?
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed font-light">
                    Form doldurmak yerine etkileşimli sihirbazımızla 5 adımda ihtiyacınızı ve kapsamınızı belirleyebilirsiniz.
                  </p>
                  <button
                    onClick={() => openWizard()}
                    className="inline-flex items-center gap-2 text-xs font-bold text-[#FFD23F] hover:underline cursor-pointer"
                  >
                    <span>Sihirbazı Başlat</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Right Column: Contact Form */}
              <div className="lg:col-span-7">
                <div className="p-6 sm:p-9 rounded-3xl bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-white/10 shadow-2xl">
                  {submitted ? (
                    <div className="py-12 text-center space-y-4">
                      <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto mb-2">
                        <CheckCircle2 className="w-9 h-9" />
                      </div>
                      <h3 className="text-2xl font-display font-bold text-[#0F172A] dark:text-white">Mesajınız Alındı!</h3>
                      <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto leading-relaxed font-light">
                        Talebiniz mühendislik ekibimize ulaştı. En geç 1 iş günü içinde doğrudan sizinle iletişime geçeceğiz.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div>
                        <h2 className="text-xl sm:text-2xl font-display font-bold text-[#0F172A] dark:text-white mb-1">
                          Teknik Keşif &amp; İletişim Formu
                        </h2>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-light">
                          Bilgilerinizi bırakın, sistem mimarinizi değerlendirmek için size dönüş yapalım.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5 font-medium">
                            Adınız Soyadınız *
                          </label>
                          <input
                            type="text"
                            required
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Ad Soyad"
                            className="w-full px-4 py-3 rounded-xl bg-[#F8F9FA] dark:bg-white/[0.04] border border-[#E2E8F0] dark:border-white/10 text-[#0F172A] dark:text-white placeholder:text-slate-400 text-sm focus:border-[#FFD23F] focus:outline-none transition-colors"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5 font-medium">
                            Şirket Adı
                          </label>
                          <input
                            type="text"
                            name="company"
                            value={formData.company}
                            onChange={handleChange}
                            placeholder="Şirketiniz"
                            className="w-full px-4 py-3 rounded-xl bg-[#F8F9FA] dark:bg-white/[0.04] border border-[#E2E8F0] dark:border-white/10 text-[#0F172A] dark:text-white placeholder:text-slate-400 text-sm focus:border-[#FFD23F] focus:outline-none transition-colors"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5 font-medium">
                            Telefon Numaranız *
                          </label>
                          <input
                            type="tel"
                            required
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="05XX XXX XX XX"
                            className="w-full px-4 py-3 rounded-xl bg-[#F8F9FA] dark:bg-white/[0.04] border border-[#E2E8F0] dark:border-white/10 text-[#0F172A] dark:text-white placeholder:text-slate-400 text-sm focus:border-[#FFD23F] focus:outline-none transition-colors"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5 font-medium">
                            E-posta Adresiniz *
                          </label>
                          <input
                            type="email"
                            required
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="info@sirket.com"
                            className="w-full px-4 py-3 rounded-xl bg-[#F8F9FA] dark:bg-white/[0.04] border border-[#E2E8F0] dark:border-white/10 text-[#0F172A] dark:text-white placeholder:text-slate-400 text-sm focus:border-[#FFD23F] focus:outline-none transition-colors"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5 font-medium">
                          Hedefiniz &amp; Sistem Notunuz
                        </label>
                        <textarea
                          rows={4}
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Hangi yazılımları bağlamak veya hangi süreci otomatikleştirmek istiyorsunuz?"
                          className="w-full px-4 py-3 rounded-xl bg-[#F8F9FA] dark:bg-white/[0.04] border border-[#E2E8F0] dark:border-white/10 text-[#0F172A] dark:text-white placeholder:text-slate-400 text-sm focus:border-[#FFD23F] focus:outline-none transition-colors"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={loading}
                        className="btn-yellow w-full py-4 text-base cursor-pointer disabled:opacity-50"
                      >
                        {loading ? 'Gönderiliyor...' : 'Teknik Görüşme Talebi Gönder →'}
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
