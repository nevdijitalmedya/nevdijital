import Link from "next/link";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  Compass,
  FileSearch,
  Globe,
  Layers,
  ShieldCheck,
  Target,
  Users,
} from "lucide-react";
import { BrandImage } from "@/components/BrandImage";
import { PRODUCT_SUMMARIES } from "@/data/site";

const HERO_PILLARS = [
  {
    label: "Harcama Öncesi Teşhis",
    title: "72 Saat (3 İş Günü)",
    desc: "Pazara ve reklam harcamasına çıkmadan önce 2.500 otonom alıcı profili ile talep, fiyat ve güven bariyerlerini ölçeriz.",
  },
  {
    label: "İmaj & Vitrin Hizalama",
    title: "Önce Güven İnşası",
    desc: "Web siteniz, sosyal medya vitrininiz ve ürün sunumunuzdaki tereddüt oluşturan noktaları net şekilde raporlarız.",
  },
  {
    label: "Pazar Kapsamı",
    title: "Türkiye, Avrupa & Amerika",
    desc: "Yurt içi ve yurt dışı pazarlarda yerel alıcı beklentilerine uygun ön analiz ve konumlandırma sunarız.",
  },
  {
    label: "Veri Güvencesi",
    title: "KVKK & Yerli Kapalı Devre",
    desc: "Ürün fikirleriniz ve ticari verileriniz açık yapay zekâ araçlarına aktarılmadan şifreli ortamda korunur.",
  },
];

const PAIN_POINTS = [
  {
    icon: Target,
    title: "Bütçe Harcanıyor Ama Geri Dönüş Belirsiz",
    desc: "Reklam bütçesi düzenli olarak harcanıyor ancak hangi mesajın, hangi kanalın ya da hangi ürün teklifinin gerçek satışa döndüğü net biçimde görülemiyor.",
  },
  {
    icon: FileSearch,
    title: "Dijital Vitrin ve İmaj Alıcıyı İkna Etmiyor",
    desc: "Reklam tıklamaları geliyor fakat web sitesi, ürün sayfası veya kurumsal sunum alıcıda beklenen güveni oluşturmadığı için potansiyel müşteriler vazgeçiyor.",
  },
  {
    icon: Compass,
    title: "Yeni Pazar ve İhracat Adımları Tahmine Kalıyor",
    desc: "Yeni bir ürün çıkarırken ya da yurt dışı pazarlara açılırken gerçek alıcı tepkisi önceden test edilmediği için zaman ve sermaye kaybı yaşanıyor.",
  },
];

const PROCESS_STEPS = [
  {
    title: "72 Saatlik Pazar & Vitrin Teşhisi",
    desc: "Mevcut ürününüzü, fiyat konumlandırmanızı, rakiplerinizi ve dijital vitrininizi 2.500 otonom alıcı profili üzerinde test ederek riskli noktaları belirleriz.",
  },
  {
    title: "Dijital İmaj & Mesaj Hizalama",
    desc: "Alıcıların en çok tereddüt ettiği başlıkları netleştirir; web siteniz, sosyal medya diliniz ve reklam mesajlarınız için somut düzeltme rehberi sunarız.",
  },
  {
    title: "Çoklu Kanal Bütçe Planlama",
    desc: "Google, Meta, LinkedIn ve sektörel pazaryerleri arasında bütçenizin hangi kanallarda nasıl dağılması gerektiğini önceliklendirir, dilerseniz aktif yönetimi üstleniriz.",
  },
  {
    title: "15 Günlük Nabız & Aylık Optimizasyon",
    desc: "Kampanya başladıktan sonra saha tepkisini ve gerçek satış sonuçlarını düzenli olarak izler, çalışan kanalları güçlendirir ve verimsiz harcamaları durdururuz.",
  },
];

const COMPARISON_ROWS = [
  {
    criterion: "Karar Dayanağı",
    traditional: "Ajans sezgisi, genel sektör varsayımları ve geçmiş şablonlar",
    nevoasis: "2.500 otonom alıcı profili ve canlı saha verisine dayalı ön teşhis",
  },
  {
    criterion: "Harcama Öncesi Güvenlik",
    traditional: "Bütçe harcandıktan sonra deneme-yanılma ile öğrenme",
    nevoasis: "72 saatte talep, fiyat ve mesaj risklerini harcama öncesi görme",
  },
  {
    criterion: "Dijital Vitrin Uyumu",
    traditional: "Reklam ile web sitesi arasında kopuk dil ve güvensizlik",
    nevoasis: "Alıcı itirazlarına göre hizalanmış net vitrin ve teklif yapısı",
  },
  {
    criterion: "Raporlama ve Takip",
    traditional: "Ay sonunda gelen karmaşık gösterim ve tıklama tabloları",
    nevoasis: "15 günlük saha nabzı ve doğrudan satış odaklı şeffaf takip",
  },
];

