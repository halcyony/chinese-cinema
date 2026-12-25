// Runs inside the Subs container on a temporary copy of the next version: how well do the saved subtitles
// of the last plays sit on the video's own subtitle times, and how does another title's subtitle score?
//   cd /tmp/app20 && node /tmp/measure-saved.mjs [how many, 10]
// Prints counts, times and scores only: no address, no line of a subtitle.
import { mkdtemp, readFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
const at = (f) => import(path.join(process.cwd(), 'src', f));
const { config } = await at('config.js'); const { loadSettings } = await at('settings.js'); const { findRuler } = await at('ruler.js');
const { measure, rulerCues } = await at('measure.js'); const { jobKey } = await at('jobs.js'); const { parse } = await at('subtitle.js');
loadSettings(() => {});
const items = Object.values(JSON.parse(await readFile(path.join(config.logsDir, 'watch.json'), 'utf8')).items || {})
  .filter((i) => /^tt/.test(i?.video?.imdbId) && i.filename).sort((a, b) => b.playedAt - a.playedAt);
config.logsDir = await mkdtemp(path.join(os.tmpdir(), 'measure-'));
const all = [];
for (const i of items) {
  if (all.length >= (Number(process.argv[2]) || 10)) break;
  const srt = await readFile(path.join(config.resultsDir, `${jobKey(i.video, i.filename)}.srt`), 'utf8').catch(() => null);
  if (!srt) continue;
  const r = await findRuler(i.video, { filename: i.filename, videoSize: i.videoSize, budgetMs: 30000 });
  const name = `${i.video.imdbId}${i.video.season ? ` ${i.video.season}x${i.video.episode}` : ''}`;
  if (!r) { console.log(`${name}: no ruler`); all.push({ name }); continue; }
  const cues = parse(srt); const ruler = rulerCues(r.track); const t = Date.now(); const m = await measure(ruler, cues);
  console.log(`${name}: ${r.source} ${r.track.kind} ${r.track.lang} ${ruler.length}/${cues.length} | ok ${m.ok} share ${m.share.toFixed(2)} x${m.speed.toFixed(4)} ${m.shiftMs} ms ${m.method} | ${m.points.map((p) => p.offMs ?? '-').join(' ')} | ${Date.now() - t} ms`);
  all.push({ name, id: i.video.imdbId, ruler, cues });
  await new Promise((s) => setTimeout(s, 2000));
}
const known = all.filter((a) => a.ruler);
for (const a of known) {
  const cross = [];
  for (const b of known) if (b.name !== a.name) { const m = await measure(b.ruler, a.cues); cross.push(`${m.share.toFixed(2)}${m.ok ? ' OK!' : ''}/${m.points.filter((p) => p.offMs !== null).length}`); }
  console.log(`${a.name} on other rulers (share/points placed): ${cross.join(' ')}`);
}
process.exit(0);
