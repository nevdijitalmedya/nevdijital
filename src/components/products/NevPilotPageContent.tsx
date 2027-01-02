import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  Globe,
  Inbox,
  Layers,
  Lock,
  MessageSquareWarning,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Users,
  Workflow,
} from "lucide-react";
import { BrandImage } from "@/components/BrandImage";
import { PRODUCT_SUMMARIES } from "@/data/site";

const HERO_PILLARS = [
  {
    label: "Onay Kontrolü",
    title: "Mobilden Tek Tık Onay",
    desc: "Siz onay vermeden hiçbir içerik veya yanıt yayına girmez; tam kontrol sizdedir.",
  },
  {
    label: "İçerik Sürekliliği",
    title: "Marka Kurallı Otopilot",
    desc: "Marka tonunuza, sektörünüze ve kurallarınıza sadık düzenli paylaşım akışı.",
  },
  {
    label: "İletişim Yönetimi",
    title: "Birleşik Gelen Kutusu",
    desc: "Instagram, LinkedIn, WhatsApp ve tüm kanallardan gelen mesajlar tek ekranda.",
  },
  {
    label: "Veri Güvencesi",
    title: "KVKK & Kapalı Devre",
    desc: "Kurumsal verileriniz, yazışmalarınız ve müşteri bilgileriniz şifreli altyapıda korunur.",
  },
];

const PAIN_POINTS = [
  {
    icon: Clock,
    title: "İçerik Üretimi Zaman Alıyor ve Düzen Sağlanamıyor",
    desc: "Düzenli paylaşım yapmak için sürekli fikir bulmak, görsel hazırlamak ve metin yazmak haftalık çalışma saatlerini eritiyor. İş yoğunluğunda kanallar sessizliğe bürünüyor.",
  },
  {
    icon: ShieldAlert,
    title: "Marka Güvenliği ve Onay Kaygısı Süreci Yavaşlatıyor",
    desc: "Hatalı yazım, yanlış marka dili veya istenmeyen ifadelerin paylaşılmasından çekinildiği için her gönderinin onay süreci günler sürüyor; fırsatlar kaçıyor.",
  },
  {
    icon: MessageSquareWarning,
    title: "Mesajlar ve Talepler Farklı Kanallarda Kayboluyor",
    desc: "Instagram DM, LinkedIn mesajları, yorumlar ve WhatsApp talepleri dağınık kanallarda gözden kaçıyor. Gelen potansiyel müşteriler yanıtsız kaldığı için satış fırsatları yitiriliyor.",
  },
];

const PROCESS_STEPS = [
  {
    icon: ShieldCheck,
    title: "Marka Kimliği & Kurallarının Tanımlanması",
    desc: "Kurumsal kimliğiniz, sektör terminolojiniz, hedef kitleniz ve yasaklı/istenmeyen kelime kalkanınız sisteme tanımlanır. Altyapı sadece sizin marka dilinizle konuşur.",
  },
  {
    icon: Sparkles,
    title: "Otomatik İçerik & Taslak Üretimi",
    desc: "Sektörel gündeme, ürünlerinize ve takviminize uygun görsel fikirleri, kurumsal metinler ve kısa video konseptleri arka planda hazır taslaklar olarak üretilir.",
  },
  {
    icon: Smartphone,
    title: "Mobilden Tek Tıkla Onay Akışı",
    desc: "Hazırlanan içerikler mobil onay ekranınıza düşer. Beğendiğiniz taslakları tek tıkla onaylarsınız; sistem zamanında otomatik olarak yayına alır.",
  },
  {
    icon: Inbox,
    title: "Birleşik Gelen Kutusu & Canlı Etkileşim",
    desc: "Tüm kanallardan gelen yorumlar, mesajlar ve talepler tek bir ekrana düşer. Hazır kurumsal yanıt taslaklarıyla müşteri soruları saniyeler içinde cevaplanır.",
  },
];

