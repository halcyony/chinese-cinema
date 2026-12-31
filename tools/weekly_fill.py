"""Adds new, well-rated titles to the My Picks lists, by fixed rules.

A list's own titles say what belongs in it: their keywords, genres, languages.
Every film or series that came out in the last 18 months and has settled, good
votes is compared with each list, and goes in only where it fits at least as
well as the middle of what is there. A wrong title hurts more than a missing
one, so the limits are low: 4 a list, 3 lists a title, 80 a run.

    TMDB_KEY=... python3 tools/weekly_fill.py [--dry]

The key is read from the environment and never printed. mypicks/weekly.json
says what the last run did."""
import collections, concurrent.futures, datetime, glob, json, math, os, sys, time
import urllib.error, urllib.parse, urllib.request

ROOT = os.environ.get('PICKS_ROOT') or os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'mypicks')
API = os.environ.get('TMDB_URL', 'https://api.themoviedb.org/3')
KEY = os.environ.get('TMDB_KEY', '').strip()
DRY = '--dry' in sys.argv
TODAY = datetime.date.fromisoformat(os.environ['PICKS_DAY']) if os.environ.get('PICKS_DAY') else (datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(hours=8)).date()
PER_LIST, PER_TITLE, PER_RUN, MAX_LIST, MIN_LIST = 4, 3, 80, 260, 12

SPEC_LANG = {  # a country list takes that country's titles only
    'thai': ({'th'}, {'TH'}), 'india': ({'hi', 'ta', 'te', 'ml', 'kn', 'bn', 'mr', 'pa'}, {'IN'}),
    'nordic': ({'sv', 'no', 'nb', 'da', 'fi', 'is'}, {'SE', 'NO', 'DK', 'FI', 'IS'}),
    'kfantasy': ({'ko'}, {'KR'}), 'kthriller': ({'ko'}, {'KR'}), 'kfilm': ({'ko'}, {'KR'}),
    'japan': ({'ja'}, {'JP'}), 'donghua': ({'zh', 'cn'}, {'CN', 'TW', 'HK'}), 'xianxia': ({'zh', 'cn'}, {'CN', 'TW', 'HK'}),
    'cultivation': ({'zh', 'cn'}, {'CN', 'TW', 'HK'}), 'cthriller': ({'zh', 'cn'}, {'CN', 'TW', 'HK'}), 'british': ({'en'}, {'GB'})}
SPEC_GENRE = {  # and a genre list only titles TMDB files under that genre
    'g-action': {28, 10759}, 'g-comedy': {35}, 'g-crime': {80}, 'g-drama': {18}, 'g-fantasy': {14, 10765}, 'g-horror': {27},
    'g-mystery': {9648}, 'g-romance': {10749}, 'g-scifi': {878, 10765}, 'g-thriller': {53}, 'g-war': {10752, 36}, 'g-doc': {99},
    'g-animation': {16}, 'nordic': {80, 9648}, 'kthriller': {80, 9648, 53}, 'cthriller': {80, 9648, 53}, 'kfantasy': {10765, 14, 878, 27},
    'g-horror-series': {9648, 10765}}  # TMDB has no horror genre for series; the words below decide
SPEC_WORD = {
    'g-superhero': ('superhero', 'super hero', 'super power', 'dc comics', 'marvel'),
    'g-horror-series': ('horror', 'ghost', 'vampire', 'zombie', 'demon', 'supernatural', 'witch', 'monster', 'haunted', 'slasher'),
    'medical': ('doctor', 'hospital', 'medic', 'surg', 'nurse'), 'space': ('space', 'alien', 'planet', 'astronaut', 'galaxy'),
    'time': ('time travel', 'time loop', 'time machine', 'time warp', 'parallel'), 'heist': ('heist', 'robber', 'thief', 'con man', 'con artist', 'theft'),
    'sports': ('sport', 'baseball', 'basketball', 'soccer', 'football', 'volleyball', 'boxing', 'swimming', 'racing', 'tennis', 'athlet'),
    'xianxia': ('wuxia', 'xianxia', 'cultivation', 'xuanhuan', 'martial arts', 'ancient china', 'immortal'),
    'cultivation': ('wuxia', 'xianxia', 'cultivation', 'xuanhuan', 'martial arts', 'immortal'),
    'revenge': ('revenge', 'vengeance', 'vigilante'), 'magic': ('magic', 'witch', 'wizard', 'sorcer', 'spell'),
    'isekai': ('isekai', 'another world', 'parallel world', 'reincarnat', 'transported')}
ANIMATED = {'shonen', 'powerup', 'isekai', 'cosyanime', 'darkanime', 'sports', 'animefilm', 'donghua', 'cultivation', 'g-animation'}
SKIP = ('tonight', 'd-', 'f-', 'era-', 'gems')  # one director, one franchise, one decade: closed lists
SHAPE = {'short-films': lambda x: 60 <= x['length'] <= 100, 'finished-series': lambda x: x['ended'],
         'binge-series': lambda x: x['ended'] and 0 < x['episodes'] <= 13, 'shortrun-series': lambda x: 0 < x['episodes'] <= 40,
         'g-mini-series': lambda x: x['kind'] == 'Miniseries'}
