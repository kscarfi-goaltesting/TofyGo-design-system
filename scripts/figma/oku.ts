// Bileşenin bütün hâllerini tarayıcıda okur, `dist-figma/<Ad>.json` olarak saklar ve ağaca çevrilince ne kaldığını söyler.
// node scripts/figma/oku.ts <Ad>… [--eski]   (`--eski`: tarayıcı açmaz, saklanan okumayı yeniden çevirir)
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { convert } from './agac.ts';
import { idOf } from './durum.ts';
import { capture, openStage } from './sahne.ts';
import { outDir } from './yuk.ts';

type Shot = Awaited<ReturnType<typeof capture>>;
mkdirSync(outDir, { recursive: true });
const names = process.argv.slice(2).filter((each) => !each.startsWith('--'));
const file = (name: string) => new URL(`${name}.json`, outDir);

function report(name: string, shot: Shot, took = 0) {
  const { problems } = convert(shot, idOf(name));
  const { axes = {}, states } = shot.spec;
  console.log(`${name} ${shot.combos.length} hâl${took ? ` ${took} ms` : ''} | ${Object.entries(axes).map(([key, values]) => `${key}:${values.join('/')}`).join(' ')} | ${states?.join() ?? ''}`);
  const counts = new Map<string, number>();
  for (const { what } of problems) counts.set(what, (counts.get(what) ?? 0) + 1);
  for (const [what, count] of [...counts].slice(0, 12)) console.log(`  ${what} (${count})`);
}

if (process.argv.includes('--eski')) for (const name of names) report(name, JSON.parse(readFileSync(file(name), 'utf8')) as Shot);
else {
  const queue = [...names];
  await Promise.all(Array.from({ length: Math.min(5, names.length) }, async () => {
    const stage = await openStage();
    for (let name = queue.shift(); name; name = queue.shift()) {
      const from = Date.now();
      try {
        const shot = await capture(stage, name);
        writeFileSync(file(name), JSON.stringify(shot));
        report(name, shot, Date.now() - from);
      } catch (error) {
        console.error(`${name} HATA ${String(error).slice(0, 260)}`);
        process.exitCode = 1;
      }
    }
    await stage.close();
  }));
}
