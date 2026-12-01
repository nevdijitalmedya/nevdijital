import React from 'react';
import SEO from '../components/SEO';
import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useQuoteWizard } from '../context/QuoteWizardContext';

export default function HakkimizdaPage() {
  const { openWizard } = useQuoteWizard();

  const values = [
    {
      index: '01',
      title: 'Ezbere Değil, Süreç Teşhisiyle Başlarız',
      desc: 'Doğrudan hazır yazılım satmak yerine önce mevcut iş akışınızı, Excel/WhatsApp yoğunluğunu ve API uç noktalarınızı inceler; ücretsiz sistem röntgeniyle darboğazları tespit ederiz.'
    },
    {
      index: '02',
      title: 'Mevcut Programlarınızı Çöpe Attırmayız',
      desc: 'Halihazırda kullandığınız Logo, Paraşüt, Mikro gibi muhasebe ve ERP sistemlerini korur; çift yönlü API köprüleriyle diğer yazılımlarınızla konuştururuz.'
    },
    {
      index: '03',
      title: 'Tek Çatı Altında Uçtan Uca Mühendislik',
      desc: 'Veritabanı, arayüz, API entegrasyonu ve yapay zekâ otomasyonu için ayrı ayrı ekiplerle uğraşmazsınız. Tüm sistem mimarisini tek çekirdek ekiple yönetiriz.'
    },
    {
      index: '04',
      title: '7/24 Çalışan Otonom İş Akışları',
      desc: 'Tekrarlayan veri girişi, teklif hazırlama ve müşteri karşılama adımlarını n8n ve yapay zekâ ajanlarına devrederek ekibinize zaman kazandırırız.'
    },
    {
      index: '05',
      title: 'Şeffaf Kapsam ve Sahiplenilebilir Kod',
      desc: 'Geliştirilen yazılımlar, dokümantasyon ve veritabanı erişimleri şeffaf şekilde sizin kontrolünüzde olur. Gizli bağımlılık veya sürpriz lisans maliyeti çıkarmayız.'
    },
    {
      index: '06',
      title: 'Ölçülebilir Verimlilik & SLA Desteği',
      desc: 'Kurduğumuz her sistemin hata loglarını, yanıt sürelerini ve kazandırdığı operasyon saatini takip eder; teslim sonrası teknik bakım desteğini sürdürürüz.'
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FA] dark:bg-[#090D14] text-[#0F172A] dark:text-slate-100 selection:bg-[#FFD23F] selection:text-[#0F172A] transition-colors duration-300">
      <SEO
        title="Hakkımızda & Mühendislik Yaklaşımımız | NEV DİJİTAL"
        description="NEV DİJİTAL; özel yazılım, CRM/ERP entegrasyonları ve yapay zekâ iş akışı otomasyonlarıyla şirketlere ölçülebilir operasyonel verimlilik sağlayan dijital dönüşüm ortağıdır."
      />

      <Header />

      <main className="flex-1">
        {/* Hero Header */}
        <section className="pt-32 sm:pt-40 pb-16 sm:pb-20 border-b border-[#E2E8F0] dark:border-white/10 bg-white dark:bg-[#0B1528] relative overflow-hidden transition-colors duration-300">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-3xl space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F8F9FA] dark:bg-white/10 border border-[#E2E8F0] dark:border-white/15 text-slate-700 dark:text-slate-200 font-mono text-[11px] font-semibold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-[#FFD23F]" />
                <span>BİZ KİMİZ? // DİJİTAL DÖNÜŞÜM MÜHENDİSLİĞİ</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-display font-bold tracking-tight text-[#0F172A] dark:text-white leading-tight">
                Dağınık Süreçleri <span className="hl-yellow">Tek Akıllı Omurgada</span> Birleştiriyoruz
              </h1>

              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-light">
                NEV DİJİTAL; işletmelerin kullandığı kopuk yazılımları, manuel Excel tablolarını ve tekrarlayan insan hatalarını ortadan kaldıran özel yazılım ve otomasyon stüdyosudur.
              </p>
            </div>
          </div>
        </section>

        {/* Manifest & Visual */}
        <section className="py-20 border-b border-[#E2E8F0] dark:border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 space-y-5">
                <span className="font-mono text-xs text-[#0F172A] dark:text-[#FFD23F] font-bold uppercase tracking-wider block">
                  [ MİSYONUMUZ // ÖLÇEMEDİĞİNİ YÖNETEMEZSİN ]
                </span>

                <h2 className="text-2xl sm:text-4xl font-display font-bold text-[#0F172A] dark:text-white tracking-tight leading-snug">
                  Yazılım, Şirketinizin Hızına Engel Değil Kaldıraç Olmalıdır.
                </h2>

                <div className="space-y-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-light">
                  <p>
                    Büyüyen pek çok işletmede en büyük gizli maliyet; birbirinden habersiz çalışan programlar, WhatsApp gruplarında kaybolan siparişler ve personelin aynı faturayı farklı ekranlara kopyalamasıdır.
                  </p>
                  <p>
                    NEV DİJİTAL olarak hazır kalıplara sığmayan bu iş akışlarını analiz ediyor; <strong className="text-[#0F172A] dark:text-white font-semibold">CRM, ERP API entegrasyonları, B2B bayi portalları ve otonom AI ajanları</strong> ile tek merkezden yönetilen sistemler kuruyoruz.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-6">
                <div className="rounded-3xl overflow-hidden border border-[#E2E8F0] dark:border-white/10 bg-white dark:bg-[#0F172A] p-2 shadow-xl">
                  <img
                    src="/resimler/kurumsal/ekip-ve-uzmanlik.jpg"
                    alt="NEV DİJİTAL Mühendislik Ekibi"
                    className="w-full h-64 object-cover rounded-2xl"
                  />
                </div>

                <div className="p-7 rounded-3xl bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-white/10 space-y-4 shadow-sm">
                  <div className="font-mono text-xs text-[#0F172A] dark:text-[#FFD23F] font-bold uppercase tracking-wider">
                    [ 3 TEMEL MÜHENDİSLİK İLKEMİZ ]
                  </div>

                  <div className="space-y-3">
                    <div className="p-4 rounded-2xl bg-[#F8F9FA] dark:bg-white/[0.03] border border-[#E2E8F0] dark:border-white/5">
                      <div className="font-bold text-[#0F172A] dark:text-white text-sm mb-1">1. 1 İş Gününde Sistem Röntgeni</div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 font-light">
                        Teklif vermeden önce mevcut yazılım haritanızı çıkarır, darboğazları net şekilde raporlarız.
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#F8F9FA] dark:bg-white/[0.03] border border-[#E2E8F0] dark:border-white/5">
                      <div className="font-bold text-[#0F172A] dark:text-white text-sm mb-1">2. Çift Yönlü API &amp; Veri Bütünlüğü</div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 font-light">
                        Stok, cari, teklif ve fatura verileri tüm sistemleriniz arasında otomatik ve hatasız akar.
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#F8F9FA] dark:bg-white/[0.03] border border-[#E2E8F0] dark:border-white/5">
                      <div className="font-bold text-[#0F172A] dark:text-white text-sm mb-1">3. Ölçeklenebilir Özel Yazılım &amp; SaaS</div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 font-light">
                        Şirketiniz büyüdükçe yeni modüller eklenebilen, güvenli ve size ait bir teknik omurga kurarız.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pillars / Values Grid */}
        <section className="py-20 border-b border-[#E2E8F0] dark:border-white/10 bg-white dark:bg-[#0B1528] transition-colors duration-300">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <span className="font-mono text-xs text-[#0F172A] dark:text-[#FFD23F] font-bold uppercase tracking-wider block mb-2">
                [ ÇALIŞMA PROTOKOLÜ ]
              </span>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-[#0F172A] dark:text-white tracking-tight">
                İşletmenize Nasıl Somut Değer Katıyoruz?
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {values.map((v) => (
                <div key={v.index} className="p-7 rounded-3xl bg-[#F8F9FA] dark:bg-white/[0.03] border border-[#E2E8F0] dark:border-white/10 hover:border-[#FFD23F] transition-all shadow-sm">
                  <span className="font-mono text-xs text-[#0F172A] dark:text-[#FFD23F] font-bold block mb-2">{v.index} // İLKE</span>
                  <h3 className="text-base font-bold text-[#0F172A] dark:text-white mb-2">{v.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-light">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA BANNER */}
        <section className="py-24 text-center">
          <div className="max-w-4xl mx-auto px-4 space-y-6">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#0F172A] dark:text-white tracking-tight">
              Operasyonunuzu Bir Üst Seviyeye Taşımaya Hazır mısınız?
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-xl mx-auto leading-relaxed font-light">
              Ücretsiz sistem röntgeni talebi oluşturun, 1 iş günü içinde mevcut altyapınız için somut dönüşüm yol haritanızı paylaşalım.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <button
                onClick={() => openWizard()}
                className="btn-yellow w-full sm:w-auto px-8 py-4 text-sm cursor-pointer"
              >
                Ücretsiz Sistem Analizini Başlat →
              </button>
              <Link
                to="/iletisim"
                className="btn-ghost w-full sm:w-auto px-6 py-4 text-sm"
              >
                Teknik Görüşme Planla
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
