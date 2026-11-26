# Autosleutel Kwijt — Site Brief (v2)

> v2 değişiklikleri: Eksik 1. bölüm eklendi (doğrulanmış bilgi belgesi, erişimler, yayın engelleri). Hukuki sayfalar, ölçüm, Google Business Profile, sahiplik doğrulaması ve mobil sabit CTA eklendi. Doorway/kanibalizasyon riskine karşı aşamalı yayın ve üst-alt kayıt ilişkileri tanımlandı. İngilizce kapsam daraltıldı. Framer'a özgü belirsiz noktalar "kurulumdan önce test et" olarak işaretlendi.

---

## 1. Ön koşullar ve doğrulanmış bilgi belgesi

### 1.1 Doğrulanmış bilgi belgesi (tek kaynak)

Sitedeki her iddia bu belgeden gelir. Belgeyi işletme sahibi doldurup onaylar. Boş kalan alan sitede yayımlanmaz ve editör notunda takip edilir.

| Alan | Değer | Onaylayan / tarih |
|---|---|---|
| Ticari unvan ve görünen marka (“Autosleutel Kwijt”) | | |
| KvK numarası | | |
| BTW numarası | | |
| Telefon (tıklanabilir `tel:`) | | |
| WhatsApp numarası | | |
| E-posta (form bildirimleri dahil) | | |
| Adres (gösterilecek mi? Hizmet bölgesi işletmesiyse gizlenir) | | |
| Çalışma saatleri / 24/7 var mı | | |
| Gerçekten gidilen bölgeler (il ve şehir bazında) | | |
| Hizmetler: yerinde hizmet, anahtar bijmaken, programlama, onarım, araç açma, tüm anahtarlar kayıpken çözüm | | |
| Desteklenen markalar, modeller, model yılları, anahtar türleri | | |
| Desteklenmeyen durumlar (ör. Tesla telefon anahtarı, ticari araçlar) | | |
| Fiyat mantığı, voorrijkosten, BTW dahil fiyat, ödeme yöntemleri | | |
| Garanti | | |
| Sahiplik doğrulaması prosedürü (kentekenbewijs + kimlik) | | |
| Yorumlar (kaynak: Google, Trustpilot vb., izinli) | | |
| Logo kullanım izni olan markalar | | |
| Sertifika / üyelikler (varsa) | | |

### 1.2 Erişimler

- Framer projesi (düzenleme yetkisi) ve GarageSix şablon lisansı / önizleme linki
- Framer planı: CMS kayıt limiti, Localization eklentisi, özel domain
- Domain DNS yönetimi
- Google Search Console, Google Business Profile, analitik hesabı
- Form bildirimlerinin gideceği e-posta veya webhook hedefi
- Eski bir site varsa mevcut URL listesi (301 eşlemesi için)

### 1.3 Yayın engelleri

Bunlar hazır değilse site yayına çıkmaz:

1. Doğrulanmış bilgi belgesi onaylı.
2. Gerçek telefon ve WhatsApp numarası bağlı.
3. Privacyverklaring, Cookieverklaring ve Algemene voorwaarden yayında. KvK numarası footer'da.
4. Cookie banner AVG uyumlu ("Weigeren" butonu "Accepteren" ile eşit ağırlıkta, onaydan önce izleme yok).
5. Form test başvurusu doğru hedefe ulaştı.
6. Dönüşüm ölçümü çalışıyor.

### 1.4 Ölçüm

- Cookie gerektirmeyen bir araç (ör. Plausible) veya Consent Mode v2 ile GA4.
- Olaylar: form gönderimi (teşekkür sayfası `/bedankt` ve `/en/thank-you`), `tel:` tıklaması, WhatsApp tıklaması, dil değiştirme.
- Kişisel veri (ad, telefon, kenteken) analitiğe veya URL parametresine gönderilmez.

### 1.5 Google Business Profile

- Kategori: Slotenmaker (çilingir). Google çilingirler için gelişmiş doğrulama (video vb.) isteyebilir; süreye göre planla.
- Fiziksel müşteri kabulü yoksa hizmet bölgesi işletmesi olarak kur, adresi gizle, gerçekten hizmet verilen bölgeleri gir.
- İsim, telefon ve web sitesi bilgisi site ve yapılandırılmış veriyle birebir aynı olsun. İşletme adına anahtar kelime ekleme.

---

## 2. Sayfa yapısı ve Framer CMS

