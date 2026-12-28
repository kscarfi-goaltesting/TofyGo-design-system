import { existsSync } from 'node:fs';
import { playwright } from '@vitest/browser-playwright';
import { defineConfig } from 'vitest/config';
import { brandPlugin, chosenBrand } from '../brand/build/choose.ts';
import { brandsDir } from '../brand/build/read.ts';

/** `DS_BROWSERS=chromium,firefox,webkit` ile ses dosyaları üç tarayıcıda da açılır. */
const browsers = (process.env.DS_BROWSERS ?? 'chromium').split(',') as ('chromium' | 'firefox' | 'webkit')[];
const local = '/opt/pw-browsers/chromium';
const plugins = [brandPlugin(chosenBrand())];

export default defineConfig({
  test: {
    projects: [
      // Kurallar, kayıtçı ve telefon: `expo-audio` ile `expo-haptics` yerine telefon gibi davranan sahteler gelir.
      // Her dosyanın ilk denemesi paketi baştan içe aktarır: iş yükü altındaki makinede birkaç saniye sürer.
      { plugins, test: { name: 'node', environment: 'node', include: ['test/node/**/*.test.ts'], testTimeout: 15_000 } },
      // Ses gerçekten çözülür ve çalar, titreşim deseni tarayıcının kendi işlevine verilir.
      {
        plugins,
        server: { fs: { allow: ['../..', brandsDir] } },
        optimizeDeps: { include: ['react'] },
        test: {
          name: 'browser',
          include: ['test/browser/**/*.test.ts'],
          testTimeout: 15_000,
          browser: {
            enabled: true,
            headless: true,
            screenshotFailures: false,
            provider: playwright({ launchOptions: existsSync(local) && browsers.join() === 'chromium' ? { executablePath: local, args: ['--no-sandbox'] } : {} }),
            instances: browsers.map((browser) => ({ browser })),
          },
        },
      },
    ],
  },
});
