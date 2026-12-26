# Handover

**What it is:** a Nuvio collection of Chinese-language films and dramas. 7 rows, 54 tiles. Published with GitHub Pages from `main`.

## State (25 Dec 2026)
- **Live: 56 hand-picked lists, 54 tiles.** Added 25 Dec: 598 films and dramas, each with at least one result in the source check (`tools/check-list.mjs`, run inside the owner's subtitle container; episode 1 for dramas), and 21 singing and variety shows (645 episodes, official channels, every video checked as playable in Singapore). New tiles: 歌唱综艺 and 邵氏喜剧. The decade tiles now hold up to 120 films.
- Imported in the parents' profile on 25 Dec 2026, 17:03, and looked at in Nuvio Desktop: 54 tiles, the singing tile with its 21 shows, scores on 高分电影. No singing show was played there. To go back, import `collections.json` of commit `0af6f6d`.
- **235 checked titles are not on the lists** (`data/no-source.txt`). Their result is not certain: one indexer had reached its 100 requests a day and one torrent source timed out during the check. They are being checked again, 70 a night from 26 Dec 01:00 (`/tmp/again.json` in the container; lost if the container is redeployed).
- **Scores** (`data/scores.json`): the text after the year under a poster. 豆瓣 for films in its public Top 250, else 金马奖 or 金像奖 for a best film, else 评分 from TMDB with at least 100 votes and 6 or more. No score is shown when there is none worth showing. Nuvio takes the year from the front of the text.
- Singing shows without Chinese in the picture (said in their description): 蒙面歌王 2015, 中国之星, 中国好歌曲. A show with missing episodes keeps the real episode numbers (fourth value of an episode in `youtube.json`).
- `lang-sgmy` and `lang-cantonese` keep their old list id for films, so an older import still works.

## State (24 Dec 2026)
- Live: 51 hand-picked lists (`data/picks.txt`), 762 films and 256 series. Three tiles (new-movies, new-dramas, top-movies) are TMDB queries that Nuvio runs itself, in its own TMDB language.
- Checked in Nuvio Desktop: import, tiles, posters, titles.
- Source check of 24 Dec 2026 (episode 1 of every drama, tried twice when empty; 120 random films): 157 of 315 dramas (YouTube not counted) and 112 of 120 films had at least one result. Results per title: `data/sources.json`. The dramas still off the lists: `data/dropped.txt` (62; put an id back in `picks.txt` to restore it).
- Dramas keep the hand-picked order. 新包青天 (2008) has no source but stays at the end of `tv-judge`, because it was kept for a copy of his own; on 26 Dec 2026 he said the YouTube versions are enough, so it can go.
- One indexer (100 requests a day) ran out during the check, so a few dropped titles may have a source there. Films had usenet copies about as often without it.

- YouTube shows (`data/youtube.json`): 127 dramas, 6,474 episodes, that a channel offers in full on YouTube. Each gets its own id (`huayu-...`), a details page and one play file per episode. Nuvio plays them itself (YouTube ids are supported from TV app 1.1.0); a second source opens the YouTube app. 包青天 (1993) was tested on the TV and on the desktop app on 24 Dec 2026.
- How the first 98 were chosen (24 Dec 2026): full playlists on the channels of TVB, ATV, Mediacorp, CTS, CTV, FTV, GTV, CCTV, China Zone, KUKAN, GC and a few other drama channels. The cast or year in the video titles was compared with the drama, and every episode number from 1 to the end had to be there. One or two videos per channel were checked as playable in Singapore; the rest were not opened. Cantonese was preferred where a full Cantonese playlist existed.
- Modern dramas (2010 on) added late on 24 Dec 2026: 59, to the tiles 悬疑, 都市, 历史 and 高分剧集. 30 have usenet or RD sources (episodes 1, 8 and 12 checked as the TV asks for them). 29 play from YouTube: every playlist is complete, its episode count equals TMDB's, the first, middle and last episode of most shows was checked as playable in Singapore, and Chinese text was seen in the picture. Some iQIYI titles carry the wrong number (破冰行动 11 is labelled EP06), so the order follows the playlist.
- 射雕英雄传 (1983, TMDB 104) plays from TVB's action channel since 25 Dec 2026: 59 episodes in three seasons as on TMDB (19, 20, 20), all playable in Singapore. The only usenet copy is mislabelled: its S01E01 is part 2, episode 1. Part 1 has Chinese in the picture; parts 2 and 3 have it as a separate track, collected and imported into the subtitle add-on.
- 包青天之碧血丹心 (2010) was taken off on 24 Dec 2026: all 40 episodes on TVB Best Drama are for paying channel members. It needs another channel.
- **Hong Kong dramas have two-line subtitles since 25 Dec 2026.** 45 dramas (1,839 episodes) have their Chinese only as a separate YouTube track, which Nuvio does not load. The tracks were collected once in the owner's Chrome with the signed-out no-cookie player (YouTube refuses the server; do not work around that) and imported into his subtitle add-on (`bilingual-subs`, `src/youtube.js`), which answers for `huayu-` ids. English comes from the subtitle sites where a human file fits (5 of the first 7 dramas tried), else it is translated for about US$0.03 an episode within his monthly limit. A new Hong Kong drama needs its tracks collected and imported too. Two episodes have none: 倚天屠龙记 (1986) 11 is age-restricted and probably does not play on the TV either; 食为奴 15 has no track. Not yet watched on the TV.
- **Subtitles:** Nuvio does not load YouTube's separate subtitles. Only use a video with Chinese burned into the picture. iQIYI's main channel often has none; `iQIYI 悬疑社` and `爱奇艺华语剧场` usually do.
- Modern dramas often have only 2 to 5 free episodes on YouTube (警察荣誉, 冰雨火, 新生, 沙尘暴, 欢迎来到麦乐村), members-only episodes (风中的火焰) or gaps (觉醒年代 6 and 12). Left out, as are 人世间, 我的前半生, 悬崖, 我是余欢水, 三十而已 and 茶金, which were not found in full. 金宵大厦 is complete but has no burned-in Chinese; it can be added now if its tracks are collected.
- Cantonese or Mandarin is shown in the source name and the description. A video can be taken down at any time: the workflow `Check YouTube episodes` runs `tools/check-episodes.mjs` every Sunday (13:43 Singapore) and writes `data/episode-check.json`. A Claude scheduled task reads that file on Sunday evening and tells the owner only when something is lost or the check itself failed. It also asks about the first, middle and last episode of each show: locked for paying channel members, or blocked in Singapore. If one is, it asks about the whole show. (Asking about every episode took over 30 minutes.)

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
- 62 dramas have no usenet source and were not found in full on the channels above. 神探狄仁杰 part 1 is only on personal channels. 人生酱美味 (2025) lacks episode 8.
- Films: 642 have not been checked for sources. About 1 in 15 probably has none.
- This add-on must stay below the main details add-on in Nuvio's add-on list: Nuvio uses the first one that offers details for some screens.
- YouTube refuses searches after about 110 in a few minutes. Reading channel playlists slowly works.

## Daily picks (since 26 Dec 2026)
`tools/daily.mjs` chooses the titles of 今日推荐 (`today-film`, `today-tv`) and of Tonight in My Picks (`tonight-films`, `tonight-series`) from the published lists, by fixed rules and the date. The workflow "Daily picks" runs it at 04:17 Singapore time and commits the four lists and `data/daily.json` (when each title was last shown; none returns within 60 days). Builds keep the lists that are there. A list named `hesui` (贺岁片), once it exists, is used around Chinese New Year. By hand: `node tools/daily.mjs [date]`, or run the workflow.
