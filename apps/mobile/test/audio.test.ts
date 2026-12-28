// Kitaptaki ses bağdaştırıcısı, iki telefonun çalıcısı gibi davranan sahtelerle denenir. İkisi `expo-audio` kaynağından okundu:
// iPhone: yer değiştirme bir an sonra biter, sesin sonunda gelen "çal" komutu boşa gider, yüklenmemiş seste yer değiştirmek uygulamayı kapatır.
// Android: biten sesin `isLoaded` özelliği yanlıştır (haberi doğru der), duraklatılmayan ses yer değişince kendiliğinden sürer.
import assert from 'node:assert/strict';
import { mock, test } from 'node:test';
import type { AudioAdapterEvent } from '@ds/react-native';

type Status = { isLoaded: boolean; duration: number; playing: boolean; isBuffering: boolean; didJustFinish: boolean; currentTime: number; error?: string };

const later = () => new Promise<void>((done) => setTimeout(done, 5));

abstract class Phone {
  playing = false;
  currentTime = 0;
  duration = 3;
  released = false;
  #tell: (status: Status) => void = () => {};
  abstract get isLoaded(): boolean;
  /** Durum haberindeki "yüklendi" sözü; Android'de özellikten ayrıdır. */
  abstract get told(): boolean;
  abstract load(): void;
  abstract pause(): void;
  abstract seekTo(position: number): Promise<void>;
  /** Ses sonuna geldi. */
  abstract finish(): void;
  /** Yer değiştikten sonra ulaşan eski bitiş haberi. */
  abstract finishLate(): void;
  protected abstract start(): void;
  addListener(_name: string, listener: (status: Status) => void) {
    this.#tell = listener;
    return { remove: () => (this.#tell = () => {}) };
  }
  report(extra: Partial<Status> = {}) {
    this.#tell({ isLoaded: this.told, duration: this.duration, playing: this.playing, isBuffering: false, didJustFinish: false, currentTime: this.currentTime, ...extra });
  }
  play() {
    assert.equal(this.released, false, 'bırakılmış çalıcıya "çal" denmez');
    this.start();
  }
  setPlaybackRate() {}
  /** Yalnızca listeden siler: ses çözücüsü açık kalır. */
  remove() {}
  release() {
    this.released = true;
  }
}

class IPhone extends Phone {
  isLoaded = false;
  #wish = false;
  get told() {
    return this.isLoaded;
  }
  load() {
    this.isLoaded = true;
    this.playing = this.#wish;
    this.report();
  }
  protected start() {
    if (!this.isLoaded) this.#wish = true;
    else if (this.currentTime < this.duration) this.playing = true;
  }
  pause() {
    this.#wish = false;
    this.playing = false;
  }
  async seekTo(position: number) {
    assert.equal(this.isLoaded, true, 'yüklenmemiş seste yer değiştirmek iPhone uygulamasını kapatır');
    await later();
    this.currentTime = position;
    this.report();
  }
  finish() {
    this.playing = false;
    this.currentTime = this.duration;
    this.report({ didJustFinish: true });
  }
  finishLate() {
    this.finish();
  }
}

class Android extends Phone {
  #state: 'buffering' | 'ready' | 'ended' = 'buffering';
  /** Çalıcının "hazır olunca çal" isteği. Ses bitince kendiliğinden kalkmaz. */
  #wish = false;
  get isLoaded() {
    return this.#state === 'ready';
  }
  get told() {
    return this.#state !== 'buffering';
  }
  load() {
    this.#state = 'ready';
    this.playing = this.#wish;
    this.report();
  }
  protected start() {
    this.#wish = true;
    if (this.#state === 'ready') this.playing = true;
  }
  pause() {
    this.#wish = false;
    this.playing = false;
  }
  async seekTo(position: number) {
    this.currentTime = position;
    this.playing = false;
    this.#state = 'buffering';
    this.report();
    void later().then(() => this.load());
  }
  finish() {
    this.#state = 'ended';
    this.playing = false;
    this.currentTime = this.duration;
    this.report({ didJustFinish: true });
  }
  finishLate() {
    this.report({ didJustFinish: true });
  }
}

let phone: Phone;
mock.module('expo-audio', { namedExports: { createAudioPlayer: () => phone, setAudioModeAsync: async () => {} } });
const { createAudio } = await import('../src/adapters/audio.ts');

const settle = async () => {
  for (let i = 0; i < 4; i += 1) await later();
};

for (const Kind of [IPhone, Android]) {
  const name = Kind === IPhone ? 'iPhone' : 'Android';
  const start = (loaded = true) => {
    phone = new Kind();
    const events: AudioAdapterEvent['type'][] = [];
    const adapter = createAudio('kelime.mp3', (event) => events.push(event.type));
    if (loaded) phone.load();
    return { adapter, events };
  };

  test(`${name}: ses bitince yeniden dinlenir`, async () => {
    const { adapter, events } = start();
    adapter.play();
    assert.equal(phone.playing, true, 'ilk dokunuş beklemez');
    phone.finish();
    adapter.seek(0);
    adapter.play();
    await settle();
    assert.equal(phone.playing, true);
    assert.equal(phone.currentTime, 0);
    phone.finish();
    assert.equal(events.filter((type) => type === 'ended').length, 2);
  });

  test(`${name}: başa sarılırken durdurulan ses başlamaz`, async () => {
    const { adapter } = start();
    adapter.play();
    phone.finish();
    adapter.seek(0);
    adapter.play();
    adapter.pause();
    await settle();
    assert.equal(phone.playing, false);
  });

  test(`${name}: bitmiş seste çubuk sürüklenince kendi kendine çalmaz`, async () => {
    const { adapter } = start();
    adapter.play();
    phone.finish();
    adapter.seek(1);
    await settle();
    assert.equal(phone.playing, false);
    assert.equal(phone.currentTime, 1);
  });

  test(`${name}: kelime sürerken yeniden dokununca eski sesin bittiği haberi sayılmaz`, async () => {
    const { adapter, events } = start();
    adapter.play();
    phone.currentTime = 2.9;
    adapter.seek(0);
    phone.finishLate();
    await settle();
    assert.equal(events.includes('ended'), false);
    assert.equal(phone.playing, true);
  });

  test(`${name}: ses yüklenmeden gelen yer, yüklenince uygulanır`, async () => {
    const { adapter, events } = start(false);
    adapter.seek(2);
    adapter.play();
    phone.report();
    assert.equal(phone.playing, false);
    assert.equal(events.includes('time'), false, 'çubuk bu arada başa dönmez');
    phone.load();
    await settle();
    assert.equal(phone.currentTime, 2);
    assert.equal(phone.playing, true);
  });

  test(`${name}: gelmeyen seste yer değiştirmek hiçbir şey yapmaz`, async () => {
    const { adapter, events } = start(false);
    adapter.play();
    phone.report({ error: 'dosya yok' });
    adapter.seek(0);
    await settle();
    assert.equal(events.includes('error'), true);
    assert.equal(phone.playing, false);
  });

  test(`${name}: bırakılan çalıcı sonradan başlamaz`, async () => {
    const { adapter } = start();
    adapter.play();
    phone.finish();
    adapter.seek(0);
    adapter.play();
    adapter.dispose();
    await settle();
    assert.equal(phone.released, true);
  });
}
