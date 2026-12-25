import { defineConfig } from 'tsdown';

/** `generated/` derlenmez: başka bir markanın paketi aynı `dist` ile başka bir `generated` demektir. */
export default defineConfig({
  entry: ['src/index.ts', 'src/messages.ts', 'src/names.ts', 'src/letters.ts'],
  format: 'esm',
  platform: 'neutral',
  target: 'es2022',
  deps: { neverBundle: [/\/generated\//] },
  unbundle: true,
  dts: true,
  clean: true,
});