NOISE = {'duringcreditsstinger', 'aftercreditsstinger', 'based on novel or book', 'based on comic', 'sequel', 'remake', 'miniseries',
         'based on true story', 'woman director', 'anime', 'based on manga', 'reboot', 'prequel', 'spin off', 'live action remake'}
BAD = ('softcore', 'erotic', 'hentai', 'porn', 'ecchi', 'sexploitation', 'pink film')


def ask(path, **params):
    headers = {'Accept': 'application/json'}
    if len(KEY) > 60: headers['Authorization'] = f'Bearer {KEY}'
    else: params['api_key'] = KEY
    url = f'{API}{path}?{urllib.parse.urlencode(params)}'
    for attempt in range(5):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=headers), timeout=20) as answer:
                return json.load(answer)
        except urllib.error.HTTPError as error:
            if error.code == 404: return None
            if error.code in (401, 403): raise SystemExit('TMDB refuses the key') from None
        except (OSError, ValueError):
            pass
        time.sleep(2 ** attempt)
    raise RuntimeError(f'no answer for {path}')  # the address holds the key: only the path


def title(cid):
    """One film (m123) or series (s123) with what the rules need."""
    film = cid[0] == 'm'
    d = ask(f"/{'movie' if film else 'tv'}/{cid[1:]}", append_to_response='keywords,recommendations')
    if not d: return None
    words = d.get('keywords') or {}
    return {'name': d.get('title') or d.get('name') or '', 'date': d.get('release_date') or d.get('first_air_date') or '',
            'lang': d.get('original_language') or '', 'from': d.get('origin_country') or [c['iso_3166_1'] for c in d.get('production_countries') or []],
            'genres': {g['id'] for g in d.get('genres') or []}, 'words': {w['name'].lower() for w in words.get('keywords') or words.get('results') or []},
            'score': d.get('vote_average') or 0, 'votes': d.get('vote_count') or 0, 'poster': d.get('poster_path') or '',
            'length': d.get('runtime') or 0, 'episodes': d.get('number_of_episodes') or 0, 'ended': d.get('status') in ('Ended', 'Canceled'),
            'kind': d.get('type') or '', 'near': {cid[0] + str(r['id']) for r in (d.get('recommendations') or {}).get('results') or []}}


def many(ids):
    with concurrent.futures.ThreadPoolExecutor(12) as pool:
        return {c: t for c, t in zip(ids, pool.map(title, ids)) if t}


def good(kind, x):
    foreign = x['lang'] != 'en'
    if kind == 'm': return x['score'] >= 6.8 and x['votes'] >= (100 if foreign else 500)
    return x['score'] >= 7.4 and x['votes'] >= (30 if foreign else 120)


def newcomers():
    """Out long enough to be watchable at home and to have settled votes."""
    since = (TODAY - datetime.timedelta(days=548)).isoformat(); found = set()
    for kind, path, day, until in (('m', '/discover/movie', 'primary_release_date', 60), ('s', '/discover/tv', 'first_air_date', 21)):
        for lang, pages in [('', 15), *((l, 4) for l in ('ko', 'ja', 'zh', 'cn', 'th', 'hi', 'ta', 'te', 'ml', 'fr', 'es', 'de', 'it', 'sv', 'no', 'da', 'fi'))]:
            for page in range(1, pages + 1):
                params = {f'{day}.gte': since, f'{day}.lte': (TODAY - datetime.timedelta(days=until)).isoformat(), 'sort_by': 'vote_count.desc',
                          'vote_average.gte': 6.8, 'vote_count.gte': 25, 'include_adult': 'false', 'page': page}
                if lang: params['with_original_language'] = lang
                answer = ask(path, **params) or {}
                found |= {kind + str(r['id']) for r in answer.get('results') or [] if r.get('poster_path')}
                if page >= (answer.get('total_pages') or 0): break
    return found


