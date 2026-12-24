import { existsSync } from 'node:fs';
import react from '@vitejs/plugin-react';
import { playwright } from '@vitest/browser-playwright';
import { defineConfig } from 'vitest/config';
import tofygoTokens from '@tofygo/tokens/postcss';

/** Bileşenler ve çekirdeğin hook'ları gerçek tarayıcıda denenir. `TOFYGO_BROWSERS=chromium,firefox,webkit` ile üçü birden. */
const browsers = (process.env.TOFYGO_BROWSERS ?? 'chromium').split(',') as ('chromium' | 'firefox' | 'webkit')[];
const local = '/opt/pw-browsers/chromium';
/** React Aria'dan alınan parçalar baştan hazırlanır; test sırasında bulunursa sayfa yenilenir ve test düşer. */
const behaviors = ['Dialog', 'Disclosure', 'DisclosureGroup', 'I18nProvider', 'Menu', 'Modal', 'Popover', 'Tabs', 'Toast', 'Tooltip', 'Slider', 'Select', 'ComboBox', 'ListBox', 'Calendar', 'DatePicker', 'TimeField', 'TagGroup', 'Toolbar'];

export default defineConfig({
  plugins: [react()],
  css: { postcss: { plugins: [tofygoTokens()] } },
  resolve: { dedupe: ['react', 'react-dom', 'vitest-browser-react', 'vitest'] },
  server: { fs: { allow: ['../..'] } },
  optimizeDeps: {
    include: ['react', 'react-dom/client', 'react/jsx-runtime', 'react/jsx-dev-runtime', 'vitest-browser-react', 'vitest-browser-react/pure', 'axe-core', 'lottie-web/build/player/lottie_light.js', 'react-aria/useFocusVisible', 'react-aria/private/live-announcer/LiveAnnouncer', 'react-stately/useTooltipTriggerState', ...behaviors.map((name) => `react-aria-components/${name}`)],
  },
  test: {
    include: ['src/**/*.test.tsx', 'test/**/*.test.tsx', '../core/test/hooks/**/*.test.tsx'],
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
