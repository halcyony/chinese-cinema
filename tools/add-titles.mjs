// Adds the titles in mypicks/queue.tsv to My Picks, at the top of their lists.
// One line each: list <tab> IMDb id <tab> title <tab> year. "#" starts a note.
// The details come from Cinemeta (open, no key). A line that does not check out
// is left out and named in mypicks/added.json; the others still go in.
// Usage: node tools/add-titles.mjs [YYYY-MM-DD]
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = process.env.PICKS_ROOT || path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'mypicks');
const SOURCE = process.env.CINEMETA_URL || 'https://v3-cinemeta.strem.io';
const MAX_RUN = 60; // titles a run
const MAX_LIST = 260; // titles a list
const day = process.argv[2] || new Date(Date.now() + 8 * 3600e3).toISOString().slice(0, 10);

const plain = (s) => String(s || '').normalize('NFKD').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');
const queueFile = path.join(ROOT, 'queue.tsv');
const logFile = path.join(ROOT, 'added.json');
const lines = readFileSync(queueFile, 'utf8').split('\n');
const wanted = lines.map((l) => l.replace(/\r$/, '')).filter((l) => l.trim() && !l.startsWith('#'));
if (!wanted.length) { console.log('nothing in the queue'); process.exit(0); }

const lists = new Map();
function load(id) {
  if (!/^[a-z0-9-]+-(films|series)$/.test(id) || id.startsWith('tonight')) return null;
  if (!lists.has(id)) {
    const type = id.endsWith('-films') ? 'movie' : 'series';
    const file = path.join(ROOT, 'addon', 'catalog', type, `${id}.json`);
    lists.set(id, existsSync(file) ? { type, file, metas: JSON.parse(readFileSync(file, 'utf8')).metas, fresh: [] } : null);
  }
  return lists.get(id);
}

async function details(type, imdb) {
  for (let i = 1; ; i++) {
    try {
      const res = await fetch(`${SOURCE}/meta/${type}/${imdb}.json`, { signal: AbortSignal.timeout(20000) });
      if (!res.ok) throw new Error(`answer ${res.status}`);
      return (await res.json()).meta;
    } catch (e) {
      if (i === 3) throw new Error(`details not available (${e.message})`);
      await new Promise((r) => setTimeout(r, 1000 * i));
    }
  }
}

const added = [];
const left = [];
for (const [n, line] of wanted.entries()) {
  const [id, imdb, title, year] = line.split('\t').map((s) => (s || '').trim());
  try {
    if (n >= MAX_RUN) throw new Error(`more than ${MAX_RUN} in one run`);
    const list = load(id);
    if (!list) throw new Error('no such list');
    if (!/^tt\d{7,10}$/.test(imdb) || !title || !/^\d{4}$/.test(year)) throw new Error('the line is not complete');
    const m = await details(list.type, imdb);
    if (!m?.name || (m.type && m.type !== list.type)) throw new Error('not found as this kind of title');
    const tmdb = Number(m.moviedb_id);
    if (!Number.isInteger(tmdb) || tmdb <= 0) throw new Error('no TMDB number yet');
    const from = Number(String(m.releaseInfo || m.year || '').slice(0, 4));
    if (!from || Math.abs(from - Number(year)) > 1) throw new Error(`the year is ${from || 'unknown'}, not ${year}`);
    const [a, b] = [plain(m.name), plain(title)];
    if (!a || !b || (!a.includes(b) && !b.includes(a))) throw new Error(`that id is "${m.name}"`);
    if (list.metas.some((x) => x.id === `tmdb:${tmdb}`) || list.fresh.some((x) => x.id === `tmdb:${tmdb}`)) throw new Error('already in the list');
    if (list.metas.length + list.fresh.length >= MAX_LIST) throw new Error('the list is full');
    const score = Number(m.imdbRating);
    const meta = {
      id: `tmdb:${tmdb}`, type: list.type, name: m.name,
      poster: `https://images.metahub.space/poster/medium/${imdb}/img`, posterShape: 'poster',
      releaseInfo: score > 0 ? `${from} · ★ ${score.toFixed(1)}` : String(from),
    };
    list.fresh.push(meta);
    added.push({ day, list: id, meta });
  } catch (e) {
    left.push({ list: id, imdb, title, why: e.message });
  }
}

for (const l of lists.values()) if (l?.fresh.length) writeFileSync(l.file, JSON.stringify({ metas: [...l.fresh, ...l.metas] }));
const log = existsSync(logFile) ? JSON.parse(readFileSync(logFile, 'utf8')) : { added: [] };
writeFileSync(logFile, `${JSON.stringify({ last: { day, added: added.length, left }, added: [...log.added, ...added] }, null, 1)}\n`);
writeFileSync(queueFile, `${lines.filter((l) => l.startsWith('#')).join('\n')}\n`);
for (const x of added) console.log(`added  ${x.list}  ${x.meta.name} (${x.meta.releaseInfo})`);
for (const x of left) console.log(`left   ${x.list}  ${x.title || x.imdb}: ${x.why}`);