Ana navigasyon: Diensten, Over ons, Contact, Werkgebied, Merken. Logo ana sayfaya bağlansın. Sağ üstte NL / EN seçici (bkz. 9. bölüm).

**Ana sayfalar**

- `/` — Ana sayfa, GarageSix düzeni.
- `/diensten` — Hizmetler, başvuru süreci ve FAQ. İçinde ayrı, link verilebilir bölümler olsun (çapa linkleri): Alle sleutels kwijt, Reservesleutel bijmaken, Sleutel programmeren, Sleutel repareren, Auto openen (her biri işletme doğrularsa).
- `/kosten` — Fiyatı neyin belirlediği, hangi bilgilerin istendiği, voorrijkosten ve BTW. Doğrulanmış fiyat yoksa rakam yazma, belirleyen etkenleri anlat. ("autosleutel kosten" niyeti için birincil URL.)
- `/over-ons` — Doğrulanmış işletme bilgileri, çalışma biçimi, sahiplik doğrulaması ve FAQ.
- `/contact` — Doğrulanmış iletişim kanalları, talep formu ve FAQ.
- `/werkgebied` — İl bazlı şehir ve semt dizini, bölge kapsamı FAQ'su.
- `/werkgebied/{slug}` — "Autosleutel kwijt in [plaats]" detay sayfası.
- `/merken` — Alfabetik marka dizini ve uyumluluk FAQ'su.
- `/merken/{slug}` — "[Merk] autosleutel kwijt" detay sayfası.

