// Ses dosyalarının vuruş anları: 5 ms'lik pencerelerde enerji artışı.
import { execFileSync } from 'node:child_process';
import { readdirSync } from 'node:fs';
const dir = process.argv[2]; const only = process.argv.slice(3);
const rate = 48000, hop = 48 * 2; // 2 ms
for (const file of readdirSync(dir).filter((f) => /\.(m4a|wav|ogg)$/.test(f) && (!only.length || only.some((o) => f.includes(o)))).sort()) {
  const raw = execFileSync('ffmpeg', ['-v', 'error', '-i', `${dir}/${file}`, '-ac', '1', '-ar', String(rate), '-f', 'f32le', '-'], { maxBuffer: 1 << 28 });
  const pcm = new Float32Array(raw.buffer, raw.byteOffset, raw.length / 4);
  const env = [];
  for (let i = 0; i + hop <= pcm.length; i += hop) { let e = 0; for (let j = i; j < i + hop; j++) e += pcm[j] ** 2; env.push(Math.sqrt(e / hop)); }
  const peak = Math.max(...env);
  const first = env.findIndex((v) => v > peak * 0.05) * 2;
  // yumuşatılmış zarf, artış
  const s = env.map((_, i) => (env[i] + (env[i - 1] ?? 0) + (env[i + 1] ?? 0)) / 3);
  const onsets = [];
  for (let i = 6; i < s.length - 6; i++) {
    const before = Math.min(...s.slice(Math.max(0, i - 10), i)); const after = Math.max(...s.slice(i, i + 8));
    const rise = after - before;
    if (rise > peak * 0.18 && after > before * 1.5) { const t = i * 2; if (!onsets.length || t - onsets.at(-1).t > 45) onsets.push({ t, level: +(after / peak).toFixed(2) }); else if (after / peak > onsets.at(-1).level) onsets.at(-1).level = +(after / peak).toFixed(2); }
  }
  let last = env.length - 1; while (last > 0 && env[last] < peak * 0.1) last--;
  console.log(file.padEnd(30), `ilk ${first} ms`, `tepe ${peak.toFixed(3)}`, `%10 altı ${last * 2} ms`, 'toplam', Math.round((pcm.length / rate) * 1000), '|', onsets.map((o) => `${o.t}:${o.level}`).join(' '));
}
