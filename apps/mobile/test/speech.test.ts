// Kitaptaki mikrofon bağdaştırıcısı: hangi haberi ne zaman verir, hangi hata hangi hâle döner.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { SpeechAdapterEvent } from '@ds/react-native';
import { NotAllowed, Offline, speechWith, TooNoisy, type ListenOptions } from '../src/adapters/speech.ts';

/** Uygulamanın yazdığı `listen` yerine: ne olacağını deneme söyler. */
function phone() {
  const events: SpeechAdapterEvent[] = [];
  let options!: ListenOptions;
  let answer!: (text: string | null) => void;
  let fail!: (error: Error) => void;
  const adapter = speechWith((given) => {
    options = given;
    return new Promise((resolve, reject) => ([answer, fail] = [resolve, reject]));
  })((event) => events.push(event));
  const settle = () => new Promise<void>((done) => setTimeout(done, 0));
  return { adapter, events, types: () => events.map(({ type }) => type), listen: () => options, answer: (text: string | null) => (answer(text), settle()), fail: (error: Error) => (fail(error), settle()) };
}

test('"kayıt kapandı" haberi dokunuşla değil, mikrofon kapanınca gider', async () => {
  const { adapter, types, listen, answer, events } = phone();
  adapter.start();
  listen().onStart();
  adapter.stop();
  await listen().finished;
  assert.deepEqual(types(), ['listening']);
  listen().onStop();
  assert.deepEqual(types(), ['listening', 'processing']);
  await answer('cat');
  assert.deepEqual(events.at(-1), { type: 'heard', text: 'cat' });
});

test('hiçbir şey duyulmadıysa yanlış cevap değil, "duyulmadı" gider', async () => {
  const { adapter, types, answer } = phone();
  adapter.start();
  await answer(null);
  assert.deepEqual(types(), ['not-heard']);
});

for (const [error, type] of [[new NotAllowed(), 'denied'], [new TooNoisy(), 'noisy'], [new Offline(), 'offline'], [new Error('başka'), 'unavailable']] as const)
  test(`${error.constructor.name} → ${type}`, async () => {
    const { adapter, types, fail } = phone();
    adapter.start();
    await fail(error);
    assert.deepEqual(types(), [type]);
  });

test('vazgeçilen dinlemeden hiçbir haber gelmez', async () => {
  const { adapter, types, listen, answer } = phone();
  adapter.start();
  adapter.cancel();
  assert.equal(listen().signal.aborted, true);
  listen().onStop();
  await answer('cat');
  assert.deepEqual(types(), []);
});
