# Handover

**What it is:** a Nuvio collection of Chinese-language films and dramas, 7 rows and 54 tiles, and a second collection in `mypicks/`. Published with GitHub Pages from `main`.

## What is where
- `data/picks.txt`: the hand-picked lists. `data/youtube.json`: shows that official channels offer in full. `data/scores.json`: the text after the year under a poster.
- `data/build.py` builds `addon/` and `collections.json`. The other files in `data/` are its input or the output of the checks in `tools/`.
- Three tiles (new-movies, new-dramas, top-movies) are TMDB queries that Nuvio runs itself.
- `lang-sgmy` and `lang-cantonese` keep their old list id for films, so an older import still works.
- Nuvio takes the year from the front of a poster text. A show with missing episodes keeps the real episode numbers (fourth value of an episode in `youtube.json`).
- The workflow `Check YouTube episodes` runs `tools/check-episodes.mjs` every Sunday and writes `data/episode-check.json`.

## Change something
1. Edit `data/picks.txt` (tile id, `m` or `s`, TMDB ids in order) and, for new titles, `data/dbx.json` (title, year, poster).
2. In `data/`, point `OUT` in `build.py` to a scratch folder and run `python3 build.py https://halcyony.github.io/chinese-cinema`. Copy `addon/` and `collections.json` to the repo root.
3. Changes to a list go live by themselves. Changes to rows or tiles need `collections.json` imported again in Nuvio, which replaces the collections in that profile.
4. New art: `art/lib.mjs` is the shared drawing kit. One file per tile in `art/tiles/`.

## Rules
- Original art only: no stills, faces, posters or logos.
- Suitable for a general audience: no erotic, torture or gore titles.
- Never put private server addresses or add-on links in this repo.
- YouTube shows: only full official uploads, and only videos with Chinese in the picture.
- This add-on must stay below the main details add-on in Nuvio's add-on list: Nuvio uses the first one that offers details for some screens.

## Daily picks (since 26 Dec 2026)
`tools/daily.mjs` chooses the titles of 今日推荐 (`today-film`, `today-tv`) and of Tonight in My Picks (`tonight-films`, `tonight-series`) from the published lists, by fixed rules and the date. The workflow "Daily picks" runs it at 04:17 Singapore time and commits the four lists and `data/daily.json` (when each title was last shown; none returns within 60 days). Builds keep the lists that are there. A list named `hesui` (贺岁片), once it exists, is used around Chinese New Year. By hand: `node tools/daily.mjs [date]`, or run the workflow.
