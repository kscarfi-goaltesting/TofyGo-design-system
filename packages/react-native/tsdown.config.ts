import { defineConfig } from 'tsdown';
import { devOnly } from '../../scripts/lib/dev-only.ts';
import { singleIcons } from '../../scripts/lib/single-icons.ts';

/** Her bileşen kendi dosyasında kalır. Reanimated'in Babel eklentisi bu dosyaları uygulamada işler, adlar bu yüzden değişmez. */
export default defineConfig({
  entry: ['src/index.ts'],
  format: 'esm',
  platform: 'neutral',
  target: 'es2022',
  unbundle: true,
  dts: true,
  clean: true,
  plugins: [devOnly, singleIcons],
});
