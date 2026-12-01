import React from 'react';
import { motion } from 'framer-motion';
import { Users, Link2, MonitorCheck, Zap, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function DigitalTransformationSection() {
  const handlePreselect = (e) => {
    e.preventDefault();
    if (typeof window !== 'undefined' && window.preselectAuditForm) {
      window.preselectAuditForm({ needArea: 'erp_api' });
    } else {
      const target = document.getElementById('durum-tespiti');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const cards = [
    {
      icon: Users,
      title: 'Müşteri & Teklif Takip Sistemi (CRM)',
      desc: 'Telefon, web formu veya WhatsApp üzerinden gelen her talebi tek bir merkezi panelde toplayın. Hangi müşteriye hangi teklifin verildiği, onay durumu ve satış aşamaları eksiksiz izlensin.'
    },
    {
      icon: Link2,
      title: 'Birbiriyle Konuşan Sistemler (ERP & API)',
      desc: 'Web siteniz, muhasebe yazılımınız (Logo, Paraşüt, Mikro vb.), depo ve CRM sistemleriniz çift yönlü API köprüleriyle bağlansın. Aynı veriyi farklı ekranlara elle girme zorunluluğu bitsin.'
    },
    {
      icon: MonitorCheck,
      title: 'Şirketinize Özel Yazılım, Bayi Portalları & SaaS',
      desc: 'Kalıp paket programların sınırlarına takılmayın. Toptan müşterileriniz ve bayileriniz için iskonto kurallı sipariş portalları, özel hesaplama motorları ve anlık yönetici panelleri geliştirin.'
    },
    {
      icon: Zap,
      title: 'Yapay Zekâ Ajanları & 7/24 İş Akışı Otomasyonu',
      desc: 'WhatsApp ve web kanallarından gelen teknik soruları ve teklif taleplerini 7/24 anında karşılayın. n8n ve otonom iş akışlarıyla randevu, bildirim ve CRM kayıtlarını hatasız otomatikleştirin.'
    }
  ];

  return (
    <section id="cozumler" className="section-donusum-navy py-24 sm:py-32 relative overflow-hidden transition-colors duration-300">
      <div id="dijital-donusum" className="absolute -top-16" />
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-blue-500/10 blur-[160px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mb-14 sm:mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-slate-200 font-mono text-[11px] font-semibold tracking-wider uppercase mb-4 backdrop-blur-md">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FFD23F]" />
            <span>ÇEKİRDEK ÇÖZÜM MİMARİSİ</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold tracking-tight text-white leading-[1.15]">
            Ölçemediğini Yönetemezsin. <br className="hidden sm:inline" />
            <span className="text-[#FFD23F]">İşinizi Tek Sistemde Birleştirin.</span>
          </h2>

          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed font-light">
            Karmaşık verileri net içgörülere, dağınık operasyonları ise birbiriyle konuşan yazılımlara dönüştürüyoruz. Şirket içi tüm akışınızı ölçülebilir ve hatasız bir omurgaya taşıyın.
          </p>
        </motion.div>

        {/* 4 Core Software & Transformation Cards */}
        <div className="solutions-grid-2x2 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-12">
          {cards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="card-navy group p-8 rounded-3xl flex flex-col justify-between"
              >
                <div>
                  <div className="w-13 h-13 rounded-2xl bg-white/10 text-white flex items-center justify-center group-hover:scale-110 group-hover:bg-[#FFD23F] group-hover:text-[#0F172A] transition-all duration-300 shadow-sm mb-6">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="text-xl sm:text-2xl font-display font-bold text-white mb-3">
                    {card.title}
                  </h3>

                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-light">
                    {card.desc}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-white/10 flex items-center gap-2 text-xs font-mono text-slate-400">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Sistem Modülü 0{idx + 1}</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="audience-callout--navy flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-md"
        >
          <div className="space-y-1.5 max-w-3xl">
            <span className="font-mono text-xs font-bold text-[#FFD23F] uppercase tracking-wider block">
              Ne Zaman Bize Başvurmalısınız?
            </span>
            <p className="text-sm sm:text-base text-slate-200 italic font-normal leading-relaxed">
              &ldquo;Talepler WhatsApp ile Excel arasında kayboluyor, kullandığımız muhasebe ve depo programları birbirinden kopuk, aynı verileri ekibimiz elle tekrar giriyor&rdquo; diyorsanız doğru mimariye geçme zamanı gelmiştir.
            </p>
          </div>

          <a
            href="#durum-tespiti"
            onClick={handlePreselect}
            className="btn-yellow text-xs py-3 px-5 shrink-0 cursor-pointer shadow-md group inline-flex items-center gap-2"
          >
            <span>Sistem Röntgeni İsteyin</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
