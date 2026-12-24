# Handover

**What it is:** a Nuvio collection of Chinese-language films and dramas. 7 rows, 52 tiles. Published with GitHub Pages from `main`.

## State (24 Dec 2026)
- Live: 51 hand-picked lists (`data/picks.txt`), 762 films and 314 series. Three tiles (new-movies, new-dramas, top-movies) are TMDB queries that Nuvio runs itself, in its own TMDB language.
- Checked in Nuvio Desktop: import, tiles, posters, titles. Sources found for one 1967 film and one 2024 series; none for two older series (2004 and 1995).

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
- Check which titles have sources and move the ones without to the end, or drop them.