const WORK_MODELS = [
  {
    icon: Layers,
    badge: "Yol Haritası & Rehberlik",
    title: "Stratejik Teşhis ve İç Ekip Rehberliği",
    desc: "Kendi pazarlama veya ajans ekibiniz varsa; 72 saatlik teşhis raporunu, dijital imaj düzeltme listesini ve kanal bütçe planını ekibinize teslim eder, düzenli kontrol toplantılarıyla yönlendiririz.",
    points: [
      "72 saatte eksiksiz pazar ve vitrin teşhisi",
      "İç ekibiniz için net uygulama ve mesaj rehberi",
      "Aylık performans değerlendirme ve revizyon desteği",
    ],
  },
  {
    icon: Activity,
    badge: "Uçtan Uca Yönetim",
    title: "Tam Kapsamlı Aktif Kampanya Yönetimi",
    desc: "Pazarlama operasyonunu doğrudan uzman ekibimize devretmek isterseniz; ön teşhisten imaj hizalamaya, reklam kurulumundan 15 günlük canlı optimizasyona kadar tüm süreci biz yönetiriz.",
    points: [
      "Çoklu kanal reklam kurulumu ve aktif bütçe yönetimi",
      "Reklam yorgunluğu başlamadan mesaj ve kampanya stratejisi yenileme",
      "Yönetici özetleriyle şeffaf büyüme takibi",
    ],
  },
];

const TARGET_SECTORS = [
  {
    icon: Building2,
    title: "Üretim & İhracat Firmaları",
    desc: "Yurt içi ve yurt dışı yeni pazarlara açılmadan önce alıcı beklentisini ve fiyat kabulünü doğrulamak isteyen sanayi kuruluşları.",
  },
  {
    icon: Globe,
    title: "E-Ticaret & Perakende Markaları",
    desc: "Reklam maliyetlerini kontrol altında tutarak sepet dönüşümünü ve müşteri sadakatini artırmak isteyen markalar.",
  },
  {
    icon: Users,
    title: "İş Dernekleri, İhracatçı Birlikleri ve Ajanslar",
    desc: "Üyelerine veya müşterilerine ortak doğrulama merkezi üzerinden güvenilir pazar ve kampanya analizi sunmak isteyen yapılar.",
  },
  {
    icon: Award,
    title: "Büyüyen B2B Hizmet Şirketleri",
    desc: "Nitelikli kurumsal talep toplamak, dijital itibarını güçlendirmek ve satış ekibine hazır fırsatlar aktarmak isteyen firmalar.",
  },
];

