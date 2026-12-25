// Runs inside the Subs container. Times the first usenet and Real-Debrid copies of a title. Never prints an address. Usage: node play-speed.mjs tt0903747:1:3
const { config } = await import('/app/src/config.js'); const { loadSettings } = await import('/app/src/settings.js'); const { baseOf } = await import('/app/src/aiostreams.js');
loadSettings(() => {}); const base = baseOf(config.aiostreamsUrl);
for (const id of process.argv.slice(2)) {
  const s = ((await (await fetch(`${base}/stream/${id.includes(':') ? 'series' : 'movie'}/${encodeURIComponent(id)}.json`, { headers: { 'User-Agent': 'AIO-source-check (chinese-cinema)' }, signal: AbortSignal.timeout(90000) })).json()).streams || []).filter((v) => v.url);
  for (const type of ['usenet', 'debrid']) for (const v of s.filter((x) => x.streamData?.type === type).slice(0, 3)) {
    const t = Date.now(); let first = 0, n = 0;
    try { const r = await fetch(v.url, { headers: { Range: 'bytes=0-20000000' }, signal: AbortSignal.timeout(40000) }); for await (const c of r.body) { first ||= Date.now() - t; n += c.length; if (n > 15e6) break; } console.log(id, type.padEnd(7), 'first byte', first, 'ms, then', Math.round((n * 8) / 1000 / (Date.now() - t - first)), 'Mbit/s'); } catch (e) { console.log(id, type.padEnd(7), 'FAILED after', Date.now() - t, 'ms', e.name); }
  }
}
process.exit(0);
