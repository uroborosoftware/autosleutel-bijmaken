import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { url } from '../src/data/site.js';

const root = new URL('../', import.meta.url);
const readRecords = directory => new Map(
  JSON.parse(readFileSync(new URL(`src/data/${directory}.json`, root), 'utf8'))
    .map(record => [record.slug, record]),
);
const places = readRecords('places');
const brands = readRecords('brands');
const columns = 'pagina_nl,pagina_en,bestand,bron_licentie,plaats,merk_model,alt_nl,alt_en,formaat_controle,datum,controle_nodig';
const license = 'AI-gegenereerd (Codex image generation), geen echte foto, geen embleem; als AI-beeld gemarkeerd';
const format = 'WebP 800w + 1600w (sharp, q70-72)';
const date = '2026-11-25';
const decorative = 'decoratief (alt leeg)';
const placeCheck = 'ja: controleer of het beeld geen herkenbaar monument van een andere plaats toont';

const pageKeys = new Map([
  ['svc-programmeren', ['diensten']],
  ['kosten', ['kosten']],
  ['over-werkplaats', ['over']],
  ['contact-nacht', ['contact', 'home']],
  ['gal-garage', ['werkgebied', 'home']],
  ['gal-keyless', ['merken']],
]);

const imageNames = [...new Set(
  readdirSync(new URL('public/img/', root))
    .filter(file => /-(800|1600)\.webp$/.test(file))
    .map(file => file.replace(/-(800|1600)\.webp$/, '')),
)].sort();

const rows = imageNames.map(file => {
  let pagesNl;
  let pagesEn;
  let place = '';
  let brand = '';
  let altNl = decorative;
  let altEn = decorative;
  let check = '';

  if (file.startsWith('plaats-')) {
    const slug = file.slice('plaats-'.length);
    const { name, nameEn } = places.get(slug);
    pagesNl = url('werkgebied', 'nl', slug);
    pagesEn = url('werkgebied', 'en', slug);
    place = name;
    altNl = `Sfeerbeeld van ${name} met een geparkeerde auto (AI-beeld)`;
    altEn = `Impression of ${nameEn} with a parked car (AI image)`;
    check = placeCheck;
  } else if (file.startsWith('merk-')) {
    const slug = file.slice('merk-'.length);
    const { name } = brands.get(slug);
    pagesNl = url('merken', 'nl', slug);
    pagesEn = url('merken', 'en', slug);
    brand = name;
    altNl = `${name} zonder embleem met een autosleutel (AI-beeld)`;
    altEn = `${name} without emblem, with a car key (AI image)`;
  } else {
    const keys = pageKeys.get(file) ?? ['home'];
    pagesNl = keys.map(key => url(key, 'nl')).join(', ');
    pagesEn = keys.map(key => url(key, 'en')).join(', ');

    if (file === 'cta') {
      pagesNl = `alle pagina’s (CTA-band), ${url('bedankt', 'nl')}`;
      pagesEn = `all pages (CTA band), ${url('bedankt', 'en')}`;
    }
    if (file === 'hero') {
      altNl = 'Handen met een autosleutel en een programmeerapparaat in een donkere auto (AI-beeld)';
      altEn = 'Hands holding a car key and a programming device in a dark car (AI image)';
    }
  }

  return [pagesNl, pagesEn, `public/img/${file}`, license, place, brand, altNl, altEn, format, date, check];
});

const quote = value => `"${value.replaceAll('"', '""')}"`;
const csv = [columns, ...rows.map(row => row.map(quote).join(','))].join('\r\n') + '\r\n';
writeFileSync(new URL('docs/gorseller.csv', root), csv, 'utf8');
