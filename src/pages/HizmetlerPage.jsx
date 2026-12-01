import React from 'react';
import SEO from '../components/SEO';
import { Link } from 'react-router-dom';
import { Check, ArrowRight, Sparkles } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useQuoteWizard } from '../context/QuoteWizardContext';

export default function HizmetlerPage() {
  const { openWizard } = useQuoteWizard();

  const modules = [
    {
      code: 'SÜTUN 01',
      tag: 'CRM & TALEP YÖNETİMİ',
      title: 'Müşteri, Teklif & Satış Süreci Takip Sistemleri',
      desc: 'Telefon, web formu veya WhatsApp üzerinden gelen hiçbir müşteri talebini kaçırmayın. Tüm teklif aşamalarını, numune ve sözleşme süreçlerini tek bir merkezi CRM ekranından izleyin.',
      features: [
        'Çok kanallı talep toplama ve otomatik ekip ataması',
        'Teklif versiyonlama, onay takibi ve hatırlatma akışları',
        'Müşteri bazlı geçmiş görüşme ve evrak arşivi',
        'Yönetici özet dashboardları ve performans ölçümü'
      ],
      img: '/resimler/hizmetler/dijital-donusum-danismanligi-analiz.webp',
      alt: 'CRM ve Teklif Takip Sistemleri - NEV DİJİTAL'
    },
    {
      code: 'SÜTUN 02',
      tag: 'SİSTEM ENTEGRASYONU',
      title: 'ERP, Muhasebe & E-Ticaret API Köprüleri',
      desc: 'Kullandığınız muhasebe, depo, e-ticaret ve CRM programlarını birbirine bağlıyoruz. Aynı faturayı veya stok bilgisini farklı ekranlara elle tekrar tekrar yazma dönemini kapatıyoruz.',
      features: [
        'Logo, Paraşüt, Mikro ve Nebim gibi ERP/muhasebe bağlantıları',
        'Anlık stok, fiyat ve cari bakiye çift yönlü senkronizasyonu',
        'Otomatik e-fatura, irsaliye ve kargo takip tetikleyicileri',
        'Hata kayıt (log) ve kesintisiz webhook mimarisi'
      ],
      img: '/resimler/kurumsal/is-akisi-yonetimi.jpg',
      alt: 'ERP ve Muhasebe API Entegrasyonları - NEV DİJİTAL'
    },
    {
      code: 'SÜTUN 03',
      tag: 'ÖZEL YAZILIM & SAAS',
      title: 'Bayi Portalları, Sipariş Ekranları & Sektörel SaaS',
      desc: 'Kalıp paket programların sınırlarına sığmayan işletmeler için sıfırdan özel web uygulamaları ve SaaS platformları geliştiriyoruz. İş kurallarınıza birebir uyan sistemler kuruyoruz.',
      features: [
        'Müşteriye özel iskonto ve kredi limitli B2B bayi sipariş portalları',
        'Özel fiyat, metraj ve maliyet hesaplama motorları',
        'Rol bazlı yetkilendirme ve çoklu şube/tenant mimarisi',
        'Hızlı, modern ve mobil uyumlu React + API altyapısı'
      ],
      img: '/resimler/kurumsal/dijital-donusum-sureci.jpg',
      alt: 'Şirkete Özel Yazılım ve B2B Bayi Portalları - NEV DİJİTAL'
    },
    {
      code: 'SÜTUN 04',
      tag: 'OTONOM OPERASYON',
      title: '7/24 Yapay Zekâ Ajanları & n8n İş Akışı Otomasyonları',
      desc: 'Mesai saatleri dışında gelen müşteri mesajlarını 7/24 karşılayan yapay zekâ asistanları ve tekrarlayan ofis işlerini insansız yürüten otonom iş akışları kuruyoruz.',
      features: [
        'Şirket dokümanlarıyla eğitilmiş 7/24 WhatsApp & Web AI asistanı',
        'n8n tabanlı otomatik randevu, bildirim ve doküman akışları',
        'Otomatik PDF teklif üretimi ve CRM kaydı oluşturma',
        'PII maskeleme ve KVKK uyumlu güvenli veri işleme'
      ],
      img: '/resimler/hizmetler/ai-otomasyon-sistemleri-chat.webp',
      alt: 'Yapay Zeka ve İş Akışı Otomasyonları - NEV DİJİTAL'
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FA] dark:bg-[#090D14] text-[#0F172A] dark:text-slate-100 selection:bg-[#FFD23F] selection:text-[#0F172A] transition-colors duration-300">
      <SEO
        title="Yazılım & Dijital Dönüşüm Hizmetlerimiz | NEV DİJİTAL"
        description="CRM ve teklif takip sistemleri, ERP/muhasebe API entegrasyonları, özel B2B yazılımlar ve 7/24 AI iş akışı otomasyonları ile operasyonunuzu tek sistemde birleştirin."
      />

      <Header />

      <main className="flex-1">
        {/* Page Header */}
        <section className="pt-32 sm:pt-40 pb-16 sm:pb-20 border-b border-[#E2E8F0] dark:border-white/10 bg-white dark:bg-[#0B1528] relative overflow-hidden transition-colors duration-300">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-3xl space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F8F9FA] dark:bg-white/10 border border-[#E2E8F0] dark:border-white/15 text-slate-700 dark:text-slate-200 font-mono text-[11px] font-semibold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-[#FFD23F]" />
                <span>DİJİTAL DÖNÜŞÜM &amp; YAZILIM MİMARİSİ</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-display font-bold tracking-tight text-[#0F172A] dark:text-white leading-tight">
                Ölçülebilir Verimlilik Sağlayan <span className="hl-yellow">4 Çözüm Sütunu</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-light">
                Parça parça çözümler yerine; CRM’den ERP API köprülerine, özel bayi portallarından otonom yapay zekâ iş akışlarına kadar tüm operasyonunuzu birbirine bağlayan tek bir mühendislik mimarisi kuruyoruz.
              </p>
            </div>
          </div>
        </section>

        {/* Modules Grid */}
        <section className="py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
            {modules.map((m, idx) => (
              <div
                key={m.code}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
              >
                <div className={`lg:col-span-7 space-y-6 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-[#0F172A] dark:text-[#FFD23F] font-bold bg-[#FFD23F]/25 dark:bg-[#FFD23F]/15 px-3 py-1 rounded-full border border-[#FFD23F]/40">
                      {m.code}
                    </span>
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tracking-wider uppercase">
                      {m.tag}
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-4xl font-display font-bold text-[#0F172A] dark:text-white tracking-tight">
                    {m.title}
                  </h2>

                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-light">
                    {m.desc}
                  </p>

                  <div className="space-y-3 pt-2">
                    <span className="text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300 font-semibold block">
                      [KAPSAM &amp; KAZANIMLAR]
                    </span>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {m.features.map((f) => (
                        <li key={f} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-light">
                          <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4">
                    <button
                      onClick={() => openWizard()}
                      className="btn-yellow text-xs py-3 px-6 cursor-pointer group"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Bu Alanda Ücretsiz Sistem Analizi İsteyin</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>

                <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="relative rounded-3xl overflow-hidden border border-[#E2E8F0] dark:border-white/10 bg-white dark:bg-[#0F172A] p-2 shadow-xl group">
                    <img
                      src={m.img}
                      alt={m.alt}
                      className="w-full h-72 object-cover rounded-2xl group-hover:scale-[1.02] transition-transform duration-500"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA BANNER */}
        <section className="py-20 border-t border-[#E2E8F0] dark:border-white/10 bg-[#0B1528] text-white transition-colors duration-300">
          <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
            <span className="font-mono text-xs text-[#FFD23F] font-bold uppercase tracking-wider block">
              [ ŞİRKETİNİZE ÖZEL MİMARİ // KALIP PAKETLER YOKTUR ]
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
              İşletmenizin Hangi Sistem Modülüne İhtiyacı Var?
            </h2>
            <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto leading-relaxed font-light">
              Her şirketin kullandığı programlar ve operasyonel tıkanıklıkları farklıdır. Kısa sistem analizini başlatın, 1 iş günü içinde net entegrasyon yol haritanızı çıkaralım.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <button
                onClick={() => openWizard()}
                className="btn-yellow w-full sm:w-auto px-8 py-4 text-sm cursor-pointer"
              >
                Ücretsiz Sistem Röntgenini Başlat →
              </button>
              <Link
                to="/on-analiz"
                className="ah-button button-white w-full sm:w-auto px-6 py-4 text-sm"
              >
                Detaylı Başvuru Formu
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
