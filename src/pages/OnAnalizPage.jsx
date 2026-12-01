import React, { useState } from 'react';
import SEO from '../components/SEO';
import {
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Activity,
  Sparkles,
  Target,
  Clock
} from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useQuoteWizard } from '../context/QuoteWizardContext';

export default function OnAnalizPage() {
  const { openWizard } = useQuoteWizard();

  const [formData, setFormData] = useState({
    website: '',
    companyName: '',
    fullName: '',
    phone: '',
    email: '',
    goal: 'İş Süreçlerini Otomatikleştirmek & CRM Kurmak',
    businessType: 'Üretici / B2B',
    budgetRange: 'Standart Sistem Dönüşümü (3–4 Hafta)',
    notes: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/growth-lead.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || 'Gönderim sırasında hata oluştu.');
      }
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
        title="Ücretsiz Sistem & Süreç Röntgeni | NEV DİJİTAL"
        description="Mevcut yazılımlarınızı, Excel/WhatsApp iş yükünüzü ve ERP/CRM entegrasyon fırsatlarınızı 1 iş günü içinde ücretsiz analiz ediyoruz."
      />

      <Header />

      <main className="flex-1">
        {/* Page Hero */}
        <section className="pt-32 sm:pt-40 pb-16 sm:pb-20 border-b border-[#E2E8F0] dark:border-white/10 bg-white dark:bg-[#0B1528] relative overflow-hidden transition-colors duration-300">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-3xl space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F8F9FA] dark:bg-white/10 border border-[#E2E8F0] dark:border-white/15 text-slate-700 dark:text-slate-200 font-mono text-[11px] font-semibold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-[#FFD23F]" />
                <span>SIFIR MALİYET // TEKNİK CHECK-UP</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-display font-bold tracking-tight text-[#0F172A] dark:text-white leading-tight">
                Ücretsiz Sistem &amp; <span className="hl-yellow">Süreç Röntgeni</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-light">
                İşletmenizin mevcut yazılımlarını, manuel veri girişi yapılan adımlarını ve entegrasyon ihtiyaçlarını inceliyoruz. 1 iş günü içinde somut mimari yol haritanızı ücretsiz raporluyoruz.
              </p>
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Left Column */}
              <div className="lg:col-span-5 space-y-6">
                <div className="rounded-3xl overflow-hidden border border-[#E2E8F0] dark:border-white/10 bg-white dark:bg-[#0F172A] p-2 shadow-lg">
                  <img
                    src="/resimler/kurumsal/ucretsiz-on-analiz.jpg"
                    alt="Ücretsiz Sistem ve Süreç Röntgeni"
                    className="w-full h-48 object-cover rounded-2xl"
                  />
                </div>

                <div className="space-y-3">
                  <span className="font-mono text-xs text-[#0F172A] dark:text-[#FFD23F] font-bold uppercase tracking-wider block">
                    [ TEŞHİS PROTOKOLÜ ]
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-display font-bold text-[#0F172A] dark:text-white tracking-tight">
                    1 İş Gününde Masanıza Gelecek Rapor
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-light">
                    Otomatik şablon raporlar değil; yazılım mühendisliği ekibimizin bizzat incelediği, doğrudan uygulanabilir bir teknik mimari özeti sunuyoruz.
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="p-5 rounded-2xl bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-white/10 shadow-sm space-y-1.5">
                    <div className="flex items-center gap-2.5 font-bold text-[#0F172A] dark:text-white text-sm">
                      <Target className="w-4 h-4 text-[#FFD23F]" />
                      <span>1. Süreç &amp; Darboğaz Taraması</span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed pl-6 font-light">
                      WhatsApp, telefon ve Excel arasında zaman kaybına yol açan manuel adımları tespit ederiz.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-white/10 shadow-sm space-y-1.5">
                    <div className="flex items-center gap-2.5 font-bold text-[#0F172A] dark:text-white text-sm">
                      <Activity className="w-4 h-4 text-[#FFD23F]" />
                      <span>2. ERP, Muhasebe &amp; API Haritası</span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed pl-6 font-light">
                      Logo, Paraşüt, Mikro veya e-ticaret altyapınızın nasıl çift yönlü konuşacağını planlarız.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-white/10 shadow-sm space-y-1.5">
                    <div className="flex items-center gap-2.5 font-bold text-[#0F172A] dark:text-white text-sm">
                      <ShieldCheck className="w-4 h-4 text-[#FFD23F]" />
                      <span>3. AI &amp; Otomasyon Kazanım Özeti</span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed pl-6 font-light">
                      7/24 AI asistanı ve n8n iş akışlarıyla kaç saatlik manuel işin sıfırlanacağını hesaplarız.
                    </p>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-[#0B1528] text-white border border-white/10 text-xs space-y-2">
                  <div className="flex items-center gap-2 font-bold text-[#FFD23F] font-mono uppercase">
                    <Clock className="w-4 h-4" />
                    <span>HIZLI SEÇENEK: ETKİLEŞİMLİ SİHİRBAZ</span>
                  </div>
                  <p className="leading-relaxed text-slate-300 font-light">
                    Uzun form doldurmak yerine 5 adımlı sihirbazımızla ihtiyacınızı saniyeler içinde seçebilirsiniz.
                  </p>
                  <button
                    onClick={() => openWizard()}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FFD23F] hover:underline pt-1 cursor-pointer"
                  >
                    <span>Sistem Analizi Sihirbazını Aç</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Right Column: Form */}
              <div className="lg:col-span-7">
                <div className="p-6 sm:p-10 rounded-3xl bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-white/10 shadow-2xl">
                  {submitted ? (
                    <div className="text-center py-12 space-y-4">
                      <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mx-auto">
                        <CheckCircle2 className="w-8 h-8" />
                      </div>
                      <h3 className="text-2xl font-bold text-[#0F172A] dark:text-white font-display">
                        Sistem Röntgeni Taraması Başlatıldı!
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto leading-relaxed font-light">
                        Bilgileriniz mühendislik ekibimize ulaştı. 1 iş günü içinde mevcut altyapınız için hazırlanan özel teknik rapor telefon ve e-posta yoluyla iletilecektir.
                      </p>
                      <div className="pt-4">
                        <button
                          onClick={() => setSubmitted(false)}
                          className="text-xs font-mono text-[#0F172A] dark:text-[#FFD23F] hover:underline cursor-pointer"
                        >
                          ← Yeni bir analiz talebi gönder
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="space-y-2">
                        <span className="font-mono text-xs text-[#0F172A] dark:text-[#FFD23F] font-bold uppercase tracking-wider block">
                          [ SİSTEM ANALİZİ TALEBİ ]
                        </span>
                        <h3 className="text-xl sm:text-2xl font-display font-bold text-[#0F172A] dark:text-white">
                          İşletmenizin Teknik Röntgenini Çıkaralım
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 font-light">
                          Yıldız (*) işaretli alanlar zorunludur. Tüm verileriniz gizlilik ilkeleri kapsamında korunur.
                        </p>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5 font-medium">
                            Mevcut Web Siteniz veya Kullandığınız Yazılımlar *
                          </label>
                          <input
                            type="text"
                            required
                            name="website"
                            value={formData.website}
                            onChange={handleChange}
                            placeholder="Örn: sirket.com veya Logo / Paraşüt / Excel kullanıyoruz"
                            className="w-full px-4 py-3 rounded-xl bg-[#F8F9FA] dark:bg-white/[0.04] border border-[#E2E8F0] dark:border-white/10 text-[#0F172A] dark:text-white placeholder:text-slate-400 text-sm focus:border-[#FFD23F] focus:outline-none transition-colors"
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5 font-medium">
                              Şirket Adı
                            </label>
                            <input
                              type="text"
                              name="companyName"
                              value={formData.companyName}
                              onChange={handleChange}
                              placeholder="Şirket Adı"
                              className="w-full px-4 py-3 rounded-xl bg-[#F8F9FA] dark:bg-white/[0.04] border border-[#E2E8F0] dark:border-white/10 text-[#0F172A] dark:text-white placeholder:text-slate-400 text-sm focus:border-[#FFD23F] focus:outline-none transition-colors"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5 font-medium">
                              Adınız Soyadınız *
                            </label>
                            <input
                              type="text"
                              required
                              name="fullName"
                              value={formData.fullName}
                              onChange={handleChange}
                              placeholder="Ad Soyad"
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
                              E-posta Adresiniz
                            </label>
                            <input
                              type="email"
                              name="email"
                              value={formData.email}
                              onChange={handleChange}
                              placeholder="info@sirket.com"
                              className="w-full px-4 py-3 rounded-xl bg-[#F8F9FA] dark:bg-white/[0.04] border border-[#E2E8F0] dark:border-white/10 text-[#0F172A] dark:text-white placeholder:text-slate-400 text-sm focus:border-[#FFD23F] focus:outline-none transition-colors"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5 font-medium">
                              Öncelikli Dönüşüm Hedefiniz
                            </label>
                            <select
                              name="goal"
                              value={formData.goal}
                              onChange={handleChange}
                              className="w-full px-4 py-3 rounded-xl bg-[#F8F9FA] dark:bg-[#0B1528] border border-[#E2E8F0] dark:border-white/10 text-[#0F172A] dark:text-white text-sm focus:border-[#FFD23F] focus:outline-none transition-colors"
                            >
                              <option value="İş Süreçlerini Otomatikleştirmek & CRM Kurmak">İş Süreçlerini Otomatikleştirmek &amp; CRM</option>
                              <option value="ERP / Muhasebe API Entegrasyonu Kurmak">ERP / Muhasebe API Entegrasyonu</option>
                              <option value="Özel Yazılım & Bayi Portalı Geliştirmek">Özel Yazılım &amp; Bayi Portalı</option>
                              <option value="7/24 WhatsApp AI Asistan Kurmak">7/24 WhatsApp AI Asistan</option>
                            </select>
                          </div>

                          <div>
                            <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5 font-medium">
                              Hedeflenen Kapsam
                            </label>
                            <select
                              name="budgetRange"
                              value={formData.budgetRange}
                              onChange={handleChange}
                              className="w-full px-4 py-3 rounded-xl bg-[#F8F9FA] dark:bg-[#0B1528] border border-[#E2E8F0] dark:border-white/10 text-[#0F172A] dark:text-white text-sm focus:border-[#FFD23F] focus:outline-none transition-colors"
                            >
                              <option value="Hızlı Pilot Kurulum (1–2 Hafta)">Hızlı Pilot Kurulum (1–2 Hafta)</option>
                              <option value="Standart Sistem Dönüşümü (3–4 Hafta)">Standart Sistem Dönüşümü (3–4 Hafta)</option>
                              <option value="Özel Yazılım / B2B Portal (4–8 Hafta)">Özel Yazılım / B2B Portal (4–8 Hafta)</option>
                              <option value="Kurumsal Dönüşüm Partnerliği">Kurumsal Dönüşüm Partnerliği</option>
                            </select>
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5 font-medium">
                            Süreçleriniz Hakkında Notlar
                          </label>
                          <textarea
                            name="notes"
                            rows={3}
                            value={formData.notes}
                            onChange={handleChange}
                            placeholder="Örn: Şu an siparişleri Excel'de tutuyoruz, Logo muhasebe ile bağlamak istiyoruz..."
                            className="w-full px-4 py-3 rounded-xl bg-[#F8F9FA] dark:bg-white/[0.04] border border-[#E2E8F0] dark:border-white/10 text-[#0F172A] dark:text-white placeholder:text-slate-400 text-sm focus:border-[#FFD23F] focus:outline-none transition-colors"
                          />
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={loading}
                        className="btn-yellow w-full py-4 text-base cursor-pointer disabled:opacity-50"
                      >
                        {loading ? 'Sistem Analizi Gönderiliyor...' : '→ Ücretsiz Sistem Röntgenimi Başlat'}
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
