# Rakip analizi ve GarageSix referansı (2026-11-25)

Kapsam: Autosleutel Kwijt (auto-sleutelkwijt.nl) için rakip SEO analizi, anahtar kelime eşlemesi (`keywords.csv`) ve GarageSix Framer şablonunun düzen/animasyon özeti. autosleutel24.nl bizim site olduğu için analize alınmadı. Hiçbir rakiple iletişim kurulmadı, form gönderilmedi. Rakip metinleri kopyalanmadı, yalnızca yapıları anlatıldı.

## 1. Yöntem ve sınırlar

- Rakip sayfaları WebFetch ile okundu (ana sayfa + seçili şehir, marka, hizmet ve fiyat sayfaları). Title, H1/H2, FAQ, iç linkler, CTA ve güven öğeleri not edildi.
- Kullanılabilen arama aracı ABD tabanlı. **Hollanda Google sonuçları, otomatik tamamlama ve "Mensen vragen ook" kutusu görülemedi.** Sorgu listesi bu yüzden rakiplerin URL/title/başlıklarından ve brief §3 başlangıç sorgularından türetildi. Yayından önce NL IP'den gizli pencereyle kontrol edilmeli.
- Arama hacmi eklenmedi (doğrulanabilir kaynak yok). Keyword Planner / Search Console verisi gelince ayrı sütun olarak eklenir.
- `keywords.csv`'de `waargenomen_titel` = "(link gezien, titel niet opgehaald)" olan satırlarda rakip URL'si iç linklerde görüldü ama sayfa ayrıca açılmadı. `bron_url` = "afgeleid: brief §3 startquery" olan satırlarda rakip kaynağı yok; sorgu bizim kayıt listemizden (67 yer, 47 marka) türetildi.
- slotenmaker365-amsterdam.nl açılmadı (bağlantı reddedildi); yalnızca arama sonucu başlıkları kullanıldı.

## 2. İncelenen rakipler

| Site | Odak | URL yapısı | Title kalıbı (gözlenen) | Güven öğeleri | Dil |
|---|---|---|---|---|---|
| utrechtautosleutel.nl | Utrecht ve çevresi, mobil | Hizmet: `/sleutel-kwijt/`, `/sleutel-bijmaken/`, `/sleutel-coderen/`… · Şehir: `/autosleutel-bijmaken-{plaats}/` (10 yer) · Marka: `/{merk}-sleutel-bijmaken/` (26 marka) | "Autosleutelmaker Utrecht e.o. — sleutel op locatie & spoed"; "Autosleutel kwijt (alle sleutels) in Utrecht — op locatie"; "{Merk} sleutel bijmaken Utrecht — op locatie" | 5 yıldız ibaresi, "verzekerd", fiziksel adres (Nieuwegein), Google profil linki. Fiyat/KvK yok | NL |
| autosleutelsnel.nl | Den Haag atölyesi + bölge | Hizmet kökte: `/alle-autosleutels-kwijt`, `/autosleutel-bijmaken`… · Şehir kökte: `/amsterdam`, `/delft`… (35+ yer) · Marka: `/merken/{merk}` (18) | "Autosleutel bijmaken Den Haag, binnen 30 min \| Autosleutel Snel"; "Autosleutel bijmaken Amsterdam \| Autosleutel Snel" | Google 4.9 (630 yorum), 6 yorum gösterimi, KvK, "vanaf" fiyatlar, 24/7, kayıp anahtarın sistemden silinmesi | NL |
| autodeur-sos.nl | Buitengesloten + sleutel, ülke geneli | Hizmet: `/autodeur-openen/`, `/autosleutel-kwijt/`, `/autosleutel-bijmaken-kosten/` · Şehir: `/autosleutel-bijmaken-{plaats}/` (~45 yer, çoğu Randstad) · Marka: `/{merk}-sleutel-bijmaken/` (6) | "Autodeur SOS \| Autosleutel Bijmaken op Locatie!"; "Autosleutel bijmaken Rotterdam — op locatie, vanaf €125" | "vanaf" fiyatlar, 3 ay elektronik garanti, varış 30–60 dk iddiası. Yorum/KvK yok. Fiyat ve 24/7 bilgileri sayfa içinde çelişkili | NL |
| autosleutel-services.nl | Mobil, ülke geneli | `/autosleutel-bijmaken-{plaats}/` (~22), `/{merk}-sleutel-bijmaken/`, `/autosleutel-bijmaken-kosten/`, `/werkgebied/` | "Autosleutel bijmaken op locatie vanaf €125 \| Autosleutel Services"; "Autosleutel Bijmaken Kosten \| Autosleutel Services" | Fiyat listesi (çalışan anahtar / anahtar yok / 2. anahtar indirimi), "geen verborgen kosten". Yorum/KvK yok | NL |
| autolocksmith.nl | Den Haag + Zuid-Holland | Hizmet: `/diensten/{dienst}` · Şehir kökte: `/autosleutel-{plaats}` · Model kökte: `/autosleutel-{merk}-{model}` + hub `/autosleutels-per-merk` · `/tarieven`, `/gids` | "Autolocksmith \| Autosleutelmaker Zuid-Holland \| 24/7 Spoed"; "Volkswagen Golf Autosleutel \| Bijmaken & Programmeren op Locatie \| Autolocksmith.nl" | Google 5.0 (353), "sinds 2004", SERMI yetkisi, BTW ve voorrijkosten dahil fiyat tablosu, "pas betalen na succes", gerçek iş fotoğrafları | NL |
| autosleutels-lelystad.nl | Lelystad atölyesi + mobil | `/{merk}-sleutel-bijmaken/` (~43), `/autosleutel-verloren/`, `/autosleutel-inleren/`, blog | "Autosleutel bijmaken Lelystad - Alle automerken en modellen" | Google "uitstekend" (92), "800+ müşteri", dealer fiyat karşılaştırması. Bazı yorumlar başka bir çilingir işine ait görünüyor; şablon yer tutucu başlıklar yayında | NL |
| car-key.nl | Heerhugowaard atölyesi + web shop | Shopify: `/collections/{merk}`, `/products/…`, blog. Şehir sayfası yok | "Car Key NL - Car Key Duplication, Repair & More (All Brands) …" | Google 4.9, KvK + BTW, partner logoları | NL (EN yok) |
| carkeyglobal.com | Online anahtar/kasa mağazası | `/car-keys/{merk}`, ülke önekleri (`/es/`, `/dk/`…) | "Need a new car key or casing? - Carkeyglobal.com" | 16k+ yorum, Trusted Shops | EN + 14 dil |

