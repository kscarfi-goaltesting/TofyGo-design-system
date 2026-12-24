import { cdp } from 'vitest/browser';

/** Bu görünümü testten açan komut yalnızca Chromium'da var: `it.skipIf(!canForceColors)`. */
export const canForceColors = navigator.userAgent.includes('Chrome');

/** Sistemin yüksek karşıtlık renkleri açıkken dener, sonra kapatır. */
export async function withForcedColors(run: () => Promise<void>) {
  const set = (value: string) => cdp().send('Emulation.setEmulatedMedia', { features: [{ name: 'forced-colors', value }] });
  await set('active');
  try {
    await run();
  } finally {
    await set('none');
  }
}
