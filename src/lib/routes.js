// Every route of the site (both languages). A place/brand record is only published when its
// content file exists and passes the completeness check; otherwise it stays draft (no page, no links).
import places from '../data/places.json';
import brands from '../data/brands.json';
import { paths } from '../data/site.js';

const placeFiles = import.meta.glob('../../content/places/*.json', { eager: true, import: 'default' });
const brandFiles = import.meta.glob('../../content/brands/*.json', { eager: true, import: 'default' });
export const legal = Object.fromEntries(Object.entries(import.meta.glob('../../content/legal/*.json', { eager: true, import: 'default' })).map(([k, v]) => [k.split('/').pop().replace('.json', ''), v]));

const complete = c => c && ['nl', 'en'].every(l => c[l]?.h1 && c[l]?.seoTitle && c[l]?.metaDescription && c[l]?.intro && c[l]?.sections?.length && c[l]?.faq?.length);
const byFile = (files, slug) => files[`../../content/${files === placeFiles ? 'places' : 'brands'}/${slug}.json`];

export const placeList = places.map(p => ({ ...p, content: byFile(placeFiles, p.slug) })).map(p => ({ ...p, published: p.served && complete(p.content) }));
export const brandList = brands.map(b => ({ ...b, content: byFile(brandFiles, b.slug) })).map(b => ({ ...b, published: complete(b.content) }));
export const livePlaces = placeList.filter(p => p.published);
export const liveBrands = brandList.filter(b => b.published);

export function allRoutes() {
  const out = [];
  const add = (kind, key, alt, extra = {}) => ['nl', 'en'].forEach(lang => out.push({ kind, key, lang, path: alt[lang], alt, ...extra }));
  for (const key of ['home', 'diensten', 'kosten', 'over', 'contact', 'werkgebied', 'merken']) add(key, key, paths[key]);
  add('bedankt', 'bedankt', paths.bedankt, { noindex: true });
  for (const key of ['privacy', 'cookies', 'terms']) if (legal[key]) add('legal', key, paths[key]);
  for (const p of livePlaces) add('place', 'werkgebied', { nl: `${paths.werkgebied.nl}/${p.slug}`, en: `${paths.werkgebied.en}/${p.slug}` }, { rec: p });
  for (const b of liveBrands) add('brand', 'merken', { nl: `${paths.merken.nl}/${b.slug}`, en: `${paths.merken.en}/${b.slug}` }, { rec: b });
  return out;
}