Bilgi amaçlı SERP oyuncuları (rakip değil ama "kosten / kwijt wat nu" sorgularında öne çıkıyor): Werkspot (fiyat aralıkları), Univé (sleutel kwijt, verzekering), ANWB (reservesleutel), AVROTROS Radar.

**Önemli gözlem:** autodeur-sos.nl ile autosleutel-services.nl aynı telefon numarasını (06-41653281) kullanıyor ve neredeyse aynı form akışına sahip ("Direct een vaste prijs? Vraag hem hier aan"). Muhtemelen aynı işletmenin iki domaini; şehir sayfaları da büyük ölçüde şablon. Google'ın "doorway" ve aynı işletme çoklu site değerlendirmesi açısından bizim için örnek alınmaması gereken bir model.

## 3. Ortak kalıplar

### 3.1 URL yapısı
- Üç model var: (a) şehir kökte `/{plaats}` (autosleutelsnel), (b) anahtar kelimeli düz slug `/autosleutel-bijmaken-{plaats}/` (utrechtautosleutel, autodeur-sos, autosleutel-services), (c) `/autosleutel-{plaats}` (autolocksmith). Hiçbirinde iki seviyeli dizin (`/werkgebied/…`) yok; bizim brief'teki `/werkgebied/{slug}` ve `/merken/{slug}` yapısı daha düzenli ve hub sayfalarla güçlü bir iç link ağacı kuruyor. Slug'da "autosleutel" kelimesi olmaması sorun değil; title ve H1 bunu taşır.
- Marka sayfaları neredeyse her yerde "**{merk} sleutel bijmaken**" niyetiyle adlandırılmış. "{merk} autosleutel kwijt" sorgusunu hedefleyen rakip yok, bu boşluk bizim ana niyetimize uyuyor.
- Model sayfası açan tek rakip autolocksmith (`/autosleutel-volkswagen-golf`, nesil başına H3 + yıl aralığı). Brief'e göre biz model sayfası açmıyoruz, `/merken/{merk}#{model}` çapalarıyla karşılıyoruz. Bu doğru: model sayfaları ince içerik riski taşıyor.

### 3.2 Title ve H1
- Kalıp: `{Hizmet} {Plaats} — {farklılaştırıcı}` (op locatie, spoed, binnen 30 min, vanaf €125) + marka adı.
- H1 genelde title'ın kısa hâli veya soru: "Autosleutel kwijt of kapot?", "Autosleutel kwijt of bijmaken in Utrecht?".
- Bizim için öneri (yalnızca doğrulanmış bilgiyle):
  - Şehir: `Autosleutel kwijt in {Plaats}? Nieuwe sleutel op locatie | Autosleutel Kwijt` · H1: `Autosleutel kwijt in {Plaats}`
  - Marka: `{Merk} autosleutel kwijt? Nieuwe sleutel + programmeren | Autosleutel Kwijt` · H1: `{Merk} autosleutel kwijt`
  - Kosten: `Wat kost een nieuwe autosleutel? Dit bepaalt de prijs | Autosleutel Kwijt`
  - EN şehir: `Lost car key in {City}? New key on location | Autosleutel Kwijt`
  - "vanaf €…", "binnen 30 min", "garantie" kullanılmaz (doğrulanmadı). "24/7" ve "20+ jaar ervaring" kullanılabilir.

