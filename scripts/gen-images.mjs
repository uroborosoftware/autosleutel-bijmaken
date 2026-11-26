// Generates AI images with Codex CLI (image_generation) into assets-raw/{name}.png. Skips existing files.
// usage: node scripts/gen-images.mjs [concurrency]
import { readFileSync, existsSync } from 'node:fs';
import { spawn } from 'node:child_process';
const places = JSON.parse(readFileSync('src/data/places.json', 'utf8'));
const brands = JSON.parse(readFileSync('src/data/brands.json', 'utf8'));
const STYLE = 'Photorealistic, clean and calm editorial look, soft natural daylight or warm evening light, neutral white, light grey and charcoal tones with one warm orange accent (#e2600f) somewhere in the frame, shallow depth of field. No logos, no emblems, no brand badges, no readable text, license plates blank, no recognisable faces. Landscape 16:9.';
const general = {
  hero: 'Two identical modern car key fobs side by side on a light stone surface in soft daylight, one original and one freshly made copy, a parked car softly blurred in the background, a small orange tag on one key ring.',
  statement: 'A family hallway at golden hour: two matching car keys hanging on separate hooks next to the front door, a car visible blurred through the window.',
  'svc-alle-sleutels': 'An original car key placed next to an uncut key blank on a clean workbench, ready to be copied, daylight.',
  'svc-reservesleutel': 'A spare car key in a small drawer next to a key ring with the main key, tidy home, warm afternoon light.',
  'svc-programmeren': 'Key programming tool plugged into the OBD port under a car dashboard, a new key fob next to it, screen glowing without readable text.',
  'svc-slijpen': 'Macro of a key-cutting machine copying a car key blade from an original key, fine metal shavings, bright workshop light.',
  'step-contact': 'Hand holding a smartphone with a car key on the table beside it, phone screen glowing (no readable text), bright kitchen.',
  'step-offerte': 'Notebook and pen on a car bonnet next to two key fobs, soft evening light, calm mood.',
  'step-controle': 'Blank vehicle registration card and blank ID card next to a car key on a light car seat, details unreadable, soft light.',
  'step-sleutel': 'Hand pressing a newly made spare key fob, car indicator lights flashing orange, quiet residential street in daylight.',
  'gal-keyless': 'Two smart keyless key fobs resting on a modern car centre console, soft daylight.',
  'gal-transponder': 'Extreme macro of a transponder chip inside an opened car key shell next to a second identical shell.',
  'gal-garage': 'Bright modern parking garage, a single car, clean concrete, orange wayfinding stripe.',
  'gal-blanks': 'Rows of uncut car key blades and key shells neatly arranged on a light workbench.',
  'gal-bedrijfswagen': 'Several commercial vans parked in a row at an industrial estate, a ring with multiple spare keys in the foreground.',
  'over-werkplaats': 'Interior of a tidy mobile service van workspace with a key-cutting machine and programming equipment, daylight, no branding.',
  'contact-nacht': 'Close-up of a hand holding two matching car keys on one ring in front of a parked car, warm evening light.',
  'kosten': 'Several different car keys (flip key, smart key, basic transponder key, mechanical key) laid out on a light matte surface, studio light.',
  'cta': 'Hand handing over a spare car key to another hand next to a car, warm evening light, orange accent.',
};
const jobs = [
  ...Object.entries(general).map(([n, p]) => ({ file: n, prompt: p })),
  ...places.map(p => ({ file: `plaats-${p.slug}`, prompt: `A street or waterfront scene that is clearly recognisable as ${p.name} in ${p.province}, the Netherlands, with its typical architecture and atmosphere (famous landmarks only if they truly belong to this place; otherwise show its general street character)${p.parent ? ` (the district/town within ${p.gemeente}, showing what makes it different)` : ''}; a generic modern car parked in the scene; soft daylight or golden hour.` })),
  ...brands.map(b => ({ file: `merk-${b.slug}`, prompt: `A ${b.name} ${b.vehicle === 'bedrijfswagen' ? 'commercial vehicle (truck or van typical for the brand)' : 'car, a popular recent model typical for the brand'}, recognisable by body shape only, with every emblem and badge removed, three-quarter front view, parked in a bright studio or quiet street, two matching car key fobs in sharp focus in the foreground.` })),
];
const todo = jobs.filter(j => !existsSync(`assets-raw/${j.file}.png`));
const conc = Number(process.argv[2] || 6), size = 4;
const batches = []; for (let i = 0; i < todo.length; i += size) batches.push(todo.slice(i, i + size));
console.log(`${todo.length} images, ${batches.length} batches`);
const run = b => new Promise(res => {
  const prompt = `Use your image generation tool. Generate ${b.length} separate images and save each as a PNG at the given path (landscape 16:9). Shared style for all: ${STYLE}\n\n${b.map(j => `- assets-raw/${j.file}.png: ${j.prompt}`).join('\n')}\n\nOnly save these files. Do not edit anything else.`;
  const p = spawn('codex', ['exec', '--skip-git-repo-check', '--sandbox', 'workspace-write', '-'], { shell: true, stdio: ['pipe', 'ignore', 'ignore'] });
  p.stdin.end(prompt);
  p.on('close', () => { console.log('done', b.map(j => `${j.file}:${existsSync(`assets-raw/${j.file}.png`) ? 'ok' : 'FAIL'}`).join(' ')); res(); });
});
let i = 0; await Promise.all(Array.from({ length: conc }, async () => { while (i < batches.length) await run(batches[i++]); }));
console.log('missing:', jobs.filter(j => !existsSync(`assets-raw/${j.file}.png`)).map(j => j.file).join(' ') || 'none');
