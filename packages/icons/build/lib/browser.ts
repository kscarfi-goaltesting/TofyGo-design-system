import { existsSync } from 'node:fs';
import { chromium, type Browser } from 'playwright';

/** Ortamda hazır Chromium varsa onu açar; yoksa Playwright'ınkini. */
export function launch(args: readonly string[] = []): Promise<Browser> {
  const ready = process.env['TOFYGO_CHROMIUM'] ?? '/opt/pw-browsers/chromium';
  return chromium.launch(existsSync(ready) ? { executablePath: ready, args: ['--no-sandbox', ...args] } : { args: [...args] });
}
