// Chooses today's titles for 今日推荐 (parents) and Tonight (My Picks) from the
// published lists and writes them as four small lists. No network, no keys.
//   node tools/daily.mjs [YYYY-MM-DD]    (default: today in Singapore)
// The same day always gives the same titles. data/daily.json remembers when a
// title was last shown, so that none comes back within REST days.
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const ROOT = process.env.DAILY_ROOT || fileURLToPath(new URL('..', import.meta.url));
const REST = 60;
const STATE = `${ROOT}/data/daily.json`;

const day = process.argv[2] || new Date(Date.now() + 8 * 3600e3).toISOString().slice(0, 10);
if (!/^\d{4}-\d\d-\d\d$/.test(day)) throw new Error(`not a date: ${day}`);
const number = Date.parse(day) / 864e5; // days since 1970
const weekday = new Date(day).getUTCDay(); // 0 is Sunday
const weekend = [0, 5, 6].includes(weekday);
const between = (from, to) => (from <= to ? day.slice(5) >= from && day.slice(5) <= to : day.slice(5) >= from || day.slice(5) <= to);

// Two weeks before to a week after each Chinese New Year.
const NEW_YEAR = ['2027-02-06', '2028-01-26', '2029-02-13', '2030-02-03'];
const newYear = NEW_YEAR.some((d) => number >= Date.parse(d) / 864e5 - 14 && number <= Date.parse(d) / 864e5 + 7);

