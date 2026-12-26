// Weekly check: is every YouTube episode in the add-on still there?
//
//   node tools/check-episodes.mjs            writes data/episode-check.json
//   node tools/check-episodes.mjs --dry      prints the summary, writes nothing
//
// Asks YouTube's public "oembed" address about each video. No key, no sign-in.
//   200        still there
//   400 / 404  removed
//   401 / 403  private, or the owner switched embedding off. The first run
//              remembers the ones that were already like this (`embedOff`);
//              a video that becomes like this later counts as lost.
// A video only counts as lost after a second look a little later.
// If too many answers are missing, the old result is kept and `problem` says so,
// because that means YouTube refused the check, not that the episodes are gone.
//
// The first, middle and last episode of each show get a second question, to YouTube's "player" address:
//   locked for paying channel members, or not available in Singapore = also lost.
//   (It refuses to play anything for a server, but it still says these two things.)
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const DRY = process.argv.includes('--dry');
const OEMBED = process.env.OEMBED_URL || 'https://www.youtube.com/oembed';
const PLAYER = process.env.PLAYER_URL || 'https://www.youtube.com/youtubei/v1/player?prettyPrint=false';
const COUNTRY = 'SG';
const WAIT = Number(process.env.CHECK_WAIT_MS ?? 20000);
const AT_ONCE = 4;
const OUT = process.env.CHECK_OUT || 'data/episode-check.json';
const SRC = process.env.CHECK_SRC || 'data/youtube.json';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const episodes = [];
for (const show of JSON.parse(readFileSync(SRC, 'utf8'))) {
  for (const [season, list] of Object.entries(show.seasons)) {
    list.forEach(([id, , , n], i) =>
      episodes.push({ id, show: show.id, name: show.name, channel: show.channel, season: Number(season), episode: n ?? i + 1 })
    );
  }
}
const before = existsSync(OUT) ? JSON.parse(readFileSync(OUT, 'utf8')) : null;
const knownEmbedOff = new Set(before?.embedOff ?? []);

async function ask(id) {
  const url = `${OEMBED}?format=json&url=${encodeURIComponent('https://www.youtube.com/watch?v=' + id)}`;
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const r = await fetch(url, { signal: AbortSignal.timeout(15000) });
      await r.arrayBuffer();
      if ([200, 400, 401, 403, 404].includes(r.status)) return r.status;
    } catch {}
    await sleep(Math.min(WAIT, 2000 * 2 ** attempt));
  }
  return 0; // no usable answer
}

// '' = no lock found, 'members' or 'country' = locked, null = no usable answer
async function askLock(id) {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const r = await fetch(PLAYER, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ context: { client: { clientName: 'WEB', clientVersion: '2.20261201.00.00', hl: 'en', gl: COUNTRY } }, videoId: id }),
        signal: AbortSignal.timeout(15000),
      });
      const d = await r.json();
      if (r.ok && d.playabilityStatus) {
        if (/members/i.test(d.playabilityStatus.reason ?? '')) return 'members';
        const countries = d.microformat?.playerMicroformatRenderer?.availableCountries;
        return countries && !countries.includes(COUNTRY) ? 'country' : '';
      }
    } catch {}
    await sleep(Math.min(WAIT, 2000 * 2 ** attempt));
  }
  return null;
}

async function askAll(ids, how = ask) {
  const answers = new Map();
  const queue = [...ids];
  await Promise.all(
    Array.from({ length: AT_ONCE }, async () => {
      while (queue.length) {
        const id = queue.shift();
        answers.set(id, await how(id));
      }
    })
  );
  return answers;
}

const ids = [...new Set(episodes.map((e) => e.id))];
const first = await askAll(ids);
const suspects = ids.filter((id) => first.get(id) !== 200);
if (suspects.length) await sleep(WAIT);
const second = suspects.length ? await askAll(suspects) : new Map();
const answer = (id) => (first.get(id) === 200 ? 200 : second.get(id));

// Locks: the first, middle and last episode of every show, because YouTube slows down after a
// few hundred of these questions. One locked episode = ask about the whole show.
const present = new Set(ids.filter((id) => [200, 401, 403].includes(answer(id))));
const byId = new Map();
for (const e of episodes) if (present.has(e.id)) byId.set(e.show, [...(byId.get(e.show) ?? []), e.id]);
const samples = [...byId.values()].flatMap((l) => [...new Set([l[0], l[l.length >> 1], l[l.length - 1]])]);
const lock = await askAll(samples, askLock);
const lockUnknown = samples.filter((id) => lock.get(id) === null).length;
const more = [...byId.values()].filter((l) => l.some((id) => lock.get(id))).flat().filter((id) => !lock.has(id));
for (const [id, a] of await askAll(more, askLock)) lock.set(id, a);
const locked = [...lock.keys()].filter((id) => lock.get(id));

const today = new Date(Date.now() + 8 * 3600e3).toISOString().slice(0, 10); // Singapore date
const noAnswer = ids.filter((id) => answer(id) === 0);
const closed = ids.filter((id) => [401, 403].includes(answer(id)));
const removed = ids.filter((id) => [400, 404].includes(answer(id)));

let result;
const tooMany = (n) => n > Math.max(20, ids.length * 0.1);
// On the first run many closed videos can be normal, later a jump means trouble.
const newlyClosed = before?.checked ? closed.filter((id) => !knownEmbedOff.has(id)) : [];
const fine = ids.filter((id) => answer(id) === 200).length;
if (fine < ids.length / 2 || tooMany(noAnswer.length) || tooMany(newlyClosed.length) || tooMany(removed.length) || lockUnknown > samples.length * 0.2 + 2) {
  result = {
    ...(before ?? { embedOff: [], lost: [] }),
    tried: today,
    problem: `YouTube probably refused the check: ${fine} fine, ${noAnswer.length} without an answer, ${newlyClosed.length} newly closed, ${removed.length} removed, ${lockUnknown} of ${samples.length} without an answer about locks, of ${ids.length}`,
  };
} else {
  const lostIds = new Set([...removed, ...newlyClosed, ...locked]);
  const since = new Map((before?.lost ?? []).map((l) => [l.id, l.since]));
  result = {
    checked: today,
    tried: today,
    problem: null,
    episodes: episodes.length,
    noAnswer: noAnswer.length,
    embedOff: closed.filter((id) => !lostIds.has(id)),
    lost: episodes
      .filter((e) => lostIds.has(e.id))
      .map((e) => ({ ...e, why: removed.includes(e.id) ? 'removed' : { members: 'members only', country: 'blocked in Singapore' }[lock.get(e.id)] ?? 'private or closed', since: since.get(e.id) ?? today })),
  };
}

const byShow = {};
for (const l of result.lost) (byShow[`${l.name} (${l.channel})`] ??= []).push(`S${l.season}E${l.episode}`);
console.log(`${ids.length} videos: ${fine} fine, ${closed.length} closed, ${removed.length} removed, ${noAnswer.length} no answer; locks: ${locked.length} found, ${lockUnknown} unknown`);
if (result.problem) console.log('PROBLEM', result.problem);
for (const [show, list] of Object.entries(byShow)) console.log(`LOST ${show}: ${list.length} (${list.slice(0, 12).join(' ')}) ${[...new Set(result.lost.filter((l) => show.startsWith(l.name + ' (')).map((l) => l.why))].join(', ')}`);
if (!DRY) writeFileSync(OUT, JSON.stringify(result, null, 1) + '\n');
if (result.problem) process.exitCode = 1;
