// One-off generator for src/data/places.json + brands.json (source lists: docs/brief-v2.md §8).
import { writeFileSync } from 'node:fs';
const slug = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const gem = {
  Maarssen: 'Stichtse Vecht', Breukelen: 'Stichtse Vecht', Abcoude: 'De Ronde Venen', Mijdrecht: 'De Ronde Venen', Vinkeveen: 'De Ronde Venen',
  Hoofddorp: 'Haarlemmermeer', Zaandam: 'Zaanstad', Vianen: 'Vijfheerenlanden', Bussum: 'Gooise Meren', Naarden: 'Gooise Meren',
  'Amsterdam Centrum': 'Amsterdam', 'Amsterdam Noord': 'Amsterdam', 'Amsterdam Oost': 'Amsterdam', 'Amsterdam Zuid': 'Amsterdam',
  'Utrecht Centrum': 'Utrecht', 'Utrecht Zuid': 'Utrecht', Spijkenisse: 'Nissewaard',
};
const parent = { 'Amsterdam Centrum': 'amsterdam', 'Amsterdam Noord': 'amsterdam', 'Amsterdam Oost': 'amsterdam', 'Amsterdam Zuid': 'amsterdam', 'Utrecht Centrum': 'utrecht', 'Utrecht Zuid': 'utrecht', Bussum: 'gooise-meren', Naarden: 'gooise-meren' };
const prov = {
  Flevoland: 'Almere, Lelystad',
  Gelderland: 'Apeldoorn, Arnhem, Barneveld, Culemborg, Doetinchem, Ede, Harderwijk, Nijmegen, Tiel, Wageningen, Zutphen',
  'Noord-Holland': 'Alkmaar, Amstelveen, Amsterdam, Amsterdam Centrum, Amsterdam Noord, Amsterdam Oost, Amsterdam Zuid, Bussum, Diemen, Gooise Meren, Haarlem, Hilversum, Hoofddorp, Huizen, Naarden, Purmerend, Zaandam',
  Utrecht: 'Abcoude, Amersfoort, Baarn, Breukelen, Bunnik, De Bilt, Houten, IJsselstein, Leusden, Lopik, Maarssen, Mijdrecht, Montfoort, Nieuwegein, Oudewater, Soest, Utrecht, Utrecht Centrum, Utrecht Zuid, Veenendaal, Vianen, Vinkeveen, Wijk bij Duurstede, Woerden, Zeist',
  'Zuid-Holland': 'Alphen aan den Rijn, Capelle aan den IJssel, Delft, Den Haag, Dordrecht, Gouda, Leiden, Rotterdam, Schiedam, Spijkenisse, Vlaardingen, Zoetermeer',
};
const places = Object.entries(prov).flatMap(([province, list]) => list.split(', ').map(name => ({
  name, slug: slug(name), province, gemeente: gem[name] ?? name, parent: parent[name] ?? null,
  type: parent[name] ? (name.startsWith('Amsterdam') || name.startsWith('Utrecht') ? 'wijk' : 'kern') : (name === 'Gooise Meren' ? 'gemeente' : 'stad'),
  served: true, // bedrijfsgegevens.md: alle 67 plaatsen bevestigd
  nameEn: name === 'Den Haag' ? 'The Hague (Den Haag)' : name,
})));
const brandList = 'Alfa Romeo, Audi, Bentley, BMW, Chery, Chevrolet, Citroën, Dacia, Daewoo, DAF, Daihatsu, Dodge, Fiat, Ford, Honda, Hyundai, Infiniti, Isuzu, Iveco, Jaguar, Kia, Lancia, Land Rover, Lexus, Maserati, Mazda, Mercedes-Benz, MINI, Mitsubishi, Nissan, Opel, Peugeot, Porsche, Renault, Rolls-Royce, Rover, Saab, SEAT, Škoda, Smart, SsangYong, Subaru, Suzuki, Tesla, Toyota, Volkswagen, Volvo'.split(', ');
const commercial = new Set(['DAF', 'Iveco', 'Isuzu']);
const brands = brandList.map(name => ({ name, slug: slug(name), vehicle: commercial.has(name) ? 'bedrijfswagen' : 'personenauto',
  initials: name.replace(/[^A-Za-zÀ-ž ]/g, ' ').split(/[\s-]+/).filter(Boolean).map(w => w[0]).join('').slice(0, 2).toUpperCase() }));
if (places.length !== 67 || brands.length !== 47) throw new Error(`count mismatch ${places.length}/${brands.length}`);
if (new Set(places.map(p => p.slug)).size !== 67 || new Set(brands.map(b => b.slug)).size !== 47) throw new Error('duplicate slug');
writeFileSync('src/data/places.json', JSON.stringify(places, null, 1));
writeFileSync('src/data/brands.json', JSON.stringify(brands, null, 1));
console.log('ok', places.length, brands.length);
