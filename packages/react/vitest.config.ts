import { existsSync } from 'node:fs';
import react from '@vitejs/plugin-react';
import { playwright } from '@vitest/browser-playwright';
import { defineConfig } from 'vitest/config';
import dsTokens from '@ds/tokens/postcss';
import { brandAliases, brandPlugin, chosenBrand } from '../brand/build/choose.ts';
import { brandsDir } from '../brand/build/read.ts';
import { trimmedDeps } from './build/behaviors.ts';

/** Bileşenler ve çekirdeğin hook'ları gerçek tarayıcıda denenir. `DS_BROWSERS=chromium,firefox,webkit` ile üçü birden. */
const browsers = (process.env.DS_BROWSERS ?? 'chromium').split(',') as ('chromium' | 'firefox' | 'webkit')[];
const local = '/opt/pw-browsers/chromium';
/** Başka markayla: `BRAND=acme pnpm test`. Test aynıdır, üretilen dosyalar o markadan okunur. */
const brand = chosenBrand();
/** React Aria'dan alınan parçalar baştan hazırlanır; test sırasında bulunursa sayfa yenilenir ve test düşer. */
const behaviors = ['Autocomplete', 'Dialog', 'Disclosure', 'DisclosureGroup', 'I18nProvider', 'Menu', 'Modal', 'Popover', 'Tabs', 'Toast', 'Tooltip', 'Slider', 'Select', 'ComboBox', 'ListBox', 'Calendar', 'RangeCalendar', 'DatePicker', 'TimeField', 'Toolbar'];

export default defineConfig({
  plugins: [brandPlugin(brand), react()],
  css: { postcss: { plugins: [dsTokens()] } },
  resolve: { alias: brandAliases(brand), dedupe: ['react', 'react-dom', 'vitest-browser-react', 'vitest'] },
  server: { fs: { allow: ['../..', brandsDir] } },
  optimizeDeps: {
    // Testler React Aria'nın yayınlanan, ayıklanmış hâliyle koşar.
    ...trimmedDeps,
    include: ['react', 'react-dom/client', 'react-dom/server', 'react/jsx-runtime', 'react/jsx-dev-runtime', 'vitest-browser-react', 'vitest-browser-react/pure', 'axe-core', 'jsqr', 'lottie-web/build/player/lottie_light.js', 'react-aria/useFocusVisible', 'react-aria/private/live-announcer/LiveAnnouncer', 'react-stately/useTooltipTriggerState', ...behaviors.map((name) => `react-aria-components/${name}`)],
  },
  test: {
    include: ['src/**/*.test.tsx', 'test/**/*.test.tsx', '../core/test/hooks/**/*.test.tsx'],
    setupFiles: ['../core/test/fixed-day.ts'],
    css: true,
    testTimeout: 8000,
    browser: {
      enabled: true,
      headless: true,
      screenshotFailures: false,
      provider: playwright({ launchOptions: existsSync(local) && browsers.join() === 'chromium' ? { executablePath: local, args: ['--no-sandbox'] } : {} }),
      instances: browsers.map((browser) => ({ browser })),
      viewport: { width: 390, height: 800 },
    },
  },
});
