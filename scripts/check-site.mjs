// Site QA crawler: node scripts/check-site.mjs  (run after `npm run build`)
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const DIST = 'dist';
const ORIGIN = 'https://auto-sleutelbijmaken.nl';
const errors = [], warns = [];
const err = (m) => errors.push(m), warn = (m) => warns.push(m);

function walk(d) {
  return readdirSync(d).flatMap((f) => {
    const p = join(d, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}
const files = walk(DIST);
const htmlFiles = files.filter((f) => f.endsWith('.html'));
const urlOf = (f) => {
  let u = '/' + relative(DIST, f).split(sep).join('/');
  u = u.replace(/\.html$/, '').replace(/\/index$/, '');
  return u === '' ? '/' : u;
};
const dec = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');

const pages = new Map();
for (const f of htmlFiles) {
  const html = readFileSync(f, 'utf8');
  const url = urlOf(f);
  const get = (re) => { const m = html.match(re); return m ? dec(m[1]) : null; };
  const ids = new Set([...html.matchAll(/\sid=["']([^"']+)["']/g)].map((m) => m[1]));
  const hrefs = [...html.matchAll(/<a\b[^>]*?\shref=["']([^"']*)["']/g)].map((m) => dec(m[1]));
  const robots = get(/<meta name="robots" content="([^"]*)"/);
  pages.set(url, {
    file: f, url, html, ids, hrefs,
    lang: get(/<html[^>]*\slang="([^"]*)"/),
    titles: [...html.matchAll(/<title>([\s\S]*?)<\/title>/g)].map((m) => dec(m[1])),
    descs: [...html.matchAll(/<meta name="description" content="([^"]*)"/g)].map((m) => dec(m[1])),
    canon: get(/<link rel="canonical" href="([^"]*)"/),
    noindex: !!robots && /noindex/i.test(robots),
    h1: (html.replace(/<script[\s\S]*?<\/script>/g, '').match(/<h1[\s>]/g) || []).length,
    alts: [...html.matchAll(/<link rel="alternate" hreflang="([^"]*)" href="([^"]*)"/g)].map((m) => [m[1], dec(m[2])]),
  });
}

function resolve(path) {
  const clean = path.replace(/\/$/, '') || '/';
  if (pages.has(clean)) return clean;
  if (existsSync(join(DIST, path)) && statSync(join(DIST, path)).isFile()) return 'file';
  return null;
}

