import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowLeft, CheckCircle2, Sparkles, Users, Link2, MonitorCheck, Cpu } from 'lucide-react';
import { useQuoteWizard } from '../../context/QuoteWizardContext';

export default function QuoteWizardModal() {
  const {
    isOpen,
    step,
    setStep,
    formData,
    loading,
    error,
    closeWizard,
    resetWizard,
    updateFormData,
    toggleService,
    submitLead
  } = useQuoteWizard();

  if (!isOpen) return null;

  const handleGoalSelect = (goal) => {
    updateFormData('goal', goal);
    setStep(2);
  };

  const handleBusinessSelect = (type) => {
    updateFormData('businessType', type);
    setStep(3);
  };

  const handleServicesContinue = () => {
    if (formData.services.length === 0) {
      updateFormData('services', ['CRM & Teklif Takip Sistemi']);
    }
    setStep(4);
  };

  const handleBudgetSelect = (budget) => {
    updateFormData('budgetRange', budget);
    setStep(5);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    await submitLead();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeWizard}
          className="fixed inset-0 bg-[#06080e]/80 backdrop-blur-md transition-opacity"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 16 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-2xl bg-white dark:bg-[#0B1528] border border-slate-200 dark:border-white/10 rounded-3xl p-6 sm:p-8 text-[#0F172A] dark:text-white shadow-2xl overflow-hidden z-10 my-8 transition-colors duration-250"
        >
          <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-200 dark:border-white/10">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#FFD23F] text-[#0F172A] text-xs font-mono font-bold">
                {step <= 5 ? step : 5}
              </span>
              <span className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-mono">
                {step === 6 ? 'TAMAMLANDI' : `ADIM ${step} / 5 // SİSTEM RÖNTGENİ`}
              </span>
            </div>

            <button
              onClick={closeWizard}
              className="p-1.5 rounded-lg text-slate-400 hover:text-[#0F172A] dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Kapat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {step <= 5 && (
            <div className="w-full bg-slate-200 dark:bg-white/10 h-1.5 rounded-full mb-8 overflow-hidden">
              <motion.div
                className="bg-[#FFD23F] h-full rounded-full"
                initial={false}
                animate={{ width: `${(step / 5) * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          )}

          {/* Step 1: Goal */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl sm:text-2xl font-display font-bold tracking-tight text-[#0F172A] dark:text-white mb-2">
                  Öncelikli dönüşüm hedefiniz nedir?
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 font-light">
                  Sistem mimarisi ve teknik röntgen kapsamını belirlemek için ana ihtiyacınızı seçin.
                </p>
              </div>

              <div className="grid gap-3">
                {[
                  {
                    title: 'CRM & Teklif Takip Sistemi Kurmak',
                    desc: 'WhatsApp, telefon ve webden gelen tüm talepleri tek panelde toplamak ve satış sürecini takip etmek.',
                    icon: Users
                  },
                  {
                    title: 'ERP, Muhasebe & Programları Birbirine Bağlamak',
                    desc: 'Web sitesi, depo, muhasebe (Logo, Paraşüt vb.) ve CRM arasında çift yönlü API akışı kurmak.',
                    icon: Link2
                  },
                  {
                    title: 'Özel Yazılım, Bayi Portalı veya SaaS Geliştirmek',
                    desc: 'Kalıp programlar yerine şirketinize özel B2B sipariş, hesaplama veya operasyon ekranları inşa etmek.',
                    icon: MonitorCheck
                  },
                  {
                    title: '7/24 AI Asistan & İş Akışı Otomasyonu Kurmak',
                    desc: 'Tekrarlayan manuel işlemleri n8n ve yapay zekâ ajanlarıyla hatasız ve kesintisiz hale getirmek.',
                    icon: Cpu
                  }
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.title}
                      onClick={() => handleGoalSelect(item.title)}
                      className="group flex items-start gap-4 p-4 rounded-2xl border border-slate-200 dark:border-white/10 bg-[#F8F9FA] dark:bg-white/[0.03] hover:border-[#FFD23F] hover:bg-[#FFD23F]/10 text-left transition-all cursor-pointer"
                    >
                      <div className="p-2.5 rounded-xl bg-[#0F172A] dark:bg-white/10 text-[#FFD23F] group-hover:bg-[#FFD23F] group-hover:text-[#0F172A] transition-colors shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-semibold text-[#0F172A] dark:text-white transition-colors">
                          {item.title}
                        </div>
                        <div className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed font-light">
                          {item.desc}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 2: Business Type */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl sm:text-2xl font-display font-bold tracking-tight text-[#0F172A] dark:text-white mb-2">
                  İşletme yapınız hangisine daha yakın?
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 font-light">
                  Veri modeli, kullanıcı rolleri ve entegrasyon öncelikleri sektörünüze göre şekillenir.
                </p>
              </div>

              <div className="grid gap-3">
                {[
                  {
                    title: 'Üretici / Fabrika',
                    desc: 'Numune, üretim takibi, bayi ağı ve ERP bağlantılı B2B operasyonlar.',
                    type: 'Üretici / Fabrika'
                  },
                  {
                    title: 'Toptan Ticaret & Dağıtım',
                    desc: 'İskontolu fiyat listeleri, stok-cari eşitlemesi ve hızlı bayi sipariş ekranları.',
                    type: 'Toptan & Dağıtım'
                  },
                  {
                    title: 'E-Ticaret & Perakende Operasyonları',
                    desc: 'Sipariş, kargo, fatura ve müşteri destek süreçlerinin otomatik senkronizasyonu.',
                    type: 'E-Ticaret / Perakende'
                  },
                  {
                    title: 'Hizmet Sektörü & Kurumsal Ofis',
                    desc: 'Teklif, sözleşme, randevu ve WhatsApp/CRM müşteri karşılama akışları.',
                    type: 'Hizmet & Ofis'
                  }
                ].map((item) => (
                  <button
                    key={item.title}
                    onClick={() => handleBusinessSelect(item.type)}
                    className="p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-white/10 bg-[#F8F9FA] dark:bg-white/[0.03] hover:border-[#FFD23F] hover:bg-[#FFD23F]/10 text-left transition-all cursor-pointer"
                  >
                    <div className="font-semibold text-[#0F172A] dark:text-white text-base">
                      {item.title}
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-400 mt-1 font-light">
                      {item.desc}
                    </div>
                  </button>
                ))}
              </div>

              <button
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-[#0F172A] dark:hover:text-white transition-colors pt-2 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" /> Önceki Adım
              </button>
            </div>
          )}

          {/* Step 3: Services */}
          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl sm:text-2xl font-display font-bold tracking-tight text-[#0F172A] dark:text-white mb-2">
                  Hangi yazılım ve otomasyon modüllerine ihtiyacınız var?
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 font-light">
                  Birden fazla modül seçebilirsiniz. Tümü tek bir uyumlu omurga üzerinde kurgulanır.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  'CRM & Teklif Takip Sistemi',
                  'Logo / Paraşüt / ERP API Entegrasyonu',
                  'Özel Bayi / B2B Sipariş Portalı',
                  'WhatsApp & AI Satış/Destek Asistanı',
                  'n8n İş Akışı Otomasyonu',
                  'Yönetici Dashboard & Raporlama'
                ].map((service) => {
                  const selected = formData.services.includes(service);
                  return (
                    <button
                      key={service}
                      type="button"
                      onClick={() => toggleService(service)}
                      className={`p-4 rounded-2xl border text-left transition-all flex items-center justify-between cursor-pointer ${
                        selected
                          ? 'border-[#FFD23F] bg-[#FFD23F]/15 text-[#0F172A] dark:text-white font-semibold'
                          : 'border-slate-200 dark:border-white/10 bg-[#F8F9FA] dark:bg-white/[0.03] text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-white/25'
                      }`}
                    >
                      <span className="text-sm pr-2">{service}</span>
                      <span className={`w-5 h-5 rounded flex items-center justify-center text-xs shrink-0 ${
                        selected ? 'bg-[#FFD23F] text-[#0F172A] font-bold' : 'border border-slate-300 dark:border-white/20'
                      }`}>
                        {selected ? '✓' : ''}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-white/10">
                <button
                  onClick={() => setStep(2)}
                  className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-[#0F172A] dark:hover:text-white transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" /> Önceki Adım
                </button>

                <button
                  onClick={handleServicesContinue}
                  className="btn-yellow text-xs py-2.5 px-6 cursor-pointer"
                >
                  Devam Et →
                </button>
              </div>
            </div>
          )}

          {/* Step 4: Scope & Timeline */}
          {step === 4 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl sm:text-2xl font-display font-bold tracking-tight text-[#0F172A] dark:text-white mb-2">
                  Proje kapsamı ve öncelik seviyeniz nedir?
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 font-light">
                  Size en doğru fazlandırmayı ve teslim planını önerebilmemiz için ölçeğinizi seçin.
                </p>
              </div>

              <div className="grid gap-3">
                {[
                  {
                    range: 'Hızlı Pilot Kurulum (1–2 Hafta)',
                    label: 'Tek Modül',
                    desc: 'Tek bir darboğazı çözen WhatsApp AI asistanı, webhook köprüsü veya temel CRM akışı.'
                  },
                  {
                    range: 'Standart Sistem Dönüşümü (3–4 Hafta)',
                    label: 'Entegre Yapı',
                    desc: 'CRM + ERP/Muhasebe API bağlantısı + otomatik teklif/sipariş bildirimleri.'
                  },
                  {
                    range: 'Özel Yazılım / B2B Portal (4–8 Hafta)',
                    label: 'Özel Mimari',
                    desc: 'Şirketinize özel yetkilendirmeli bayi portalı, yönetici panelleri ve çoklu entegrasyonlar.'
                  },
                  {
                    range: 'Kurumsal Dönüşüm Partnerliği',
                    label: 'Uçtan Uca',
                    desc: 'Tüm şirket süreçlerinin modüler olarak dijitalleştirilmesi ve sürekli SLA bakımı.'
                  }
                ].map((item) => (
                  <button
                    key={item.range}
                    onClick={() => handleBudgetSelect(item.range)}
                    className="p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-white/10 bg-[#F8F9FA] dark:bg-white/[0.03] hover:border-[#FFD23F] hover:bg-[#FFD23F]/10 text-left transition-all flex items-center justify-between cursor-pointer"
                  >
                    <div>
                      <div className="font-bold text-[#0F172A] dark:text-white text-sm sm:text-base flex flex-wrap items-center gap-2">
                        {item.range}
                        <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-[#FFD23F]/20 text-[#0F172A] dark:text-[#FFD23F] border border-[#FFD23F]/40">
                          {item.label}
                        </span>
                      </div>
                      <div className="text-xs text-slate-600 dark:text-slate-400 mt-1 font-light">
                        {item.desc}
                      </div>
                    </div>
                    <span className="text-[#0F172A] dark:text-[#FFD23F] font-bold ml-2">→</span>
                  </button>
                ))}
              </div>

              <button
                onClick={() => setStep(3)}
                className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-[#0F172A] dark:hover:text-white transition-colors pt-2 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" /> Önceki Adım
              </button>
            </div>
          )}

          {/* Step 5: Contact */}
          {step === 5 && (
            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div>
                <h3 className="text-xl sm:text-2xl font-display font-bold tracking-tight text-[#0F172A] dark:text-white mb-2">
                  Ücretsiz Sistem Röntgeninizi Hazırlayalım
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 font-light">
                  Mevcut altyapınızı ve kullandığınız yazılımları 1 iş günü içinde inceleyip entegrasyon yol haritanızı iletiyoruz.
                </p>
              </div>

              {error && (
                <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-500 text-xs rounded-lg">
                  {error}
                </div>
              )}

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
                    Mevcut Sistem / Web Adresiniz *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Örn: ornek-sirket.com veya Logo / Excel / WhatsApp kullanıyoruz"
                    value={formData.website}
                    onChange={(e) => updateFormData('website', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#F8F9FA] dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-[#0F172A] dark:text-white placeholder:text-slate-400 text-sm focus:border-[#FFD23F] focus:outline-none transition-colors"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
                      Şirket Adı
                    </label>
                    <input
                      type="text"
                      placeholder="Şirketiniz"
                      value={formData.companyName}
                      onChange={(e) => updateFormData('companyName', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#F8F9FA] dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-[#0F172A] dark:text-white placeholder:text-slate-400 text-sm focus:border-[#FFD23F] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
                      Adınız Soyadınız *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ad Soyad"
                      value={formData.fullName}
                      onChange={(e) => updateFormData('fullName', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#F8F9FA] dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-[#0F172A] dark:text-white placeholder:text-slate-400 text-sm focus:border-[#FFD23F] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
                      Telefon Numaranız *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="05XX XXX XX XX"
                      value={formData.phone}
                      onChange={(e) => updateFormData('phone', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#F8F9FA] dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-[#0F172A] dark:text-white placeholder:text-slate-400 text-sm focus:border-[#FFD23F] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
                      E-posta Adresiniz
                    </label>
                    <input
                      type="email"
                      placeholder="info@sirket.com"
                      value={formData.email}
                      onChange={(e) => updateFormData('email', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#F8F9FA] dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-[#0F172A] dark:text-white placeholder:text-slate-400 text-sm focus:border-[#FFD23F] focus:outline-none transition-colors"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-3 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep(4)}
                  className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-[#0F172A] dark:hover:text-white transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" /> Önceki Adım
                </button>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-yellow text-sm py-3 px-7 cursor-pointer disabled:opacity-50"
                >
                  {loading ? 'Kaydediliyor...' : 'Sistem Röntgenini İste →'}
                </button>
              </div>
            </form>
          )}

          {/* Step 6: Success */}
          {step === 6 && (
            <div className="text-center py-6 sm:py-8 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto mb-2">
                <CheckCircle2 className="w-9 h-9" />
              </div>

              <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#0F172A] dark:text-white">
                Sistem Analizi Talebiniz Alındı
              </h3>

              <p className="text-slate-600 dark:text-slate-300 text-sm max-w-md mx-auto leading-relaxed font-light">
                Mühendislik ekibimiz <span className="text-[#0F172A] dark:text-[#FFD23F] font-mono font-semibold">{formData.companyName || formData.website || 'sistem yapınızı'}</span> için süreç ve entegrasyon değerlendirmesine başladı.
              </p>

              <div className="p-4 bg-[#F8F9FA] dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 rounded-2xl text-left text-xs space-y-2 max-w-md mx-auto">
                <div className="font-semibold text-[#0F172A] dark:text-white flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#FFD23F]" /> Sırada Ne Var?
                </div>
                <ul className="space-y-1.5 text-slate-600 dark:text-slate-400 list-disc list-inside font-light">
                  <li>1 iş günü içinde mevcut iş akışı ve entegrasyon haritanız çıkarılır.</li>
                  <li>Öncelikli otomasyon noktaları ve tahmini zaman kazanımı belirlenir.</li>
                  <li>Net kapsam, teslim takvimi ve çözüm önerisi tarafınıza sunulur.</li>
                </ul>
              </div>

              <button
                onClick={() => {
                  resetWizard();
                  closeWizard();
                }}
                className="mt-4 px-8 py-3 bg-slate-100 hover:bg-slate-200 dark:bg-white/10 dark:hover:bg-white/20 rounded-xl font-medium text-sm transition-colors text-[#0F172A] dark:text-white cursor-pointer"
              >
                Pencereyi Kapat
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
