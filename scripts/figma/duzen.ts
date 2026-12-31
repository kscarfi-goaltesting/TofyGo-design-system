// Sayfaların tuvaldeki düzenini kuran yükü üretir: node scripts/figma/duzen.ts <Sayfa>…
// Ne kurduğu `calistir/duzen.js` içinde, neden böyle olduğu docs/figma/PLAN.md "Dosyanın düzeni" bölümünde.
import { existsSync, readFileSync } from 'node:fs';
import { writePayload } from './yuk.ts';

const names = process.argv.slice(2);
if (!names.length) throw new Error('Sayfa adı verin: node scripts/figma/duzen.ts Button TextField');
/** Prop'un kodda yazan varsayılanı: `size = 'md'`, `visible = true`. */
const defaults = Object.fromEntries(names.flatMap((name) => {
  const file = new URL(`../../packages/react/src/${name}/${name}.tsx`, import.meta.url);
  if (!existsSync(file)) return [];
  const head = readFileSync(file, 'utf8').match(new RegExp(`export (?:const|function) ${name}\\b[\\s\\S]*?\\{([\\s\\S]*?)\\}[^)]*Props`))?.[1] ?? '';
  return [[name, Object.fromEntries([...head.matchAll(/(\w+)(?:: \w+)? = (?:'([\w-]+)'|(true))/g)].map((m) => [m[1], m[2] ?? m[3]]))]];
}));
const data = {
  names,
  defaults,
  /** Çizim adının ilk parçası, paftada okunan adıyla. */
  titles: { word: 'Kelimeler', foto: 'Fotoğraflar', stamp: 'Damgalar', 'printed-stamp': 'Basılmış damgalar', 'city-view': 'Şehir görünümleri', neighbour: 'Komşular', scene: 'Sahneler', arrow: 'Oklar', pattern: 'Desenler', tofy: 'Hareketlerin duruşu', 'tofy-pose': 'Pozlar', logo: 'Yazı logosu', lockup: 'Logo ve simge', 'app-icon': 'Uygulama simgesi' },
  /** Bileşen dosyası taşıyan sayfalar: her biri adıyla bir hücrede durur. */
  assets: ['İkonlar', 'Tofy', 'Çizimler', 'Logo'],
  limit: 32_000,
  /** Telefon örneğini baştan sona dolduranlar. */
  whole: ['SafeAreaScreen', 'Celebration', 'DayDone', 'LoadingState', 'OfflineState', 'SoundWelcome', 'AppOpening', 'ParentGate'],
  /** Telefonun dibine oturanlar. */
  low: ['NavigationBar', 'ActionBar', 'FeedbackBar', 'Sheet'],
  /** Örnekte alt alta gösterilmeyen eksenler: resim değişince yazısı değişmez, açık katman tektir. */
  quiet: ['state', 'kap', 'open', 'word', 'scene', 'character', 'motion', 'pose', 'city'],
};
const { files, bytes } = writePayload('duzen', ['pafta', 'duzen'], data);
if (process.env.GOSTER) console.log(JSON.stringify(defaults));
console.log(`${names.length} sayfa, ${Math.round(bytes / 1024)} KB, ${files.length} dosya`);
