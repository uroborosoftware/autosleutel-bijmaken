# Test sonuçları (QA)

Tarih: 2026-11-25. Build: `npm run build` başarılı, 251 sayfa. Kod/metin/tasarımda değişiklik yapılmadı.

## 1. Statik site kontrolü (`npm run check:links` -> scripts/check-site.mjs)
Sonuç: **0 hata, 2 uyarı**. Kontroller: kırık iç linkler ve #anchor'lar, h1 sayısı, title/description (eksik/yinelenen), canonical (noindex sayfalarda yok), hreflang karşılıklılığı, html lang (nl-NL / en), sitemap (248 URL, hepsi mevcut, tüm indekslenebilir sayfalar listede, noindex sayfalar yok), yetim sayfalar, img alt / svg role=img aria-label.
Sayılar: 67 yer + 47 marka sayfası, hem NL hem EN.
Uyarılar (kabul edilebilir): title uzunluğu /contact 66, /diensten 68 karakter (>65).

## 2. og.png
public/og.png (1200x630) og.svg'den Playwright ile render edildi, build sonrası dist'te mevcut, görsel kontrol edildi.

## 3. Lighthouse mobil (chrome-devtools)
| Sayfa | A11y | Best Practices | SEO |
|---|---|---|---|
| / | 96 | 100 | 100 |
| /werkgebied/amsterdam | 96 | 100 | 100 |
| /merken/volkswagen | 96 | 100 | 100 |
| /en | 96 | 100 | 100 |

Araç Lighthouse Performance skoru vermiyor; trace alındı (Fast 4G, 4x CPU): `/` LCP 1142 ms, CLS 0.00; `/en` LCP 1218 ms, CLS 0.00 (TTFB 166 ms, geri kalanı render gecikmesi; render-blocking CSS ~155 ms potansiyel kazanç). TBT ölçülmedi. amsterdam ve volkswagen için trace alınmadı (aynı şablon).
Tek a11y bulgusu (4 sayfada aynı): `.ftr-big` dekoratif aria-hidden footer yazısı, kontrast 1.18. Bilinçli tasarım (hayalet yazı), dokunulmadı.

## 4. Fonksiyonel testler (375px ve 1440px)
- Mobil menü: aria-expanded false -> true -> Escape ile false; 1440'ta burger gizli. GEÇTİ
- Dil geçişi /werkgebied/utrecht-zuid -> /en/service-areas/utrecht-zuid -> geri. GEÇTİ (iki genişlikte)
- Yatay taşma yok. GEÇTİ
- FAQ details: Enter açar, Space kapatır/açar. GEÇTİ
- Form: boş gönderim -> 4 alan hatası + özet + ilk alana odak. GEÇTİ
- Postcode "1234" geçersiz, "1404 HT" geçerli. GEÇTİ
- Telefon VEYA e-posta zorunlu; geçersiz e-posta hatası; geçerli e-posta ile hata yok. GEÇTİ (gerçek gönderim yapılmadı, POST engellendi)
- Cookie banner görünür; "Weigeren" kapatır, yenilemede geri gelmez; googletagmanager isteği yok. GEÇTİ
- prefers-reduced-motion: reduce: html class "js" (anim yok), 20 reveal öğesi görünür. GEÇTİ

## 5. Yapılan düzeltmeler
Yok (src/ içinde teknik hata bulunmadı).

## 6. Açık konular
- `.ftr-big` kontrast uyarısı (bilinçli dekoratif).
- Title uzunluğu uyarıları (/contact, /diensten).
- Performance skoru sayısal alınamadı (yalnızca LCP/CLS).
- Port 4322 yerine mevcut 4321 preview sunucusu kullanıldı (Astro ikinci preview'a izin vermiyor); bana ait olmadığı için durdurulmadı.
- GA ID placeholder (`G-XXXXXXXXXX`) canlıya çıkmadan gerçek ID ile değiştirilmeli.
