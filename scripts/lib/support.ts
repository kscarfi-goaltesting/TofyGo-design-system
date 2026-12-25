// En eski desteklenen tarayıcı ve telefon. Elle yazılmaz: kodun onsuz çalışmadığı özelliklerden ve kurulu paketlerden hesaplanır.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { feature, features } from 'caniuse-lite';
import { root } from './site.ts';

/** Olmazsa bileşenin dizilişi, durumu ya da kodu bozulan özellikler. `find`, kodda gerçekten kullanıldığını kanıtlar. */
const needed: { id: string; find: RegExp }[] = [
  { id: 'css-container-queries', find: /@container/ },
  { id: 'css-container-query-units', find: /\dcq(?:i|b|min)\b/ },
  { id: 'css-has', find: /:has\(/ },
  { id: 'css-dir-pseudo', find: /:dir\(/ },
  { id: 'css-focus-visible', find: /:focus-visible/ },
  { id: 'css-logical-props', find: /inline-size:/ },
  { id: 'viewport-unit-variants', find: /\ddvh\b/ },
];

const browsers = { chrome: 'Chrome', edge: 'Edge', safari: 'Safari', ios_saf: 'iPhone ve iPad’de Safari', firefox: 'Firefox', samsung: 'Samsung Internet' } as const;
type Browser = keyof typeof browsers;

function sources(): string {
  const folders = ['react', 'core', 'player'].map((name) => `${root}/packages/${name}/src`).filter((folder) => existsSync(folder));
  return folders
    .flatMap((folder) => readdirSync(folder, { recursive: true, encoding: 'utf8' }).filter((file) => /\.(css|tsx?)$/.test(file) && !/\.test\./.test(file)).map((file) => readFileSync(`${folder}/${file}`, 'utf8')))
    .join('\n');
}

/** Tarayıcının bütün özellikleri taşıyan ilk sürümü. Özellik kodda kalmadıysa hata verir: listeden çıkarılmalıdır. */
export function browserSupport(): { name: string; version: number }[] {
  const code = sources();
  const unused = needed.filter(({ find }) => !find.test(code)).map(({ id }) => id);
  if (unused.length) throw new Error(`Kodda artık kullanılmıyor, scripts/lib/support.ts listesinden çıkarın: ${unused.join(', ')}`);
  return (Object.keys(browsers) as Browser[]).map((browser) => {
    const first = needed.map(({ id }) => {
      const stats = Object.entries(feature(features[id]!).stats[browser] ?? {});
      return Math.min(...stats.filter(([, state]) => state.startsWith('y')).map(([version]) => Number.parseFloat(version)).filter(Number.isFinite));
    });
    return { name: browsers[browser], version: Math.max(...first) };
  });
}

const installed = (path: string) => readFileSync(`${root}/apps/mobile/node_modules/${path}`, 'utf8');
/** Telefon uygulamasının açılabildiği en eski sistem, kurulu Expo ve React Native'den okunur. */
export function phoneSupport(): { ios: string; android: number } {
  const ios = /:ios => '([\d.]+)'/.exec(installed('expo/Expo.podspec'))?.[1];
  const android = /minSdk = "(\d+)"/.exec(installed('react-native/gradle/libs.versions.toml'))?.[1];
  if (!ios || !android) throw new Error('Expo.podspec ya da libs.versions.toml içinde en eski sürüm bulunamadı.');
  return { ios, android: Number(android) };
}