### 3.3 H2 akışı (en iyi örnek: utrechtautosleutel `/sleutel-kwijt/`)
Tanım ("alle sleutels kwijt" teknik olarak ne demek) → süreç → getirmeniz gerekenler → kayıp anahtarın etkisizleştirilmesi → süre → maliyet neden yedek anahtardan yüksek → dealer mı mobil uzman mı → aracın zor yerde olması → tekrar yaşamamak için → biz geliyoruz → FAQ → CTA. Bu sıra, bilgi niyetini ve işlem niyetini aynı sayfada karşılıyor. `/diensten#alle-sleutels-kwijt` bölümü için örnek alınacak yapı bu (metin özgün yazılacak; "kayıp anahtarın silinmesi" gibi teknik iddialar işletme doğrulamadan yazılmaz).

### 3.4 FAQ soruları (rakiplerde tekrar eden konular, paraphrase)
- Yeni anahtar ne kadar tutar / alle sleutels kwijt neden daha pahalı?
- Ne kadar sürede gelirsiniz / iş ne kadar sürer?
- Hangi markalar? Benim modelim (Golf 7, Polo…) olur mu?
- Hiç çalışan anahtar yokken yapılabilir mi?
- Hangi belgeler gerekli? (kentekenbewijs + ID: hepsi yazıyor, bizde de doğrulanmış)
- Kayıp anahtar çalışmaya devam eder mi?
- Dealer'a gitmem gerekir mi / araç çekilmeli mi?
- Kopya anahtar orijinal kadar güvenli mi?
- Sigorta öder mi?
- Keyless / smart key de yapılır mı? Transponder ile smart key farkı?
- Şehir sayfalarında: "{Plaats}'te evime/sokağıma gelir misiniz?", "Komşu yerlere de gelir misiniz?", "Sanayi bölgesine/gece gelir misiniz?"

Biz bunları dağıtacağız: genel sorular Diensten/Kosten'de, yere ve markaya özgü sorular detay sayfasında (brief §4.4).

### 3.5 İç linkler
- Ana sayfada: hizmet kartları → hizmet sayfaları, marka grid'i → marka sayfaları, şehir listesi → şehir sayfaları, footer'da tekrar.
- Şehir sayfalarında: komşu 3–8 yer linki (autosleutelsnel Amsterdam → Amstelveen, Diemen, Hoofddorp), hizmet linkleri, footer'da ana şehirler.
- Marka sayfasında (autolocksmith): diğer popüler modeller, "uw stad" şehir linkleri, ilgili hizmetler.
- Bizim için: brief §6.1 zaten bunu kapsıyor. Ek öneri: şehir sayfasında "yakındaki yerler" bloğu (üst/alt kayıt + aynı ildeki 4–6 yer) ve marka sayfasında "bu markayla ilgili hizmet bölümleri" çapa linkleri.

### 3.6 CTA'lar
- Telefon her yerde (header butonu, hero, her bölüm sonu, mobilde sabit alt çubuk).
- WhatsApp **önceden doldurulmuş mesajla** (merk, model, bouwjaar istiyor) — autosleutelsnel. Çok iyi bir teknik: hızlı fiyat için gereken bilgiyi baştan topluyor.
- Çok adımlı teklif formu: durum seç (alle sleutels kwijt / reservesleutel / …) → araç (kenteken) → iletişim. autodeur-sos ve autosleutel-services.
- Bizim CTA'lar: "Vraag een prijsopgave aan" + "Bel direct" + WhatsApp (bedrijfsgegevens.md).

### 3.7 Güven öğeleri
- Google puanı + yorum sayısı (en güçlü sinyal, bizde henüz yok → yorum bölümü boş başlar, GBP linki).
- KvK numarası, fiziksel adres + harita, deneyim yılı, sertifika (SERMI), gerçek iş fotoğrafları, "betaal pas na succes", fiyat şeffaflığı.
- Bizde doğrulanmış olanlar: KvK 42155437, Bussum adresi, 24/7, 20+ jaar ervaring, 47 marka, 67 yer, sahiplik kontrolü (kentekenbewijs + ID). Bunlar sayaç ve rozet olarak kullanılabilir.

