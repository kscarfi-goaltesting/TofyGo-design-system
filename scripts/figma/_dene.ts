import { mkdirSync, writeFileSync } from 'node:fs';
import { capture, openStage } from './sahne.ts';
import { convert } from './agac.ts';
import { outDir } from './yuk.ts';
mkdirSync(outDir, { recursive: true });
const only = process.argv.includes("--eski");
const names = process.argv.slice(2).filter((x) => !x.startsWith("--"));
const queue = [...names];
const { readFileSync } = await import("node:fs");
if (only) for (const n of names) { let problems: { path: string; what: string }[] = []; try { ({ problems } = convert(JSON.parse(readFileSync(new URL(`${n}.json`, outDir), "utf8")), n.replace(/(?<!^)([A-Z])/g, "-$1").toLowerCase())); } catch (e) { console.log(n, "HATA", String(e).slice(0, 200)); } if (problems.length) console.log(n, problems.length, [...new Set(problems.map((p) => `${p.path}: ${p.what}`))].slice(0, 4).join(" ; ").slice(0, 330)); }
else await Promise.all(Array.from({ length: 5 }, async () => {
  const stage = await openStage();
  for (let n = queue.shift(); n; n = queue.shift()) {
    const t = Date.now();
    try {
      const shot = await capture(stage, n);
      writeFileSync(new URL(`${n}.json`, outDir), JSON.stringify(shot));
      if (process.argv.includes('--oku')) { console.log(`${n} ${shot.combos.length} hâl ${Date.now() - t}ms`); continue; }
      const { problems } = convert(shot, n.replace(/(?<!^)([A-Z])/g, '-$1').toLowerCase());
      const { axes = {}, states, text, optionalText, icons, slots, target, kap } = shot.spec;
      console.log(`${n} ${shot.combos.length} hâl ${Date.now() - t}ms | ${Object.entries(axes).map(([k, v]) => `${k}:${v.join('/')}`).join(' ')} | ${states?.join()} ${target ?? '-'} | yazı ${Object.keys(text ?? {}).join()} (${optionalText?.join() ?? ''}) ikon ${Object.keys(icons ?? {}).join()} yuva ${Object.keys(slots ?? {}).join()} kap ${kap?.join() ?? '-'} | sorun ${problems.length} ${[...new Set(problems.map((p) => `${p.path}: ${p.what}`))].slice(0, 3).join(' ; ')}`.slice(0, 620));
    } catch (e) { console.log(`${n} HATA ${String(e).slice(0, 260)}`); }
  }
  await stage.close();
}));
