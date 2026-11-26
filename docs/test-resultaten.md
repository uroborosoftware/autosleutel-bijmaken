# Testresultaten - Autosleutel Bijmaken

Datum: 2026-11-26. Build: `dist/` via `astro preview` (poort 4322; 4321 was bezet door een ander project, de eerste run daarop is verworpen). Lighthouse mobiel, headless Chrome.

## Lighthouse (mobiel)

| Pagina | Perf | A11y | BP | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| / | 87 | 96 | 100 | 100 | 3.4 s | 0.114 | 0 ms |
| /werkgebied/amsterdam | 97 | 96 | 100 | 100 | 2.5 s | 0.003 | 0 ms |
| /merken/volkswagen | 97 | 96 | 100 | 100 | 2.5 s | 0 | 0 ms |
| /en | 91 | 96 | 100 | 100 | 3.4 s | 0 | 0 ms |

## Functionele checks (375px)

- PASS mobiel menu opent/sluit (aria-expanded, Escape sluit), links werken (/contact)
- PASS taalwissel NL<->EN naar equivalente pagina (amsterdam -> /en/service-areas/amsterdam, vw -> /en/brands/volkswagen, contact, home; alle 200)
- PASS FAQ (details/summary): Tab bereikt summary, Enter opent, Space sluit
- PASS contactformulier leeg: inline fouten per veld, samenvatting (role=alert), focus op eerste foutveld
- PASS ongeldig e-mail/telefoon/postcode (bv. `1`, `12345`) geeft foutmelding; er is niets verzonden (/api/quote niet aangeroepen)
- PASS cookiebanner zichtbaar, "Weigeren" verbergt, blijft verborgen na reload, footer "Cookie-instellingen" opent opnieuw
- PASS prefers-reduced-motion: 29 [data-reveal] elementen, 0 met opacity<1 of transform
- PASS zonder JS: 0 [data-reveal] verborgen
- PASS geen horizontale overflow op 375px, geen kapotte afbeeldingen (na eager load)

## Problemen

1. CLS 0.114 op `/` (Perf 87): hero-afbeelding `/img/hero-800.webp` verschuift (img zonder vaste width/height of aspect-ratio). Hero in `src/pages/` / `src/layouts`; voeg width/height of aspect-ratio toe.
2. LCP 3.4 s op `/` en `/en` (hero-afbeelding): overweeg `fetchpriority="high"`, geen lazy, kleinere mobiele srcset.
3. A11y 96 op alle pagina's: `.ftr-big` (aria-hidden decoratieve footertekst, `src/styles/global.css:306`, `color: var(--ink-3)`) contrast 1.28. Lighthouse telt dit mee; opsplitsen via grotere tint of `role="presentation"` / `opacity` in plaats van kleur om de flag te vermijden.
4. Visueel (niet volledig geverifieerd): in een fullpage-screenshot op 1440px lijken veel secties leeg tot scroll-reveal triggert (verwacht gedrag bij fullPage); de kop "Een autosleutel in gebruik? Laat een reserve bijmaken." heeft een zwart vlak op een lichte achtergrond. Handmatig controleren.

## Correcties na de test (2026-11-26)
- Pinned sectie: oranje accent in de kop werd blauw door `mix-blend-mode: difference` boven de witte panelen → accent daar nu monochroom (src/styles/global.css `.pin-text em`).
- `.ftr-big` (decoratief, aria-hidden): kleur #6b6b6b op #101010 (≈3,6:1, groot tekst) i.p.v. 1,28:1.
- CLS 0,114 op / (Lighthouse): lokaal in de browser (375px, PerformanceObserver) geen layout shifts gemeten; niet opnieuw met Lighthouse bevestigd. `fetchpriority="high"` staat al op de hero-afbeelding (Pic eager).
