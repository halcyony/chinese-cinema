// Runs inside the Subs container. Counts playable results per title through the owner's own AIOStreams link.
// Prints only counts. Never the link, stream addresses or error text.
import { readFileSync, writeFileSync, renameSync } from 'fs';
const [listUrl, out, gap = '15'] = process.argv.slice(2);
const { config } = await import('/app/src/config.js'); const { loadSettings } = await import('/app/src/settings.js'); const { baseOf } = await import('/app/src/aiostreams.js');
loadSettings(() => {}); const base = baseOf(config.aiostreamsUrl); if (!base) { console.log('not set up'); process.exit(1); }
const wait = (s) => new Promise((r) => setTimeout(r, s * 1000));
const list = await (await fetch(listUrl)).json();
let done = {}; try { done = JSON.parse(readFileSync(out, 'utf8')); } catch {}
const save = () => { writeFileSync(out + '.tmp', JSON.stringify(done)); renameSync(out + '.tmp', out); };
let bad = 0, n = 0;
for (const x of list) {
  n++; const [key, id] = x.split(':'); if (done[key] && done[key] !== 'x') continue; const show = key[0] === 't';
  try {
    const r = await fetch(`${base}/stream/${show ? 'series' : 'movie'}/${show ? encodeURIComponent(id + ':1:1') : id}.json`, { headers: { 'User-Agent': 'AIO-source-check (chinese-cinema)', Accept: 'application/json' }, signal: AbortSignal.timeout(90000) });
    if (!r.ok) throw 0; const s = (await r.json()).streams || [];
    const real = s.filter((v) => (v.url || v.nzbUrl || v.infoHash) && !['statistic', 'error', 'info', 'external', 'youtube'].includes(v.streamData?.type));
    const u = real.filter((v) => v.streamData?.type === 'usenet').length; done[key] = `${u}/${real.length - u}/${s.filter((v) => v.streamData?.type === 'error').length}`; bad = 0;
  } catch { done[key] = 'x'; bad++; }
  save(); if (n % 25 === 0) console.log(n, 'of', list.length);
  if (bad >= 10) { console.log('stopped: too many failures at', n); process.exit(2); }
  await wait(Number(gap));
}
console.log('finished', Object.keys(done).length);
