import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowDown, CheckCircle2 } from 'lucide-react';
import LiveAutomationFlow from '../LiveAutomationFlow';

function ParticleField({ count = 22 }) {
  const particles = useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const size = Math.random() * 2.5 + 1;
      const left = Math.random() * 100;
      const top = Math.random() * 100;
      const x = (Math.random() - 0.5) * 160;
      const y = (Math.random() - 0.5) * 160;
      const duration = 4 + Math.random() * 4;
      const delay = Math.random() * 2;
      const isGold = i % 4 === 0;
      return { id: i, size, left, top, x, y, duration, delay, isGold };
    });
  }, [count]);

  return (
    <div className="particles-container">
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            width: `${p.size}px`,
            height: `${p.size}px`,
            left: `${p.left}%`,
            top: `${p.top}%`,
            background: p.isGold ? '#FFD23F' : 'rgba(15, 23, 42, 0.16)',
            '--x': `${p.x}px`,
            '--y': `${p.y}px`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

export default function HeroSection() {
  const capabilities = [
    'CRM & Teklif Takibi',
    'ERP & Muhasebe API Entegrasyonu',
    'Özel Web & SaaS Yazılımları',
    'B2B Bayi Sipariş Portalları',
    '7/24 WhatsApp AI Asistanları',
    'n8n Süreç Otomasyonu',
    'Gerçek Zamanlı Yönetici Panelleri'
  ];

  const proofPills = [
    '1 İş Gününde Sistem Röntgeni',
    'ERP & API Çift Yönlü Entegrasyon',
    '7/24 Otonom İş Akışı'
  ];

  return (
    <section id="hero" className="relative pt-32 sm:pt-40 pb-12 overflow-hidden bg-[#F8F9FA] dark:bg-[#090D14] text-[#0F172A] dark:text-white transition-colors duration-300">
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-full max-w-5xl h-80 bg-gradient-to-b from-[#FFD23F]/12 via-[#FFD23F]/4 to-transparent blur-[130px] pointer-events-none z-0" />
      <ParticleField count={22} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-16">
          {/* Left Column: Editorial Positioning */}
          <div className="lg:col-span-6 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-white/10 text-xs font-semibold shadow-xs"
            >
              <span className="w-2 h-2 rounded-full bg-[#FFD23F] radar-beacon" />
              <span className="font-mono text-slate-700 dark:text-slate-200 uppercase tracking-wider text-[11px]">
                DİJİTAL DÖNÜŞÜM &amp; ÖZEL YAZILIM
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl sm:text-5xl lg:text-[54px] font-display font-bold tracking-tight text-[#0F172A] dark:text-white leading-[1.1]"
            >
              Akıllı Mimari. <br className="hidden sm:inline" />
              Gerçek Sistemler. <br className="hidden sm:inline" />
              <span className="hl-yellow">Ölçülebilir Verimlilik.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-light max-w-xl"
            >
              Dağınık Excel tablolarını, kopuk yazılımları ve manuel veri girişini ortadan kaldırıyoruz. İşletmenize özel CRM, ERP/API entegrasyonları ve 7/24 çalışan otonom iş akışları kuruyoruz.
            </motion.p>

            {/* Primary & Secondary CTA */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1"
            >
              <a
                href="#durum-tespiti"
                className="btn-yellow py-3.5 px-7 text-sm justify-center group"
              >
                <span>Ücretsiz Sistem Analizi</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="#cozumler"
                className="btn-ghost py-3.5 px-6 text-sm justify-center group"
              >
                <span>Çözümleri İnceleyin</span>
                <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
              </a>
            </motion.div>

            {/* 3 Compact KPI Proof Pills */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap gap-2.5 pt-2"
            >
              {proofPills.map((pill) => (
                <div
                  key={pill}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-white/10 text-[11px] font-mono text-slate-700 dark:text-slate-300 shadow-xs"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>{pill}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Interactive Live Automation Simulator */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <LiveAutomationFlow />
          </motion.div>
        </div>

        {/* Bottom Capabilities Marquee Strip */}
        <div className="pt-8 border-t border-[#E2E8F0] dark:border-white/10 flex flex-col sm:flex-row items-center gap-4">
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 shrink-0">
            MİMARİ YETKİNLİKLER //
          </span>
          <div className="carousel-container flex-1">
            <div className="carousel-track items-center gap-8">
              {[...capabilities, ...capabilities].map((item, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-2.5 text-sm font-display font-medium text-slate-700 dark:text-slate-300 whitespace-nowrap"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FFD23F]" />
                  <span>{item}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
