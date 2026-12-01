import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Factory, PackageCheck, Lightbulb, Briefcase, ArrowRight, Check, Layers, Cpu } from 'lucide-react';

export default function SectoralSolutionsSection() {
  const [activeTab, setActiveTab] = useState('uretici');

  const tabs = [
    { id: 'uretici', label: 'Fabrikalar ve Üreticiler', icon: Factory, formSector: 'Üretici' },
    { id: 'toptanci', label: 'Toptan Ticaret ve Dağıtım', icon: PackageCheck, formSector: 'Toptancı' },
    { id: 'arge', label: 'Ar-Ge ve Proje Ofisleri', icon: Lightbulb, formSector: 'Ar-Ge' },
    { id: 'hizmet', label: 'Hizmet Sektörü ve Kurumsal Ofisler', icon: Briefcase, formSector: 'Hizmet' },
  ];

  const content = {
    uretici: {
      architecture: 'Bayi sipariş portalları, numune ve teklif takip CRM sistemi, üretim-depo-muhasebe (Logo, Mikro vb.) çift yönlü API entegrasyonu.',
      outcomes: [
        'Telefon ve Excel üzerinden alınan bayi siparişlerinde sıfır yazım hatası',
        'Numune talebinden seri üretime kadar uçtan uca teklif ve onay takibi',
        'Muhasebe ve depo stoklarının bayilere anlık ve hatasız yansıması'
      ],
      sector: 'Üretici'
    },
    toptanci: {
      architecture: 'Müşteriye özel iskonto tanımlı B2B sipariş ekranları, anlık stok ve cari bakiye senkronizasyonu, otomatik fatura/irsaliye tetikleyicileri.',
      outcomes: [
        'Satış temsilcilerinin manuel fiyat/stok kontrol yükünün %80 azalması',
        'Bayilerin 7/24 kendi cari ve sipariş durumunu görebilmesi',
        'Tahsilat ve vade hatırlatmalarının otomatik iş akışına bağlanması'
      ],
      sector: 'Toptancı'
    },
    arge: {
      architecture: 'Projeye özel web tabanlı hesaplama ve konfigürasyon araçları, müşteri onay portalları, doküman ve revizyon takip yazılımları.',
      outcomes: [
        'Karmaşık teknik teklif ve metraj hesaplamalarının saniyeler içinde üretilmesi',
        'Müşteri revizyonlarının ve proje dosyalarının tek merkezde arşivlenmesi',
        'Ekipler arası görev ve teslim tarihi takibinin şeffaflaşması'
      ],
      sector: 'Ar-Ge'
    },
    hizmet: {
      architecture: 'WhatsApp ve web taleplerini karşılayan 7/24 AI asistanı, otomatik randevu/takvim entegrasyonu, sözleşme ve CRM takip altyapısı.',
      outcomes: [
        'Mesai dışı gelen hiçbir müşteri talebinin cevapsız kalmaması',
        'Teklif gönderimi sonrası otomatik takip ve hatırlatma akışları',
        'Yöneticiler için anlık gelir, dönüşüm ve ekip performans özeti'
      ],
      sector: 'Hizmet'
    }
  };

  const handleSectorCTA = (e, sectorName) => {
    e.preventDefault();
    if (typeof window !== 'undefined' && window.preselectAuditForm) {
      window.preselectAuditForm({ sector: sectorName, needArea: 'ozel_yazilim' });
    } else {
      const target = document.getElementById('durum-tespiti');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const current = content[activeTab];

  return (
    <section id="sektorel-cozumler" className="py-24 sm:py-32 bg-[#F8F9FA] dark:bg-[#090D14] border-t border-[#E2E8F0] dark:border-white/10 relative overflow-hidden transition-colors duration-300">
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-slate-200/40 dark:bg-white/[0.02] blur-[150px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mb-12 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-white/10 text-slate-700 dark:text-slate-300 font-mono text-[11px] font-semibold tracking-wider uppercase mb-4 shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FFD23F]" />
            <span>Sektörel Sistem Mimarisi</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold tracking-tight text-[#0F172A] dark:text-white leading-[1.15]">
            Sektörünüzün Operasyonuna <span className="hl-yellow">Birebir Uyum</span>
          </h2>

          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-light">
            Her iş modelinin veri akışı ve darboğazı farklıdır. Yazılım ve otomasyon mimarinizi kendi sektörünüzün gerçeklerine göre kurgulayın.
          </p>
        </motion.div>

        {/* 4 Interactive Sector Tabs */}
        <div
          role="tablist"
          aria-label="Sektör Sekmeleri"
          className="flex flex-wrap items-center gap-2.5 sm:gap-3 mb-10 pb-2 border-b border-[#E2E8F0] dark:border-white/10"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-4 sm:px-5 py-3 rounded-2xl text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center gap-2 cursor-pointer ${
                  isActive
                    ? 'bg-[#0F172A] dark:bg-white text-white dark:text-[#0F172A] shadow-md'
                    : 'bg-white dark:bg-white/5 border border-[#E2E8F0] dark:border-white/10 text-slate-600 dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-white hover:border-slate-300 dark:hover:border-white/20'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-[#FFD23F] dark:text-[#0F172A]' : 'text-slate-400'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Tab 2-Column Software & Outcomes View */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {/* Left Card: System & Software Architecture */}
              <div className="p-8 sm:p-9 rounded-3xl bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-white/10 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-xs font-bold text-[#0F172A] dark:text-[#FFD23F] uppercase tracking-wider px-3 py-1 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-[#0F172A] dark:text-[#FFD23F]" />
                      KURULAN SİSTEM
                    </span>
                    <span className="text-xs font-mono text-slate-400">Yazılım &amp; Entegrasyon</span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-display font-bold text-[#0F172A] dark:text-white mb-4">
                    Kurulan Sistem &amp; Yazılım Mimarisi
                  </h3>

                  <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed font-light">
                    {current.architecture}
                  </p>
                </div>

                <div className="pt-6 mt-8 border-t border-[#E2E8F0] dark:border-white/5 flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
                  <Check className="w-4 h-4 text-emerald-500" />
                  <span>Modüler, Ölçeklenebilir ve API Uyumlu Altyapı</span>
                </div>
              </div>

              {/* Right Card: Operational Gains */}
              <div className="p-8 sm:p-9 rounded-3xl bg-[#0B1528] text-white border border-[rgba(255,255,255,0.12)] shadow-xl flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-xs font-bold text-white uppercase tracking-wider px-3 py-1 rounded-full bg-white/10 border border-white/15 flex items-center gap-1.5">
                      <Cpu className="w-3.5 h-3.5 text-[#FFD23F]" />
                      ÖLÇÜLEBİLİR ETKİ
                    </span>
                    <span className="text-xs font-mono text-slate-300">Operasyonel Kazanım</span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-display font-bold text-white mb-4">
                    Operasyonel Kazanım &amp; Somut Çıktılar
                  </h3>

                  <ul className="space-y-3">
                    {current.outcomes.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                        <Check className="w-4 h-4 text-[#FFD23F] shrink-0 mt-1" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 mt-8 border-t border-white/10 flex items-center gap-2 text-xs font-mono text-slate-300">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Hatasız Operasyon ve Kalıcı Zaman Tasarrufu</span>
                </div>
              </div>
            </div>

            {/* Sector Specific CTA */}
            <div className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
              <div className="text-center sm:text-left">
                <span className="text-sm font-display font-semibold text-[#0F172A] dark:text-white">
                  {tabs.find((t) => t.id === activeTab)?.label} İçin Teknik Yol Haritası
                </span>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-light mt-0.5">
                  Mevcut programlarınızı ve iş akışınızı inceleyip sektörünüze özel entegrasyon planını çıkaralım.
                </p>
              </div>

              <a
                href="#durum-tespiti"
                onClick={(e) => handleSectorCTA(e, current.sector)}
                className="btn-yellow text-xs py-3 px-6 shrink-0 cursor-pointer shadow-md group inline-flex items-center gap-2"
              >
                <span>Sektörünüze Özel Sistem Analizi İsteyin</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
