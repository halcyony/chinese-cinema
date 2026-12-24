# Handover

**What it is:** a Nuvio collection of Chinese-language films and dramas. 7 rows, 52 tiles. Published with GitHub Pages from `main`.

## State (24 Dec 2026)
- Live: 51 hand-picked lists (`data/picks.txt`), 762 films and 163 series. Three tiles (new-movies, new-dramas, top-movies) are TMDB queries that Nuvio runs itself, in its own TMDB language.
- Checked in Nuvio Desktop: import, tiles, posters, titles.
- Source check of 24 Dec 2026 (episode 1 of every drama, tried twice when empty; 120 random films): 157 of 315 dramas (YouTube not counted) and 112 of 120 films had at least one result. Results per title: `data/sources.json`. The 152 dramas taken off: `data/dropped.txt` (put an id back in `picks.txt` to restore it).
- Dramas are ordered with playable ones first. Six Judge Bao and Judge Dee series have no source but stay on `tv-judge`, because the owner may add his own copies.
- One indexer (100 requests a day) ran out during the check, so a few dropped titles may have a source there. Films had usenet copies about as often without it.

- YouTube shows (`data/youtube.json`): dramas a channel offers in full on YouTube get their own id (`huayu-...`), a details page and one play file per episode. Nuvio plays them itself (YouTube ids are supported from TV app 1.1.0); a second source opens the YouTube app. First show: 包青天 (1993), 236 episodes in 41 cases, from 华视戏剧频道. Tested in Nuvio Desktop on 24 Dec 2026: plays at 1080p, subtitles are in the picture, skipping, resume and next episode work. Not yet tried on the TV.

## Change something
1. Edit `data/picks.txt` (tile id, `m` or `s`, TMDB ids in order) and, for new titles, `data/dbx.json` (title, year, poster).
2. In `data/`, point `OUT` in `build.py` to a scratch folder and run `python3 build.py https://halcyony.github.io/chinese-cinema`. Copy `addon/` and `collections.json` to the repo root.
3. Changes to a list go live by themselves. Changes to rows or tiles need `collections.json` imported again in Nuvio, which replaces the collections in that profile.
4. New art: `art/lib.mjs` is the shared drawing kit. One file per tile in `art/tiles/`.

## Rules
- Original art only: no stills, faces, posters or logos.
- Suitable for older family viewers: no erotic, torture or gore titles.
- Never put private server addresses or add-on links in this repo.

## Next
- Films: 642 have not been checked. About 1 in 15 probably has no source.
- After the TV test of 包青天 (1993): add 神探狄仁杰 parts 2 and 3, then look for the dropped dramas on YouTube.
- This add-on must stay below the main details add-on in Nuvio's add-on list: Nuvio uses the first one that offers details for some screens.
