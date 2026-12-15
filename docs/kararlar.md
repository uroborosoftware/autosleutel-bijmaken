# Proje kararları (2026-11-25)

- **Platform.** Framer çalışma alanının ücretsiz planında yerelleştirme ve özel alan adı desteği olmadığı için statik site Astro ile geliştiriliyor.
- **Yayın.** Site Cloudflare Pages üzerinde barındırılacak. İletişim formu bir Pages Function üzerinden doğrulanacak, spam için honeypot kullanılacak ve başvurular Resend ile e-posta olarak gönderilecek. Uzantısız URL’leri Cloudflare Pages sunacak.
- **Görsel dil.** Archivo, Google Fonts üzerinden yükleniyor. Renk paletinde koyu mürekkep tonu `#0b0d10` ve pirinç tonu `#e3a33a` kullanılıyor. Renkler ve tipografi siteye özgü.
- **Etkileşim.** GarageSix’in hareket dili projeye uyarlandı. Keskin köşeler, `cubic-bezier(.44,0,.56,1)` ile 80 px yukarı çıkarak beliren öğeler, harfleri bulanıklıktan netliğe geçen başlıklar, hero bölümünde 0,1× paralaks, kayan hizmet kartlarında kapsül biçimli imleç, kaydırma sırasında üst üste biriken yapışkan süreç kartları, `details` ile açılıp kapanan SSS animasyonu ve altbilgide büyük marka yazısı kullanılıyor.
- **Sayfa geçişleri ve hareket tercihi.** Sayfa geçişleri View Transitions ile yapılıyor. JavaScript, `prefers-reduced-motion` ile hareketi azaltma tercihi olmadığında `.anim` sınıfını ekler ve bu sınıfa bağlı animasyonları etkinleştirir. Sayfa geçişleri de hareketi azaltma tercihine uyar.
- **İllüstrasyonlar.** Görsel üretim aracı bulunmadığı için çizimler kodla SVG olarak üretiliyor. Raster yapay zekâ fotoğrafları için araç erişimi veya kullanıcının görsel sağlaması gerekiyor. Bu ihtiyaç teslim listesinde yer alıyor.
- **Yorumlar.** Yorum bölümü boş ve Google Business Profile (GBP) yorum bağlantısı için yer tutucu kullanılıyor. `autosleutel24.nl` yurt dışından yapılan erişimde 403 döndürdü.
- **Dil ve adresler.** İngilizce sayfalarda bölüm bağlantıları Hollandaca kimlikleri koruyor (örneğin `#alle-sleutels-kwijt`). Yer ve marka sayfalarında slug her iki dilde aynı.
- **İçerik ve yayın ölçütü.** Codex, yer ve marka içeriklerini `docs/content-template.md` üzerinden üretiyor. Bir yer veya marka sayfası, iki dildeki içerik eksiksizlik kontrolünü geçince yayımlanıyor. Yer sayfasının ayrıca hizmet kapsamında olması gerekiyor.
- **Analitik.** GA4, kullanıcı onay verdikten sonra yükleniyor. Yer tutucu ölçüm kimliği kullanıldığı sürece GA4 kapalı kalıyor.

