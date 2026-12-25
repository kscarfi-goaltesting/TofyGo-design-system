// Marka klasörlerinden paketlerin üretilen yarısını yazar: `brands/<ad>/` → `packages/*/generated` ya da `brands/<ad>/dist`.
//   pnpm marka                 bütün markalar
//   pnpm marka acme            yalnızca bir marka
//   pnpm marka acme --notlar   bilerek boş bırakılmış olabilecek parçaları da söyler
import { iconFiles } from '../../icons/build/generate.ts';
import { outputs } from '../../tokens/build/build.ts';
import { loadTokens } from '../../tokens/build/load.ts';
import { artFiles } from './art.ts';
import { checkBrand, report } from './check.ts';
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
  const icons = await iconFiles(brand, await loadTokens({ brand: id }));
  const changed =
    writeFiles(outputOf(id, 'tokens'), new Map(Object.entries(files))) +
    writeFiles(outputOf(id, 'brand'), runtimeFiles(brand)) +
    writeFiles(outputOf(id, 'art'), artFiles(brand)) +
    writeFiles(outputOf(id, 'motion'), motionFiles(brand)) +
    writeFiles(outputOf(id, 'player'), playerFiles(brand)) +
    writeFiles(outputOf(id, 'icons'), icons);
  return `${id}: ${summary}. ${changed ? `${changed} dosya değişti.` : 'Değişen dosya yok.'}`;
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
