// Bir ham rengi tek komutla değiştirir: `pnpm --filter @tofygo/tokens color passport.500 #8350DA`
// `hex` ile `components` elle yazılınca ayrışır; ikisini de bu komut yazar.
import { readFileSync, writeFileSync } from 'node:fs';
import { tokensDir } from './load.ts';

const [path = '', hex = ''] = process.argv.slice(2);
const file = new URL('ref/color.json', tokensDir);
const json = JSON.parse(readFileSync(file, 'utf8')) as { ref: Record<string, unknown> };
const leaf = path.replace(/^ref\./, '').split('.').reduce<unknown>((node, key) => (node as Record<string, unknown> | undefined)?.[key], json.ref) as { $value?: { hex: string; components: number[] } } | undefined;
if (!leaf?.$value || !/^#[0-9a-f]{6}$/i.test(hex)) {
  console.error('Kullanım: pnpm --filter @tofygo/tokens color <ton> <#rrggbb>. Örnek: passport.500 #8350DA');
  process.exit(1);
}
const n = parseInt(hex.slice(1), 16);
leaf.$value.hex = hex.toLowerCase();
leaf.$value.components = [n >> 16, (n >> 8) & 255, n & 255].map((v) => +(v / 255).toFixed(4));
writeFileSync(file, `${JSON.stringify(json, null, 2)}\n`);
console.log(`ref.${path.replace(/^ref\./, '')} = ${hex}. Şimdi \`pnpm tokens\` çalıştır: kontrast ve marka denetimi orada.\nMarkanın kendi rengi değiştiyse aynı değeri tokens/brand-source.json dosyasına da yaz.`);
