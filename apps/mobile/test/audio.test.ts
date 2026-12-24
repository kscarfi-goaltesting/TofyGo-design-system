// Kitaptaki ses bağdaştırıcısı, iPhone'un çalıcısı gibi davranan bir sahteyle denenir:
// yer değiştirme bir an sonra biter, sesin sonunda gelen "çal" komutu boşa gider.
import assert from 'node:assert/strict';
import { mock, test } from 'node:test';
import type { AudioAdapterEvent } from '@tofygo/react-native';

type Status = { isLoaded: boolean; duration: number; playing: boolean; isBuffering: boolean; didJustFinish: boolean; currentTime: number; error?: string };

class Phone {
  isLoaded = true;
  playing = false;
  currentTime = 0;
  duration = 3;
  removed = false;
  #tell: (status: Status) => void = () => {};
  addListener(_name: string, listener: (status: Status) => void) {
    this.#tell = listener;
    return { remove: () => (this.#tell = () => {}) };
  }
  report(extra: Partial<Status> = {}) {
    this.#tell({ isLoaded: this.isLoaded, duration: this.duration, playing: this.playing, isBuffering: false, didJustFinish: false, currentTime: this.currentTime, ...extra });
  }
  play() {
    assert.equal(this.removed, false, 'bırakılmış çalıcıya "çal" denmez');
    if (this.currentTime < this.duration) this.playing = true;
  }
  pause() {
    this.playing = false;
  }
  setPlaybackRate() {}
  async seekTo(position: number) {
    assert.equal(this.isLoaded, true, 'yüklenmemiş seste yer değiştirmek iPhone uygulamasını kapatır');
    await later();
    this.currentTime = position;
    this.report();
  }
  remove() {
    this.removed = true;
  }
  finish() {
    this.playing = false;
    this.currentTime = this.duration;
    this.report({ didJustFinish: true });
  }
}

const later = () => new Promise<void>((done) => setTimeout(done, 5));
let phone: Phone;
mock.module('expo-audio', { namedExports: { createAudioPlayer: () => phone, setAudioModeAsync: async () => {} } });
const { createAudio } = await import('../src/adapters/audio.ts');

function start(loaded = true) {
  phone = new Phone();
  phone.isLoaded = loaded;
  const events: AudioAdapterEvent['type'][] = [];
  const adapter = createAudio('kelime.mp3', (event) => events.push(event.type));
  return { adapter, events };
}

test('ses bitince yeniden dinlenir', async () => {
  const { adapter, events } = start();
  adapter.play();
  assert.equal(phone.playing, true, 'ilk dokunuş beklemez');
  phone.finish();
  adapter.seek(0);
  adapter.play();
  await later();
  await later();
  assert.equal(phone.playing, true);
  assert.equal(phone.currentTime, 0);
  phone.finish();
  assert.equal(events.filter((type) => type === 'ended').length, 2);
});

test('başa sarılırken durdurulan ses başlamaz', async () => {
  const { adapter } = start();
  phone.currentTime = phone.duration;
  adapter.seek(0);
  adapter.play();
  adapter.pause();
  await later();
  await later();
  assert.equal(phone.playing, false);
});

test('bitmiş seste çubuk sürüklenince kendi kendine çalmaz', async () => {
  const { adapter } = start();
  adapter.play();
  phone.finish();
  adapter.seek(1);
  await later();
  await later();
  assert.equal(phone.playing, false);
  assert.equal(phone.currentTime, 1);
});

test('kelime sürerken yeniden dokununca eski sesin bittiği haberi sayılmaz', async () => {
  const { adapter, events } = start();
  adapter.play();
  phone.currentTime = 2.9;
  adapter.seek(0);
  phone.finish();
  await later();
  await later();
  assert.equal(events.includes('ended'), false);
  assert.equal(phone.playing, true);
});

test('ses yüklenmeden gelen yer, yüklenince uygulanır', async () => {
  const { adapter, events } = start(false);
  adapter.seek(2);
  adapter.play();
  phone.report();
  assert.equal(phone.playing, false);
  assert.equal(events.includes('time'), false, 'çubuk bu arada başa dönmez');
  phone.isLoaded = true;
  phone.report();
  await later();
  await later();
  assert.equal(phone.currentTime, 2);
  assert.equal(phone.playing, true);
});

test('bırakılan çalıcı sonradan başlamaz', async () => {
  const { adapter } = start();
  phone.currentTime = phone.duration;
  adapter.seek(0);
  adapter.play();
  adapter.dispose();
  await later();
  await later();
  assert.equal(phone.playing, false);
});
