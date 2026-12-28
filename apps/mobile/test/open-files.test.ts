// Telefon denemesi bu listeye güvenir: açılan dosya adını yazmaz, açılmayan, hata veren ve hiç yanıt vermeyen yazar.
import assert from 'node:assert/strict';
import { mock, test } from 'node:test';

type Status = { isLoaded: boolean; duration: number; error?: string };
let open = 0;
let most = 0;

mock.module('expo-audio', {
  namedExports: {
    createAudioPlayer(source: string) {
      if (source === 'atar') throw new Error('dosya yok');
      most = Math.max(most, ++open);
      return {
        addListener(_name: string, tell: (status: Status) => void) {
          // Yükleme sürerken gelen haberin süresi sıfırdır.
          queueMicrotask(() => source !== 'susar' && tell({ isLoaded: false, duration: 0 }));
          if (source === 'açılır') setTimeout(() => tell({ isLoaded: true, duration: 0.2 }), 5);
          if (source === 'bozuk') setTimeout(() => tell({ isLoaded: false, duration: 0, error: 'çözülemedi' }), 5);
          if (source === 'boş') setTimeout(() => tell({ isLoaded: true, duration: 0 }), 5);
          return { remove() {} };
        },
        // `remove()` ses çözücüsünü bırakmaz: Android onlarcası birikince yeni dosya açmaz.
        remove() {},
        release: () => open--,
      };
    },
  },
});
const { unopened } = await import('../src/open-files.ts');

test('açılmayan dosyanın adı yazılır, açılanınki yazılmaz', async (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const steps: number[] = [];
  const result = unopened({ bir: 'açılır', iki: 'bozuk', üç: 'susar', dört: 'atar', beş: 'boş', altı: 'açılır' } as never, (tried) => steps.push(tried));
  let done = false;
  void result.then(() => (done = true));
  while (!done) {
    t.mock.timers.tick(100);
    await Promise.resolve();
  }
  assert.deepEqual(await result, ['iki', 'üç', 'dört', 'beş']);
  assert.deepEqual(steps, [1, 2, 3, 4, 5, 6]);
});

test('dosyalar sırayla açılır, açılan oynatıcı bırakılır', () => {
  assert.equal(most, 1);
  assert.equal(open, 0);
});
