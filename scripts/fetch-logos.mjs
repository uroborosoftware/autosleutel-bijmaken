// One-off: downloads brand logo SVGs from Wikimedia Commons into public/logos and records source + license.
import { writeFileSync, existsSync, statSync } from 'node:fs';
const files = {
  'mercedes-benz': 'Mercedes-Benz Logo 2010.svg', jaguar: 'Jaguar 2024.svg', 'land-rover': 'Land Rover 2023.svg', lexus: 'Lexus Logo.svg',
  dodge: 'Dodge 2022 logo.svg', isuzu: 'Isuzu.svg', daihatsu: 'Daihatsu Logo.svg', chery: 'Chery logo.svg',
  daewoo: 'Logo wordmark DAEWOO Motors (2002-2016).svg', lancia: 'Lancia Logo 2023.svg', ssangyong: 'Ssangyong logo (english).svg',
};
const UA = { 'User-Agent': 'logo-fetch/1.0 (static site build)' };
const sleep = ms => new Promise(r => setTimeout(r, ms));
import { readFileSync } from 'node:fs';
const meta = existsSync('src/data/brand-logo-files.json') ? JSON.parse(readFileSync('src/data/brand-logo-files.json', 'utf8')) : {};
for (const [slug, title] of Object.entries(files)) {
  if (meta[slug]) continue;
  for (let tryN = 0; tryN < 4; tryN++) {
    try {
      const api = `https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url|extmetadata&titles=${encodeURIComponent('File:' + title)}`;
      const info = Object.values((await (await fetch(api, { headers: UA })).json()).query.pages)[0].imageinfo[0];
      const svg = await (await fetch(info.url, { headers: UA })).text();
      if (!svg.includes('<svg') || /<script|\son[a-z]+\s*=|javascript:|<foreignObject/i.test(svg)) throw new Error('unsafe or not svg');
      writeFileSync(`public/logos/${slug}.svg`, svg);
      meta[slug] = { file: title, url: info.descriptionurl, license: info.extmetadata?.LicenseShortName?.value ?? '?' };
      console.log(slug, statSync(`public/logos/${slug}.svg`).size, meta[slug].license);
      break;
    } catch (e) { console.log(slug, 'retry', e.message); await sleep(4000 * (tryN + 1)); }
  }
  await sleep(1500);
}
writeFileSync('src/data/brand-logo-files.json', JSON.stringify(meta, null, 1));
