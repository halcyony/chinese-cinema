// Runs inside the Subs container on a temporary copy of the next version: for plays whose copy is not found in
// the AIOStreams list, the played name and size beside the listed ones. File names and sizes only, no address.
//   cd /tmp/app20 && node /tmp/not-listed.mjs tt0104147 tt0059079 ...
import { readFile } from 'node:fs/promises';
import path from 'node:path';
const at = (f) => import(path.join(process.cwd(), 'src', f));
const { config } = await at('config.js'); const { loadSettings } = await at('settings.js'); const { listStreams } = await at('aiostreams.js');
loadSettings(() => {});
const items = Object.values(JSON.parse(await readFile(path.join(config.logsDir, 'watch.json'), 'utf8')).items || {});
for (const id of process.argv.slice(2)) {
  const plays = items.filter((i) => i?.video?.imdbId === id && i.filename); if (!plays.length) continue;
  for (const p of plays) console.log(`${id} PLAYED ${p.filename.slice(0, 90)} | ${p.videoSize ?? '-'} | ${new Date(p.playedAt).toISOString().slice(5, 16)}`);
  const l = await listStreams(plays[0].video, 20000);
  for (const s of (l.streams || []).slice(0, 7)) console.log(`   listed ${String(s.behaviorHints?.filename ?? s.streamData?.filename ?? '(none)').slice(0, 80)} | ${s.behaviorHints?.videoSize ?? s.streamData?.size ?? '-'} | ${s.streamData?.type ?? '-'} ${s.streamData?.service?.id ?? ''} ${s.streamData?.addon ?? ''}`.replace(/https?:\S+/g, '[address]'));
}
process.exit(0);
