import { defineConfig } from 'vitest/config';

/** Saf işlevlerin testleri; tarayıcı gerekmez. `test/hooks` gerçek React ve tarayıcı ister, bu ayar onları koşturmaz. */
export default defineConfig({
  test: {
    environment: 'node',
    include: ['test/**/*.test.ts'],
  },
});
