// Runs Codex CLI batches to write content/{places,brands}/{slug}.json. Skips files that already exist and validate.
// usage: node scripts/gen-content.mjs [places|brands] [concurrency]
import { readFileSync, existsSync, mkdirSync } from 'node:fs';
import { spawn } from 'node:child_process';
const kind = process.argv[2] || 'places';
const conc = Number(process.argv[3] || 5);
const recs = JSON.parse(readFileSync(`src/data/${kind}.json`, 'utf8'));
mkdirSync(`content/${kind}`, { recursive: true });
const ok = s => { try { const j = JSON.parse(readFileSync(`content/${kind}/${s}.json`, 'utf8')); return j.nl?.h1 && j.en?.h1 && j.nl.faq?.length && j.en.faq?.length; } catch { return false; } };
const only = process.argv[4]?.split(',');
const todo = recs.filter(r => !ok(r.slug) && (!only || only.includes(r.slug)));
const size = kind === 'places' ? 4 : 4;
const batches = []; for (let i = 0; i < todo.length; i += size) batches.push(todo.slice(i, i + size));
console.log(`${todo.length} records, ${batches.length} batches`);
const run = b => new Promise(res => {
  const list = b.map(r => JSON.stringify(r)).join('\n');
  const prompt = `Lees docs/content-template.md en docs/bedrijfsgegevens.md. Schrijf voor elk van de volgende ${kind === 'places' ? 'werkgebied' : 'merken'}-records één bestand content/${kind}/{slug}.json volgens het template (NL + EN, geldige JSON). Elke pagina moet inhoudelijk uniek zijn; herhaal geen zinnen tussen records. Houd je strikt aan de VERBODEN-lijst. Onderwerp is sleutel BIJMAKEN (reserve/extra sleutel), niet sleutel kwijt. Records:\n${list}\nSchrijf alleen die bestanden, verander niets anders.`;
  const p = spawn('codex', ['exec', '--skip-git-repo-check', '--sandbox', 'workspace-write', '-'], { shell: true, stdio: ['pipe', 'ignore', 'ignore'] });
  p.stdin.end(prompt);
  p.on('close', code => { console.log('batch done', code, b.map(r => r.slug).join(','), b.map(r => ok(r.slug) ? 'ok' : 'FAIL').join(',')); res(); });
});
let i = 0; await Promise.all(Array.from({ length: conc }, async () => { while (i < batches.length) await run(batches[i++]); }));
console.log('missing:', recs.filter(r => !ok(r.slug)).map(r => r.slug).join(' ') || 'none');