## Revizyon 2 (2026-11-25)
- Kullanıcı isteğiyle renk ve tipografi GarageSix çizgisine çekildi: siyah / beyaz / açık gri + tek kırmızı vurgu (#d42a24), başlıklar Manrope 600 (sıkı harf aralığı), gövde Inter, köşe yarıçapı 0.
- 133 AI görsel Codex image generation ile üretildi (scripts/gen-images.mjs), sharp ile WebP 800w/1600w (scripts/img.mjs, public/img). Görsellerde "AI-beeld" etiketi.
- Yeni bölümler: tam ekran fotoğraflı hero (zoom + parallax), scroll ile açılan 4 panelli sabit sahne, görselli hizmet kartları (kayan şerit), görselli üst üste binen süreç kartları, kayan galeri, görsel+metin satırları, görselli marka kartları, fotoğraf zeminli FAQ ve CTA.
- Kullanıcı isteğiyle marka logoları eklendi (Simple Icons yol verisi, src/data/brand-logos.json; tek renk). 33 markada logo var; Simple Icons setinde olmayan 14 markada (Mercedes-Benz, Alfa Romeo, Jaguar, Land Rover, Lexus vb.) baş harfler kalır. Bu, bedrijfsgegevens.md deki "logo izni yok" kararını değiştirir.
- Şehirler, Werkgebied sayfasında ve ana sayfada fotoğraflı kartlar olarak gösteriliyor.
- 11 ek marka logosu Wikimedia Commons tan alındı (kamu malı / CC0 olarak işaretli dosyalar; kaynak ve lisans: src/data/brand-logo-files.json, indirme: scripts/fetch-logos.mjs, orijinal SVG: assets-raw/logos). WebP e çevrildi (public/logos), Mercedes, SsangYong ve Daihatsu yalnız sembole kırpıldı. Alfa Romeo, Rover ve Saab için Commons ta uygun logo yok: baş harf.

## Autosleutel Bijmaken (2026-11-26) — bu proje
Bu proje autosleutel-kwijt'in kopyasıdır; yukarıdaki kararlar aksi yazılmadıkça geçerli.
- **Niyet ayrımı.** Bu site yalnız "bijmaken" niyetini hedefler (reservesleutel, extra sleutel, kopiëren, kosten, [merk]/[plaats] bijmaken). Tüm metinler (pages.js, 114 kayıt, hukuki) sıfırdan yazıldı; kaynak sitenin cümleleri kullanılmaz. Kardeş siteye tek link: ana sayfa/diensten'de "Alle sleutels kwijt?" notu.
- **İşletme bilgileri** kaynakla aynı (kullanıcı onayı 2026-11-26), domain auto-sleutelbijmaken.nl, e-posta yer tutucu info@auto-sleutelbijmaken.nl.
- **Tasarım (Horizone Rental referansı, sonnet analizi).** Beyaz zemin, #101010 koyu yüzeyler, tek sıcak turuncu vurgu #e2600f (dekoratif; metin için #a8430a), Inter (başlık 500, sıkı harf aralığı), radius 6/10/16px + pill. Birincil buton koyu (#101010), hover turuncu. Ana sayfa sırası: hero+istatistik → marka kartları → anahtar tipleri → 3 adım → şehir kartları + pill linkler → logo marquee → neden biz + sayaçlar → CTA → FAQ. Referansta olup bizde olmayan tek etkileşim pill-link satırı; diğerleri (reveal, sayaç, marquee, FAQ, sabit sahne) mevcut motion sisteminden.
- **Logo.** Özgün SVG: koyu yuvarlak kare içinde iki aynı anahtar (turuncu kopya arkada) = bijmaken.
- **Form alanı** `reservesleutel` adı korundu (function uyumu); etiketi "werkende sleutel aanwezig?" anlamında.
- **Görseller.** Aydınlık/gün ışığı tonları + turuncu vurgu, bijmaken sahneleri (iki anahtar, kesim makinesi, programlama). Şehir prompt'u: landmark yalnız gerçekten o yere aitse. Dosya adları kaynakla aynı (şablon uyumu), içerik yeni.
- **keywords.csv.** Hacim sütunu boş: hacim verisi yok, uydurulmadı.
- **Kaynaktan kalan dokümanlar.** docs/brief-v2.md ve docs/rakip-analizi.md kaynak projeye (kwijt) aittir, yalnız arka plan için tutuldu; bu sitenin olgu kaynağı bedrijfsgegevens.md.

## Revizyon 3 (2026-11-27, kullanıcı isteği)
- **Tek hizmet:** yalnız autosleutel bijmaken. Kwijt, reparatie, auto openen vb. hiçbir yerde hizmet olarak geçmez; kardeş siteye link kaldırıldı (önceki "tek link" kararı iptal).
- **Şirket ve iletişim bilgileri şimdilik gizli:** telefon, WhatsApp, adres, KvK, CarKey24, e-posta ve "24/7 bereikbaar" sayfalardan ve JSON-LD'den kaldırıldı. Tek iletişim yolu prijsopgave formu. Değerler src/data/site.js'te duruyor (render edilmiyor), geri açmak kolay. "20+ jaar ervaring" iletişim bilgisi sayılmadı, kaldı. Hukuki sayfalar (privacy/voorwaarden) yasal zorunluluk nedeniyle ayrı karar.
- **URL yapısı:** yer ve marka sayfaları kökte: /amsterdam, /bmw, /en/amsterdam, /en/bmw (önceden /werkgebied/…, /merken/…). Liste sayfaları /werkgebied ve /merken kalır. Slug çakışması kontrol edildi (yok). Site henüz domainde yayında olmadığı için yönlendirme gerekmedi.
- **Hukuki sayfalar (2026-12-15, kullanıcı kararı):** privacyverklaring ve algemene voorwaarden şirket kimliğini ve iletişim kanallarını (AVG gereği) korur; iletişim bilgisi gizleme kararı bu sayfaları kapsamaz.