**Destek ve hukuki sayfalar** (noindex dışında hepsi footer'dan linkli)

- `/privacyverklaring`, `/cookieverklaring`, `/algemene-voorwaarden`
- `/bedankt` (form başarı sayfası, `noindex`)
- 404 sayfası (Werkgebied, Merken ve Contact linkleriyle)

Sonraki aşama (trafik verisine göre): Diensten bölümlerinden yeterli içerik birikenleri `/diensten/{slug}` alt sayfalarına ayır. Model veya şehir × marka için otomatik sayfa üretme.

### 2.1 CMS koleksiyonları

İki koleksiyon (Werkgebied, Merken) ve iki detay şablonu.

**Ortak alanlar:** görünen ad, slug, H1, giriş metni, özgün sayfa içeriği (rich text), FAQ (soru-cevap listesi), ilgili kayıtlar (çoklu referans), ana görsel, alt metin, görsel kaynağı/lisansı, SEO title, meta description, sosyal paylaşım görseli, **yayın durumu** (Taslak / İnceleme / Yayında), **editör notu** (eksik doğrulanmış bilgi), **son doğrulama tarihi**.

**Werkgebied ek alanları:** il, gemeente (belediye), üst kayıt (referans, isteğe bağlı), kayıt türü (stad / wijk / kern), gerçekten hizmet veriliyor mu (evet/hayır, doğrulanmış).

**Merken ek alanları:** model listesi (her model için: ad, model yılı aralığı, anahtar türü — mechanisch / afstandsbediening / keyless / kaart / telefoon —, destek durumu, doğrulandı mı), logo kullanım izni (evet/hayır), araç türü (personenauto / bedrijfswagen).

> Framer CMS iç içe liste alanını desteklemiyorsa model listesini ayrı bir "Modellen" koleksiyonunda tut (referans: merk). Modeller için detay sayfası açma; yalnızca marka sayfasında bölüm olarak göster.

### 2.2 Slug kuralları

Kısa, ASCII, küçük harf, tireli. Aksan ve özel karakter atılır: `citroen`, `skoda`, `mercedes-benz`, `rolls-royce`, `amsterdam-noord`, `capelle-aan-den-ijssel`, `den-haag`, `ijsselstein`, `wijk-bij-duurstede`. Slug yayından sonra değişmez; değişirse 301 eklenir.

### 2.3 Merken dizini

Ekli üç ekran görüntüsü yalnızca görsel referanstır. Temaya uyarlanmış, ince çizgilerle ayrılan, marka adı ve logo içeren dört sütunlu masaüstü grid. Tablette 3, mobilde 2 sütun. Her kart, marka detay sayfasına giden tek bir erişilebilir bağlantı (`<a>`, görünür odak çerçevesi, bağlantı metni = marka adı).

- Logo yalnızca kullanım izni doğrulanmış markalarda. Diğerlerinde marka adı veya baş harfleri.
- Footer'a: "Autosleutel Kwijt is niet gelieerd aan de genoemde automerken. Merknamen worden alleen gebruikt om aan te geven voor welke auto's wij werken."
- Yalnızca yayında olan marka kayıtları dizinde görünür (kırık link yok).

---

## 3. Rakip anahtar kelimelerini çıkar ve sayfalara eşleştir

Hollanda arama sonuçlarını her hizmet ili için örnekle (gizli/oturumsuz pencere, konum Hollanda, dil nl). Başlangıç rakipleri: utrechtautosleutel.nl, autosleutelsnel.nl, autodeur-sos.nl. Hizmet bölgelerinde karşılaşılan diğer yerel rakipleri ekle.

Rakiplerin herkese açık URL, title, H1, H2, hizmet metni, FAQ ve iç bağlantılarından hedefledikleri kelimeleri çıkar. Hollanda Google otomatik tamamlama ve erişilebiliyorsa "Mensen vragen ook" sonuçlarını incele. Başlangıç sorguları:

- autosleutel kwijt [plaats]
- alle autosleutels kwijt
- nieuwe autosleutel zonder reservesleutel
- autosleutel bijmaken kosten
- autosleutel programmeren
- auto openen zonder sleutel
- [merk] autosleutel kwijt
- [merk] [model] autosleutel kwijt
- [merk] [model] sleutel bijmaken

**Anahtar kelime tablosu sütunları:** dil, sorgu, arama niyeti (transactional / informational / navigational), kaynak/rakip URL, gözlemlenen title veya başlık, önerilen hedef URL, araştırma tarihi. Arama hacmi ve sıralama verisi yalnızca doğrulanabilir kaynaktan (Google Keyword Planner, Search Console vb.) geliyorsa eklenir; kaynak sütunda belirtilir.

**Eşleme kuralı:** Her sorgu grubunun tek bir birincil URL'si olur. Aynı grubu iki sayfa hedeflemez.

- "autosleutel kwijt amsterdam" → `/werkgebied/amsterdam`
- "autosleutel kwijt amsterdam noord" → `/werkgebied/amsterdam-noord` (yalnızca sayfa yerele özgü içerikle yayındaysa; değilse Amsterdam sayfası)
- "volkswagen golf sleutel bijmaken" → `/merken/volkswagen#golf`
- "autosleutel kosten" → `/kosten`

Rakiplerden sorgu, konu ve gezinme yaklaşımı öğrenilir; metin kopyalanmaz. Tüm yayın metinleri kendi hizmet kapsamımız ve doğrulanmış bilgilerimizle özgün yazılır.

---

## 4. İçerik ve FAQ

### 4.1 Genel

Ana sayfa, Diensten ve detay sayfalarında şu durumları ayırt et: tüm anahtarlar kayıp, yedek anahtar ihtiyacı, arızalı/çalışmayan anahtar, araçta kilitli kalma. Yerinde hizmet, programlama, onarım ve araç açmayı yalnızca işletme doğruladıysa tanıt.

Kullanıcıya uygunluk ve fiyat değerlendirmesi için gereken bilgileri anlat: marka, model, model yılı, kenteken veya şasi numarası (VIN), anahtar türü, yedek anahtar var mı, aracın konumu.

**Sahiplik doğrulaması:** Anahtar yapılmadan önce kentekenbewijs (kentekencard) ve geçerli kimlik kontrol edilir. Bunu Over ons, Diensten ve FAQ'da açıkça yaz. Hem güven sinyalidir hem kötüye kullanımı engeller.

### 4.2 Şehir ve semt sayfaları (doorway riskine karşı)

Google, yalnızca yer adı değişen şablon sayfaları "doorway" ve "scaled content" olarak değerlendirir. Kurallar:

- Her sayfa, yalnızca o konuma uyan, müşteriye fayda sağlayan bilgi içerir. Örnekler: hizmet verilen semt/kernler, otopark ve erişim notları (ör. merkezde park kısıtı, ücretli park bölgesi, araç nerede durursa nasıl çalışılır), o bölgeden başvuru sürecinde dikkat edilecekler, bağlı semt/şehir linkleri. Bilgi yoksa yazılmaz.
- Sahte şube, yerel ekip, adres, varış süresi, "X yıldır [plaats]'ta" gibi iddialar üretilmez.
- Ortak metin (başvuru adımları, gerekli bilgiler) kısa tutulur ve Diensten/Kosten sayfalarına linklenir; sayfanın gövdesini oluşturmaz.
- Yeterli özgün içeriği olmayan kayıt taslakta kalır.

**Üst-alt ilişkileri (kanibalizasyonu önlemek için):**

| Üst kayıt | Alt kayıtlar |
|---|---|
| Amsterdam | Amsterdam Centrum, Amsterdam Noord, Amsterdam Oost, Amsterdam Zuid |
| Utrecht | Utrecht Centrum, Utrecht Zuid |
| Gooise Meren | Bussum, Naarden |

Diğer kayıtlarda yalnızca "gemeente" alanı tutulur (ör. Maarssen ve Breukelen → Stichtse Vecht; Abcoude, Mijdrecht, Vinkeveen → De Ronde Venen; Hoofddorp → Haarlemmermeer; Zaandam → Zaanstad; Vianen → Vijfheerenlanden). Bunlar için ayrı belediye sayfası açılmaz.

Alt kayıt sayfası, üst sayfadan farklı ve yalnızca o semte ait içerik vermiyorsa yayınlanmaz; arama niyeti üst sayfaya bırakılır.

### 4.3 Marka sayfaları

Marka, model, model yılı, anahtar türü ve yedek anahtar durumunun uygunluğu ve maliyeti nasıl etkilediğini açıkla. Doğrulanmış modelleri okunabilir alt başlıklarla (H2/H3, çapa linkli: `#golf`) işle. Model sorguları için anlamlı bir bölüm sağla. Doğrulanmamış model listelenmez. Desteklenmeyen durumlar dürüstçe belirtilir (ör. "Tesla telefoonsleutel: neem contact op").

Model veya şehir × marka kombinasyonları için otomatik ek sayfa üretme.

### 4.4 FAQ

Tüm ek sayfalara, sayfanın arama niyetine uygun, klavyeyle açılabilen FAQ ekle (`<details>/<summary>` veya `aria-expanded` kullanan buton). Araştırmaya göre örnek sorular:

- Wat moet ik doen als ik alle autosleutels kwijt ben?
- Kan ik een nieuwe autosleutel laten maken zonder reservesleutel?
- Wat bepaalt de kosten van een nieuwe autosleutel?
- Kunnen jullie helpen op mijn locatie in [plaats]?
- Welke gegevens hebben jullie nodig voor een prijsopgave?
- Waarom vragen jullie om mijn kentekenbewijs en ID?
- Kunnen jullie een keyless sleutel voor mijn [merk] [model] vervangen?

Aynı soru-cevabı onlarca sayfada birebir tekrar etme; ortak sorular Diensten/Kosten'de, sayfaya özgü sorular detay sayfasında.

FAQ yapılandırılmış verisi isteğe bağlıdır: Google 2023'ten beri FAQ zengin sonucunu çoğu siteye göstermiyor. FAQ'yu kullanıcı için yaz, rich result bekleme.

### 4.5 Yalnızca doğrulanmış veri

Fiyat, garanti, 24/7 hizmet, bekleme/varış süresi, desteklenen modeller, yorumlar ve teknik hizmet kapsamı yalnızca 1.1'deki belgeden yayımlanır. Fiyat yazılırsa tüketiciye BTW dahil ve voorrijkosten açıkça gösterilir. Eksik bilgiler kaydın editör notu alanında takip edilir.

---

## 5. Görseller ve görsel SEO

### 5.1 Format ve performans

- Fotoğrafları hedef gösterim boyutuna (en fazla 2× retina) göre küçültüp WebP olarak yükle.
- **Framer'da test et:** Framer görselleri kendi CDN'inde yeniden adlandırabilir ve tarayıcıya göre farklı formatta (ör. AVIF) sunabilir. Teslim kriteri "WebP veya daha verimli modern format (AVIF) sunuluyor" olsun. Framer dosya adını hash'e çeviriyorsa dosya adı SEO hedefi düşer; alt metin ve çevre metin önceliklidir.
- Ana görsel (LCP) gecikmeli yüklenmez. Ekran altı görseller gecikmeli yüklenir. Görsel kutularına sabit en-boy oranı ver (yerleşim kayması olmasın).

### 5.2 Görsel seçimi

- **Önce gerçek, lisansı uygun fotoğraf:** kendi çekimler, lisanslı stok veya uygun CC lisanslı fotoğraf (CC-BY ise atıf sayfada veya görsel listesinde gösterilir).
- Şehir ve semt sayfalarında o konuma ait doğrulanmış fotoğraf kullan. Bir şehrin fotoğrafını başka şehir için kullanma. Uygun fotoğraf yoksa konuma özgü görsel zorunlu değildir; nötr hizmet görseli kullanılır ve alt metinde konum adı geçmez.
- Marka sayfasında araç, anahtar ve detay görselleri o markayla eşleşir. Metin belirli bir model/nesil hakkındaysa görsel de o modeli/nesli gösterir (ör. Golf bölümünde Golf). Model doğrulanamıyorsa görsel o modelin fotoğrafı diye sunulmaz.
- Üretilmiş (AI) görsel son çaredir: amblem ve marka logosu içermez (bozulma ve marka hakkı riski), gerçek servis ziyareti, ekip veya çekilmiş konum fotoğrafı olarak sunulmaz, görsel listesinde "AI" olarak işaretlenir.
- Görsel sayısını gerçekçi tut: her kayıt için benzersiz görsel zorunlu değil. Doğru ve az görsel, yanlış ve çok görselden iyidir.

### 5.3 Alt metin ve dosya adı

- Dosya adları kısa ve açıklayıcı: `autosleutel-amsterdam-noord.webp`, `volkswagen-golf-afstandsbediening.webp`.
- Bilgilendirici görsellere görüntüyü doğru anlatan Hollandaca (EN sürümünde İngilizce) alt metin. Dekoratif görsellerde boş alt metin (`alt=""`). Şehir/marka/model yalnızca görselde gerçekten varsa yazılır.

### 5.4 Görsel listesi

Sütunlar: sayfa URL'si (NL ve EN), dosya, kaynak/lisans veya üretim bilgisi (AI ise belirt), şehir, marka/model, alt metin NL, alt metin EN, sunulan format doğrulaması, doğrulama tarihi.

### 5.5 Animasyon

Ek sayfalarda GarageSix ile uyumlu illüstrasyon, kart etkileşimleri, bölüm geçişleri ve FAQ animasyonları. `prefers-reduced-motion` açıkken animasyonlar kapanır veya sadeleşir. Temel içerik, navigasyon ve CTA'lar animasyon yüklenmesine bağlı değildir (animasyon yüklenmese de görünür ve tıklanabilir). Mobilde LCP ve INP kontrol edilir.

---

## 6. İç bağlantılar, CTA ve başvuru akışı

### 6.1 İç bağlantılar

Gerçek, taranabilir `<a href>` bağlantıları:

- Ana sayfadan Diensten, Kosten, Werkgebied, Merken ve Contact'a.
- Werkgebied dizininden yayındaki her şehir/semt sayfasına; Merken dizininden yayındaki her marka sayfasına. Taslak kayıt dizinde görünmez.
- Şehir/semt sayfalarında: Werkgebied'e dönüş, üst veya alt kayıt linkleri, ilgili hizmet bölümü, Contact CTA'sı.
- Marka sayfalarında: Merken'e dönüş, ilgili hizmet bölümü, Werkgebied, Contact.
- İçerik içinde yalnızca kullanıcıya fayda sağladığı yerde çapraz link. Her sayfadan her kayda link verme. Bağlantı metni hedefi açıklar ("Volkswagen autosleutel", "hier klikken" değil).
- Detay sayfalarında görünür breadcrumb: `Home › Werkgebied › Amsterdam › Amsterdam Noord`. İl sayfası olmadığı için il breadcrumb'da yer almaz.

### 6.2 CTA

- Birincil CTA: "Vraag een prijsopgave aan" veya "Controleer beschikbaarheid".
- **Mobilde sabit alt çubuk:** "Bel" (`tel:`) ve "WhatsApp" (`https://wa.me/<numara>`), her sayfada, içeriği kapatmayacak şekilde. Numaralar 1.3'e göre yayından önce zorunlu.
- Masaüstünde header'da telefon numarası görünür.

### 6.3 Form

- Alanlar: ad (zorunlu), telefon veya e-posta (en az biri zorunlu), plaats veya postcode (zorunlu, `1234 AB` biçimi doğrulanır), merk en model (zorunlu), bouwjaar (isteğe bağlı), reservesleutel aanwezig? (ja / nee / weet ik niet), kısa açıklama (isteğe bağlı).
- Kenteken ve kimlik formda toplanmaz; doğrulama hizmet sırasında yapılır (veri minimizasyonu).
- Spam koruması (honeypot ve/veya Framer'ın yerleşik koruması; Framer'da test et).
- Form altında Privacyverklaring linki ve verilerin ne için kullanıldığına dair tek cümle.
- Hollandaca ve İngilizce başarı/hata mesajları; alan hataları alanın yanında ve ekran okuyucuya duyurulur.
- Başarıda `/bedankt` (EN: `/en/thank-you`) sayfasına yönlendirme (dönüşüm ölçümü için).
- Test başvurusu hedef e-postaya/webhook'a ulaşmalı ve spam klasörüne düşmemeli.

---

## 7. Teknik SEO

- Her sayfada tek, açıklayıcı H1; sayfaya özgü SEO title ve meta description; uygun sosyal paylaşım görseli. CMS metadatası ilgili alanlara bağlı.
- Framer'ın otomatik sitemap'i, robots.txt, canonical (her sayfa kendi URL'sine), 404, gerekli 301'ler (eski site varsa), site dili ayarları kontrol edilir. `/bedankt` noindex ve sitemap dışı.
- Yapılandırılmış veri: `Locksmith` (veya uygunsa `AutoRepair`) tipi, `areaServed` ile gerçekten hizmet verilen bölgeler, sahte adres yok; görünen içerikle uyumlu `BreadcrumbList`. **Framer'da test et:** CMS alanlarından dinamik JSON-LD üretmek custom code veya code component gerektirebilir; olmuyorsa işletme verisi site geneline statik eklenir, breadcrumb verisi şablon başına.
- Search Console erişimi varsa domain doğrulanır, `/sitemap.xml` gönderilir, temsilî URL'ler URL Inspection ile kontrol edilir.

---

## 8. CMS kayıtları ve aşamalı yayın

67 yer kaydının ve 47 marka kaydının tamamı CMS'de oluşturulur. Her kayıt yalnızca faydalı özgün içerik, doğru görsel ve doğrulanmış bilgi hazır olduğunda yayına ve indekslemeye açılır.

**Aşamalar (öneri):**

1. **Lansman:** ana sayfalar, hukuki sayfalar, gerçekten hizmet verilen ve özgün içeriği hazır en fazla 10–15 şehir sayfası, doğrulanmış modeli olan marka sayfaları.
2. **Genişleme:** kalan şehirler ve semtler, içerik hazır oldukça. Search Console'da indekslenme ve gösterim verisine bakarak.
3. **Değerlendirme:** gösterim almayan ve içeriği zayıf kalan sayfalar birleştirilir (üst sayfaya 301) veya taslağa alınır.

### Werkgebied (67)

Flevoland — Almere, Lelystad
Gelderland — Apeldoorn, Arnhem, Barneveld, Culemborg, Doetinchem, Ede, Harderwijk, Nijmegen, Tiel, Wageningen, Zutphen
Noord-Holland — Alkmaar, Amstelveen, Amsterdam, Amsterdam Centrum*, Amsterdam Noord*, Amsterdam Oost*, Amsterdam Zuid*, Bussum†, Diemen, Gooise Meren, Haarlem, Hilversum, Hoofddorp, Huizen, Naarden†, Purmerend, Zaandam
Utrecht — Abcoude, Amersfoort, Baarn, Breukelen, Bunnik, De Bilt, Houten, IJsselstein, Leusden, Lopik, Maarssen, Mijdrecht, Montfoort, Nieuwegein, Oudewater, Soest, Utrecht, Utrecht Centrum‡, Utrecht Zuid‡, Veenendaal, Vianen, Vinkeveen, Wijk bij Duurstede, Woerden, Zeist
Zuid-Holland — Alphen aan den Rijn, Capelle aan den IJssel, Delft, Den Haag, Dordrecht, Gouda, Leiden, Rotterdam, Schiedam, Spijkenisse, Vlaardingen, Zoetermeer

\* üst kayıt: Amsterdam · † üst kayıt: Gooise Meren · ‡ üst kayıt: Utrecht

Her kayıt için "gerçekten hizmet veriliyor" alanı 1.1'deki belgeden doldurulur. Hizmet verilmeyen yer yayınlanmaz.

### Merken (47)

Alfa Romeo, Audi, Bentley, BMW, Chery, Chevrolet, Citroën, Dacia, Daewoo, DAF, Daihatsu, Dodge, Fiat, Ford, Honda, Hyundai, Infiniti, Isuzu, Iveco, Jaguar, Kia, Lancia, Land Rover, Lexus, Maserati, Mazda, Mercedes-Benz, MINI, Mitsubishi, Nissan, Opel, Peugeot, Porsche, Renault, Rolls-Royce, Rover, Saab, SEAT, Škoda, Smart, SsangYong, Subaru, Suzuki, Tesla, Toyota, Volkswagen, Volvo

Ayrıca doğrulanması gerekenler:
- **Tesla:** kart ve telefon anahtarı desteği var mı?
- **DAF, Iveco, Isuzu:** ticari araçlar kapsamda mı?

**Aday markalar** (Hollanda'da yaygın; yalnızca hizmet doğrulanırsa eklenir): Cupra, MG, BYD, Jeep, DS, Polestar, Lynk & Co.

---

## 9. Dil seçimi ve iki dilli SEO

Framer Localization ile iki dilli kurulum. Varsayılan dil nl-NL, Hollandaca URL'ler kök domainde. İngilizce (en) `/en` altında. Marka adı her iki dilde "Autosleutel Kwijt". İngilizce metinler Hollanda'da hizmet arayan İngilizce konuşan müşteriler için yazılır ("Den Haag" metinde "The Hague (Den Haag)").

### 9.1 İngilizce kapsam

Hacmi olmayan, çevirisi zayıf kalacak sayfalar duplicate/ince içerik riski taşır. Bu yüzden:

- **İngilizce yayınlanır:** ana sayfa, Services, Costs, About us, Contact, Service areas dizini, Brands dizini, hukuki sayfalar, büyük şehirler (Amsterdam ve semtleri, Utrecht, Rotterdam, Den Haag, Haarlem, Amstelveen, Leiden, Delft) ve tüm yayındaki marka sayfaları.
- **Diğer şehir kayıtları:** İngilizce çevirisi gerçekten yazılana kadar İngilizce sürümde yayınlanmaz.
- **Framer'da test et:** Framer'ın çevrilmemiş kaydı Hollandaca içerikle `/en` altında yayınlayıp yayınlamadığını ve dil bazında taslak/hariç tutma imkânı olup olmadığını kontrol et. Hariç tutulamıyorsa İngilizce şehir sayfası kapsamı yukarıdaki listeyle sınırlanmaz; ya hepsi çevrilir ya da bu kayıtlarda İngilizce sürüme `noindex` verilir ve hreflang'den çıkarılır.

### 9.2 URL eşlemesi

| NL | EN |
|---|---|
| `/` | `/en` |
| `/diensten` | `/en/services` |
| `/kosten` | `/en/costs` |
| `/over-ons` | `/en/about-us` |
| `/contact` | `/en/contact` |
| `/werkgebied` | `/en/service-areas` |
| `/werkgebied/amsterdam-noord` | `/en/service-areas/amsterdam-noord` |
| `/merken` | `/en/brands` |
| `/merken/volkswagen` | `/en/brands/volkswagen` |
| `/bedankt` | `/en/thank-you` |
| `/privacyverklaring` | `/en/privacy-policy` |

CMS slug'ları iki dilde aynı kalır (yönetimi basit, eşleme kolay). **Framer'da test et:** sayfa yollarının dile göre farklılaştırılması (`/diensten` ↔ `/en/services`) planınızda destekleniyor mu? Desteklenmiyorsa EN sürümde NL yolları korunur (`/en/diensten`) ve bu tablo güncellenir.

### 9.3 Dil seçici

- GarageSix header'ının sağ köşesinde, tema tipografi ve renkleriyle uyumlu küçük "NL / EN" seçici. Ana sayfa bölüm düzeni korunur.
- Masaüstünde ve mobilde her sayfada erişilebilir; mobilde menü kapalıyken de üst köşede görünür.
- Aktif dil görsel olarak ve `aria-current="true"` ile belirtilir. Bağlantılar `lang` ve `hreflang` niteliğine sahip ("Nederlands", "English" ekran okuyucu etiketleri). Klavyeyle kullanılabilir.
- Dil değişince kullanıcı aynı sayfanın diğer dildeki karşılığına gider. Karşılığı yoksa (ör. İngilizcesi yayınlanmamış şehir) en yakın üst sayfaya (`/en/service-areas`) gider.
- Otomatik tarayıcı dili yönlendirmesi yapılmaz (Google ve kullanıcı her iki sürüme erişebilsin).

### 9.4 Yerelleştirilecek her şey

Navigasyon, CTA'lar, mobil sabit çubuk, FAQ'lar, breadcrumb'lar, form etiketleri, doğrulama ve hata mesajları, teşekkür sayfası, cookie banner, görsel alt metinleri, SEO title, meta description, sosyal paylaşım metinleri, 404 sayfası, hukuki sayfalar. İç bağlantılar ziyaretçiyi seçtiği dildeki karşılığa götürür. Görseller her iki dilde aynı eşleşme kurallarıyla kullanılır.

### 9.5 İngilizce anahtar kelime araştırması

Anahtar kelime tablosundaki dil sütunu doldurulur. Hollandaca ve İngilizce sorgular ayrı araştırılır. İngilizce başlangıç: "lost car key Amsterdam", "car key replacement Utrecht", "Volkswagen Golf key replacement", "spare car key Netherlands", "car locksmith Rotterdam". Her sorgu ilgili dildeki hedef URL'ye eşlenir. Hacim verisi yoksa İngilizce kapsam genişletilmez.

### 9.6 Dil teknik kontrolleri

Her dil sürümü kendi URL'sine canonical verir. Karşılıklı hreflang (`nl-NL`, `en`, `x-default` → NL) yalnızca iki sürümü de yayında olan sayfalar için. HTML `lang` değerleri doğru (`nl-NL` / `en`). Sitemap her iki dili kapsar, yayınlanmamış dil sürümünü içermez.

---

## 10. Teslim öncesi kontrol

İş teslim edilmeden önce aşağıdakiler yapılır ve bulunan sorunlar düzeltilir:

1. **Ana sayfa:** GarageSix önizlemesiyle masaüstü, tablet ve mobilde karşılaştır. Bölüm sırası, yerleşim ve görsel kırpmaları.
2. **CMS:** 67 yer, 47 marka, toplam 114 kayıt mevcut. Slug tekrarı yok. Yayındaki kayıtlarda boş metadata, FAQ veya alt metin yok. Taslak durumları doğru. Üst-alt ilişkileri doğru.
3. **Tarama:** Tüm yayındaki URL'ler (iki dil) taranır. Kırık link, yetim sayfa (dizinden linklenmeyen), yanlış canonical, hreflang hatası, sitemap uyumsuzluğu yok.
4. **Görseller:** Sunulan formatın WebP/AVIF olduğu doğrulanır. Şehir, semt, marka, model eşleşmeleri görsel listesinden kontrol edilir. Lisans/atıf eksik görsel yok.
5. **İşlev ve erişilebilirlik:** ana gezinme, mobil menü, dil seçici (NL → EN ve EN → NL; ana sayfa, dizin, şehir, semt, marka sayfalarında), mobil sabit çubuk, `tel:` ve WhatsApp linkleri, FAQ klavye kullanımı, odak sırası, renk kontrastı (WCAG 2.2 AA hedefi), `prefers-reduced-motion`.
6. **Form:** NL ve EN test başvuruları hedefe ulaşıyor. Doğrulama ve hata mesajları iki dilde doğru. Spam koruması aktif. Teşekkür sayfası ve dönüşüm olayı çalışıyor.
7. **Hukuk ve gizlilik:** cookie banner onaydan önce izleme yapmıyor. Privacyverklaring, Cookieverklaring, Algemene voorwaarden yayında. KvK numarası footer'da. Marka ilişkisizlik notu footer'da.
8. **Performans:** mobilde temsilî sayfalar (ana sayfa, bir şehir, bir marka) için Lighthouse / PageSpeed; LCP, CLS ve INP raporlanır.
9. **Yerel SEO:** Google Business Profile bilgileri site ile birebir aynı.

### Teslim paketi

- Rakip anahtar kelime tablosu (dil sütunlu)
- URL ve yayın durumu listesi (NL ve EN, her kayıt için durum ve editör notu)
- Görsel listesi
- Doğrulanmış bilgi belgesi ve açık kalan maddeler
- Test sonuçları
- Erişim eksikliği nedeniyle doğrulanamayan maddeler

### Framer erişimi yoksa

GarageSix'e uygulanabilir bölüm eşlemesi, Hollandaca ve İngilizce sayfa metinleri, iki CMS içe aktarma dosyası (CSV; alanlar 2.1'deki gibi, dil sütunlarıyla), anahtar kelime ve görsel listeleri, kurulum adımları teslim edilir. Yayın ve canlı siteye bağlı testler "erişim gerekli" olarak işaretlenir.
