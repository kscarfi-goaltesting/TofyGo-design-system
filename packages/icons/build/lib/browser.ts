import { existsSync } from 'node:fs';
import { chromium, type Browser } from 'playwright';
import { hexOf, type Color } from '../../../tokens/build/css.ts';
import type { TokenTable } from '../../../tokens/build/load.ts';

/** Ortamda hazır Chromium varsa onu açar; yoksa Playwright'ınkini. */
export function launch(args: readonly string[] = []): Promise<Browser> {
  const ready = process.env['DS_CHROMIUM'] ?? '/opt/pw-browsers/chromium';
  return chromium.launch(existsSync(ready) ? { executablePath: ready, args: ['--no-sandbox', ...args] } : { args: [...args] });
}

/** Denetim sayfası markanın kendi zemin ve yazı rengiyle basılır. */
export function pageColors({ byId }: TokenTable, theme: 'light' | 'dark') {
  const color = (id: string) => hexOf(byId.get(id)!.values[`${theme}|child`] as Color);
  return { ground: color('surface.default'), text: color('text.default'), soft: color('text.soft'), line: color('border.divider'), mark: color('border.selected') };
}
