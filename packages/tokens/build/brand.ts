// Marka değerleri değişmesin: ham renk, yazı ve eğri markanın yayımladığı dosyayla birebir karşılaştırılır.
import { readFileSync } from 'node:fs';
import { tokensDir, TokenError, type TokenTable } from './load.ts';
import { hexOf } from './css.ts';

/** Marka adı → bizim ham token */
export const brandMap: Record<string, string> = {
  'color.passport': 'ref.passport.500',
  'color.passport-dark': 'ref.passport.600',
  'color.passport-deep': 'ref.passport.700',
  'color.night-train': 'ref.night-train.700',
  'color.text-soft': 'ref.night-train.500',
  'color.street-light': 'ref.street-light.400',
  'color.yellow-1': 'ref.street-light.100',
  'color.paper': 'ref.paper.100',
  'color.morning': 'ref.morning.100',
  'color.dusk': 'ref.dusk.400',
  'color.lilac-1': 'ref.dusk.100',
  'color.lilac-2': 'ref.dusk.200',
  'color.lilac-3': 'ref.dusk.300',
  'color.city-park': 'ref.city-park.500',
  'color.green-1': 'ref.city-park.100',
  'color.green-ink': 'ref.city-park.800',
  'color.reef': 'ref.reef.500',
  'color.coral-1': 'ref.reef.100',
  'color.tofy': 'ref.tofy.500',
  'color.white': 'ref.white',
  'font.title': 'ref.font-family.title',
  'font.text': 'ref.font-family.text',
  'weight.text': 'ref.font-weight.regular',
  'weight.text-bold': 'ref.font-weight.bold',
  'ease.lift': 'ref.easing.lift',
  'ease.press': 'ref.easing.press',
  'ease.settle': 'ref.easing.settle',
  'ease.flow': 'ref.easing.flow',
};
/** Bizde karşılığı olmayan marka değerleri ve nedeni. Yeni bir marka değeri burada ya da yukarıda yoksa derleme durur. */
export const brandSkipped: Record<string, string> = {
  'weight.title': '800 yalnızca 72 px üstünde kullanılır; arayüzde o boyda başlık yok.',
  'time.lift': 'Süreler görev dosyası §10’daki basış bütçesinden gelir, `motion.*` içindedir.',
  'time.press': '`motion.paw-press` ile aynı: 80 ms.',
  'time.settle': '`motion.place` ile aynı: 240 ms.',
  'time.flow': '`motion.progress` ile aynı: 360 ms.',
  'time.beat': '`delay.loading-toe` ile aynı: 480 ms.',
  'time.reduced': '`motion.reduced` ile aynı: 150 ms.',
};

interface Leaf {
  $type: string;
  $value: unknown;
}
export function brandValues(): Map<string, Leaf> {
  const source = JSON.parse(readFileSync(new URL('brand-source.json', tokensDir), 'utf8')) as Record<string, Record<string, Leaf>>;
  const out = new Map<string, Leaf>();
  for (const [group, entries] of Object.entries(source)) if (!group.startsWith('$')) for (const [name, leaf] of Object.entries(entries)) out.set(`${group}.${name}`, leaf);
  return out;
}

export function assertBrand(table: TokenTable): void {
  const problems: string[] = [];
  for (const [name, leaf] of brandValues()) {
    const id = brandMap[name];
    if (!id) {
      if (!brandSkipped[name]) problems.push(`Markanın "${name}" değeri hiçbir tokena bağlı değil.`);
      continue;
    }
    const token = table.byId.get(id);
    if (!token) {
      problems.push(`"${id}" yok; markada "${name}".`);
      continue;
    }
    // "… Fallback" adları bizim ölçü eşleyen yedek yüzlerimizdir (`@tofygo/art/fonts.css`), marka listesine girmez.
    const value = token.type === 'fontFamily' ? (token.values['light|child'] as string[]).filter((family) => !family.endsWith(' Fallback')) : token.values['light|child'];
    const ours = token.type === 'color' ? hexOf(value as Parameters<typeof hexOf>[0]).toUpperCase() : JSON.stringify(value);
    const theirs = token.type === 'color' ? String(leaf.$value).toUpperCase() : JSON.stringify(leaf.$value);
    if (ours !== theirs) problems.push(`"${id}" ${ours}, markada "${name}" ${theirs}. Marka değeri burada değişmez: önce marka kiti, sonra tokens/brand-source.json değişir.`);
  }
  if (problems.length > 0) throw new TokenError(problems.join('\n'));
}
