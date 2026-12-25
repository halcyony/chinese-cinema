// prints what the add-on recorded about one title and samples of its saved subtitles
import { readFile, readdir } from 'node:fs/promises'; import path from 'node:path';
const at = (f) => import(path.join(process.cwd(), 'src', f)); const { config } = await at('config.js'); const { readRecords } = await at('report.js'); const { parse } = await at('subtitle.js');
const id = process.argv[2];
for (const r of (await readRecords()).filter((x) => x.imdbId === id).slice(-4)) { const { steps, candidates, ...o } = r; console.log(JSON.stringify(o).replace(/https?:[^"]+/g, '[address]').slice(0, 1100)); }
for (const f of (await readdir(config.resultsDir)).filter((n) => n.endsWith('.meta.json'))) { const m = JSON.parse(await readFile(path.join(config.resultsDir, f), 'utf8')); if (!String(m.video).startsWith(id)) continue; console.log(f.slice(0, 40), JSON.stringify(m).slice(0, 300)); const c = parse(await readFile(path.join(config.resultsDir, f.replace('.meta.json', '.srt')), 'utf8').catch(() => '')); console.log(c.length, 'cues, last at', Math.round((c.at(-1)?.end || 0) / 60000), 'min'); for (const i of [0, 1, 2, 3, 40, 41, 42, 43, 200, 201, 202]) if (c[i]) console.log(Math.round(c[i].start / 1000), c[i].text.replace(/\n/g, ' / ').slice(0, 110)); }
process.exit(0);
