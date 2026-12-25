// Runs inside the Subs container on a temporary copy of the next version (cd /tmp/app22): searches again for the
// copies played last of the given titles, without saving, translating or touching the live files.
//   node /tmp/try-search.mjs tt0097244 tt0104147 ...
// Prints the timing decisions, counts and seconds; no address and no line of a subtitle.
import { mkdtemp, readFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
const at = (f) => import(path.join(process.cwd(), 'src', f));
const { config } = await at('config.js'); const { loadSettings } = await at('settings.js'); const { run } = await at('pipeline.js'); const { parse } = await at('subtitle.js');
loadSettings(() => {});
const items = Object.values(JSON.parse(await readFile(path.join(config.logsDir, 'watch.json'), 'utf8')).items || {}).sort((a, b) => b.playedAt - a.playedAt);
config.logsDir = await mkdtemp(path.join(os.tmpdir(), 'try-')); config.resultsDir = path.join(config.logsDir, 'results');
for (const id of process.argv.slice(2)) {
  const i = items.find((x) => x?.video?.imdbId === id && x.filename); if (!i) { console.log(id, 'not played'); continue; }
  const t = Date.now(); const lines = [];
  const log = (s) => { for (const l of String(s).split('\n')) if (/Timing:|English reference|No English file|No file fits|ruler/i.test(l)) lines.push(l.replace(/https?:\S+/g, '[address]').trim().slice(0, 200)); };
  try {
    const r = await run({ ...i.video, release: i.filename, filename: i.filename, videoHash: i.videoHash, videoSize: i.videoSize, translate: false, log });
    console.log(`${id} ${i.filename.slice(0, 60)}: ${((Date.now() - t) / 1000).toFixed(0)} s, ${r.mode}, ${r.srt ? parse(r.srt).length : 0} lines`);
  } catch (e) { console.log(`${id}: ${e.code || e.name}`); }
  for (const l of lines) console.log('   ' + l);
}
process.exit(0);
