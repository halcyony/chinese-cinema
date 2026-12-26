// Runs inside the Subs container. Checks the titles of data/no-source.txt again, 70 a night from 01:00 Singapore time.
// Result file: { key: "playable/errors" }, errors: a = altHUB, c = ComeTorz, o = other. Usage: node recheck.mjs out.json
import { readFileSync, writeFileSync, renameSync, existsSync } from 'fs';
const { config } = await import('/app/src/config.js'); const { loadSettings } = await import('/app/src/settings.js'); const { baseOf } = await import('/app/src/aiostreams.js');
loadSettings(() => {}); const base = baseOf(config.aiostreamsUrl); const wait = (s) => new Promise((r) => setTimeout(r, s * 1000));
const raw = 'https://raw.githubusercontent.com/halcyony/chinese-cinema/'; const out = process.argv[2] || '/tmp/again.json';
const ids = Object.fromEntries((await (await fetch(raw + 'df373e5/data/candidates.json')).json()).map((x) => x.split(':')));
const todo = (await (await fetch(raw + 'main/data/no-source.txt')).text()).split('\n').filter((l) => /^[mt]\d/.test(l)).map((l) => l.split(' ')[0]);
const done = existsSync(out) ? JSON.parse(readFileSync(out, 'utf8')) : {};
const night = () => { const d = new Date(Date.now() + 288e5); d.setUTCHours(1, 0, 0, 0); let t = +d - 288e5; if (t <= Date.now()) t += 864e5; return t; };
console.log('to do', todo.filter((k) => !done[k]).length); let n = 0; await wait((night() - Date.now()) / 1000);
for (const k of todo) {
  if (done[k] && done[k] !== 'x') continue; if (n && n % 70 === 0) await wait((night() - Date.now()) / 1000); n++; const show = k[0] === 't';
  try {
    const r = await fetch(`${base}/stream/${show ? 'series' : 'movie'}/${show ? encodeURIComponent(ids[k] + ':1:1') : ids[k]}.json`, { headers: { 'User-Agent': 'AIO-source-check (chinese-cinema)' }, signal: AbortSignal.timeout(90000) });
    if (!r.ok) throw 0; const s = (await r.json()).streams || []; const t = (v) => v.streamData?.type;
    const real = s.filter((v) => (v.url || v.nzbUrl || v.infoHash) && !['statistic', 'error', 'info', 'external', 'youtube'].includes(t(v)));
    done[k] = real.length + '/' + (s.filter((v) => t(v) === 'error').map((v) => (/altHUB/.test(JSON.stringify(v)) ? 'a' : /ComeTorz/.test(JSON.stringify(v)) ? 'c' : 'o')).sort().join('') || '-');
  } catch { done[k] = 'x'; }
  writeFileSync(out + '.tmp', JSON.stringify(done)); renameSync(out + '.tmp', out); await wait(120);
}
console.log('finished', Object.keys(done).length);