const QUALITY_PILLARS = [
  {
    icon: Lock,
    title: "Yasaklı Kelime & Ton Kalkanı",
    desc: "Rakipler, istenmeyen jargonlar, fiyat belirsizlikleri ve kurumsal imajınıza uymayan tüm kelimeler sistemde filtrelenir; marka itibarınız tam koruma altına alınır.",
  },
  {
    icon: Smartphone,
    title: "Çift Onay ve Yetkilendirme",
    desc: "Siz veya yetkilendirdiğiniz ekip lideri onay vermeden hiçbir içerik paylaşılmaz. Taslakları cep telefonunuzdan 10 saniyede inceleyip onaylayabilirsiniz.",
  },
  {
    icon: Building2,
    title: "B2B & Sektörel Uzmanlık",
    desc: "Sadece genel tüketiciye değil; sanayi, ihracat, hizmet ve teknoloji gibi B2B sektörlerin teknik diline uygun, kurumsal ağırlığı olan içerikler hazırlanır.",
  },
];

const COMPARISON_ROWS = [
  {
    criterion: "İçerik Sürekliliği",
    traditional: "Haftalık veya aylık düzensiz paylaşımlar",
    nevpilot: "Zamanında, planlı ve kesintisiz otomatik akış",
  },
  {
    criterion: "Onay Süreci",
    traditional: "E-posta, WhatsApp gruplarında günlerce süren onay turları",
    nevpilot: "Mobil uygulamadan tek tıkla 10 saniyede onay",
  },
  {
    criterion: "Müşteri Mesajları",
    traditional: "Kanallar arası dağınık, geç dönülen mesajlar",
    nevpilot: "Tek bir merkezde birleşik gelen kutusu ve hızlı yanıt",
  },
  {
    criterion: "Maliyet & Verimlilik",
    traditional: "Sürekli değişen ekipler, yüksek aylık maliyetler",
    nevpilot: "Kurumsal altyapı güvencesiyle yüksek zaman ve bütçe tasarrufu",
  },
];

const WORK_MODELS = [
  {
    icon: Layers,
    badge: "Altyapı & Rehberlik",
    title: "İç Ekip Altyapı & Rehberlik",
    desc: "Mevcut bir pazarlama ekibiniz veya ajansınız varsa; NevPilot altyapısını ekibinize entegre ederiz. İçeriğin hızlı üretilmesi, onay akışı ve birleşik gelen kutusuyla ekibinizin verimliliğini katlarsınız.",
    points: [
      "Onaylı içerik taslak havuzu",
      "Birleşik gelen kutusu ve yanıt asistanı",
      "Ekip içi yetkilendirme ve performans takibi",
    ],
  },
  {
    icon: Workflow,
    badge: "Uçtan Uca Yönetim",
    title: "Uçtan Uca Yönetim & Otopilot",
    desc: "Sosyal medya yönetimine ayıracak vaktiniz veya ekibiniz yoksa; marka analizi, takvim planlama, içerik üretimi, mobil onay akışı ve gelen mesaj yönetimi dahil tüm süreci uzman ekibimizle yürütürüz.",
    points: [
      "Uçtan uca içerik, tasarım ve video planlaması",
      "Mobil onayınıza özel günlük taslaklar",
      "7/24 birleşik gelen kutusu takibi ve yönetici özetleri",
    ],
  },
];

const TARGET_SECTORS = [
  {
    icon: Building2,
    title: "B2B & İhracat Sanayicileri",
    desc: "Yurt dışı fuar, ürün ve kurumsal güvence içeriklerini düzenli tutmak, LinkedIn ve kurumsal kanalları canlı yönetmek isteyen üreticiler.",
  },
  {
    icon: Globe,
    title: "E-Ticaret & Perakende Markaları",
    desc: "Instagram, Facebook ve sosyal kanallarda kesintisiz içerik üretmek ve gelen yüzlerce müşteri sorusunu anında yanıtlamak isteyen markalar.",
  },
  {
    icon: ShieldCheck,
    title: "Hizmet & Kurumsal Şirketler",
    desc: "Marka otoritesini güçlendirmek, düzenli sektörel bilgi paylaşımı yapmak ve kurumsal talepleri tek merkezde toplamak isteyen firmalar.",
  },
  {
    icon: Users,
    title: "Pazarlama Ekipleri & Ajanslar",
    desc: "Birden fazla markayı veya kurumsal birimi çok daha hızlı, kontrollü ve hatasız yönetmek isteyen ekipler.",
  },
];

