# NEV Dijital - Manuel FTPS yayin scripti
# Kullanim:  powershell -ExecutionPolicy Bypass -File scripts/deploy-ftps.ps1
# Parolalar repoda TUTULMAZ. Proje kokundeki .env.deploy dosyasindan okunur (git'e girmez).

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
Set-Location $root

# 1) .env.deploy oku
$envFile = Join-Path $root ".env.deploy"
if (-not (Test-Path $envFile)) {
  Write-Host ".env.deploy bulunamadi. .env.deploy.example dosyasini kopyalayip doldurun." -ForegroundColor Red
  exit 1
}
$cfg = @{}
Get-Content $envFile | ForEach-Object {
  if ($_ -cmatch '^\s*([A-Z_]+)\s*=\s*(.*)\s*$') { $cfg[$Matches[1]] = $Matches[2].Trim('"') }
}
foreach ($k in @("FTP_HOST", "FTP_USER", "FTP_PASS", "FTP_DIR")) {
  if (-not $cfg[$k]) { Write-Host "$k eksik (.env.deploy)" -ForegroundColor Red; exit 1 }
}
$remoteDir = $cfg["FTP_DIR"].Trim("/")
$cred = "$($cfg['FTP_USER']):$($cfg['FTP_PASS'])"

# 2) Build
npm run build
if ($LASTEXITCODE -ne 0) { Write-Host "Build basarisiz" -ForegroundColor Red; exit 1 }

# 3) out/ klasorunu yukle (.cpanel.yml ve .github haric)
$out = Join-Path $root "out"
$files = Get-ChildItem -Path $out -File -Force -Recurse | Where-Object {
  $rel = $_.FullName.Substring($out.Length + 1).Replace("\", "/")
  ($rel -ne ".cpanel.yml") -and (-not $rel.StartsWith(".github/"))
}
Write-Host "Yuklenecek dosya sayisi: $($files.Count)"
$ok = 0; $fail = 0
foreach ($f in $files) {
  $rel = $f.FullName.Substring($out.Length + 1).Replace("\", "/")
  $relUrl = ($rel -split '/' | ForEach-Object { [Uri]::EscapeDataString($_) }) -join '/'
  curl.exe -s -k --ftp-ssl --ftp-pasv --ftp-create-dirs --user $cred -T $f.FullName "ftp://$($cfg['FTP_HOST'])/$remoteDir/$relUrl"
  if ($LASTEXITCODE -eq 0) { $ok++ } else { $fail++; Write-Host "HATA: $rel" -ForegroundColor Red }
}
Write-Host "Yukleme bitti: basarili=$ok hata=$fail"
if ($fail -gt 0) { exit 1 }

# 4) Canli kontrol
$head = (curl.exe -sI "https://nevdijital.com/" | Select-Object -First 1)
Write-Host "Canli site: $head"
