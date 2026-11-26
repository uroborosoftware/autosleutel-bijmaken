# İlerleme — Autosleutel Bijmaken (2026-11-26)

Yeni oturumda buradan devam et. Kararlar: docs/kararlar.md. Olgular: docs/bedrijfsgegevens.md. Test: docs/test-resultaten.md. Teslim: docs/teslim.md. Dal: `build/v1`.

| Aşama | Durum |
|---|---|
| 1. Kopya + kurulum (autosleutel-kwijt'ten), site.js, logo, git | Tamam |
| 2. Tasarım (Horizone referansı: monokrom + turuncu, Inter, radius, pill linkler) | Tamam: src/styles/global.css |
| 3. İçerik: pages.js + 67 yer + 47 marka (Codex, bijmaken niyeti) | Tamam. Yasak ifade taraması temiz. Kaynak siteyle çakışma yalnız kısa olgu cümlelerinde |
| 4. Görseller: 133 AI görsel → WebP; marka logoları kaynaktan | Tamam. Şehir görselleri kontrol bekliyor |
| 5. Hukuki: content/legal (taslak, editorNote) | Tamam, jurist kontrolü bekliyor |
| 6. Cloudflare Pages + Resend | Kaynaktan devralındı, yerinde |
| 7. Kontrol: build, check:links, Lighthouse, etkileşim | docs/test-resultaten.md |
| 8. Teslim | docs/teslim.md |

## Nasıl çalışır
- npm install, npm run build, npx astro preview, npm run check:links
- Eksik içerik: node scripts/gen-content.mjs places|brands [paralellik]
- Görsel: node scripts/gen-images.mjs [paralellik] → node scripts/img.mjs → node scripts/make-gorseller.mjs
