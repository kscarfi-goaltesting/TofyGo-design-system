import { cdp } from 'vitest/browser';

/** Sistemin yüksek karşıtlık renkleri açıkken dener, sonra kapatır. Yalnızca Chromium'da koşar. */
export async function withForcedColors(run: () => Promise<void>) {
  const set = (value: string) => cdp().send('Emulation.setEmulatedMedia', { features: [{ name: 'forced-colors', value }] });
  await set('active');
  try {
    await run();
  } finally {
    await set('none');
  }
}
