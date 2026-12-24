// Which titles in the collection can be played? Runs inside the Subs container.
// Uses the AIOStreams link saved in its settings. Never prints or saves the link, stream addresses or error text.
//   AM=<AIOMetadata base address> node check-sources.mjs <results.json> [seconds between searches] [films] [tmdb ids to try only]
import { readFileSync, writeFileSync, renameSync } from 'fs';
const [out, gap = '25', films = '100', only = ''] = process.argv.slice(2);
const { config } = await import('/app/src/config.js');
const { loadSettings } = await import('/app/src/settings.js');
const { baseOf } = await import('/app/src/aiostreams.js');
loadSettings(() => {});
const base = baseOf(config.aiostreamsUrl), am = String(process.env.AM || '').replace(/\/$/, '');
if (!base || !am || !out) { console.log('not set up'); process.exit(1); }
const SITE = 'https://halcyony.github.io/chinese-cinema/addon';
const get = async (u, ms = 60000) => { const r = await fetch(u, { headers: { 'User-Agent': 'AIO-source-check (chinese-cinema)', Accept: 'application/json' }, signal: AbortSignal.timeout(ms) }); if (!r.ok) throw new Error('http'); return r.json(); };
const wait = (s) => new Promise((r) => setTimeout(r, s * 1000));
let done = {}; try { done = JSON.parse(readFileSync(out, 'utf8')).done || {}; } catch {}
const save = (state) => { writeFileSync(out + '.tmp', JSON.stringify({ state, at: new Date().toISOString(), done })); renameSync(out + '.tmp', out); };

const mf = await get(SITE + '/manifest.json'), all = new Map();
for (const c of mf.catalogs) for (const m of (await get(`${SITE}/catalog/${c.type}/${c.id}.json`)).metas) { const k = c.type + ' ' + m.id; if (m.id.startsWith('tmdb:') && !all.has(k)) all.set(k, { type: c.type, id: m.id, name: m.name, year: m.releaseInfo }); }
const series = [...all.values()].filter((x) => x.type === 'series'), movies = [...all.values()].filter((x) => x.type === 'movie');
// a fixed pseudo-random order, so a restart picks the same films
let seed = 20261224; const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
const pick = movies.map((x) => [rnd(), x]).sort((a, b) => a[0] - b[0]).slice(0, Number(films)).map((x) => x[1]);
// films in between the series: they nearly always have usenet copies, so a run of empty ones means a search limit
let list = []; { const a = [...series], b = [...pick], n = Math.max(1, Math.floor(a.length / Math.max(1, b.length))); while (a.length || b.length) { list.push(...a.splice(0, n)); if (b.length) list.push(b.shift()); } }
if (only) { const s = new Set(only.split(',')); list = [...all.values()].filter((x) => s.has(x.id.replace('tmdb:', ''))); }

let bad = 0, dry = 0;
for (const x of list) {
  const key = x.type[0] + x.id.replace('tmdb:', ''); if (done[key] && !done[key].err) continue;
  const r = { n: x.name, y: x.year };
  try {
    // the same id Nuvio would ask with
    const meta = (await get(`${am}/meta/${x.type}/${encodeURIComponent(x.id)}.json`)).meta || {};
    let vid = meta.imdb_id || meta._imdbId || meta.id || x.id;
    if (x.type === 'series') { const v = (meta.videos || []).filter((v) => v.season >= 1).sort((a, b) => a.season - b.season || a.episode - b.episode)[0]; r.eps = (meta.videos || []).filter((v) => v.season >= 1).length; if (!v) throw new Error('noeps'); vid = v.id; }
    r.imdb = /^tt\d+/.test(String(vid));
    const s = (await get(`${base}/stream/${x.type}/${encodeURIComponent(vid)}.json`, 90000)).streams || [];
    const real = s.filter((v) => (v.url || v.nzbUrl || v.infoHash) && !['statistic', 'error', 'info', 'external', 'youtube'].includes(v.streamData?.type));
    r.c = real.length; r.t = {}; for (const v of real) { const t = v.streamData?.type || 'other'; r.t[t] = (r.t[t] || 0) + 1; }
    r.e = s.filter((v) => v.streamData?.type === 'error').length; bad = 0; if (x.type === 'movie') dry = r.t.usenet ? 0 : dry + 1;
  } catch (e) { r.err = e.message === 'noeps' ? 'no episodes listed' : e.name === 'TimeoutError' ? 'timed out' : 'failed'; if (r.err !== 'no episodes listed') bad++; }
  done[key] = r; save('running');
  if (only) console.log(key, r.n, JSON.stringify({ c: r.c, t: r.t, e: r.e, imdb: r.imdb, eps: r.eps, err: r.err }));
  if (bad >= 8) { save('stopped: too many failures'); process.exit(2); }
  if (dry >= 15) { save('stopped: 15 films in a row without usenet results'); process.exit(3); }
  await wait(Number(gap));
}
save('finished'); console.log('finished', Object.keys(done).length);
