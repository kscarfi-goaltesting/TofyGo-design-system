// Belgelerdeki örnekler kümesindeki varyanttan farklı görünüyor mu, hangileri kopya olamadı? Figma'ya gitmeden okunan ağaçlardan bakar.
//   node scripts/figma/gorunus.ts belge-Checkbox ekran-Answer-Correct …
import { readFileSync } from 'node:fs';
import { convert } from './agac.ts';
import { idOf, knownIn, state } from './durum.ts';
import { outDir } from './yuk.ts';

const known = knownIn(state.bilesenler);
for (const file of process.argv.slice(2)) {
  const { misses, looks } = convert(JSON.parse(readFileSync(new URL(`${file}.json`, outDir), 'utf8')), idOf(file.replace(/^belge-/, '')), known);
  const seen = new Map<string, number>();
  for (const line of [...looks.map((x) => `≠ ${x.of} (${x.variant}): ${x.unlike.slice(0, 3).join(' | ')}`), ...misses.map((x) => `– ${x.of}: ${x.why}`)]) seen.set(line, (seen.get(line) ?? 0) + 1);
  for (const [line, n] of seen) console.log(file, `×${n}`, line);
}
