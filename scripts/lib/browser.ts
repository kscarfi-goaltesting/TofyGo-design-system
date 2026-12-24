// Betiklerin kullandığı Chromium. Makinede hazır duranı varsa o açılır, yoksa Playwright'ın kendi indirdiği.
import { existsSync } from 'node:fs';
import { createRequire } from 'node:module';

const ready = process.env.CHROMIUM ?? '/opt/pw-browsers/chromium';
export const { chromium } = createRequire(new URL('../../packages/react/package.json', import.meta.url))('playwright') as typeof import('playwright');
export const chromiumOptions = existsSync(ready) ? { executablePath: ready, args: ['--no-sandbox'] } : {};
