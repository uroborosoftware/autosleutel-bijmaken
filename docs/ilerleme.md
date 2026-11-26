# İlerleme (2026-11-25)

Yeni oturumda buradan devam et. Kararlar: docs/kararlar.md. Test: docs/test-resultaten.md. Teslim: docs/teslim.md.

## Durum
| Aşama | Durum |
|---|---|
| 1. Rakip araştırması, keywords.csv (213 satır) | Tamam: docs/rakip-analizi.md, docs/keywords.csv |
| 2. Tasarım + animasyon (GarageSix dili, özgün renk/tipografi) | Tamam: src/styles/global.css, src/lib/main.js |
| 3. İçerik NL+EN | Ana sayfalar: src/data/pages.js. 67 yer: content/places. 47 marka: content/brands (Codex, docs/content-template.md) |
| 4. Görseller | Kod ile çizilen SVG (SceneArt/KeyArt), docs/gorseller.csv. Raster AI görsel üretilmedi (araç yok) |
| 5. Yorumlar | Boş bölüm + GBP linki yer tutucusu (biz.gbpReviewUrl) |
| 6. Kurulum | Astro statik + Cloudflare Pages Function ve Resend, hreflang, sitemap, robots, schema, cookie banner, GA4 yer tutucu |
| 7. Hukuki | content/legal/*.json (Codex taslağı, "juridisch te controleren" notu editorNote alanında, yayında görünmez) |
| 8. Kontrol | scripts/check-site.mjs + Lighthouse (alt ajan) → docs/test-resultaten.md |
| 9. Teslim | docs/teslim.md |

## Nasıl çalışır
- npm install, npm run build (dist/), npx astro preview, npm run check:links
- Eksik içerik üretimi: node scripts/gen-content.mjs places|brands [paralellik] (yalnız eksik/bozuk kayıtları yazar)
- Kayıt yayında = içerik dosyası var ve tamlık kontrolünden geçiyor (src/lib/routes.js). Değilse sayfa ve link üretilmez.
- İşletme bilgileri tek yerde: src/data/site.js (biz). BTW, e-posta, GA4 ID, GBP yorum linki orada.
