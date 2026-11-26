# Content template voor CMS-records (Werkgebied + Merken)

Gebruikt door `scripts/gen-content.mjs` (Codex-batches). Elke record = één JSON-bestand met NL én EN.

## Bedrijfsfeiten (ALLEEN deze mogen als feit gebruikt worden)
- Merk op de site: **Autosleutel Bijmaken** (handelsnaam van CarKey24, KvK 42155437), Kapelstraat 9c, 1404 HT Bussum. Domein: auto-sleutelbijmaken.nl.
- Dienst: **autosleutel bijmaken**: een reservesleutel / extra sleutel / tweede sleutel laten maken op basis van een werkende sleutel of de auto. **Sleutel slijpen/frezen (kopiëren) en programmeren (transponder, afstandsbediening, keyless)** horen bij die dienst.
- Zoekintentie van deze site: reservesleutel, extra sleutel, sleutel kopiëren/bijmaken, kosten van bijmaken, "[merk] sleutel bijmaken", "sleutel bijmaken [plaats]". Waarom bijmaken: één sleutel = risico, gezin/tweede bestuurder, wagenpark, aankoop met één sleutel, slijtage van de enige sleutel.
- "Alle sleutels kwijt" is NIET het onderwerp van deze site (dat is een zustersite). Noem verlies hooguit als reden om op tijd een reserve te laten maken. Geen links of verwijzingen naar andere sites.
- We komen naar de locatie van de klant (alle 67 plaatsen in het werkgebied) **of** de klant komt naar ons adres in Bussum.
- **24/7 bereikbaar.** 20+ jaar ervaring.
- Prijs: **op aanvraag**, afhankelijk van auto, sleuteltype en locatie. Geen bedragen noemen.
- Eigendomscontrole: **kentekenbewijs (kentekencard) + geldig identiteitsbewijs** vóór er een sleutel wordt gemaakt.
- Voor een prijsopgave: merk, model, bouwjaar, kenteken of VIN, type sleutel, hoeveel werkende sleutels je nu hebt, hoeveel extra sleutels je wilt, locatie van de auto.
- Contact: bellen 06 11 75 12 31, WhatsApp, of het formulier.

## VERBODEN (nooit schrijven)
- Geen aankomsttijden/responstijden ("binnen 30 minuten"), geen garanties, geen prijzen/bedragen.
- Geen nep-vestiging, lokaal team, lokale monteur, "al X jaar actief in [plaats]", geen reviews/citaten van klanten.
- Geen auto openen of sleutel repareren als dienst aanbieden (niet bevestigd). Komt het ter sprake: wij maken een (extra) sleutel.
- Geen beloften als "klaar terwijl u wacht", "zelfde dag", "altijd mogelijk" of "goedkoper dan de dealer".
- Geen exacte parkeertarieven, openingstijden van derden, adressen van garages, of feiten die je niet zeker weet. Liever algemeen-juist dan specifiek-fout.
- Geen bouwjaarranges, geen "gegarandeerd", geen claim dat een specifiek model zeker kan.
- Niet suggereren dat we dealer of officieel partner zijn.
- Geen clichés ("In de bruisende stad..."), geen superlatieven ("de beste", "nummer 1").

## Werkgebied-record (plaats)
Doel: een pagina die alleen voor deze plaats klopt en de bezoeker echt helpt. Gebruik **lokaal-specifieke, algemeen bekende** info:
- wijken/kernen/dorpen die eronder vallen (bekende namen),
- praktische situatie rond de auto: betaald parkeren/vergunningsgebied in het centrum, oude binnenstad/grachten, parkeergarages, bedrijventerreinen, P+R, stations, ziekenhuizen/campussen, snelwegen in de buurt, hoe je de locatie het beste doorgeeft (adres, garage + verdieping/vak, bedrijventerrein),
- relatie met de gemeente (bv. Maarssen hoort bij Stichtse Vecht) en naburige plaatsen,
- wijk-records (Amsterdam Noord, Utrecht Zuid...): inhoud die écht verschilt van de stadspagina.
- Bussum: ons eigen adres (Kapelstraat 9c) — je kunt ook langskomen.

Structuur per taal:
{
  "seoTitle": "≤ 60 tekens",
  "metaDescription": "140–158 tekens, uniek, met plaatsnaam en CTA",
  "h1": "Autosleutel bijmaken in {plaats}"  (EN: "Spare car key in {place}"),
  "intro": "2–3 zinnen, plaats-specifiek",
  "sections": [ { "id": "kebab-case", "h2": "...", "paragraphs": ["..."], "bullets": ["..."] (optioneel) } ]  → 3 secties, samen 300–450 woorden,
  "faq": [ { "q": "...", "a": "..." } ] → 3 vragen, specifiek voor deze plaats (geen generieke kosten-/ID-vragen; die staan op Diensten/Kosten),
  "imageAlt": "korte alt voor een neutrale illustratie van een autosleutel; GEEN plaatsnaam"
}

## Merken-record
- Leg uit hoe model, bouwjaar, sleuteltype (mechanisch, afstandsbediening/klapsleutel, keyless/smart key, kaart, telefoon) en het aantal werkende sleutels het bijmaken van een extra sleutel en de kosten beïnvloeden, specifiek voor dit merk (voorzichtig: "bij veel modellen", "afhankelijk van model en bouwjaar").
- `models`: 4–6 in Nederland veel gezochte modellen (kleine/oude merken 2–4). Per model 2–3 zinnen, zoekintentie-gericht, zonder bouwjaren en zonder belofte. Vaste zin ergens in de pagina (NL): "Wij helpen bij de meeste modellen; stuur merk, model en bouwjaar voor een snelle check." (EN: "We help with most models; send us the make, model and year for a quick check.")
- Tesla: telefoonsleutel/kaart → "neem contact op" (niet beloven). DAF/Iveco/Isuzu: bedrijfswagens in scope; zakelijke situaties (wagenpark, stilstand) zonder beloften.
- Niet meer (nieuw) verkochte merken in NL (Daewoo, Rover, Saab, Lancia, Chevrolet, Infiniti, Dodge): oudere auto's, voorzichtig formuleren.

Structuur per taal:
{
  "seoTitle": "≤ 60 tekens",
  "metaDescription": "140–158 tekens",
  "h1": "{Merk} sleutel bijmaken" (EN: "Spare {Make} car key"),
  "intro": "2–3 zinnen",
  "sections": [ 2 secties, samen 200–320 woorden ],
  "models": [ { "id": "golf", "name": "Golf", "text": "..." } ]  (id = kebab-case ascii),
  "faq": [ 3 vragen, merk-specifiek ],
  "imageAlt": "alt voor een illustratie van een autosleutel naast een generieke auto, zonder embleem"
}

## Engels
Schrijf de EN-versie **zelfstandig** voor Engelstaligen in Nederland (geen letterlijke vertaling): leg Nederlandse termen kort uit (kentekenbewijs = Dutch vehicle registration certificate), gebruik "The Hague (Den Haag)". Zelfde feitenregels.

## Bestand
`content/places/{slug}.json` of `content/brands/{slug}.json`:
{ "slug": "...", "nl": { ... }, "en": { ... } }
Geldige JSON (UTF-8, geen trailing commas, geen markdown).
