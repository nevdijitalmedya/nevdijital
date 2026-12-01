import React from 'react';
import { motion } from 'framer-motion';
import { Search, Compass, Zap, LineChart, ArrowRight, ShieldCheck, Check } from 'lucide-react';
import { useQuoteWizard } from '../../context/QuoteWizardContext';

export default function ProcessSection() {
  const { openWizard } = useQuoteWizard();

  const steps = [
    {
      icon: Search,
      title: 'Süreç Analizi',
      desc: 'Mevcut yazılımlarınızı, Excel tablolarınızı ve manuel iş yükü yaratan darboğazları yerinde inceliyoruz.',
      tag: '01 // Teşhis',
      img: '/resimler/dijital-donusum-surecimiz/surec-analizi.webp'
    },
    {
      icon: Compass,
      title: 'Mimari & Akış Tasarımı',
      desc: 'Veritabanı yapısını, CRM/ERP API köprülerini, yetki rollerini ve teslim takvimini net bir yol haritasına döküyoruz.',
      tag: '02 // Mimari',
      img: '/resimler/dijital-donusum-surecimiz/akis-tasarimi.webp'
    },
    {
      icon: Zap,
      title: 'Yazılım & AI Kurulumu',
      desc: 'Özel yazılım modüllerini, bayi ekranlarını, n8n akışlarını ve AI asistanlarını test ortamında onayınıza sunuyoruz.',
      tag: '03 // Geliştirme',
      img: '/resimler/dijital-donusum-surecimiz/ai-kurulumu.webp'
    },
    {
      icon: LineChart,
      title: 'Sürekli Optimizasyon',
      desc: 'Canlıya geçiş sonrası sistem performansını, API gecikmelerini ve operasyonel verimi verilerle iyileştiriyoruz.',
      tag: '04 // Ölçümleme',
      img: '/resimler/dijital-donusum-surecimiz/optimizasyon.webp'
    }
  ];

  return (
    <section id="surec" className="py-24 sm:py-32 bg-[#F8F9FA] dark:bg-[#090D14] border-t border-[#E2E8F0] dark:border-white/10 relative overflow-hidden transition-colors duration-300">
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-slate-200/50 dark:bg-white/[0.02] blur-[130px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mb-14 sm:mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-white/10 text-slate-700 dark:text-slate-300 font-mono text-[11px] font-semibold tracking-wider uppercase mb-4 shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FFD23F]" />
            <span>Dönüşüm Metodolojisi</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold tracking-tight text-[#0F172A] dark:text-white leading-[1.15]">
            Önce Mimari Netleşiyor. <br className="hidden sm:inline" />
            <span className="hl-yellow">Sonra Kod ve Otomasyon Başlıyor.</span>
          </h2>

          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-light">
            Belirsizliği ortadan kaldıran, her aşaması dokümante edilmiş ve test edilebilir 4 adımlı mühendislik akışımız.
          </p>
        </motion.div>

        {/* 4-Step Visual Process Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.55, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="relative group rounded-3xl bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-white/10 hover:border-slate-400/50 dark:hover:border-white/25 transition-all duration-300 shadow-sm hover:shadow-2xl flex flex-col justify-between overflow-hidden"
              >
                <div>
                  <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100 dark:bg-[#0B1528] relative">
                    <img
                      src={step.img}
                      alt={step.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1528]/60 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-[#0B1528]/85 backdrop-blur-sm text-[11px] font-mono font-semibold text-[#FFD23F] border border-white/15">
                      {step.tag}
                    </span>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-xl bg-[#0F172A] dark:bg-white/10 text-white flex items-center justify-center shrink-0 group-hover:bg-[#FFD23F] group-hover:text-[#0F172A] transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="text-lg font-display font-bold text-[#0F172A] dark:text-white leading-snug">
                        {step.title}
                      </h3>
                    </div>

                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-light">
                      {step.desc}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-5 pt-4 border-t border-[#E2E8F0] dark:border-white/5 flex items-center justify-between text-xs text-slate-400">
                  <span className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300 font-medium font-mono">
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                    Aşama 0{idx + 1}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Guarantee Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-12 p-7 rounded-3xl bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-md"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-white/10 text-[#0F172A] dark:text-white flex items-center justify-center shrink-0 shadow-xs">
              <ShieldCheck className="w-5 h-5 text-emerald-500" />
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-200 font-light">
              Teknik kapsam, veri güvenliği, erişim yetkileri ve teslim tarihleri başlangıçta yazılı olarak netleştirilir; sürpriz maliyet çıkarılmaz.
            </p>
          </div>
          <button
            onClick={() => openWizard()}
            className="btn-yellow text-xs py-3 px-5 shrink-0 cursor-pointer shadow-md group"
          >
            <span>Ön Değerlendirme İsteyin</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
