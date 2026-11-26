# Teslim — Autosleutel Bijmaken (auto-sleutelbijmaken.nl)

## Cloudflare Pages yayın adımları

### Yayından önce

1. E-posta sağlayıcında `info@auto-sleutelbijmaken.nl` posta kutusunu aç ve e-posta alabildiğini kontrol et.
2. `content/legal/` altındaki NL ve EN hukuki metinleri bir uzmana incelet.
3. KvK'da Autosleutel Bijmaken adının CarKey24 (42155437) için handelsnaam olarak kayıtlı olduğunu kontrol et.
4. `docs/gorseller.csv` dosyasındaki `controle_nodig` işaretli şehir görsellerini kontrol et.
5. BTW numarası geldiğinde `src/data/site.js` dosyasındaki `btw` alanına ekle.

### GitHub ve Cloudflare Pages

1. GitHub'da boş bir **private** depo aç. Proje klasöründe URL'yi kendi depo adresinle değiştirerek çalıştır.

   ```sh
   git remote add origin https://github.com/KULLANICI/DEPO.git
   git branch -M build/v1 main   # bu projede iş build/v1 dalında
   git push -u origin main
   ```

2. Cloudflare panelinde **Workers & Pages → Create → Pages → Connect to Git** yolunu izle. GitHub erişimini bu depoya ver, depoyu seç ve Production branch olarak `main` seç.
3. Framework preset olarak **Astro**, build komutu olarak `npm run build`, çıktı dizini olarak `dist` seç. Build ortamına `NODE_VERSION=22` ekle. Astro bu seride en az 22.23.4 ister. Build daha eski bir 22.x seçerse `NODE_VERSION` değerini `22.23.4` olarak sabitle. [Cloudflare build ortamı](https://developers.cloudflare.com/pages/configuration/build-image/)
4. Resend'de gönderen alan adını ekle. Resend'in gösterdiği DNS kayıtlarını Cloudflare DNS'e ekle ve Resend'de doğrulamanın tamamlanmasını bekle. DNS bölgesi henüz Cloudflare'de değilse önce aşağıdaki alan adı taşıma adımını uygula ve mevcut posta kayıtlarını koru. Doğrulanan alan adı için bir gönderim anahtarı oluştur. [Resend alan adı doğrulaması](https://resend.com/docs/dashboard/domains/introduction)
5. Pages projesinde **Settings → Environment variables** (panelde **Variables and Secrets** olarak görünebilir) bölümünde **Production** için `RESEND_API_KEY` değerini secret olarak ekle. `MAIL_TO=info@auto-sleutelbijmaken.nl` ve `MAIL_FROM` değerini ekle. `MAIL_FROM` için doğruladığın gönderim alan adından bir adres kullan. Değişiklikleri kaydet ve Production deployment'ı yeniden çalıştır.

### Özel alan adı

1. Alan adı Cloudflare'de değilse Cloudflare'e DNS bölgesini ekle. Mevcut DNS kayıtlarını, özellikle posta kayıtlarını kontrol et. Alan adı kayıt firmanın panelinde nameserver'ları Cloudflare'in verdiği adreslerle değiştir ve bölgenin etkinleşmesini bekle.
2. Pages projesinde **Custom domains** bölümünden `auto-sleutelbijmaken.nl` ve `www.auto-sleutelbijmaken.nl` alan adlarını ekle. HTTPS etkinleşene kadar bekle. [Cloudflare özel alan adları](https://developers.cloudflare.com/pages/configuration/custom-domains/)
3. Alan adının **Rules → Redirect Rules** bölümünde `http.host eq "www.auto-sleutelbijmaken.nl"` eşleşmesi için hedefi `concat("https://auto-sleutelbijmaken.nl", http.request.uri.path)` olan dinamik bir **301** kuralı ekle. **Preserve query string** seçeneğini etkinleştir. www adresini bir alt sayfa ve sorgu parametresiyle dene.

### Yayından sonra

1. NL ve EN formlarından birer test gönder. Sırasıyla `/bedankt` ve `/en/thank-you` açıldığını ve iki e-postanın da `info@auto-sleutelbijmaken.nl` kutusuna ulaştığını doğrula. Gerekirse spam klasörünü kontrol et.
2. Search Console'da Domain mülkünü DNS TXT ile doğrula ve Sitemaps bölümüne `https://auto-sleutelbijmaken.nl/sitemap.xml` adresini gönder. URL Inspection ile `/`, `/en`, `/werkgebied/amsterdam` ve `/merken/volkswagen` adreslerini kontrol et.
3. GA4'te Web veri akışının `G-...` ölçüm kimliğini `src/data/site.js` dosyasındaki `ga4` alanına yaz. Değişikliği commit edip GitHub'a gönder ve Pages deployment'ının tamamlandığını kontrol et. `generate_lead` etkinliğini GA4'te anahtar etkinlik olarak işaretle.



## Ne teslim edildi (2026-11-26)
- Astro statik site, NL kökte, EN /en altında: 251 sayfa (sitemap'te 248 indekslenen URL). Cloudflare Pages'e hazır: `public/_headers`, `functions/api/quote.js` (Resend), form action `/api/quote`.
- Sayfalar (her biri NL + EN): Home, Diensten, Kosten, Over ons, Contact, Werkgebied (67 yer), Merken (47 marka), Bedankt (noindex), Privacyverklaring, Cookieverklaring, Algemene voorwaarden, 404.
- URL listesi: `dist/sitemap.xml` (build sonrası), hreflang nl-NL / en / x-default.
- `docs/keywords.csv`: 213 bijmaken sorgusu (184 NL, 29 EN) ve hedef URL. Hacim sütunu boş, çünkü hacim verisi yok.
- `docs/gorseller.csv`: 133 yapay zekâ görseli (WebP 800/1600, `public/img`), şehir görselleri `controle_nodig`.
- `docs/test-resultaten.md`: build, link kontrolü, Lighthouse ve etkileşim testleri.
- `docs/kararlar.md`, `docs/content-template.md` (bijmaken niyeti), `docs/bedrijfsgegevens.md` (olgu kaynağı).

## SEO notu: iki site, bir işletme
- Bu site yalnız "bijmaken" niyetini hedefler, auto-sleutelkwijt.nl ise "kwijt" niyetini. Metinler sıfırdan yazıldı. Kaynak siteyle cümle çakışması yalnız kısa olgu cümlelerinde (fiyat "op aanvraag", adres, zorunlu model cümlesi) ve hukuki kalıplarda.
- Kardeş siteye tek link var: ana sayfadaki "Alle sleutels kwijt?" notu (NL ve EN). Kwijt sitesinden buraya da en fazla tek link ver, link ağı kurma.
- Search Console'da iki domaini ayrı mülk olarak ekle. Google Business Profile'da tek profil olsun (aynı adres). Web sitesi alanına birini yaz (önerim kwijt veya ana marka), ikinci profil açma.

## Senin yapacakların
1. **KvK**: "Autosleutel Bijmaken" adını CarKey24 (42155437) için handelsnaam olarak ekle. Altbilgide bu ifade yazılı.
2. **E-posta**: `info@auto-sleutelbijmaken.nl` kutusunu aç.
3. **GitHub**: private depo aç ve push et (yukarıdaki komutlar). Ben push etmedim.
4. **Cloudflare Pages + Resend + DNS + www yönlendirmesi**: yukarıdaki adımlar.
5. **GA4 / Search Console**: ölçüm kimliğini `src/data/site.js` → `ga4` alanına yaz, sitemap'i gönder.
6. **GBP**: yukarıdaki not; yorum linki `gbpReviewUrl` alanına.
7. **Hukuki kontrol**: `content/legal/*.json` taslak, bir jurist kontrol etmeli (Cloudflare + Resend işleyici olarak geçiyor).
8. **Şehir görselleri**: `docs/gorseller.csv` içinde `controle_nodig` işaretli 67 görsel. Yapay zekâ yanlış landmark üretmiş olabilir, kontrol et ve gerekirse `assets-raw/plaats-*.png` dosyasını silip `node scripts/gen-images.mjs 4` → `node scripts/img.mjs` çalıştır.
9. **BTW** gelince `src/data/site.js` → `btw`.

## Bilinçli olarak yapılmayanlar
- Yorum, fiyat, garanti, süre vaadi, kesin model/yıl desteği yok. Araç açma ve anahtar onarımı tanıtılmıyor.
- Anahtar kelime hacimleri uydurulmadı. Hollanda IP'siyle veya Keyword Planner'la doğrula.
