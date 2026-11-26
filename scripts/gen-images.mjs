// Generates AI images with Codex CLI (image_generation) into assets-raw/{name}.png. Skips existing files.
// usage: node scripts/gen-images.mjs [concurrency]
import { readFileSync, existsSync } from 'node:fs';
import { spawn } from 'node:child_process';
const places = JSON.parse(readFileSync('src/data/places.json', 'utf8'));
const brands = JSON.parse(readFileSync('src/data/brands.json', 'utf8'));
const STYLE = 'Photorealistic, cinematic, dusk or night, mostly black, charcoal and grey tones with one red accent light, shallow depth of field, premium automotive look. No logos, no emblems, no brand badges, no readable text, license plates blank, no recognisable faces. Landscape 16:9.';
const general = {
  statement: 'Wide shot of a dark modern hatchback parked alone on a quiet Dutch brick street at night under a single streetlight, wet cobbles reflecting red tail-light glow.',
  'svc-alle-sleutels': 'Close-up of an empty key bowl on a hallway table at night, a hand searching, car visible blurred through window.',
  'svc-reservesleutel': 'Two identical modern car key fobs side by side on a dark slate surface, one slightly out of focus, red rim light.',
  'svc-programmeren': 'Key programming tool plugged into the OBD port under a car dashboard, a key fob next to it, screen glowing without readable text.',
  'svc-slijpen': 'Macro of a key-cutting machine milling a car key blade, metal shavings, sparks of light, workshop darkness.',
  'step-contact': 'Hand holding a smartphone near a parked car at night, phone screen glowing (no readable text), red tail light bokeh.',
  'step-offerte': 'Notebook and pen on a car roof at dusk next to a key fob, city lights bokeh, calm mood.',
  'step-controle': 'Blank vehicle registration card and blank ID card on a dark leather car seat, details unreadable, soft light.',
  'step-sleutel': 'Hand pressing a new car key fob, car indicator lights flashing orange-red in a dark parking garage.',
  'gal-keyless': 'Smart keyless key fob resting on a modern car centre console with ambient red lighting.',
  'gal-transponder': 'Extreme macro of a transponder chip and circuit inside an opened car key shell.',
  'gal-garage': 'Underground parking garage at night, a single car under fluorescent light, concrete pillars, moody.',
  'gal-blanks': 'Rows of uncut car key blades and key shells neatly arranged on a dark workbench.',
  'gal-bedrijfswagen': 'Commercial van parked at an industrial estate at dusk, roller doors, red sky glow.',
  'over-werkplaats': 'Interior of a mobile service van workspace with organised tools and key programming equipment, warm and red light, no branding.',
  'contact-nacht': 'Close-up of a hand on a car door handle at night, rain drops, red reflection.',
  'kosten': 'Several different car keys (flip key, smart key, basic transponder key) laid out on dark matte surface, studio light.',
  'cta': 'Dramatic low-angle close-up of a car key fob held up against a dark city skyline at night, red light streaks.',
};
const jobs = [
  ...Object.entries(general).map(([n, p]) => ({ file: n, prompt: p })),
  ...places.map(p => ({ file: `plaats-${p.slug}`, prompt: `A street or waterfront scene that is clearly recognisable as ${p.name} in ${p.province}, the Netherlands, with its typical architecture and atmosphere${p.parent ? ` (the district/town within ${p.gemeente}, showing what makes it different)` : ''}; a generic modern car parked in the scene; evening blue hour.` })),
  ...brands.map(b => ({ file: `merk-${b.slug}`, prompt: `A ${b.name} ${b.vehicle === 'bedrijfswagen' ? 'commercial vehicle (truck or van typical for the brand)' : 'car, a popular recent model typical for the brand'}, recognisable by body shape only, with every emblem and badge removed, three-quarter front view, parked in a dark studio or quiet street, a car key fob in sharp focus in the foreground.` })),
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
