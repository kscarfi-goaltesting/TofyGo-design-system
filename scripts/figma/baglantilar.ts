// Notlardaki ve belgelerdeki Storybook bağlantılarını denetler: her kimlik derlenmiş sitenin dizininde var olmalı ve sayfanın dosyası açılmalı.
// node scripts/figma/baglantilar.ts <web klasörü> <native klasörü> [--canli]
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { outDir } from './yuk.ts';

const [web, native] = process.argv.slice(2);
if (!web || !native) throw new Error('İki derlenmiş Storybook klasörü gerekir: web ve native');
const live = process.argv.includes('--canli');
const { site } = JSON.parse(readFileSync(new URL('../../docs/yayin.json', import.meta.url), 'utf8')) as { site: string };
const indexOf = (folder: string) => new Set(Object.keys((JSON.parse(readFileSync(join(folder, 'index.json'), 'utf8')) as { entries: object }).entries));
const known = { storybook: indexOf(web), native: indexOf(native) };
// Uzun yük parçalara bölünür: parçalar sırasıyla birleştirilir.
const parts = new Map<string, [number, string][]>();
for (const file of readdirSync(outDir).filter((name) => /^(belge|bilesen)-.*\.svg$/.test(name))) {
  for (const [, name, index, code] of readFileSync(new URL(file, outDir), 'utf8').matchAll(/yuk\.([^."]+)\.[^."]+\.(\d+)\.\d+\.([A-Za-z0-9+/=]+)"/g)) parts.set(name!, [...(parts.get(name!) ?? []), [Number(index), code!]]);
}
const texts = [...parts.values()].map((list) => Buffer.from(list.sort((a, b) => a[0] - b[0]).map(([, code]) => code).join(''), 'base64').toString('utf8'));
const found = new Set<string>();
for (const text of texts) for (const [url] of text.matchAll(new RegExp(`${site.replaceAll('.', '\\.')}/[^\\s"\\\\)<]*`, 'g'))) found.add(url);
const broken: string[] = [];
const count = { storybook: 0, native: 0, other: 0 };
for (const url of found) {
  const hit = /\/(storybook|native)\/\?path=\/(?:docs|story)\/([a-z0-9-]+)/.exec(url);
  if (!hit) {
    count.other++;
    continue;
  }
  const part = hit[1] as 'storybook' | 'native';
  count[part]++;
  if (!known[part].has(hit[2]!)) broken.push(url);
}
for (const folder of [web, native]) if (!existsSync(join(folder, 'iframe.html'))) broken.push(`${folder}: iframe.html yok`);
if (live) for (const url of found) { const { status } = await fetch(url); if (status !== 200) broken.push(`${status} ${url}`); }
console.log(`web ${count.storybook}, native ${count.native}, öbür ${count.other}, kırık ${broken.length}`);
for (const url of broken) console.log(url);
process.exitCode = broken.length ? 1 : 0;
