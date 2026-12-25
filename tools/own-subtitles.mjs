// Runs inside the Subs container. Counts how many titles have a copy whose own subtitle times can be read from the
// index at the end of the file (a few MB). Prints counts only, never an address. Usage: node own-subtitles.mjs Name@ttid[:s:e] ...
const { config } = await import('/app/src/config.js'); const { loadSettings } = await import('/app/src/settings.js'); const { baseOf } = await import('/app/src/aiostreams.js');
loadSettings(() => {}); const base = baseOf(config.aiostreamsUrl);
const vint = (b, o) => { const f = b[o]; if (!f) return [NaN, 1]; let n = 1, m = 0x80; while (!(f & m)) { m >>= 1; n++; } let x = f & (m - 1); for (let i = 1; i < n; i++) x = x * 256 + b[o + i]; return [x, n]; };
let ok = 0, all = 0;
for (const [name, id] of process.argv.slice(2).map((x) => x.split('@'))) {
  const show = id.includes(':'); let s = [];
  try { s = ((await (await fetch(`${base}/stream/${show ? 'series' : 'movie'}/${encodeURIComponent(id)}.json`, { headers: { 'User-Agent': 'AIO-source-check (chinese-cinema)' }, signal: AbortSignal.timeout(90000) })).json()).streams || []).filter((v) => v.url && v.streamData?.type === 'debrid'); } catch {}
  const seen = new Set(); const res = [];
  for (const v of s) {
    const f = v.behaviorHints?.filename || ''; if (seen.has(f) || seen.size >= 4) continue; seen.add(f);
    if (!/mkv$/i.test(f)) { res.push('mp4'); continue; }
    try {
      let total = 0;
      const get = async (a, n) => { const r = await fetch(v.url, { headers: { Range: `bytes=${a}-${Math.min(a + n, total || 1e15) - 1}` }, signal: AbortSignal.timeout(30000) }); total = Number((r.headers.get('content-range') || '').split('/')[1]); return Buffer.from(await r.arrayBuffer()); };
      const h = await get(0, 500000); const subs = {}; let p = 0;
      while ((p = h.indexOf(0xae, p + 1)) > 0) { const [z, n] = vint(h, p + 1); if (!(z > 20 && z < 9000)) continue; const e = h.subarray(p + 1 + n, p + 1 + n + z); if (e[0] === 0xd7 && /S_(HDMV|TEXT|VOBSUB)/.test(e.toString('latin1'))) subs[e[2]] = 1; }
      const sk = h.indexOf(Buffer.from([0x53, 0xab, 0x84, 0x1c, 0x53, 0xbb, 0x6b])); let at = 0;
      if (sk > 0) { const x = h.indexOf(Buffer.from([0x53, 0xac]), sk); const n = h[x + 2] & 0x7f; for (let i = 0; i < n; i++) at = at * 256 + h[x + 3 + i]; }
      const g0 = h.indexOf(Buffer.from([0x18, 0x53, 0x80, 0x67])); const so = g0 + 4 + vint(h, g0 + 4)[1]; let n = 0;
      if (at) { const b = await get(so + at, 5e6); for (const k in subs) { let c = 0, q = 0; const pat = Buffer.from([0xf7, 0x81, +k]); while ((q = b.indexOf(pat, q)) >= 0) { c++; q += 3; } n = Math.max(n, c); } }
      res.push(`${Object.keys(subs).length} subs/${n > 100 ? `${n} times` : 'no times'}`);
    } catch (e) { res.push(e.name); }
  }
  const good = res.some((r) => /\d times/.test(r)); all++; ok += good; console.log((good ? 'YES ' : 'no  ') + name.padEnd(18), res.join(' | '));
}
console.log(ok, 'of', all); process.exit(0);