// A random number from 0 to 1 that depends only on the day and the text.
function chance(text) {
  let h = 2166136261;
  for (const c of `${day} ${text}`) h = Math.imul(h ^ c.codePointAt(0), 16777619);
  h = Math.imul(h ^ (h >>> 15), 2246822507);
  h = Math.imul(h ^ (h >>> 13), 3266489909);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
const shuffle = (list, salt) => [...list].sort((a, b) => chance(`${salt} ${a}`) - chance(`${salt} ${b}`));

const FILMS = 'movie';
const SHOWS = 'series';

// One slot is a list of choices, tried in order until one has a title left.
// A choice is one list id or several that count as one pool.
const STARS = ['star-chenglong', 'star-zhourunfa', 'star-zhouxingchi', 'star-dilong', 'star-wangyu', 'star-hongjinbao'];
function parents() {
  const stars = shuffle(STARS, 'stars');
  const festive = newYear ? [['hesui'], ['hesui']] : [];
  const films = [
    ...festive.map((f) => [f, ['family', 'hk-comedy']]),
    [stars[0]],
    [stars[1]],
    [['shaw-comedy', 'hk-kungfucomedy', 'star-xuguanwen']],
    [['shaw-wuxia', 'shaw-kungfu', 'zhangche', 'chuyuan', 'liujialiang', 'hujinquan']],
    [['myth-movies', 'ghosts', 'huangmei', 'tv-judge-film']],
    [['top-movies', 'hk-golden', 'hk-cops', 'lang-hokkien-film', 'lang-mandarin']],
  ].slice(0, 6);
  const shows = [
    // 24 judge dramas: every third day, so they last.
    number % 3 === 0 ? ['tv-judge-tv', 'tv-history'] : [['tv-crime', 'tv-history']],
    [['tv-myth', 'tv-jinyong', 'tv-palace']],
    ['tv-korean'],
    [['tv-hk', 'tv-singapore', 'tv-taiwan', 'lang-hokkien-tv', 'top-dramas', 'tv-modern']],
  ];
  return { films, shows };
}

const GENRES = ['g-action', 'g-animation', 'g-comedy', 'g-crime', 'g-drama', 'g-fantasy', 'g-horror', 'g-mystery', 'g-romance', 'g-scifi', 'g-superhero', 'g-thriller', 'g-war'];
const f = (ids) => [].concat(ids).map((t) => `${t}-films`);
const s = (ids) => [].concat(ids).map((t) => `${t}-series`);
function mine() {
  const genre = shuffle(GENRES, 'genre');
  const halloween = between('10-24', '10-31');
  const films = [
    weekend ? f(['empires', 'thrones', 'space', 'survival', 'g-war']) : f('short'),
    weekend ? f(['heist', 'edge', 'revenge']) : f(['short', 'cosy', 'feelgood']),
    halloween ? f(['g-horror', 'occult']) : f(['mindbend', 'twist', 'clever', 'time', 'futures', 'magic']),
    f(['europe', 'nordic', 'india', 'japan', 'thai', 'kfilm', 'kthriller', 'animefilm']),
    f('gems'),
    f(genre[0]),
  ].map((pool, i) => [pool, f(genre[i + 1])]);
  const shows = [
    weekend ? s(['binge', 'shortrun', 'g-mini']) : s(['secondscreen', 'cosy', 'feelgood']),
    s(['wits', 'mindbend', 'magic', 'space', 'time', 'thrones', 'detectives', 'medical']),
    s(['isekai', 'cultivation', 'shonen', 'powerup', 'cosyanime', 'darkanime', 'donghua']),
    s(['british', 'europe', 'nordic', 'japan', 'kfantasy', 'kthriller', 'xianxia', 'gems', 'finished']),
  ].map((pool) => [pool, s('gems')]);
  return { films, shows };
}

const playable = (m) => !m.poster?.includes('/grey/');
function readLists(dir) {
  const lists = new Map(); // "movie/short-films" -> titles
  for (const type of [FILMS, SHOWS]) {
    for (const file of readdirSync(`${dir}/${type}`)) {
      if (/^(today|tonight)/.test(file) || !file.endsWith('.json')) continue;
      lists.set(`${type}/${file.slice(0, -5)}`, JSON.parse(readFileSync(`${dir}/${type}/${file}`, 'utf8')).metas.filter(playable));
    }
  }
  return lists;
}

// `shown`: title -> the day number it was last shown. Changed here.
function choose(type, slots, lists, shown) {
  const out = [];
  const taken = new Set();
  const rested = (m) => !(number - (shown[`${type} ${m.id}`] ?? -Infinity) < REST && shown[`${type} ${m.id}`] !== number);
  for (const [i, choices] of slots.entries()) {
    let found = null;
    let oldest = null; // when every title was shown lately: the one longest ago
    for (const choice of choices) {
      const ids = shuffle([].concat(choice), `${type} ${i}`);
      for (const id of ids) {
        const free = (lists.get(`${type}/${id}`) || []).filter((m) => !taken.has(m.id) && !taken.has(m.name));
        const ready = free.filter(rested);
        if (ready.length) found = ready[Math.floor(chance(`${type} ${i} ${id}`) * ready.length)];
        if (found) break;
        for (const m of free) if (!oldest || shown[`${type} ${m.id}`] < shown[`${type} ${oldest.id}`]) oldest = m;
      }
      if (found) break;
    }
    const m = found || oldest;
    if (!m) continue;
    taken.add(m.id).add(m.name);
    shown[`${type} ${m.id}`] = number;
    out.push(m);
  }
  return out;
}

const state = existsSync(STATE) ? JSON.parse(readFileSync(STATE, 'utf8')) : {};
const report = [];
for (const [who, base, make, films, shows] of [
  ['parents', `${ROOT}/addon/catalog`, parents, 'today-film', 'today-tv'],
  ['mine', `${ROOT}/mypicks/addon/catalog`, mine, 'tonight-films', 'tonight-series'],
]) {
  const lists = readLists(base);
  const shown = (state[who] ||= {});
  // A second run on the same day starts from the same point.
  const again = new Set(Object.keys(shown).filter((k) => shown[k] === number));
  for (const k of again) delete shown[k];
  for (const k of Object.keys(shown)) if (number - shown[k] > 400) delete shown[k];
  const slots = make();
  for (const [type, id, list] of [[FILMS, films, slots.films], [SHOWS, shows, slots.shows]]) {
    const metas = choose(type, list, lists, shown);
    if (metas.length < list.length) throw new Error(`${who} ${type}: only ${metas.length} of ${list.length}`);
    writeFileSync(`${base}/${type}/${id}.json`, JSON.stringify({ metas }));
    report.push(`${who} ${type}: ${metas.map((m) => `${m.name} ${m.releaseInfo?.slice(0, 4) ?? ''}`).join(' | ')}`);
  }
}
state.day = day;
writeFileSync(STATE, `${JSON.stringify(state)}\n`);
console.log(`${day}${weekend ? ' (weekend)' : ''}\n${report.join('\n')}`);