def main():
    if not KEY: raise SystemExit('no TMDB_KEY')
    files = {os.path.basename(p)[:-5]: p for p in sorted(glob.glob(f'{ROOT}/addon/catalog/*/*.json'))}
    metas = {n: json.load(open(p, encoding='utf-8'))['metas'] for n, p in files.items() if not n.startswith(SKIP)}
    members = {n: [('m' if n.endswith('-films') else 's') + m['id'][5:] for m in ms if m['id'].startswith('tmdb:')] for n, ms in metas.items()}
    members = {n: ids for n, ids in members.items() if len(ids) >= MIN_LIST}
    known = set().union(*members.values())
    fresh = newcomers()
    T = many(sorted(known | fresh))
    print(len(members), 'lists,', len(known), 'titles in them,', len(fresh), 'newcomers')
    if len(set(T) & known) < .9 * len(known): raise SystemExit('too many titles without an answer; nothing changed')

    spread = collections.Counter(w for x in T.values() for w in x['words'])
    weight = {w: math.log(len(T) / n) for w, n in spread.items() if n >= 3 and w not in NOISE}
    vector = {}
    for c, x in T.items():
        v = {w: weight[w] for w in x['words'] if w in weight}; size = math.sqrt(sum(a * a for a in v.values())) or 1
        vector[c] = {w: a / size for w, a in v.items()}
    back = collections.defaultdict(set)
    for s, x in T.items():
        for c in x['near']: back[c].add(s)
    pool = [c for c in fresh if c in T and good(c[0], T[c]) and not any(b in w for w in T[c]['words'] for b in BAD)
            and T[c]['kind'] not in ('Talk Show', 'News', 'Reality') and not T[c]['genres'] & {10763, 10764, 10767}]

    offers = []
    for name, ids in members.items():
        base, kind = name.rsplit('-', 1)[0], 'm' if name.endswith('-films') else 's'
        have = [i for i in ids if i in T]; inside = set(ids); n = len(have)
        if n < MIN_LIST: continue
        names = {(m['name'].lower(), m['releaseInfo'][:4]) for m in metas[name]}
        profile = collections.Counter()
        for i in have: profile.update(vector[i])
        size = math.sqrt(sum(a * a for a in profile.values())) or 1
        genres = collections.Counter(g for i in have for g in T[i]['genres']); langs = collections.Counter(T[i]['lang'] for i in have)

        def fit(c):
            own = c in inside; x = T[c]
            words = sum(a * max(0, profile[w] - (a if own else 0)) for w, a in vector[c].items()) / size
            near = len(back[c] & inside) / math.sqrt(len(back[c]) + 4)
            kindred = sum(genres[g] - own for g in x['genres']) / (n * max(1, len(x['genres'])))
            return words + .45 * near + .25 * kindred, words
        own = [fit(i) for i in have]
        bar = sorted(a for a, _ in own)[int(.55 * n)]; words_bar = sorted(b for _, b in own)[int(.4 * n)]
        need = [g for g, v in genres.items() if v >= .9 * n]
        only = next((l for l, v in langs.items() if v >= .92 * n), None)
        for c in pool:
            x = T[c]
            if c[0] != kind or c in inside or (x['name'].lower(), x['date'][:4]) in names: continue
            if any(g not in x['genres'] for g in need) or (only and x['lang'] != only) or (not only and langs[x['lang']] < .02 * n): continue
            if any(genres[g] < .03 * n for g in x['genres']): continue
            if 16 in x['genres'] and base not in ANIMATED and genres[16] < .12 * n: continue
            if base in SPEC_LANG and not (x['lang'] in SPEC_LANG[base][0] and set(x['from']) & SPEC_LANG[base][1]): continue
            filed = SPEC_GENRE.get(name) or SPEC_GENRE.get(base)
            if filed and not x['genres'] & filed: continue
            must = SPEC_WORD.get(name) or SPEC_WORD.get(base)
            if must and not any(q in w for w in x['words'] for q in must): continue
            if name in SHAPE and not SHAPE[name](x): continue
            total, words = fit(c)
            if total >= bar and words >= words_bar: offers.append((total - bar, name, c))

    taken, per_title, added = collections.Counter(), collections.Counter(), []
    for margin, name, c in sorted(offers, reverse=True):
        if len(added) >= PER_RUN: break
        if taken[name] >= PER_LIST or per_title[c] >= PER_TITLE or len(metas[name]) + taken[name] >= MAX_LIST: continue
        taken[name] += 1; per_title[c] += 1; added.append((name, c))
    new = collections.defaultdict(list)
    for name, c in added:
        x = T[c]
        new[name].append({'id': f'tmdb:{c[1:]}', 'type': 'movie' if c[0] == 'm' else 'series', 'name': x['name'],
                          'poster': f"https://image.tmdb.org/t/p/w500{x['poster']}", 'posterShape': 'poster', 'releaseInfo': f"{x['date'][:4]} · ★ {x['score']:.1f}"})
    for name, items in sorted(new.items()): print(f'{name:22}', ' | '.join(i['name'] for i in items))
    print(len(added), 'added to', len(new), 'lists')
    if DRY: return
    for name, items in new.items():
        with open(files[name], 'w', encoding='utf-8') as f:
            json.dump({'metas': items + metas[name]}, f, ensure_ascii=False, separators=(',', ':'))
    with open(f'{ROOT}/weekly.json', 'w', encoding='utf-8') as f:
        json.dump({'day': TODAY.isoformat(), 'added': [{'list': n, 'id': c, 'name': T[c]['name'], 'date': T[c]['date']} for n, c in added]}, f, ensure_ascii=False, indent=1)


main()
