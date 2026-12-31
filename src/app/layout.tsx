import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nevdijital.com"),
  title: {
    default:
      "NEV Dijital | Kurumsal Dijital Dönüşüm, Özel Yazılım ve Otomasyon",
    template: "%s | NEV Dijital",
  },
  description:
    "Mevcut muhasebe, satış ve operasyon programlarınızı birbirine bağlıyor; tekrar eden işleri otomatikleştiriyor, arkasında gerçek teknik sorumluluk duran kurumsal yazılımlar geliştiriyoruz.",
  keywords: [
    "NEV Dijital",
    "kurumsal dijital dönüşüm",
    "özel yazılım geliştirme",
    "sistem denetimi ve güvenlik",
    "iş otomasyonu",
    "sistem entegrasyonu",
    "KVKK uyumlu yazılım",
    "NevOasis",
    "NevPilot",
    "NevCore",
  ],
  authors: [{ name: "NEV Dijital" }],
  icons: {
    icon: [{ url: "/brand/nev-favicon.png", type: "image/png" }],
    shortcut: [{ url: "/brand/nev-favicon.png", type: "image/png" }],
    apple: [{ url: "/brand/nev-favicon.png", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "https://nevdijital.com",
    siteName: "NEV Dijital",
    title: "NEV Dijital | Mevcut Sistemlerinizi Tek Merkezde Birleştirin",
    description:
      "Kurumsal dijital dönüşüm, özel yazılım, sistem denetimi ve NevOasis, NevPilot, NevCore B2B yazılım çözümleri.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#161B22",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${plusJakartaSans.variable} ${inter.variable}`}
    >
      <body className="min-h-screen bg-white text-[#161D27] selection:bg-[#1C8BF2]/15 selection:text-[#161D27]">
        {children}
        <GoogleAnalytics />
      </body>
    </html>
  );
}
