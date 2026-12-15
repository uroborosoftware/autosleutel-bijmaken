# Bedrijfsgegevens en beslissingen — Autosleutel Bijmaken (2026-11-26)

Kaynak: autosleutel-kwijt projesi. Kullanıcı 2026-11-26 onayladı: işletme bilgileri aynı, domain auto-sleutelbijmaken.nl, aynı 67 yer + 47 marka, altbilgide "handelsnaam van CarKey24". Kardeş site: auto-sleutelkwijt.nl (kwijt niyeti); yalnız tek doğal link.

**Revizyon 3 (2026-11-27):** Kullanıcı isteğiyle şirket ve iletişim bilgileri (telefon, WhatsApp, adres, KvK, CarKey24, e-posta, 24/7) şimdilik sitede GÖSTERİLMEZ; tek iletişim yolu form. Hizmet yalnız bijmaken; kwijt/reparatie/openen yok, kardeş siteye link yok. Aşağıdaki değerler kayıt için duruyor.

Bu dosya `brief-v2.md` ile çelişirse bu dosya geçerlidir. Brief'teki 1.1 tablosunun doldurulmuş hâlidir.

## Doğrulanmış bilgiler (kullanıcı onayladı)

| Alan | Değer |
|---|---|
| Ticari unvan (KvK) | CarKey24 |
| Sitede görünen marka | Autosleutel Bijmaken (her iki dilde) |
| Domain | auto-sleutelbijmaken.nl |
| Adres | Kapelstraat 9c, 1404 HT Bussum, Nederland (sitede gösterilir; müşteri adrese de gelebilir) |
| KvK | 42155437 |
| BTW | YOK — her yerde gizli. Gelince eklenecek. |
| Telefon | 06 11 75 12 31 · `tel:+31611751231` |
| WhatsApp | +31 6 11 75 12 31 · `https://wa.me/31611751231` |
| E-posta | Henüz yok. Yer tutucu: `info@auto-sleutelbijmaken.nl` (kullanıcı açacak) |
| Çalışma saatleri | 24/7 Beschikbaar (doğrulandı) |
| Hizmet şekli | Yerinde (müşteriye gidilir) VE adreste (Bussum) |
| Hizmet bölgesi | Listedeki 67 yerin tamamı |
| Hizmet | Autosleutel bijmaken: mevcut çalışan anahtardan veya araçtan yedek / ekstra anahtar (kesim/kopya + transponder, kumanda, keyless programlama). "Alle sleutels kwijt" bu sitenin konusu değil (kardeş site). Onarım ve araç açma TANITILMAZ. |
| Fiyat | Rakam yok. "Prijs op aanvraag", fiyat konuma ve araca bağlı. Kosten sayfası belirleyen etkenleri anlatır. |
| Garanti | Doğrulanmadı → yazılmaz |
| Sahiplik kontrolü | Kentekenbewijs + ID (sitede belirtilecek) |
| Markalar | 47 markanın tamamı: evet (Tesla ve DAF/Iveco/Isuzu dahil). Aday markalar eklenmez. |
| Modeller | Spesifik model/yıl listesi doğrulanmadı. Marka sayfalarında popüler modeller arama niyeti bölümü olarak işlenir: "Wij helpen bij de meeste modellen; stuur merk, model en bouwjaar voor een snelle check." Kesin yıl aralığı veya "gegarandeerd" ifadesi yazılmaz. |
| Deneyim | 20+ jaar ervaring |
| Yorumlar | YOK |
| Logo | Özgün SVG logo (iki anahtar, kod ile çizildi). Marka logoları: kaynak projedeki kararla aynı (Simple Icons + Commons, src/data/brand-logo-files.json). |
| Görseller | Yapay zekâ üretecek. Amblem/logo içermez; gerçek servis, ekip veya konum fotoğrafı olarak sunulmaz. |
| Dil | NL (varsayılan) + EN, tüm sayfalar ve 114 kaydın tamamı için |
| Analitik | GA4 (Consent Mode v2) + Search Console + Google Business Profile, sıfırdan |
| Platform | Framer önerilir. GarageSix yalnızca düzen/etkileşim referansı; Framer projesi yok. |

## Kullanıcı isteğinden değişen kararlar

- **İngilizce kapsam:** brief 9.1'deki daraltma iptal. 228 sayfanın hepsi iki dilde. İngilizce şehir metinleri de özgün ve faydalı olmalı (makine çevirisi + şablon değil).
- **Sahte yorum yapılmayacak.** Kullanıcı yapay zekâyla "gerçekmiş gibi" yorum istedi. Bu yapılmaz: AB Omnibus Direktifi / Hollanda tüketici hukuku (ACM yaptırımları) ve Google kurallarıyla yasak, site ve GBP cezası riski var. Onun yerine: yorum bölümü boş başlar; her işten sonra müşteriye GBP yorum linki gönderilir; gerçek yorumlar geldikçe eklenir. `AggregateRating` schema yalnızca gerçek yorumlarla.
- **GarageSix referansı:** Bölüm sırası, düzen ve özellikle animasyon/etkileşim dili GarageSix'e mümkün olduğunca yakın olacak: scroll'da beliren bölümler, parallax/hero hareketi, kart hover efektleri, sayaç/metin animasyonları, akıcı FAQ açılışı, sayfa geçişleri. Bu teknikler serbestçe uygulanır. Yalnızca şablonun kendi dosyaları (kod/proje, görseller, metinler, logo) kopyalanmaz; renk, tipografi ve görseller Autosleutel Bijmaken'e özgü. (Alternatif: şablon satın alınıp lisanslı kullanılır.)
- **Animasyon zorunlu, ama:** `prefers-reduced-motion` desteklenir; içerik, menü ve CTA'lar animasyon yüklenmeden de görünür; mobil performans (LCP, INP) korunur.
- **autosleutel24.nl:** Kullanıcı bu sitenin de kendilerine ait olduğunu söyledi. Rakip listesinden çıkar. Oradaki yorumlar yalnızca şu koşullarla kullanılabilir: (1) sitedeki KvK/ticari unvan CarKey24 / 42155437 ile eşleşiyor veya kullanıcı aynı işletme olduğunu yazılı olarak teyit ediyor, (2) yorumlar gerçek müşteri yorumları, (3) metin değiştirilmeden, orijinal tarih ve kaynakla ("via autosleutel24.nl" veya Google profil linki) gösteriliyor, (4) kişi adı yalnızca baş harf/ilk ad olarak. Eşleşme doğrulanamazsa yorum eklenmez. Uydurma/kurgu yorum hiçbir koşulda eklenmez. (2026-11-25: site Hollanda dışından erişimi engelliyor, 403 "Not available in your region"; NL IP veya kullanıcı yardımıyla kontrol edilecek.)
- **Ana CTA:** "Vraag een prijsopgave aan" + "Bel direct" + WhatsApp.

## Kullanıcıdan beklenenler (iş bunları beklemeden ilerler)

1. Site e-postasını açmak (form bildirimleri için)
2. BTW numarası
3. KvK'da "Autosleutel Bijmaken" ticari adının CarKey24 için handelsnaam olarak kayıtlı olduğunu kontrol etmek (değilse eklemek)
4. GA4, Search Console ve Google Business Profile hesaplarını açmak ve doğrulamak (GBP çilingir doğrulaması video isteyebilir)
5. Framer planı ve domain bağlantısı (yayın için ücretli plan)
6. Hukuki metinlerin yayından önce kontrol edilmesi
