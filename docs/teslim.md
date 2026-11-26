# Teslim — Autosleutel Kwijt (auto-sleutelkwijt.nl)

## Cloudflare Pages yayın adımları

### Yayından önce

1. E-posta sağlayıcında `info@auto-sleutelkwijt.nl` posta kutusunu aç ve e-posta alabildiğini kontrol et.
2. `content/legal/` altındaki NL ve EN hukuki metinleri bir uzmana incelet.
3. KvK'da Autosleutel Kwijt adının CarKey24 (42155437) için handelsnaam olarak kayıtlı olduğunu kontrol et.
4. `docs/gorseller.csv` dosyasındaki `controle_nodig` işaretli şehir görsellerini kontrol et.
5. BTW numarası geldiğinde `src/data/site.js` dosyasındaki `btw` alanına ekle.

### GitHub ve Cloudflare Pages

1. GitHub'da boş bir **private** depo aç. Proje klasöründe URL'yi kendi depo adresinle değiştirerek çalıştır.

   ```sh
   git remote add origin https://github.com/KULLANICI/DEPO.git
   git push -u origin main
   ```

2. Cloudflare panelinde **Workers & Pages → Create → Pages → Connect to Git** yolunu izle. GitHub erişimini bu depoya ver, depoyu seç ve Production branch olarak `main` seç.
3. Framework preset olarak **Astro**, build komutu olarak `npm run build`, çıktı dizini olarak `dist` seç. Build ortamına `NODE_VERSION=22` ekle. Astro bu seride en az 22.23.4 ister. Build daha eski bir 22.x seçerse `NODE_VERSION` değerini `22.23.4` olarak sabitle. [Cloudflare build ortamı](https://developers.cloudflare.com/pages/configuration/build-image/)
4. Resend'de gönderen alan adını ekle. Resend'in gösterdiği DNS kayıtlarını Cloudflare DNS'e ekle ve Resend'de doğrulamanın tamamlanmasını bekle. DNS bölgesi henüz Cloudflare'de değilse önce aşağıdaki alan adı taşıma adımını uygula ve mevcut posta kayıtlarını koru. Doğrulanan alan adı için bir gönderim anahtarı oluştur. [Resend alan adı doğrulaması](https://resend.com/docs/dashboard/domains/introduction)
5. Pages projesinde **Settings → Environment variables** (panelde **Variables and Secrets** olarak görünebilir) bölümünde **Production** için `RESEND_API_KEY` değerini secret olarak ekle. `MAIL_TO=info@auto-sleutelkwijt.nl` ve `MAIL_FROM` değerini ekle. `MAIL_FROM` için doğruladığın gönderim alan adından bir adres kullan. Değişiklikleri kaydet ve Production deployment'ı yeniden çalıştır.

### Özel alan adı

1. Alan adı Cloudflare'de değilse Cloudflare'e DNS bölgesini ekle. Mevcut DNS kayıtlarını, özellikle posta kayıtlarını kontrol et. Alan adı kayıt firmanın panelinde nameserver'ları Cloudflare'in verdiği adreslerle değiştir ve bölgenin etkinleşmesini bekle.
2. Pages projesinde **Custom domains** bölümünden `auto-sleutelkwijt.nl` ve `www.auto-sleutelkwijt.nl` alan adlarını ekle. HTTPS etkinleşene kadar bekle. [Cloudflare özel alan adları](https://developers.cloudflare.com/pages/configuration/custom-domains/)
3. Alan adının **Rules → Redirect Rules** bölümünde `http.host eq "www.auto-sleutelkwijt.nl"` eşleşmesi için hedefi `concat("https://auto-sleutelkwijt.nl", http.request.uri.path)` olan dinamik bir **301** kuralı ekle. **Preserve query string** seçeneğini etkinleştir. www adresini bir alt sayfa ve sorgu parametresiyle dene.

### Yayından sonra

1. NL ve EN formlarından birer test gönder. Sırasıyla `/bedankt` ve `/en/thank-you` açıldığını ve iki e-postanın da `info@auto-sleutelkwijt.nl` kutusuna ulaştığını doğrula. Gerekirse spam klasörünü kontrol et.
2. Search Console'da Domain mülkünü DNS TXT ile doğrula ve Sitemaps bölümüne `https://auto-sleutelkwijt.nl/sitemap.xml` adresini gönder. URL Inspection ile `/`, `/en`, `/werkgebied/amsterdam` ve `/merken/volkswagen` adreslerini kontrol et.
3. GA4'te Web veri akışının `G-...` ölçüm kimliğini `src/data/site.js` dosyasındaki `ga4` alanına yaz. Değişikliği commit edip GitHub'a gönder ve Pages deployment'ının tamamlandığını kontrol et. `generate_lead` etkinliğini GA4'te anahtar etkinlik olarak işaretle.



## Ne teslim edildi
- Astro statik site (NL kökte, EN /en altında). Cloudflare Pages'e hazır. Form gönderimleri Pages Function ve Resend üzerinden işlenir.
- Sayfalar (her biri NL + EN): Home, Diensten/Services, Kosten/Costs, Over ons/About us, Contact, Werkgebied/Service areas (67 yer), Merken/Brands (47 marka), Bedankt/Thank you (noindex), Privacyverklaring, Cookieverklaring, Algemene voorwaarden, 404.
- URL ve yayın listesi: dist/sitemap.xml (yalnız indekslenen sayfalar, hreflang nl-NL / en / x-default). Kayıt bazında durum: src/lib/routes.js kuralı (içerik tam → yayında).
- docs/keywords.csv (NL+EN, rakip kaynaklı), docs/rakip-analizi.md, docs/gorseller.csv, docs/kararlar.md, docs/test-resultaten.md, docs/content-template.md.

## Diğer teslim notları

- **Google Business Profile**: kategori "Slotenmaker"; ad "Autosleutel Kwijt" (anahtar kelime ekleme); adres Kapelstraat 9c Bussum (müşteri kabulü var); hizmet bölgeleri: 67 yer; telefon 06 11 75 12 31; web sitesi. Çilingir kategorisinde video doğrulama istenebilir. Yorum linkini src/data/site.js gbpReviewUrl alanına yaz.
- **Yorumlar**: autosleutel24.nl Hollanda dışından 403 veriyor. Gerçek yorumları kullanmak istersen ekran görüntüsü + link gönder (aynı işletme olduğuna dair yazılı teyit). Uydurma yorum eklenmez; AggregateRating schema yalnız gerçek yorumlarla.
- Anahtar kelimeleri Hollanda IP'siyle Google NL'de ve (varsa) Keyword Planner hacmiyle doğrula.

## Bilinçli olarak yapılmayanlar
- Fiyat, garanti, varış süresi, kesin model/yıl desteği yazılmadı (doğrulanmadı).
- Auto openen / sleutel repareren hizmet olarak tanıtılmadı.
- Marka logoları kullanılmadı (izin yok) — kartlarda baş harfler.
- Framer kullanılmadı: workspace ücretsiz planda (Localization ve özel domain yok).

## Görseller (revizyon 2)
- 67 şehir görseli AI ile üretildi; bazıları başka bir şehrin tanınır yapısını gösterebilir (örnek: Zutphen görselindeki kapı Amersfoort Koppelpoort a benziyor). docs/gorseller.csv deki controle_nodig sütununa göre kontrol et. Yeniden üretmek için: ilgili assets-raw/plaats-{slug}.png dosyasını sil, ardından node scripts/gen-images.mjs ve node scripts/img.mjs çalıştır, sonra build al.

## Marka logoları
Logolar marka sahiplerinin tescilli markalarıdır. Bağımsız bir servis için "hangi araçlara çalıştığımızı göstermek" amacıyla kullanım yaygındır, ama izin alınmadığı için itiraz gelebilir. Footer da "niet gelieerd" notu duruyor. İtiraz gelirse src/data/brand-logos.json dan ilgili markayı silmen yeterli: baş harflere döner.