### 3.8 Zayıflıklar (fırsatlar)
- **İngilizce içerik neredeyse yok.** Yerel rakiplerin hiçbirinde EN sürüm yok; EN sonuçlarda genel çilingirler (slotenmaker365, locksmith.nl, zoofy) ve UK rehberleri çıkıyor. `/en` kapsamımız Amsterdam/Utrecht expat kitlesi için gerçek bir boşluk.
- "{merk} autosleutel kwijt" ve "alle sleutels kwijt + {merk}" niyeti hedeflenmemiş.
- Gooi en Vechtstreek (Bussum, Hilversum, Huizen, Naarden, Baarn, Soest) ve Gelderland şehirleri için yerel rakip sayfası görülmedi. Bussum adresimiz burada doğal avantaj.
- Rakip şehir sayfaları çoğunlukla şablon (yer adı değişiyor). Özgün yerel içerik (park/erişim durumu, komşu yerler, gerçek hizmet şekli) farkı yaratır.
- Fiyat çelişkileri, yer tutucu başlıklar, başka işe ait yorumlar: güven kaybettiren hatalar. Bizim "yalnızca doğrulanmış veri" kuralımız burada avantaj.

## 4. Benimsenecek teknikler

1. Durum seçimiyle başlayan hero/teklif akışı: "Alle sleutels kwijt" / "Reservesleutel nodig" / "Sleutel programmeren" kartları.
2. Önceden doldurulmuş WhatsApp mesajı: `https://wa.me/31611751231?text=` + "Hallo, mijn autosleutel is kwijt. Merk: … Model: … Bouwjaar: … Plaats: …" (URL'de kişisel veri yok, yalnızca şablon).
3. `/diensten#alle-sleutels-kwijt` bölümünde 3.3'teki bilgi akışı.
4. `/kosten`: rakam yerine "fiyatı belirleyen etkenler" tablosu (anahtar türü: mechanisch / transponder / afstandsbediening / keyless / kaart; yedek anahtar var mı; yer ve saat; marka/model/yıl). "Dealer mı mobil uzman mı" karşılaştırması rakamsız. Rakiplerin "vanaf" fiyatlarının yerine "Prijs op aanvraag — stuur kenteken of merk/model/bouwjaar".
5. Marka sayfasında popüler modelleri H3 + çapa ile göster (`#golf`), yıl aralığı yazmadan, "stuur merk, model en bouwjaar voor een snelle check" notuyla.
6. Şehir sayfasında komşu yer linkleri + yere özgü FAQ (en az 2 soru).
7. Mobilde sabit alt CTA çubuğu (Bel / WhatsApp / Offerte).
8. Gerçek yorumlar gelince Google puanı rozeti; o zamana kadar boş durum + GBP yorum linki. `AggregateRating` yalnızca gerçek yorumla.

**Benimsenmeyecekler:** "vanaf €…" fiyat, varış süresi ve garanti iddiaları (doğrulanmadı); araç açma/onarım hizmet sayfaları; çoklu domain; şablon şehir metinleri; uydurma yorum.

## 5. Anahtar kelime eşlemesi (`keywords.csv`) özeti

- 213 satır: 176 NL, 37 EN. Sütunlar: `taal,zoekopdracht,intentie,bron_url,waargenomen_titel,doel_url,onderzoeksdatum`. Hacim sütunu yok.
- Şehir: 67 kaydın her biri için "autosleutel kwijt {plaats}" → `/werkgebied/{slug}`; semt kayıtları (Amsterdam Noord vb., Bussum, Naarden) kendi slug'ına, yerel içerik yoksa üst kayda fallback notuyla.
- Marka: "{merk} autosleutel kwijt" (+ gözlenen yerlerde "{merk} sleutel bijmaken") → `/merken/{slug}`. Rakipte görülen ama listemizde olmayan Chrysler → "geen doel".
- Marka + model → `/merken/{slug}#{model-slug}` (golf, polo, passat, a3, ibiza, octavia, yaris, corolla, 208, 3-serie, c-klasse, fiesta, clio, picanto, corsa). Modeller doğrulanmadı; çapa bölümü "arama niyeti" bölümü olarak yazılır.
- Maliyet sorguları → `/kosten` (EN `/en/costs`).
- "alle sleutels kwijt / zonder reservesleutel / verloren / blokkeren" → `/diensten#alle-sleutels-kwijt`; "bijmaken / reservesleutel / kopiëren / transponder" → `/diensten#reservesleutel`; "programmeren / inleren / coderen / smart key" → `/diensten#programmeren`. EN: `/en/services#…` aynı çapa kimlikleriyle (slug'lar iki dilde aynı kuralı; Framer'da EN çapa adları istenirse tablo güncellenir).
- Genel "autosleutel kwijt", "op locatie", "24/7" → `/` (ana sayfa).
- Araç açma, buitengesloten, sleutel reparatie, behuizing, batterij, contactslot, motorsleutel → "geen doel (dienst niet aangeboden)". Bu sorgular için sayfa açılmaz.
- Yayından önce: NL SERP/autocomplete ile doğrula, Search Console verisi gelince eşlemeyi gözden geçir.

## 6. GarageSix düzen ve animasyon notları

**Kaynak:** Framer Marketplace "GarageSix" (ücretsiz şablon; yaratıcı sayfada açıkça yazmıyor, aynı sayfadaki "From Rohit Anand" bloğundan o olduğu tahmin ediliyor). Canlı önizleme: `https://garagesix.framer.ai/`. **Önizleme yüklendi**: tarayıcıda 1440×900 masaüstü görünümde açıldı. DOM, hesaplanmış stiller, Framer appear-animation JSON'u ve kaydırma sırasındaki transform değerleri okundu. Mobil/tablet görünüm kontrol edilmedi. Marquee hızları, arka planda çalışan bir tarayıcı panelinde ölçüldüğü için güvenilir değil; önerilen değer verildi. Şablonun görselleri, metinleri, logosu ve kodu kopyalanmaz; aşağıdakiler yalnızca düzen ve hareket dili.

### 6.1 Genel görsel dil
- **Kontrast:** Koyu hero ve koyu footer/FAQ arasında açık gövde (beyaz `#FFFFFF`, açık gri `#F5F5F5` / `#FAFAFA`). Sayfa siyah → açık → koyu ritmiyle akıyor.
- **Renk:** siyah `#000`/`#040404`, koyu gri `#1D1D1D`, metin grisi `#8A8A8A`, ince çizgiler `rgba(0,0,0,.08–.10)`, açık yüzey `#EDF1F4`. Tek vurgu rengi: koyu kırmızı buton `#9E0D0D`, başlıkta vurgulanan kelime açık kırmızı `#FF4D4D`. (Bizde marka rengi kendi paletimizden seçilir; "tek güçlü vurgu rengi + siyah/beyaz" prensibi korunur.)
- **Köşe yarıçapı: 0.** Kartlar, butonlar, görseller, form alanları keskin köşeli. Yuvarlak olanlar yalnızca FAQ +/- ikon dairesi, hero'daki ikon çipleri ve özel imleç hapı.
- **Tipografi:** Başlıklar Manrope 600 (geometrik grotesk), çok sıkı harf aralığı. Hero H1 110px / 1.15, ls −4.5px. Statement H1 132px / 1.0. Bölüm başlıkları 72px / 80px, ls −4.5px. Kart başlıkları 40px / 40px, ls −2px. Gövde Inter 16px. Buton metni 12px büyük harf + "↗" ok ikonu. Küçük etiketler/göz atma başlıkları (eyebrow) Geist / Geist Mono. Footer'daki dev wordmark Inter Display. Bölüm başlıklarında ikinci yarı gri, ilk yarı siyah ("Keep your car **running at its best**" tarzı iki tonlu başlık).
- **Izgara ve boşluk:** 1440 genişlikte içerik ~1283px (yan boşluk ~70px ≈ 5vw), nav içeriği 1200px. Bölüm dikey dolgusu 80–130px (FAQ 90 üst / 130 alt, Team 80/80). Kart aralıkları dar (0–20px), görseller tam taşmalı (full-bleed) sıkça.
- **Smooth scroll:** Lenis yüklü (inertial kaydırma). Tek sayfa; nav linkleri bölüm çapalarına (`#services`, `#prices`, `#contact`) kayar. Sayfa geçişi animasyonu gözlenmedi (ana sayfa + Terms/Privacy/404).

### 6.2 Bölüm sırası (masaüstü, 1440px, toplam ~16.050px)

| # | Bölüm | Konum (y) | Düzen |
|---|---|---|---|
| 0 | Nav (sabit) | 0, 80px yükseklik | Sol logo, ortada 4 link (Services, Process, Pricing, FAQ), sağda kırmızı "Book Now ↗". Cam efekti: `background: rgba(255,255,255,.06); backdrop-filter: blur(75px)`. Her bölümün üstünde kalır. |
| 1 | Hero | 0–900 (100vh) | Koyu tam ekran fotoğraf (hareket bulanıklığı olan araç). Sol üst: 4 satır "/ KATEGORİ" listesi (eğik çizgili küçük büyük harf). Sağ üst: 3 satırlık kısa slogan. Orta: dev H1, son kelime vurgu renginde. Altında 2 satır alt metin ve kırmızı CTA. Alt sol: 3 istatistik (büyük sayı + küçük etiket), üstünde ince çizgi. Alt sağ: 4 yuvarlak ikon çipi + etiket. |
| 2 | Statement + perde açılışı | 900–3008 (2108px, içinde 900px sticky) | Açık gri zemin, ortada 2 satır dev başlık (132px). Altta tam ekran siyah-beyaz video (autoplay, muted, loop), dört beyaz panelle (üst/alt/sol/sağ) örtülü. Kaydırdıkça paneller dışa kayıyor, video açılıyor, ortada beyaz wordmark. |
| 3 | Hizmetler | 3008–5058 | (a) Eyebrow etiket + iki tonlu H2 + paragraf. Altında **yatay marquee**: 5 uzun görsel kart (394×602; 532px görsel + 70px kırmızı CTA şeridi). Kartta görselin altında beyaz 40px başlık + 2 satır açıklama. (b) İkinci eyebrow + H2 + marquee: 6 beyaz ikon kartı (ince kenarlık; ikon, 40px başlık, kısa kırmızı çizgi ~24×2px, açıklama). |
| 4 | Süreç (4 adım) | 5058–8165 (`#FAFAFA`) | H2 + 4 adım satırı. Her satır 576px, `position: sticky; top: 80px`. **Yığılan kartlar**: her yeni adım öncekinin üstüne kayarak gelir. Zikzak düzen (görsel sağda / solda dönüşümlü), küçük etiket çipi ("Booking"), "01 — Başlık" (40px), paragraf. |
| 5 | Tam genişlik slider | ~8165–9600 | Tam ekran görsel slayt gösterisi, koyu overlay. Solda beyaz H2 + alt metin + kırmızı CTA. Sol/sağ ok, alt ortada nokta sayfalama. Sonsuz döngü için slaytlar çoğaltılmış (20 öğe), otomatik ilerliyor. |
| 6 | İki split satır | ~9600–11085 | Görsel bir yanda, metin diğer yanda (dönüşümlü). H2 + paragraf + kalın başlıklı madde listesi ("**Başlık** — açıklama"). |
| 7 | Fiyatlar (`#prices`) | 11085–12136 | H2 + intro. Marquee: 6 görsel kart, kartta "From $X" ve alt kırmızı şeritte hizmet adı + ↗. |
| 8 | Yorumlar | 12136–13083 | H2 + iki satır marquee, **satırlar zıt yönde** akıyor. Beyaz kartlar: 5 yıldız, alıntı, avatar + ad + unvan. |
| 9 | Ekip | 13083–14005 | H2 + 3 portre kart, ad/unvan görselin altına bindirilmiş. |
| 10 | FAQ (`#contact`) | 14005–14744 | Tam genişlik koyu fotoğraf zemin. Sağ sütunda (~670px) akordeon, 5 soru. |
| 11 | İletişim + footer | 14744–16050 (koyu) | Sol: beyaz H2 (ikinci satır gri), paragraf, ince çizgilerle ayrılmış bilgi satırları ("Services we offer", "Based in"), adres, sosyal ikonlar. Sağ: form (Name, Number, Service select, tam genişlik beyaz Submit) + gömülü harita. Altta "Call us" + büyük telefon ve e-posta (38px büyük harf), iki sütun link (Home/Services/Process/Pricing/Contact · Terms/Privacy/404). En altta sayfa genişliğinde dev, düşük kontrastlı wordmark, alt kenardan kırpılmış. |

### 6.3 Hareket spesifikasyonu

**Yükleme (hero, appear animasyonları — Framer JSON'dan okunan kesin değerler)**
- Tüm hero öğeleri: `opacity 0 → 1`, `translateY 80px → 0`, tween, `ease: cubic-bezier(0.44, 0, 0.56, 1)`, delay 0.
- Kademelendirme gecikmeyle değil **süreyle** yapılmış: slogan ve kategori listesi 0.4s; istatistikler soldan sağa 0.4 / 0.5 / 0.6s; ikon çipleri 0.4 / 0.5 / 0.6 / 0.7s. Hepsi aynı anda başlıyor, sağdakiler daha geç oturuyor (dalga etkisi).
- CTA butonu: `translateY 150px → 0`, 0.6s, aynı easing.
- İstatistik sayıları SSR'da "0" → görünür olunca **sayaç** (0'dan hedefe sayma; ör. "20+ jaar"). Öneri: 1.2–1.6s, ease-out, görünür olduğunda bir kez.

**Hero parallax / kapanış**
- Hero kaydırılırken H1 sayfanın ~%10'u hızında hareket ediyor (200px kaydırmada 20px). Bir sonraki açık bölüm hero'nun üstüne biniyor (cover etkisi). Uygulama: hero içeriği `translateY(scrollY * -0.9)` veya hero'yu sticky yapıp sonraki bölümü `z-index` ile üstte kaydırmak.

**Perde açılışı (bölüm 2) — ölçülen değerler**
- Kap 2108px, içindeki sahne 900px `sticky top:0`. Etkin aralık sahne sabitlendikten sonraki ~1000–1200px kaydırma.
- Üst beyaz panel `translateY 0 → −670px`, sol panel `translateX 0 → −1070px` (alt ve sağ simetrik). Panellerin opaklığı son %25'te 1 → 0.
- Başlık aynı sürede `translateY 0 → −423px` yukarı kayıp panellerle birlikte çıkıyor.
- Sonuç: siyah-beyaz video tam ekran, ortada beyaz wordmark. Scroll-linked (zamana değil kaydırma konumuna bağlı), lineer ya da hafif ease-in-out.

**Bölüm başlıkları — harf harf açılma**
- Başlık her karakter `inline-block` span'e bölünüyor. Başlangıç: `opacity 0`, `filter: blur(~8–10px)`, küçük `translateY` (~10px). Bitiş: `opacity 1, blur 0, none`.
- Karakterler arası kademe ~20–30ms, karakter başı süre ~0.4–0.6s, görünür alana girince bir kez. (Bu değerler örneklemeyle tahmin edildi; Framer efekt parametreleri JSON'da yok.) Animasyon sürerken başlığın sonu gri görünüyor, iki tonlu başlık hissini güçlendiriyor.

**Diğer kaydırma girişleri**
- Kartlar ve bloklar: hero ile aynı dil, `translateY 80px → 0` + fade, 0.4–0.7s, `cubic-bezier(.44,0,.56,1)`, bir kez.

**Marquee / ticker**
- Hizmet kartları, ikon kartları, fiyat kartları ve iki yorum satırı Framer Ticker: sürekli yatay akış, öğeler çoğaltılarak kesintisiz döngü. Yorumlarda 1. satır sola, 2. satır sağa.
- Öneri: 30–50px/s, hover'da yavaşla/dur, `prefers-reduced-motion`'da durağan yatay kaydırılabilir liste.

**Kart hover (hizmet/fiyat kartları)**
- Özel imleç: kartın üstünde fareyi takip eden koyu gri hap etiket (~126×42, metin "Services"). Sistem imleci gizleniyor.
- Alt CTA şeridi kırmızı zemin/beyaz yazıdan beyaz zemin/siyah yazıya dönüyor (Framer variant geçişi; öneri 0.25–0.3s ease).
- Görselde ölçek değişimi ölçülmedi. İsteğe bağlı: `scale 1 → 1.04`, 0.6s.

**Butonlar**
- Keskin köşeli kırmızı blok, 12px büyük harf + ↗. Padding büyük CTA 16×30px, küçük 8×16px. Hover'da renk ters çevirme (açık zemin/koyu metin) aynı dilde; ok ikonu sağ üste 2–3px kayabilir.

**Süreç kartları (sticky yığın)**
- Her adım `position: sticky; top: 80px` (nav yüksekliği). Kart arka planı opak, sonraki kart alttan gelip öncekinin üstüne biniyor. Ek animasyon yok, efekt tamamen sticky ile.

**Slider (bölüm 5)**
- Yatay kayan tam ekran slaytlar, ok ve nokta kontrolü, otomatik ilerleme, sonsuz döngü. Öneri: 5–6s aralık, 0.6–0.8s geçiş.

**FAQ akordeon**
- Kapalı satır 70px; başlık + sağda ~32px yuvarlak ikon. Kapalıyken ikon açık zemin (`#EDF1F4`) + "+", açıkken koyu zemin (`#1D1D1D`), 90° dönmüş (artı → eksi).
- **Birden fazla soru aynı anda açık kalabiliyor** (bağımsız toggle). İlk soru varsayılan açık. Satırlar ince çizgiyle ayrılıyor.
- Yükseklik geçişi çok kısa / anlık ölçüldü. Öneri: `height auto` geçişi 0.3–0.4s, aynı easing, cevap metni fade.

**Footer wordmark**
- Sayfa genişliğine sığdırılmış dev logo metni (fit-text), düşük kontrast, alttan kırpılmış. Statik (adı "Decorative Ticker" ama hareket gözlenmedi).

### 6.4 Autosleutel Kwijt'e uyarlama (özgün içerikle)

| GarageSix | Autosleutel Kwijt karşılığı |
|---|---|
| Hero: kategori listesi, dev H1, CTA, istatistikler, ikon çipleri | "/ ALLE SLEUTELS KWIJT / RESERVESLEUTEL / PROGRAMMEREN / 24/7" · H1 "Autosleutel kwijt?" (vurgu kelimesi marka renginde) · CTA'lar: Vraag een prijsopgave aan + Bel direct + WhatsApp · Sayaçlar: 20+ jaar ervaring, 47 merken, 67 plaatsen, 24/7 (hepsi doğrulanmış) · İkon çipleri: Kenteken + ID check, Op locatie, Snijden, Programmeren |
| Statement + perde açılışı | "Nieuwe sleutel, ook als alle sleutels kwijt zijn" → AI ile üretilmiş, logo/amblem içermeyen siyah-beyaz atölye/araç videosu veya görseli. Mobilde basit fade'e düşür. |
| Hizmet kartı marquee'si | 3 hizmet (alle sleutels kwijt, reservesleutel, programmeren) için **marquee değil, statik 3 kart** (3 kart döngüde tekrar eder ve garip durur). Hover dili (imleç hapı "Bekijk", şerit ters çevirme) korunur. Kartlar `/diensten#…` çapalarına gider. |
| İkon kartı marquee'si | 47 marka adı/baş harfi kartları marquee ile → `/merken/{slug}` (logo yok, isim). |
| Süreç 4 adım (sticky yığın) | 01 Contact (bel/app/formulier) → 02 Check (kentekenbewijs + ID, merk/model/bouwjaar) → 03 Sleutel maken (snijden + programmeren, op locatie of in Bussum) → 04 Klaar (sleutel testen ve teslim). Doğrulanmamış süre/garanti yok. |
| Tam genişlik slider | Werkgebied vitrin slider'ı (Noord-Holland, Utrecht, Zuid-Holland, Gelderland, Flevoland) → `/werkgebied`. Ya da kaldırılabilir. |
| Split satırlar | "Wat bepaalt de prijs?" (madde listesi) → `/kosten`; "Wat heeft u nodig?" (kentekenbewijs, ID, aracın konumu). |
| Fiyat kartları | Rakam yok: anahtar türü kartları (mechanisch / transponder / afstandsbediening / keyless / sleutelkaart) + "Prijs op aanvraag" → `/kosten`. |
| Yorumlar (2 marquee satırı) | Gerçek yorum gelene kadar boş durum kartı + "Laat een Google-review achter" linki. Yorumlar gelince aynı zıt yönlü iki satır. Uydurma yorum yok. |
| Ekip | Gerçek ekip fotoğrafı olmadan kişi gösterilmez. Yerine "Over ons" bloğu: 20+ jaar, KvK, Bussum adresi, sahiplik kontrolü. |
| FAQ (koyu zemin, akordeon) | Genel 5–7 soru (kosten, alle sleutels kwijt, documenten, merken, op locatie, 24/7). Aynı akordeon davranışı. FAQPage schema yalnızca görünen sorularla. |
| İletişim + footer | Form (naam, telefoon, kenteken of merk/model/bouwjaar, situatie select, plaats) + harita (Bussum). Büyük telefon/WhatsApp, link sütunları (Diensten, Kosten, Werkgebied, Merken, Over ons, Contact · Privacy, Voorwaarden), marka uyarısı (brief §2.3), dev "Autosleutel Kwijt" wordmark. |

### 6.5 Uygulama kuralları (performans ve erişilebilirlik)
- `prefers-reduced-motion: reduce`: appear/harf animasyonları kapalı (doğrudan son durum), perde açılışı yerine statik görsel, marquee durur (yatay kaydırılabilir), sayaçlar son değeri gösterir, Lenis kapalı.
- İçerik, menü ve CTA'lar JS yüklenmeden görünür olmalı (SSR'da opaklık 0 bırakma; Framer'ın `opacity:0.001` başlangıcı LCP'yi geciktirebilir, hero H1'i animasyonsuz veya yalnızca transform ile canlandır).
- Harf bölme: ekran okuyucu için başlıkta `aria-label` tam metin + span'ler `aria-hidden`.
- Özel imleç yalnızca `pointer: fine` cihazlarda. Dokunmatikte hover durumları gösterilmez, CTA şeridi her zaman görünür.
- Perde videosu: poster görseli, `preload="metadata"`, mobilde video yerine görsel. Hero görseli AVIF/WebP, `fetchpriority="high"`.
- Marquee: kopyalanan öğeler `aria-hidden`, odaklanınca durur, linkler klavye ile erişilebilir.
- Sticky süreç kartları mobilde normal dikey akışa düşer (veya `top: 64px` ile korunur, kart yüksekliği ≤ viewport).
