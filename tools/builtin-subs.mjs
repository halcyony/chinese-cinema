// Runs inside the Subs container. Which selectable subtitles do the copies carry (text or pictures, English or Chinese), and
// how long does it take to read one text track through the file's index? Prints counts and times, never an address.
// Usage: node builtin-subs.mjs Name@ttid[:s:e] ... [--read]
import { inflateSync } from 'zlib';
const { config } = await import('/app/src/config.js'); const { loadSettings } = await import('/app/src/settings.js'); const { baseOf } = await import('/app/src/aiostreams.js');
loadSettings(() => {}); const base = baseOf(config.aiostreamsUrl); const read = process.argv.includes('--read');
const vint = (b, o, keep) => { const f = b[o]; if (!f) return [NaN, 1]; let n = 1, m = 0x80; while (!(f & m)) { m >>= 1; n++; } let x = keep ? f : f & (m - 1); for (let i = 1; i < n; i++) x = x * 256 + b[o + i]; return [x, n]; };
const uint = (b, o, n) => { let v = 0; for (let i = 0; i < n; i++) v = v * 256 + b[o + i]; return v; };
const kids = (b, o, e) => { const r = []; while (o < e) { const [id, a] = vint(b, o, true); const [z, n] = vint(b, o + a); if (Number.isNaN(id) || Number.isNaN(z)) break; r.push([id, o + a + n, z]); o += a + n + z; } return r; };
const sum = { copies: 0, enText: 0, zhText: 0, enPic: 0, zhPic: 0, both: 0 }; const titles = { enText: 0, zhText: 0, both: 0, all: 0 };
for (const [name, id] of process.argv.slice(2).filter((x) => x.includes('@')).map((x) => x.split('@'))) {
  let s = []; try { s = ((await (await fetch(`${base}/stream/${id.includes(':') ? 'series' : 'movie'}/${encodeURIComponent(id)}.json`, { headers: { 'User-Agent': 'AIO-source-check (chinese-cinema)' }, signal: AbortSignal.timeout(90000) })).json()).streams || []).filter((v) => v.url && v.streamData?.type === 'debrid'); } catch {}
  const seen = new Set(); const res = []; const t = { enText: 0, zhText: 0, both: 0 }; let done = false; titles.all++;
  for (const v of s) {
    const f = v.behaviorHints?.filename || ''; if (seen.has(f) || seen.size >= 4) continue; seen.add(f); sum.copies++;
    if (!/mkv$/i.test(f)) { res.push('mp4'); continue; }
    try {
      let total = 0; const get = async (a, n) => { const r = await fetch(v.url, { headers: { Range: `bytes=${a}-${Math.min(a + n, total || 1e15) - 1}` }, signal: AbortSignal.timeout(30000) }); total = Number((r.headers.get('content-range') || '').split('/')[1]); return Buffer.from(await r.arrayBuffer()); };
      const h = await get(0, 700000); const g0 = h.indexOf(Buffer.from([0x18, 0x53, 0x80, 0x67])); const seg = g0 + 4 + vint(h, g0 + 4)[1]; const top = kids(h, seg, h.length); const tk = top.find((x) => x[0] === 0x1654ae6b); const tracks = [];
      for (const [i, o, z] of tk ? kids(h, tk[1], tk[1] + tk[2]) : []) { if (i !== 0xae) continue; const c = kids(h, o, o + z); const g = (k) => c.find((x) => x[0] === k); const str = (k) => (g(k) ? h.toString('utf8', g(k)[1], g(k)[1] + g(k)[2]) : ''); const codec = str(0x86); if (!codec.startsWith('S_')) continue; const lang = (str(0x22b59d) || str(0x22b59c) || 'eng') + ' ' + str(0x536e); tracks.push({ n: uint(h, ...g(0xd7).slice(1)), text: codec.startsWith('S_TEXT'), codec, zip: Boolean(g(0x6d80)), en: /^en/i.test(lang), zh: /^(chi|zho|zh|cmn|yue)/i.test(lang) || /chinese|中文|繁|简|簡/i.test(lang), forced: /forced|sign/i.test(lang) || (g(0x55aa) && uint(h, ...g(0x55aa).slice(1)) === 1) }); }
      const has = (p) => tracks.some((x) => !x.forced && p(x)); const a = { enText: has((x) => x.en && x.text), zhText: has((x) => x.zh && x.text), enPic: has((x) => x.en && !x.text), zhPic: has((x) => x.zh && !x.text) }; a.both = a.enText && a.zhText;
      for (const k in a) if (a[k]) { sum[k]++; if (k in t) t[k] = 1; } res.push([a.enText && 'EN text', a.zhText && 'ZH text', a.enPic && 'EN pic', a.zhPic && 'ZH pic'].filter(Boolean).join('+') || (tracks.length ? 'other languages' : 'none'));
      const one = tracks.find((x) => x.text && !x.forced && (x.zh || x.en)); if (!read || done || !one) continue; done = true; const t0 = Date.now();
      const sk = top.find((x) => x[0] === 0x114d9b74); let at = 0; for (const [, o, z] of kids(h, sk[1], sk[1] + sk[2])) { const c = kids(h, o, o + z); const idb = c.find((x) => x[0] === 0x53ab), ps = c.find((x) => x[0] === 0x53ac); if (idb && uint(h, idb[1], idb[2]) === 0x1c53bb6b) at = uint(h, ps[1], ps[2]); }
      const b = await get(seg + at, 7e6); const [cs, cn] = vint(b, 4); const ev = []; for (const [i, o, z] of kids(b, 4 + cn, Math.min(b.length - 16, 4 + cn + cs))) { if (i !== 0xbb) continue; for (const [j, p, y] of kids(b, o, o + z)) { if (j !== 0xb7) continue; const c = kids(b, p, p + y); const g = (k) => { const x = c.find((q) => q[0] === k); return x ? uint(b, x[1], x[2]) : null; }; if (g(0xf7) === one.n) ev.push([g(0xf1), g(0xf0)]); } }
      if (!ev.length || ev[0][1] == null) { console.log('   ', name, 'text track without exact places in the index'); continue; }
      let ok = 0, chars = 0, bytes = 0, k = 0, bad = 0, sample = ''; const work = async () => { while (k < ev.length) { const [cl, rel] = ev[k++]; try { const d = await get(seg + cl + rel, 3000); bytes += d.length; let o = -1; for (let q = 0; q < 14; q++) if (d[q] === 0xa0 || d[q] === 0xa3) { o = q; break; } const [e] = kids(d, o, d.length); let [i, p, z] = e; if (i === 0xa0) [i, p, z] = kids(d, p, p + z).find((x) => x[0] === 0xa1); const w = vint(d, p)[1] + 3; let raw = d.subarray(p + w, p + z); if (one.zip) try { raw = inflateSync(raw); } catch {} const x = raw.toString('utf8'); if (x && !x.includes('\ufffd')) { ok++; chars += x.length; if (!sample && x.length > 12) sample = x.replace(/\s+/g, ' ').slice(0, 24); } else bad++; } catch { bad++; } } };
      await Promise.all(Array.from({ length: 12 }, work)); console.log('   ', name, one.zh ? 'ZH' : 'EN', one.codec, ev.length, 'lines, read', ok, 'failed', bad, 'in', ((Date.now() - t0) / 1000).toFixed(1), 's,', (bytes / 1e6).toFixed(1), 'MB,', JSON.stringify(sample));
    } catch (e) { res.push(e.name); }
  }
  for (const k of ['enText', 'zhText', 'both']) titles[k] += t[k]; console.log(name.padEnd(18), res.join(' | ') || 'no Real-Debrid copy');
}
console.log('copies', JSON.stringify(sum)); console.log('titles', JSON.stringify(titles)); process.exit(0);