// per page checks
const inbound = new Map();
for (const p of pages.values()) {
  const L = p.url;
  if (p.h1 !== 1) err(`[h1] ${L}: ${p.h1} h1`);
  if (p.titles.length !== 1 || !p.titles[0].trim()) err(`[title] ${L}: ${p.titles.length} title tags`);
  else if (p.titles[0].length > 65) warn(`[title-len] ${L}: ${p.titles[0].length} chars`);
  if (p.descs.length !== 1 || !p.descs[0].trim()) err(`[desc] ${L}: ${p.descs.length} meta descriptions`);
  else if (p.descs[0].length > 160) warn(`[desc-len] ${L}: ${p.descs[0].length} chars`);
  const isEn = L === '/en' || L.startsWith('/en/');
  const wantLang = isEn ? 'en' : 'nl-NL';
  if (p.lang !== wantLang) err(`[lang] ${L}: ${p.lang} (expected ${wantLang})`);
  if (p.noindex) {
    if (p.canon) err(`[canonical] ${L}: noindex page has canonical`);
  } else {
    const want = ORIGIN + (L === '/' ? '/' : L);
    if (!p.canon) err(`[canonical] ${L}: missing`);
    else if (p.canon !== want) err(`[canonical] ${L}: ${p.canon} != ${want}`);
  }
  // links
  for (const h of p.hrefs) {
    if (!h.startsWith('/') || h.startsWith('//')) continue;
    const [noHash, hash] = [h.split('#')[0], h.includes('#') ? h.split('#').slice(1).join('#') : ''];
    const path = noHash.split('?')[0] || L;
    const target = resolve(path);
    if (!target) { err(`[link] ${L} -> ${h}`); continue; }
    if (target !== 'file') {
      if (target !== L) { if (!inbound.has(target)) inbound.set(target, new Set()); inbound.get(target).add(L); }
      if (hash && !pages.get(target).ids.has(hash)) err(`[anchor] ${L} -> ${h}`);
    }
  }
  // hreflang
  for (const [lg, href] of p.alts) {
    if (!href.startsWith(ORIGIN)) { err(`[hreflang] ${L}: ${lg} -> ${href} wrong origin`); continue; }
    const tp = href.slice(ORIGIN.length) || '/';
    const t = pages.get(tp);
    if (!t) { err(`[hreflang] ${L}: ${lg} -> ${href} missing page`); continue; }
    if (!t.alts.some(([, h2]) => h2 === (ORIGIN + (L === '/' ? '/' : L)))) err(`[hreflang] ${L} <-> ${tp} not reciprocal`);
  }
  // a11y: img / svg
  for (const m of p.html.matchAll(/<img\b[^>]*>/g)) if (!/\salt(=|\s|>)/.test(m[0])) err(`[img-alt] ${L}: ${m[0].slice(0, 80)}`);
  for (const m of p.html.matchAll(/<svg\b[^>]*role=["']img["'][^>]*>/g)) if (!/aria-label(ledby)?=/.test(m[0])) err(`[svg-label] ${L}: ${m[0].slice(0, 80)}`);
}
// duplicates
for (const [key, name] of [['titles', 'title'], ['descs', 'desc']]) {
  const seen = new Map();
  for (const p of pages.values()) { const v = p[key][0]; if (!v) continue; (seen.get(v) || seen.set(v, []).get(v)).push(p.url); }
  for (const [v, urls] of seen) if (urls.length > 1) err(`[dup-${name}] "${v.slice(0, 60)}" on ${urls.join(', ')}`);
}
// sitemap
const sm = readFileSync(join(DIST, 'sitemap.xml'), 'utf8');
const smUrls = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const smSet = new Set(smUrls);
for (const u of smUrls) {
  const path = u.startsWith(ORIGIN) ? (u.slice(ORIGIN.length) || '/') : null;
  if (path === null || !pages.has(path)) err(`[sitemap] ${u} does not exist`);
}
for (const p of pages.values()) {
  if (p.noindex) { if (smSet.has(ORIGIN + (p.url === '/' ? '/' : p.url))) err(`[sitemap] noindex page listed: ${p.url}`); continue; }
  if (!smSet.has(ORIGIN + (p.url === '/' ? '/' : p.url))) err(`[sitemap] indexable page missing: ${p.url}`);
}
// orphans
for (const p of pages.values()) {
  if (p.url === '/' || p.url === '/404') continue;
  if (!inbound.has(p.url)) err(`[orphan] ${p.url}`);
}
// counts
const slugs = (f) => new Set(JSON.parse(readFileSync(f, 'utf8')).map((x) => x.slug));
const P = slugs('src/data/places.json'), B = slugs('src/data/brands.json');
const count = (re, set) => [...pages.keys()].filter((u) => { const m = u.match(re); return m && set.has(m[1]); }).length;
const counts = {
  'nl places': count(/^\/([^/]+)$/, P), 'en places': count(/^\/en\/([^/]+)$/, P),
  'nl brands': count(/^\/([^/]+)$/, B), 'en brands': count(/^\/en\/([^/]+)$/, B),
};
for (const [k, v] of Object.entries(counts)) {
  const want = k.endsWith('places') ? 67 : 47;
  if (v !== want) err(`[count] ${k}: ${v} (expected ${want})`);
}

console.log(`Pages: ${pages.size}, sitemap URLs: ${smUrls.length}`, counts);
for (const w of warns) console.log('WARN ', w);
for (const e of errors) console.log('ERROR', e);
console.log(`\n${errors.length} errors, ${warns.length} warnings`);
process.exit(errors.length ? 1 : 0);
