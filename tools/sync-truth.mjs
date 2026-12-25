// Runs inside the Subs container. Measures a subtitle file against the subtitle times inside a video copy of the same title.
// Prints numbers only, never an address. Usage: node sync-truth.mjs tt0097244 MTeam file.srt [more.srt]
import { readFileSync } from 'fs';
const { config } = await import('/app/src/config.js'); const { loadSettings } = await import('/app/src/settings.js'); const { baseOf } = await import('/app/src/aiostreams.js');
loadSettings(() => {}); const base = baseOf(config.aiostreamsUrl); const [id, want, ...files] = process.argv.slice(2);
const vint = (b, o) => { const f = b[o]; if (!f) return [NaN, 1]; let n = 1, m = 0x80; while (!(f & m)) { m >>= 1; n++; } let x = f & (m - 1); for (let i = 1; i < n; i++) x = x * 256 + b[o + i]; return [x, n]; };
const s = ((await (await fetch(`${base}/stream/${id.includes(':') ? 'series' : 'movie'}/${encodeURIComponent(id)}.json`, { headers: { 'User-Agent': 'AIO-source-check (chinese-cinema)' }, signal: AbortSignal.timeout(90000) })).json()).streams || []).filter((v) => v.url && v.streamData?.type === 'debrid' && (v.behaviorHints?.filename || '').includes(want));
if (!s.length) { console.log('no such copy'); process.exit(1); }
let total = 0; const get = async (a, n) => { const r = await fetch(s[0].url, { headers: { Range: `bytes=${a}-${Math.min(a + n, total || 1e15) - 1}` }, signal: AbortSignal.timeout(90000) }); total = Number((r.headers.get('content-range') || '').split('/')[1]); return Buffer.from(await r.arrayBuffer()); };
const h = await get(0, 600000); const subs = []; let p = 0;
while ((p = h.indexOf(0xae, p + 1)) > 0) { const [z, n] = vint(h, p + 1); if (!(z > 20 && z < 9000)) continue; const e = h.subarray(p + 1 + n, p + 1 + n + z); if (e[0] === 0xd7 && /S_(HDMV|TEXT|VOBSUB)/.test(e.toString('latin1'))) subs.push(e[2]); }
const x = h.indexOf(Buffer.from([0x53, 0xac]), h.indexOf(Buffer.from([0x53, 0xab, 0x84, 0x1c, 0x53, 0xbb, 0x6b]))); let at = 0; for (let i = 0; i < (h[x + 2] & 0x7f); i++) at = at * 256 + h[x + 3 + i];
const g0 = h.indexOf(Buffer.from([0x18, 0x53, 0x80, 0x67])); const b = await get(g0 + 4 + vint(h, g0 + 4)[1] + at, 6e6); const ev = {};
const uint = (o, n) => { let v = 0; for (let i = 0; i < n; i++) v = v * 256 + b[o + i]; return v; };
let q = 4; const [cs, cn] = vint(b, q); q += cn; const end = Math.min(b.length - 20, q + cs);
while (q < end && b[q] === 0xbb) { const [sz, n] = vint(b, q + 1); let d = q + 1 + n; const e = d + sz; let t = 0; while (d < e) { const [z, m] = vint(b, d + 1); if (b[d] === 0xb3) t = uint(d + 1 + m, z); if (b[d] === 0xb7) { let g = d + 1 + m; const ge = g + z; while (g < ge) { const [y, k] = vint(b, g + 1); if (b[g] === 0xf7) (ev[uint(g + 1 + k, y)] ||= []).push(t); g += 1 + k + y; } } d += 1 + m + z; } q = e; }
const tr = subs.find((k) => ev[k]?.length > 300); if (!tr) { console.log('this copy has no indexed subtitle times'); process.exit(1); }
const P = Float64Array.from(ev[tr]).sort(); const near = (v) => { let a = 0, z = P.length - 1; while (a < z) { const m = (a + z) >> 1; P[m] < v ? (a = m + 1) : (z = m); } return Math.min(Math.abs(P[a] - v), a ? Math.abs(P[a - 1] - v) : 1e9); };
console.log('video subtitle times', P.length);
for (const f of files) {
  const S = [...readFileSync(f, 'utf8').matchAll(/(\d+):(\d\d):(\d\d)[,.](\d{3}) -->/g)].map((m) => ((+m[1] * 60 + +m[2]) * 60 + +m[3]) * 1000 + +m[4]); const last = S.at(-1) / 60000;
  const off = [0.05, 0.25, 0.5, 0.75, 0.95].map((k) => k * last).map((m) => { const w = S.filter((v) => Math.abs(v / 60000 - m) < 4); let z = [0, 0]; for (let o = -12000; o <= 12000; o += 50) { const c = w.filter((v) => near(v + o) <= 120).length; if (c > z[0]) z = [c, o]; } return `min ${m.toFixed(0)}: ${(-z[1] / 1000).toFixed(2)} s (${Math.round((100 * z[0]) / w.length)}%)`; });
  console.log(f.split('/').pop().slice(0, 40), S.length, 'lines,', Math.round((100 * S.filter((v) => near(v) <= 200).length) / S.length) + '% in place |', off.join(' | '));
}
process.exit(0);
