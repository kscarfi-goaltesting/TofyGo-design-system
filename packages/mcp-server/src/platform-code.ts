import { packages, type Platform } from './data.ts';

/**
 * Örnek kodun bir platformdaki hâli. Örnekler `@tofygo/ui` yazar, burada paketin adı gelir. Web'de sitenin kendi adresi olan
 * ses, video ve resim telefonda uygulamayla birlikte gider: `require`. Altyazıyı telefon ağdan alır, adresi tam yazılır.
 */
export function platformCode(text: string, platform: Platform): string {
  const code = text.replaceAll("'@tofygo/ui'", `'${packages[platform]}'`);
  if (platform === 'web') return code;
  return code
    .replace(/="\/([\w./-]+\.(?:mp3|mp4|webp))"/g, "={require('./$1')}")
    .replace(/'\/([\w./-]+\.(?:mp3|mp4|webp))'/g, "require('./$1')")
    .replace(/'\/([\w./-]+\.vtt)'/g, "'https://example.com/$1'");
}
