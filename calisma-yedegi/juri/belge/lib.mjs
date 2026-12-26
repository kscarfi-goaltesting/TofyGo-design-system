import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
export const B = 'http://127.0.0.1:6052/TofyGo-design-system';
export const OUT = '/tmp/claude-0/s/845220281294/scratchpad/juri/belge';
export const launch = () => chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
export const ctx = (b, w, h, o = {}) => b.newContext({ viewport: { width: w, height: h }, locale: 'tr-TR', colorScheme: o.dark ? 'dark' : 'light', hasTouch: w < 900, isMobile: w < 500, deviceScaleFactor: o.dsf ?? 1, reducedMotion: o.reduce ? 'reduce' : 'no-preference', ...o.extra });
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