export function NevPilotPageContent() {
  const otherProducts = PRODUCT_SUMMARIES.filter((p) => p.id !== "nevpilot");

  return (
    <div className="bg-white text-slate-900">
      {/* BÖLÜM 1: KAPAK (HERO) — #0F172A */}
      <section className="relative overflow-hidden bg-[#0F172A] pt-28 pb-12 lg:pt-32 lg:pb-16 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            background:
              "radial-gradient(circle at 18% 20%, rgba(37, 99, 235, 0.22), transparent 45%), radial-gradient(circle at 85% 30%, rgba(245, 158, 11, 0.14), transparent 45%)",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/#urunler"
            className="inline-flex items-center gap-2 text-xs font-medium text-slate-300 hover:text-[#38BDF8] transition-colors mb-6"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Tüm Ürünlere Dön</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Sol Sütun */}
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center rounded-xl bg-white/95 px-4 py-2 shadow-sm">
                <BrandImage
                  src="/brand/nev-pilot-logo.png"
                  alt="NevPilot"
                  className="h-6 w-auto object-contain"
                  fallbackNode={
                    <span className="text-sm font-bold text-slate-900">NEVPILOT</span>
                  }
                />
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold leading-[1.18] tracking-tight text-white [text-wrap:balance]">
                NevPilot:{" "}
                <span className="text-[#38BDF8]">
                  Marka Dilinizi Bozmadan, Sosyal Medyayı Otopilota Alın.
                </span>
              </h1>

              <p className="text-base sm:text-[17px] leading-relaxed text-slate-300 max-w-xl">
                Tüm sosyal medya kanallarınızı, içerik akışınızı ve gelen müşteri
                iletişimini tek merkezden yönetin. Marka kurallarınıza ve onay süzgecinize
                sadık kalarak düzenli içerik üretin; mobilden tek tıkla onaylayın, gelen
                tüm mesajları kaçırmadan yanıtlayın.
              </p>

              <div className="flex flex-wrap sm:flex-nowrap items-center gap-3.5 pt-2">
                <a
                  href="#iletisim"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8] transition-colors whitespace-nowrap"
                >
                  <span>Ücretsiz Canlı Demo Planlayın</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#nasil-calisir"
                  className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white hover:bg-white/15 transition-colors whitespace-nowrap"
                >
                  Nasıl Çalışır?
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
                      Bir Bakışta NevPilot
                    </h2>
                    <p
                      className="text-xs sm:text-sm !text-slate-500 mt-0.5"
                      style={{ color: "#64748B" }}
                    >
                      Marka korumalı üretim ve mobilden tek tık onay akışı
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
                      <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#2563EB]">
                        {item.label}
                      </span>
                      <h3
                        className="mt-1 text-sm font-semibold !text-slate-900"
                        style={{ color: "#0F172A" }}
                      >
                        {item.title}
                      </h3>
                      <p
                        className="mt-1.5 text-xs leading-relaxed !text-slate-600"
                        style={{ color: "#475569" }}
                      >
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

      {/* BÖLÜM 2: NEDEN İHTİYAÇ DUYULUR? — #FFFFFF */}
      <section className="bg-white py-12 lg:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2
              className="text-2xl sm:text-3xl font-semibold !text-slate-900 [text-wrap:balance]"
              style={{ color: "#0F172A" }}
            >
              Neden İhtiyaç Duyulur?
            </h2>
            <p
              className="mt-3 text-base !text-slate-600 leading-relaxed"
              style={{ color: "#475569" }}
            >
              Sosyal medyada var olmak her işletme için zorunluluktur; ancak tutarlı içerik
              üretmek ve gelen talepleri yönetmek ekiplerin en çok zaman kaybettiği
              alanlardan biridir.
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
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-[#2563EB]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3
                      className="mt-4 text-lg font-semibold !text-slate-900 [text-wrap:balance]"
                      style={{ color: "#0F172A" }}
                    >
                      {point.title}
                    </h3>
                    <p
                      className="mt-2.5 text-sm leading-relaxed !text-slate-600"
                      style={{ color: "#475569" }}
                    >
                      {point.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* BÖLÜM 3: NEVPILOT SÜRECİ NASIL İLERLER? — #F8FAFC */}
      <section
        id="nasil-calisir"
        className="scroll-mt-24 bg-[#F8FAFC] py-12 lg:py-14 border-y border-slate-200/60"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2
              className="text-2xl sm:text-3xl font-semibold !text-slate-900 [text-wrap:balance]"
              style={{ color: "#0F172A" }}
            >
              İçerik Üretiminden Müşteri Yanıtına 4 Adımlı Otopilot
            </h2>
            <p
              className="mt-3 text-base !text-slate-600 leading-relaxed"
              style={{ color: "#475569" }}
            >
              Karmaşık süreçleri ortadan kaldıran, tamamen sizin onayınızla çalışan
              kesintisiz dijital yönetim akışı.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROCESS_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl bg-white p-6 border border-slate-200 shadow-sm flex flex-col"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB] mb-4">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3
                    className="text-base font-semibold !text-slate-900 [text-wrap:balance]"
                    style={{ color: "#0F172A" }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="mt-2.5 text-sm leading-relaxed !text-slate-600"
                    style={{ color: "#475569" }}
                  >
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* BÖLÜM 4: MARKA GÜVENCESİ VE KALİTE STANDARDI — #FFFFFF */}
      <section className="bg-white py-12 lg:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2
              className="text-2xl sm:text-3xl font-semibold !text-slate-900 [text-wrap:balance]"
              style={{ color: "#0F172A" }}
            >
              Marka Kuralları ve Onay Güvencesi
            </h2>
            <p
              className="mt-3 text-base !text-slate-600 leading-relaxed"
              style={{ color: "#475569" }}
            >
              NevPilot, kontrolü asla yapay zekâya veya dış sistemlere bırakmaz; her adım
              sizin belirlediğiniz sınırlar içinde yürütülür.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {QUALITY_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl bg-slate-50 p-6 border border-slate-200/80"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3
                    className="mt-4 text-lg font-semibold !text-slate-900 [text-wrap:balance]"
                    style={{ color: "#0F172A" }}
                  >
                    {pillar.title}
                  </h3>
                  <p
                    className="mt-2 text-sm leading-relaxed !text-slate-600"
                    style={{ color: "#475569" }}
                  >
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="py-3.5 pl-5 pr-5 text-xs font-semibold uppercase tracking-wider text-slate-500 min-w-0 whitespace-normal break-words">
                    Kriter
                  </th>
                  <th className="py-3.5 pl-4 pr-5 text-xs font-semibold uppercase tracking-wider text-slate-500 min-w-0 whitespace-normal break-words">
                    Geleneksel Yöntemler / Ajanslar
                  </th>
                  <th className="py-3.5 pl-4 pr-5 text-xs font-semibold uppercase tracking-wider text-[#2563EB] min-w-0 whitespace-normal break-words">
                    NevPilot Altyapısı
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
                    <td className="py-4 pl-4 pr-5 font-medium text-slate-900 bg-blue-50/40 min-w-0 whitespace-normal break-words align-top">
                      {row.nevpilot}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* BÖLÜM 5: ESNEK ÇALIŞMA MODELİ — #F8FAFC */}
      <section className="bg-[#F8FAFC] py-12 lg:py-14 border-y border-slate-200/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2
              className="text-2xl sm:text-3xl font-semibold !text-slate-900 [text-wrap:balance]"
              style={{ color: "#0F172A" }}
            >
              İşletmenizin Yapısına Uygun Esnek Çalışma Modeli
            </h2>
            <p
              className="mt-3 text-base !text-slate-600 leading-relaxed"
              style={{ color: "#475569" }}
            >
              İster kendi ekibinizin hızını artırmak için altyapı olarak kullanın, ister
              tüm sosyal medya operasyonunu uçtan uca bize devredin.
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
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB]">
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>
                    <h3
                      className="mt-4 text-xl font-semibold !text-slate-900 [text-wrap:balance]"
                      style={{ color: "#0F172A" }}
                    >
                      {model.title}
                    </h3>
                    <p
                      className="mt-2.5 text-sm leading-relaxed !text-slate-600"
                      style={{ color: "#475569" }}
                    >
                      {model.desc}
                    </p>
                    <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-4">
                      {model.points.map((pt) => (
                        <li
                          key={pt}
                          className="flex items-start gap-2.5 text-sm !text-slate-700"
                          style={{ color: "#334155" }}
                        >
                          <CheckCircle2 className="h-4 w-4 text-[#2563EB] shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-white border border-slate-200/80 rounded-2xl p-5 mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-8">
              <div className="flex items-start gap-3">
                <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#2563EB]">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h3
                    className="text-sm font-semibold !text-slate-900"
                    style={{ color: "#0F172A" }}
                  >
                    Yerli & Kapalı Devre KVKK Güvencesi
                  </h3>
                  <p
                    className="mt-1 text-xs sm:text-sm leading-relaxed !text-slate-600"
                    style={{ color: "#475569" }}
                  >
                    Müşteri mesajlarınız, kurumsal yazışmalarınız ve marka verileriniz
                    dışa açık yapay zekâ modellerinin eğitiminde kullanılmaz; şifreli
                    yerli altyapıda saklanır.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <div>
                  <h3
                    className="text-sm font-semibold !text-slate-900"
                    style={{ color: "#0F172A" }}
                  >
                    Tam Kontrol & Sıfır Risk
                  </h3>
                  <p
                    className="mt-1 text-xs sm:text-sm leading-relaxed !text-slate-600"
                    style={{ color: "#475569" }}
                  >
                    Siz onaylamadan hiçbir içerik yayına girmez; operasyonel tüm adımlar
                    şeffaf biçimde izlenebilir ve denetlenebilir.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BÖLÜM 6: HANGİ KURUMLAR İÇİN TASARLANDI? & DİĞER ÜRÜNLERİMİZ — #FFFFFF */}
      <section className="bg-white py-12 lg:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2
              className="text-2xl sm:text-3xl font-semibold !text-slate-900 [text-wrap:balance]"
              style={{ color: "#0F172A" }}
            >
              NevPilot Hangi Kurumlar İçin Tasarlandı?
            </h2>
            <p
              className="mt-3 text-base !text-slate-600 leading-relaxed"
              style={{ color: "#475569" }}
            >
              Marka disiplinini koruyarak dijital kanallarını düzenli, hızlı ve ölçülebilir
              biçimde yönetmek isteyen tüm işletmeler için uygundur.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
            {TARGET_SECTORS.map((sector) => {
              const Icon = sector.icon;
              return (
                <div
                  key={sector.title}
                  className="rounded-2xl bg-slate-50 p-6 border border-slate-200/80"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3
                    className="mt-4 text-base font-semibold !text-slate-900 [text-wrap:balance]"
                    style={{ color: "#0F172A" }}
                  >
                    {sector.title}
                  </h3>
                  <p
                    className="mt-2 text-sm leading-relaxed !text-slate-600"
                    style={{ color: "#475569" }}
                  >
                    {sector.desc}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-12 pt-10 border-t border-slate-200/80">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h2
                  className="text-2xl font-semibold !text-slate-900 [text-wrap:balance]"
                  style={{ color: "#0F172A" }}
                >
                  Ekosistemdeki Diğer Ürünlerimiz
                </h2>
                <p
                  className="mt-1.5 text-sm !text-slate-600"
                  style={{ color: "#475569" }}
                >
                  İhtiyacınıza göre tek başına veya NevPilot ile birlikte devreye
                  alınabilen altyapılarımız.
                </p>
              </div>
              <Link
                href="/#urunler"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] whitespace-nowrap"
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
                  className="group rounded-2xl bg-[#F8FAFC] p-6 border border-slate-200 hover:border-blue-300 shadow-sm transition-all flex items-start gap-4"
                >
                  <div className="shrink-0 rounded-xl bg-white p-2.5 border border-slate-200/80">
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
                        className="text-lg font-semibold !text-slate-900 group-hover:text-[#2563EB] transition-colors"
                        style={{ color: "#0F172A" }}
                      >
                        {product.name}
                      </h3>
                      <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-[#2563EB] group-hover:translate-x-0.5 transition-all shrink-0" />
                    </div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mt-0.5">
                      {product.subtitle}
                    </p>
                    <p
                      className="mt-2 text-sm !text-slate-600 leading-relaxed"
                      style={{ color: "#475569" }}
                    >
                      {product.summary}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
