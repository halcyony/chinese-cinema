// Runs inside the Subs container on a temporary copy of the app (cd /tmp/app21): one sheet of still frames from the copy
// played last, taken while a saved subtitle line is on screen, to compare burnt-in text with the subtitle.
//   node /tmp/frames.mjs tt0274839 [how many, 12]
// Needs ffmpeg-static in /tmp/ff. Writes /tmp/frames/sheet.jpg (3 across). Prints times and lines, never an address.
import { execFile } from 'node:child_process'; import { mkdir, readFile, rm } from 'node:fs/promises'; import http from 'node:http'; import path from 'node:path'; import { Readable } from 'node:stream'; import { promisify } from 'node:util';
const at = (f) => import(path.join(process.cwd(), 'src', f)); const run = promisify(execFile);
const { config } = await at('config.js'); const { loadSettings } = await at('settings.js'); const { listStreams } = await at('aiostreams.js'); const { jobKey } = await at('jobs.js'); const { parse } = await at('subtitle.js');
loadSettings(() => {}); const [id, n = '12'] = process.argv.slice(2); const ff = '/tmp/ff/node_modules/ffmpeg-static/ffmpeg';
const play = Object.values(JSON.parse(await readFile(path.join(config.logsDir, 'watch.json'), 'utf8')).items).filter((i) => i?.video?.imdbId === id && i.filename).sort((a, b) => b.playedAt - a.playedAt)[0];
const s = ((await listStreams(play.video, 20000)).streams || []).find((x) => [x.behaviorHints?.filename, x.streamData?.filename].includes(play.filename));
if (!s) { console.log('the copy is not in the list'); process.exit(1); }
// This ffmpeg cannot resolve names, so the bytes go through a server on this machine only.
let direct = s.url; let asked = 0; let failed = null;
const proxy = http.createServer(async (req, res) => {
  const stop = new AbortController(); res.on('close', () => stop.abort()); asked++;
  try {
    const r = await fetch(direct, { headers: { 'User-Agent': config.userAgent, ...(s.behaviorHints?.proxyHeaders?.request || {}), ...(req.headers.range ? { Range: req.headers.range } : {}) }, signal: stop.signal });
    if (!r.ok) failed = r.status; else direct = r.url || direct;
    const h = {}; for (const k of ['content-type', 'content-length', 'content-range', 'accept-ranges']) if (r.headers.get(k)) h[k] = r.headers.get(k);
    res.writeHead(r.status, h); Readable.fromWeb(r.body).on('error', () => res.destroy()).pipe(res);
  } catch { res.destroy(); }
});
await new Promise((r) => proxy.listen(0, '127.0.0.1', r)); const local = `http://127.0.0.1:${proxy.address().port}/v.mkv`;
const cues = parse(await readFile(path.join(config.resultsDir, `${jobKey(play.video, play.filename)}.srt`), 'utf8')).filter((c) => c.start > 5000);
await rm('/tmp/frames', { recursive: true, force: true }); await mkdir('/tmp/frames');
const info = await run(ff, ['-hide_banner', '-i', local], { timeout: 60000 }).catch((e) => e); console.log('video length', /Duration: ([\d:.]+)/.exec(info.stderr || '')?.[1] ?? 'unknown', '| subtitle ends', Math.round(cues.at(-1).end / 1000), 's');
for (let k = 0; k < Number(n); k++) {
  const c = cues[Math.floor(((k + 0.5) / Number(n)) * cues.length)]; const t = (c.start + c.end) / 2000;
  await run(ff, ['-v', 'quiet', '-ss', t.toFixed(2), '-i', local, '-frames:v', '1', '-vf', 'scale=480:270:force_original_aspect_ratio=decrease,pad=480:270:(ow-iw)/2:(oh-ih)/2', '-y', `/tmp/frames/${String(k).padStart(2, '0')}.png`], { timeout: 90000 }).catch(() => console.log('no frame', k));
  console.log(k + 1, Math.round(t), c.text.replace(/\n/g, ' / ').slice(0, 95));
}
await run(ff, ['-v', 'quiet', '-i', '/tmp/frames/%02d.png', '-vf', 'tile=3x4', '-frames:v', '1', '-q:v', '4', '-y', '/tmp/frames/sheet.jpg']).catch(() => console.log('no sheet'));
console.log(asked, 'requests', failed ? `refused with ${failed}` : ''); process.exit(0);
