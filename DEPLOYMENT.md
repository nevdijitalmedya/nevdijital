# NEV Dijital — Altyapı ve Yayın Notları

## Sunucu Bilgileri
- **Hosting:** Güzel Hosting Linux WP-Mini (`gcPanel` / `cPanel` — `ni-mozilla.guzelhosting.com`, IP: `89.252.159.163`)
- **Yayın Dizini:** `/home/endustriyel/nevdijital.com/`
- **Web Sunucusu:** Linux Apache / LiteSpeed (`.htaccess` uyumlu; Windows IIS `web.config` kullanılmaz)

## Sunucuda Dokunulmaması Gereken Klasörler
`/home/endustriyel/nevdijital.com/` altında aşağıdaki klasörler mevcuttur ve hiçbir deploy işleminde silinmemeli, üzerine yazılmamalı veya `.htaccess` tarafından engellenmemelidir:
- `.well-known` (SSL doğrulama)
- `cgi-bin`
- `teklif-botu`
- `ozel-teklif-robotu`
- `_yedek_eski_site`

## Git Dal Yapısı
- **`main`:** Next.js (App Router) + TypeScript + Tailwind CSS kaynak kodları
- **`production`:** `npm run build` sonrası oluşan statik `out/` içeriği + Linux `.htaccess` + güvenli `.cpanel.yml` (sadece yeni statik dosyaları kopyalar, korunan klasörlere dokunmaz)

## Sabit Marka & İletişim Bilgileri
- Bağımsız kurumsal konumlandırma: Dijital Dönüşüm, Özel Yazılım & AI Otomasyon
- **E-Posta:** `info@nevdijital.com`
- **Telefon:** `+90 543 361 92 39`
- **Konum:** `İstanbul`

