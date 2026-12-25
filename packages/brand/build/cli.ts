// Marka klasörlerinden paketlerin üretilen yarısını yazar: `brands/<ad>/` → `packages/*/generated` ya da `brands/<ad>/dist`.
// `pnpm marka` bunu çağırır (`scripts/marka.ts`); kullanımı orada yazar.
import { iconFiles } from '../../icons/build/generate.ts';
import { outputs } from '../../tokens/build/build.ts';
import { loadTokens } from '../../tokens/build/load.ts';
import { artFiles } from './art.ts';
import { checkBrand, report } from './check.ts';
import { staleDrafts } from './drafts.ts';
import { motionFiles } from './motion.ts';
import { brandIds, readBrand } from './read.ts';
import { runtimeFiles } from './runtime.ts';
import { playerFiles } from './sound.ts';
import { outputOf, writeFiles } from './write.ts';

/** Bir markanın bütün çıktısı. Eksik ya da kontrastı yetmeyen değerde durur. */
export async function buildBrand(id: string): Promise<string> {
  const errors = checkBrand(id).filter((problem) => problem.level === 'error');
  if (errors.length) throw new Error(report(id, errors));
  const brand = readBrand(id);
  const { files, summary } = await outputs(id);
  // Önce hepsi hazırlanır, sonra yazılır: yarıda duran derleme yarım çıktı bırakmaz.
  const made = [
    ['tokens', new Map(Object.entries(files))],
    ['icons', await iconFiles(brand, await loadTokens({ brand: id }))],
    ['brand', runtimeFiles(brand)],
    ['art', artFiles(brand)],
    ['motion', motionFiles(brand)],
    ['player', playerFiles(brand)],
  ] as const;
  const changed = made.reduce((sum, [name, own]) => sum + writeFiles(outputOf(id, name), own), 0);
  const stale = staleDrafts(brand).length;
  return `${id}: ${summary}. ${changed ? `${changed} dosya değişti.` : 'Değişen dosya yok.'}${stale ? `\n${id}: ${stale} taslak çizim eski görünüşte kaldı. Yenilemek için: pnpm marka:ciz ${id}` : ''}`;
}

if (import.meta.main) {
  const args = process.argv.slice(2);
  const wanted = args.filter((arg) => !arg.startsWith('--'));
  const all = brandIds();
  for (const id of wanted) if (!all.includes(id)) throw new Error(`"${id}" diye bir marka yok. Olanlar: ${all.join(', ')}. Yenisi için: pnpm marka:yeni ${id}`);
  for (const id of wanted.length ? wanted : all)
    try {
      console.log(await buildBrand(id));
      if (args.includes('--notlar')) console.log(report(id, checkBrand(id).filter((problem) => problem.level === 'note')));
    } catch (error) {
      console.error((error as Error).message);
      process.exitCode = 1;
    }
}
