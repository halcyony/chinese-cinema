// Runs inside the Subs container on a temporary copy of the next version (cd /tmp/app30): plays the last copies again
// on a copy of their saved files, so that the words inside the video are read and used (v0.21). Nothing live is
// changed, nothing is translated, no Claude key is used, no next episode is searched.
//   node /tmp/try-words.mjs 4 [tt...]     (at most 4 titles)
// Prints counts, file ids and seconds; no address and no line of a subtitle.
import { writeFile, copyFile, mkdtemp, mkdir, readFile, cp } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
const at = (f) => import(path.join(process.cwd(), 'src', f));
const { config } = await at('config.js'); const { loadSettings } = await at('settings.js'); const { ensure, jobKey, textSettled } = await at('jobs.js'); const { parse } = await at('subtitle.js');
loadSettings(() => {});
const dropKeys = (o) => { for (const k of Object.keys(o)) if (/anthropic.*key/i.test(k)) o[k] = ''; else if (o[k] && typeof o[k] === 'object') dropKeys(o[k]); };
dropKeys(config); delete process.env.ANTHROPIC_API_KEY;
const real = { logs: config.logsDir, results: config.resultsDir };
const items = Object.values(JSON.parse(await readFile(path.join(real.logs, 'watch.json'), 'utf8')).items || {}).filter((x) => x?.video && x.filename).sort((a, b) => b.playedAt - a.playedAt);
const tmp = await mkdtemp(path.join(os.tmpdir(), 'words-')); config.logsDir = tmp; config.resultsDir = path.join(tmp, 'results'); await mkdir(config.resultsDir);
for (const f of ['rulers', 'names.json']) await cp(path.join(real.logs, f), path.join(tmp, f), { recursive: true }).catch(() => {});
const [most, ...ids] = process.argv.slice(2);
const state = async (key) => { const m = JSON.parse(await readFile(path.join(config.resultsDir, `${key}.meta.json`), 'utf8').catch(() => '{}')); const s = await readFile(path.join(config.resultsDir, `${key}.srt`), 'utf8').catch(() => ''); return `${m.mode}, from ${m.zh}, words ${m.text ?? '-'}, ${parse(s).length} lines, timing ${m.timing ? `${m.timing.ruler} ${m.timing.ok ? 'ok' : 'off'} ${m.timing.share?.toFixed(2)}` : '-'}`; };
let n = 0;
for (const i of items) {
  if (n >= Number(most || 3)) break;
  if (ids.length && !ids.includes(i.video.imdbId)) continue;
  const key = jobKey(i.video, i.filename); let there = true;
  for (const e of ['.srt', '.meta.json']) await copyFile(path.join(real.results, key + e), path.join(config.resultsDir, key + e)).catch(() => { there = false; });
  if (!there) continue;
  const m = JSON.parse(await readFile(path.join(config.resultsDir, `${key}.meta.json`), 'utf8'));
  const label = `${i.video.imdbId}${i.video.season ? ` S${i.video.season}E${i.video.episode}` : ''}`;
  // Saved before v0.20: no timing noted. The live add-on would not read those; here they are tried as if it were.
  if (!m.timing) await writeFile(path.join(config.resultsDir, `${key}.meta.json`), JSON.stringify({ ...m, timing: { ruler: 'own', ok: true, share: 1, points: [] } }));
  n++;
  console.log(`${label} ${i.filename.slice(0, 50)}\n   before: ${await state(key)}`);
  const t = Date.now(); const lines = [];
  const log = (s) => { for (const l of String(s).split('\n')) if (/built-in text|Inside the video|builtin:|covers clearly|== Result|English reference|429|failed/i.test(l)) lines.push(l.replace(/https?:\S+/g, '[address]').trim().slice(0, 170)); };
  await ensure(i.video, i.filename, log, { videoHash: i.videoHash, videoSize: i.videoSize }, { prefetch: false });
  await new Promise((r) => setTimeout(r, 1000)); await textSettled();
  console.log(`   after:  ${await state(key)} (${((Date.now() - t) / 1000).toFixed(0)} s)`);
  for (const l of [...new Set(lines)].slice(0, 14)) console.log('      ' + l);
}
process.exit(0);
