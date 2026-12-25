import { defineConfig } from 'tsdown';

/** `generated/` derlenmez: başka bir markanın paketi aynı `dist` ile başka bir `generated` demektir. */
export default defineConfig({
  entry: ['src/index.ts', 'src/index.native.ts', 'src/music.ts', 'src/music.native.ts', 'src/recorder.ts'],
  format: 'esm',
  platform: 'neutral',
  target: 'es2022',
  deps: { neverBundle: [/\/generated\//] },
  unbundle: true,
  dts: true,
  clean: true,
});