export function NevOasisPageContent() {
  const otherProducts = PRODUCT_SUMMARIES.filter((p) => p.id !== "nevoasis");

  return (
    <main className="min-h-screen bg-white text-slate-900">
      {/* BÖLÜM 1: KAPAK (HERO) — #0F172A */}
      <section className="relative overflow-hidden bg-[#0F172A] pt-28 pb-12 lg:pt-32 lg:pb-16 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            background:
              "radial-gradient(circle at 18% 20%, rgba(245, 158, 11, 0.18), transparent 45%), radial-gradient(circle at 85% 30%, rgba(37, 99, 235, 0.16), transparent 45%)",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/#urunler"
            className="inline-flex items-center gap-2 text-xs font-medium text-slate-300 hover:text-amber-400 transition-colors mb-6"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Tüm Ürünlere Dön</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Sol Sütun */}
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-3 rounded-xl bg-white/95 px-3.5 py-2 shadow-sm">
                <BrandImage
                  src="/brand/nev-oasis-logo.png"
                  alt="NevOasis"
                  className="h-6 w-auto object-contain"
                  fallbackNode={
                    <span className="text-sm font-bold text-slate-900">NEVOASIS</span>
                  }
                />
                <span className="h-4 w-px bg-slate-200" />
                <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-600">
                  Stratejik Karar Mimarisi
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold leading-[1.18] tracking-tight text-white [text-wrap:balance]">
                NevOasis:{" "}
                <span className="text-amber-400">
                  Bütçenizi Korumakla Kalmayın, Canlı Veriyle Yönetin.
                </span>
              </h1>

              <p className="text-base sm:text-[17px] leading-relaxed text-slate-300 max-w-xl">
                Yeni ürün, kampanya ve ihracat adımlarınızı harcama öncesi 72 saatte analiz
                ediyoruz. Dijital vitrininizi ve reklam araçlarınızı alıcı itirazlarına göre
                hizalayıp bütçenizi canlı saha verisiyle sürekli optimize ediyoruz.
              </p>

              <div className="flex flex-wrap sm:flex-nowrap items-center gap-3.5 pt-2">
                <Link
                  href="#iletisim"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-500 px-6 py-3 text-sm font-semibold text-slate-950 hover:bg-amber-400 transition-colors whitespace-nowrap"
                >
                  <span>Ücretsiz Ön İnceleme Talep Edin</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="#calisma-akisi"
                  className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white hover:bg-white/15 transition-colors whitespace-nowrap"
                >
                  Çalışma Akışını İncele
                </a>
              </div>
            </div>

            {/* Sağ Özet Kartı */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl bg-white p-6 sm:p-7 shadow-xl border border-slate-200/80">
                <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-slate-100">
                  <div>
                    <h2
                      className="text-base sm:text-lg font-semibold !text-slate-900 [text-wrap:balance]"
                      style={{ color: "#0F172A" }}
                    >
                      Bir Bakışta NevOasis
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                      Harcama öncesi teşhisten canlı optimizasyona tek mimari
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 whitespace-nowrap">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Canlı Altyapı
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5">
                  {HERO_PILLARS.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-xl bg-slate-50 p-4 border border-slate-200/70"
                    >
                      <span className="block text-[11px] font-semibold uppercase tracking-wider text-amber-600">
                        {item.label}
                      </span>
                      <h3
                        className="mt-1 text-sm font-semibold !text-slate-900"
                        style={{ color: "#0F172A" }}
                      >
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BÖLÜM 2: TİCARİ SORUNLAR — #FFFFFF */}
      <section className="bg-white py-12 lg:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2
              className="text-2xl sm:text-3xl font-semibold !text-slate-900 [text-wrap:balance]"
              style={{ color: "#0F172A" }}
            >
              Neden İhtiyaç Duyulur?
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Birçok işletme kaliteli ürün ve hizmet sunmasına rağmen, karar öncesi doğrulama
              yapılmadığı için pazarlama bütçesinden beklediği verimi alamaz.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {PAIN_POINTS.map((point) => {
              const Icon = point.icon;
              return (
                <div
                  key={point.title}
                  className="rounded-2xl bg-slate-50 p-6 border border-slate-200/80 flex flex-col justify-between"
                >
                  <div>
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3
                      className="mt-4 text-lg font-semibold !text-slate-900 [text-wrap:balance]"
                      style={{ color: "#0F172A" }}
                    >
                      {point.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {point.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-5 mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-8">
              <div className="flex items-start gap-3">
                <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <div>
                  <h3
                    className="text-sm font-semibold !text-slate-900"
                    style={{ color: "#0F172A" }}
                  >
                    Medya Bütçesinde Tam Şeffaflık
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm leading-relaxed text-slate-600">
                    Aktif kampanya yönetiminde reklam harcamaları doğrudan firmanızın kendi
                    hesaplarından platformlara ödenir; NEV Dijital medya bütçesine dokunmaz.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h3
                    className="text-sm font-semibold !text-slate-900"
                    style={{ color: "#0F172A" }}
                  >
                    Yerli & Kapalı Devre KVKK Güvencesi
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm leading-relaxed text-slate-600">
                    Ürün fikirleriniz, fiyat yapınız ve ticari verileriniz açık yapay zekâ
                    araçlarına aktarılmaz; yalnızca kurumunuza özel kapalı devre altyapıda
                    işlenir.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BÖLÜM 3: ÇALIŞMA AKIŞI (4 ADIM) — #F8FAFC */}
      <section id="calisma-akisi" className="bg-[#F8FAFC] py-12 lg:py-14 border-y border-slate-200/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2
              className="text-2xl sm:text-3xl font-semibold !text-slate-900 [text-wrap:balance]"
              style={{ color: "#0F172A" }}
            >
              NevOasis Süreci Nasıl İlerler?
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Karmaşık teknik kurulumlar olmadan, dört net adımda işletmenizin pazarlama ve
              büyüme kararlarını ölçülebilir hale getiriyoruz.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-white p-6 border border-slate-200 shadow-sm flex flex-col"
              >
                <h3
                  className="text-base font-semibold !text-slate-900 [text-wrap:balance]"
                  style={{ color: "#0F172A" }}
                >
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BÖLÜM 4: 2.500 OTONOM ALICI PROFİLİ & KARŞILAŞTIRMA — #FFFFFF */}
      <section className="bg-white py-12 lg:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                <ShieldCheck className="h-3.5 w-3.5" />
                Karar Güvencesi
              </span>
              <h2
                className="mt-3 text-2xl sm:text-3xl font-semibold !text-slate-900 [text-wrap:balance]"
                style={{ color: "#0F172A" }}
              >
                2.500 Otonom Alıcı Profili ile Harcama Öncesi Netlik
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
                Reklam bütçenizi sahaya sürmeden önce, hedef kitlenizi temsil eden 2.500
                otonom alıcı profili üzerinde ürününüzün ve mesajınızın nasıl karşılık
                bulduğunu inceliyoruz. TÜİK, ETBİS ve BDDK resmi verileri, canlı pazaryeri
                dinamikleri ve gerçek müşteri geri bildirimleriyle işletmenize özel kalibre
                edilen bu yapı; Türkiye, Avrupa ve Amerika pazarlarındaki alıcı
                beklentilerini harcama öncesinde görünür kılar.
              </p>
              <ul className="mt-5 space-y-3">
                {[
                  "Alıcıların fiyat ve değer algısındaki kırılma noktalarını önceden görün.",
                  "Hangi ürün vaadinin daha yüksek güven ve talep oluşturduğunu netleştirin.",
                  "Yanlış mesaj veya yanlış kanal nedeniyle oluşacak bütçe kayıplarını önleyin.",
                ].map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">
                      <th className="py-3.5 pl-5 pr-5 text-xs font-semibold uppercase tracking-wider text-slate-500 min-w-0 whitespace-normal break-words">
                        Kriter
                      </th>
                      <th className="py-3.5 pl-4 pr-5 text-xs font-semibold uppercase tracking-wider text-slate-500 min-w-0 whitespace-normal break-words">
                        Geleneksel Yaklaşım
                      </th>
                      <th className="py-3.5 pl-4 pr-5 text-xs font-semibold uppercase tracking-wider text-amber-700 min-w-0 whitespace-normal break-words">
                        NevOasis Yaklaşımı
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-sm">
                    {COMPARISON_ROWS.map((row) => (
                      <tr key={row.criterion}>
                        <td className="py-4 pl-5 pr-5 font-semibold text-slate-900 min-w-0 whitespace-normal break-words align-top">
                          {row.criterion}
                        </td>
                        <td className="py-4 pl-4 pr-5 text-slate-600 min-w-0 whitespace-normal break-words align-top">
                          {row.traditional}
                        </td>
                        <td className="py-4 pl-4 pr-5 font-medium text-slate-900 bg-amber-50/40 min-w-0 whitespace-normal break-words align-top">
                          {row.nevoasis}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BÖLÜM 5: ÇALIŞMA MODELLERİ — #F8FAFC */}
      <section className="bg-[#F8FAFC] py-12 lg:py-14 border-y border-slate-200/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2
              className="text-2xl sm:text-3xl font-semibold !text-slate-900 [text-wrap:balance]"
              style={{ color: "#0F172A" }}
            >
              İşletmenizin Yapısına Uygun İki Esnek Çalışma Modeli
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              İster kendi ekibinize stratejik rehberlik alın, ister tüm dijital büyüme
              operasyonunu uçtan uca ekibimize devredin.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
            {WORK_MODELS.map((model) => {
              const Icon = model.icon;
              return (
                <div
                  key={model.title}
                  className="rounded-2xl bg-white p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 whitespace-nowrap">
                        {model.badge}
                      </span>
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>
                    <h3
                      className="mt-4 text-xl font-semibold !text-slate-900 [text-wrap:balance]"
                      style={{ color: "#0F172A" }}
                    >
                      {model.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {model.desc}
                    </p>
                    <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-4">
                      {model.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5 text-sm text-slate-700">
                          <CheckCircle2 className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-5 mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-8">
              <div className="flex items-start gap-3">
                <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <div>
                  <h3
                    className="text-sm font-semibold !text-slate-900"
                    style={{ color: "#0F172A" }}
                  >
                    Medya Bütçesinde Tam Şeffaflık
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm leading-relaxed text-slate-600">
                    Aktif kampanya yönetiminde reklam harcamaları doğrudan firmanızın kendi
                    hesaplarından platformlara ödenir; NEV Dijital medya bütçesine dokunmaz.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h3
                    className="text-sm font-semibold !text-slate-900"
                    style={{ color: "#0F172A" }}
                  >
                    Yerli & Kapalı Devre KVKK Güvencesi
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm leading-relaxed text-slate-600">
                    Ürün fikirleriniz, fiyat yapınız ve ticari verileriniz açık yapay zekâ
                    araçlarına aktarılmaz; yalnızca kurumunuza özel kapalı devre altyapıda
                    işlenir.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BÖLÜM 6: KİMLER İÇİN UYGUN? — #FFFFFF */}
      <section className="bg-white py-12 lg:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2
              className="text-2xl sm:text-3xl font-semibold !text-slate-900 [text-wrap:balance]"
              style={{ color: "#0F172A" }}
            >
              NevOasis Hangi Kurumlar İçin Tasarlandı?
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Pazarlama ve büyüme kararlarını şansa bırakmak istemeyen, ölçülebilir sonuçlara
              odaklanan tüm işletmeler için uygundur.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TARGET_SECTORS.map((sector) => {
              const Icon = sector.icon;
              return (
                <div
                  key={sector.title}
                  className="rounded-2xl bg-slate-50 p-6 border border-slate-200/80"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3
                    className="mt-4 text-base font-semibold !text-slate-900 [text-wrap:balance]"
                    style={{ color: "#0F172A" }}
                  >
                    {sector.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {sector.desc}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-5 mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-8">
              <div className="flex items-start gap-3">
                <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <div>
                  <h3
                    className="text-sm font-semibold !text-slate-900"
                    style={{ color: "#0F172A" }}
                  >
                    Medya Bütçesinde Tam Şeffaflık
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm leading-relaxed text-slate-600">
                    Aktif kampanya yönetiminde reklam harcamaları doğrudan firmanızın kendi
                    hesaplarından platformlara ödenir; NEV Dijital medya bütçesine dokunmaz.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h3
                    className="text-sm font-semibold !text-slate-900"
                    style={{ color: "#0F172A" }}
                  >
                    Yerli & Kapalı Devre KVKK Güvencesi
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm leading-relaxed text-slate-600">
                    Ürün fikirleriniz, fiyat yapınız ve ticari verileriniz açık yapay zekâ
                    araçlarına aktarılmaz; yalnızca kurumunuza özel kapalı devre altyapıda
                    işlenir.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BÖLÜM 7: DİĞER ÜRÜNLERİMİZ — #F8FAFC */}
      <section className="bg-[#F8FAFC] py-12 lg:py-14 border-t border-slate-200/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2
                className="text-2xl font-semibold !text-slate-900 [text-wrap:balance]"
                style={{ color: "#0F172A" }}
              >
                Diğer Ürünlerimiz
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                İhtiyacınıza göre tek başına veya NevOasis ile birlikte devreye alınabilen
                altyapılarımız.
              </p>
            </div>
            <Link
              href="/#urunler"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 whitespace-nowrap"
            >
              <span>Tüm Ürünleri İncele</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-6">
            {otherProducts.map((product) => (
              <Link
                key={product.id}
                href={product.href}
                className="group rounded-2xl bg-white p-6 border border-slate-200 hover:border-blue-300 shadow-sm transition-all flex items-start gap-4"
              >
                <div className="shrink-0 rounded-xl bg-slate-50 p-2.5 border border-slate-100">
                  <BrandImage
                    src={product.iconSrc}
                    alt={product.name}
                    className="h-9 w-9 object-contain"
                    fallbackNode={
                      <span className="text-xs font-bold text-slate-900">
                        {product.monogram}
                      </span>
                    }
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3
                      className="text-lg font-semibold !text-slate-900 group-hover:text-blue-600 transition-colors"
                      style={{ color: "#0F172A" }}
                    >
                      {product.name}
                    </h3>
                    <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all shrink-0" />
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mt-0.5">
                    {product.subtitle}
                  </p>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {product.summary}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
