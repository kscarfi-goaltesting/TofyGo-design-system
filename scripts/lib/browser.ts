// Betiklerin kullandığı Chromium. Makinede hazır duranı varsa o açılır, yoksa Playwright'ın kendi indirdiği.
import { existsSync } from 'node:fs';
import { createRequire } from 'node:module';

const ready = process.env.CHROMIUM ?? '/opt/pw-browsers/chromium';
export const { chromium } = createRequire(new URL('../../packages/react/package.json', import.meta.url))('playwright') as typeof import('playwright');
export const chromiumOptions = existsSync(ready) ? { executablePath: ready, args: ['--no-sandbox'] } : {};

/** Görüntü alan betiklerin günü, saati ve dili: takvimdeki "bugün" yer değiştirmesin, aynı ekran yarın da başka makinede de aynı çıksın. */
export const pictureDay = new Date('2026-12-24T09:00:00+03:00');
export const picturePlace = { timezoneId: 'Europe/Istanbul', locale: 'en-US' };

/**
 * Tarayıcı ekrandan uzun bir görüntüyü çekerken pencereyi bir an 1×1 piksele indirir. Kendini ölçen parçalar o ana göre küçülür,
 * düzelmeleri bir kare sürer ve görüntü arada kalabilir. O an sayfaya hiç duyurulmaz. İlk sayfadan önce çağrılır.
 */
export const steadyWindow = (target: Pick<import('playwright').Page, 'addInitScript'>) =>
  target.addInitScript(() => {
    const collapsed = () => innerWidth <= 1;
    for (const source of [window, window.visualViewport]) source?.addEventListener('resize', (event) => collapsed() && event.stopImmediatePropagation(), true);
    window.ResizeObserver = class extends ResizeObserver {
      constructor(tell: ResizeObserverCallback) {
        super((entries, observer) => collapsed() || tell(entries, observer));
      }
    };
  });

/** PNG'yi tarayıcının kendi kodlayıcısıyla WebP'ye çevirir: ek araç kurulmaz. */
export async function webp(page: import('playwright').Page, png: Buffer, quality = 0.8): Promise<Buffer> {
  const text = await page.evaluate(
    async ([data, wanted]) => {
      const bitmap = await createImageBitmap(await (await fetch(`data:image/png;base64,${data}`)).blob());
      const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
      canvas.getContext('2d')!.drawImage(bitmap, 0, 0);
      const bytes = new Uint8Array(await (await canvas.convertToBlob({ type: 'image/webp', quality: wanted })).arrayBuffer());
      let out = '';
      for (const byte of bytes) out += String.fromCharCode(byte);
      return btoa(out);
    },
    [png.toString('base64'), quality] as const,
  );
  return Buffer.from(text, 'base64');
}
