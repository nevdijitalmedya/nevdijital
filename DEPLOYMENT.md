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
- **`production`:** `npm run build` sonrası oluşan statik `out/` içeriği + Linux `.htaccess` + güvenli `.cpanel.yml` (korunan klasörlere dokunmaz)

## Otomatik Yayın (GitHub Actions FTPS)
- `.github/workflows/deploy.yml` dosyası `main` dalına GitHub Web UI üzerinden eklenir (`Add file → Create new file`, PAT `workflow` yetkisi gerektirmediği için).
- `main` dalına her `git push` yapıldığında `npm ci && npm run build` çalışır ve oluşan `./out/` klasörü FTPS üzerinden otomatik olarak `/nevdijital.com/` dizinine aktarılır.
- GitHub Repository **Settings → Secrets and variables → Actions** altında şu 3 Secret tanımlı olmalıdır:
  - `FTP_SERVER`: `ni-mozilla.guzelhosting.com`
  - `FTP_USERNAME`: `deploy@nevdijital.com`
  - `FTP_PASSWORD`: Güzel Hosting FTP hesap parolası

## Sabit Marka & İletişim Bilgileri
- Bağımsız kurumsal konumlandırma: Dijital Dönüşüm, Özel Yazılım & AI Otomasyon
- **E-Posta:** `info@nevdijital.com`
- **Telefon:** `+90 543 361 92 39`
- **Konum:** `İstanbul`

