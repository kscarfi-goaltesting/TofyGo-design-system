// Kitaptaki "Yeni marka çıkarma" kılavuzunu boş bir klasörde adım adım uygular. Komutlar ve dosyalar kitaptan okunur: kılavuz eskirse burada durur.
//   node packages/brand/build/guide.ts <klasör>
import { spawnSync } from 'node:child_process';
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { defaultBrand, readBrand, root } from './read.ts';

/** Kılavuzun kurduğu markanın kısa adı. */
export const guideBrand = 'acme';
const tools: Record<string, string> = { marka: 'cli', 'marka:yeni': 'new', 'marka:renk': 'color', 'marka:font': 'fonts', 'marka:ciz': 'draw' };

/** Marka komutunu verilen marka klasörüyle koşar. */
export function runTool(brands: string, tool: string, ...args: string[]): { ok: boolean; text: string } {
  const { status, stdout, stderr } = spawnSync(process.execPath, [join(root, 'packages/brand/build', `${tool}.ts`), ...args], { env: { ...process.env, DS_BRANDS: brands }, encoding: 'utf8' });
  return { ok: status === 0, text: `${stdout}${stderr}` };
}

/** Varsayılan markanın metin fontu: kılavuzdaki Acme fontunun yerini tutar. */
export const borrowed = (weight: 400 | 700): string => {
  const own = readBrand(defaultBrand);
  return own.path('fonts', `${own.fonts.faces.filter((face) => face.weight === weight).at(-1)!.file}.ttf`);
};

/** Kılavuzu uygular, koşan komutların adını sırasıyla döndürür. Komut hata verirse kılavuzdaki satırıyla durur. */
export function followGuide(brands: string): string[] {
  const inBrands = (path: string) => join(brands, path.replace('brands/', ''));
  const ran: string[] = [];
  for (const [, title, lang, code] of readFileSync(join(root, 'kitap/baslangic/yeni-marka.md'), 'utf8').matchAll(/(?:\{% code title="([^"]+)" %\}\n)?```(bash|json)\n(.*?)```/gs)) {
    if (lang === 'json') writeFileSync(inBrands(title!), code!);
    else {
      const [command, name = '', ...args] = code!.trim().replaceAll('"', '').replace('Acme-Regular.ttf', borrowed(400)).replace('Acme-Bold.ttf', borrowed(700)).split(' ');
      if (command === 'cp') for (const from of [name, ...args.slice(0, -1)]) cpSync(join(root, from), join(inBrands(args.at(-1)!), from.split('/').at(-1)!));
      if (command !== 'pnpm' || !tools[name]) continue;
      const { ok, text } = runTool(brands, tools[name], ...args);
      if (!ok) throw new Error(`Kılavuzdaki komut çalışmadı:\n${code}\n${text}`);
      ran.push(name);
    }
  }
  return ran;
}

if (import.meta.main) {
  const folder = process.argv[2];
  if (!folder) throw new Error('Klasörü yaz: node packages/brand/build/guide.ts <klasör>');
  const brands = resolve(folder);
  // Yalnızca kendi kurduğu markayı baştan kurar.
  rmSync(join(brands, guideBrand), { recursive: true, force: true });
  mkdirSync(brands, { recursive: true });
  console.log(`${guideBrand}: ${followGuide(brands).join(' → ')}`);
}
