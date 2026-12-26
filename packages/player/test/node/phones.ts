// İki telefonun ses oynatıcısı gibi davranan sahteler. Davranışlar `expo-audio` kaynağından okundu, cihazda da ölçüldü:
// iPhone: sarmak zaman alır, bitmeden gelen "çal" yutulur, sesin sonunda "çal" boşa gider, yüklenmemiş seste sarmak uygulamayı kapatır.
// Android: biten sesin çalma isteği açık kalır, durdurulmadan sarılırsa kendiliğinden yeniden çalar.
// İkisi: `remove()` oynatıcıyı yalnızca listeden siler, ses çözücüsü açık kalır. Onu `release()` bırakır; ikinci kez çağrılması zararsızdır.
import { vi } from 'vitest';

type Status = { isLoaded: boolean; didJustFinish: boolean; error?: string };

/** Dosyanın yüklenmesi ve sarılması bu kadar sürer, ms. */
export const loadTime = 20;
export const seekTime = 30;

export class FakePlayer {
  volume = 1;
  loop = false;
  playing = false;
  released = false;
  position = 0;
  seeks = 0;
  seekTime = seekTime;
  /** Sesin durduğu yerden başladığı anlar, ms. */
  readonly starts: number[] = [];
  readonly file: string;
  readonly #phone: 'ios' | 'android';
  #loaded = false;
  #seeking = false;
  #wish = false;
  #tell: ((status: Status) => void) | undefined;

  constructor(file: string, phone: 'ios' | 'android', broken: boolean) {
    this.file = file;
    this.#phone = phone;
    setTimeout(() => {
      if (this.released) return;
      if (broken) return this.#report({ error: 'açılamadı' });
      this.#loaded = true;
      this.#report();
      if (this.#wish) this.#begin();
    }, loadTime);
  }
  #report(extra: Partial<Status> = {}) {
    this.#tell?.({ isLoaded: this.#loaded, didJustFinish: false, ...extra });
  }
  #begin() {
    if (!this.playing) this.starts.push(Date.now());
    this.playing = true;
  }
  #alive(what: string) {
    if (this.released) throw new Error(`bırakılmış oynatıcıda "${what}": uygulama kapanır`);
  }
  addListener(_name: string, listener: (status: Status) => void) {
    this.#tell = listener;
    return { remove: () => (this.#tell = undefined) };
  }
  play() {
    this.#alive('play');
    if (this.#phone === 'ios' && this.#seeking) return;
    this.#wish = true;
    if (!this.#loaded || this.#seeking || this.position === Infinity) return;
    this.#begin();
  }
  pause() {
    this.#alive('pause');
    this.#wish = false;
    this.playing = false;
  }
  seekTo(position: number): Promise<void> {
    this.#alive('seekTo');
    if (!this.#loaded) throw new Error('yüklenmemiş seste sarmak uygulamayı kapatır');
    this.seeks++;
    this.#seeking = true;
    this.playing = false;
    return new Promise((done) =>
      setTimeout(() => {
        this.#seeking = false;
        this.position = position;
        if (this.#phone === 'android' && this.#wish && !this.released) this.#begin();
        done();
      }, this.seekTime),
    );
  }
  /** Ses sonuna geldi. */
  finish() {
    this.playing = false;
    this.position = Infinity;
    this.#report({ didJustFinish: true });
  }
  /** Sesin yeri değiştikten sonra ulaşan eski bitiş haberi. */
  tellLate() {
    this.#report({ didJustFinish: true });
  }
  remove() {
    this.#alive('remove');
  }
  release() {
    this.released = true;
    this.playing = false;
  }
}

export interface Phone {
  players: FakePlayer[];
  /** Dosyanın son kurulan oynatıcısı */
  of(file: string): FakePlayer;
  broken: Set<string>;
  hits: [at: number, how: string][];
  modes: { at: number; silent: boolean | undefined }[];
  /** `setAudioModeAsync` bu kadar sürer, ms. */
  modeTime: number;
  app(state: 'active' | 'background'): void;
}

/** Sahte telefonu kurar. Ardından `import()` ile açılan modüller onu görür. */
export function phoneOf(os: 'ios' | 'android', { version = 35, pad = false, files = [] as readonly string[] } = {}): Phone {
  const listeners = new Set<(state: string) => void>();
  const appState = { currentState: 'active', addEventListener: (_name: string, listener: (state: string) => void) => (listeners.add(listener), { remove: () => listeners.delete(listener) }) };
  const phone: Phone = {
    players: [],
    of: (file) => phone.players.filter((player) => player.file === file).at(-1)!,
    broken: new Set(),
    hits: [],
    modes: [],
    modeTime: 5,
    app(state) {
      appState.currentState = state;
      listeners.forEach((listener) => listener(state));
    },
  };
  const hit = (how: string) => Promise.resolve(void phone.hits.push([Date.now(), how]));
  const named = Object.fromEntries(files.map((file) => [file, file]));
  vi.resetModules();
  vi.doMock('react-native', () => ({ Platform: { OS: os, Version: os === 'ios' ? '26.1' : version, isPad: pad }, AppState: appState }));
  vi.doMock('expo-haptics', () => ({ impactAsync: hit, selectionAsync: () => hit('selection'), performAndroidHapticsAsync: hit }));
  vi.doMock('expo-audio', () => ({
    createAudioPlayer(file: string) {
      const player = new FakePlayer(file, os, phone.broken.has(file));
      phone.players.push(player);
      return player;
    },
    setAudioModeAsync(mode: { playsInSilentMode?: boolean }) {
      phone.modes.push({ at: Date.now(), silent: mode.playsInSilentMode });
      return new Promise<void>((done) => setTimeout(done, phone.modeTime));
    },
  }));
  // `require('….m4a')` telefonda dosyanın numarasıdır. Burada adı yeter.
  vi.doMock('../../generated/native/sounds.js', () => ({ soundFiles: named }));
  vi.doMock('../../generated/native/music.js', () => ({ musicFiles: named }));
  return phone;
}

/**
 * Paketi o telefonda baştan açar, sonra saati sıfırdan sahte kurar.
 * İçe aktarırken saat gerçektir: sahte saatte test aracının kendi beklemesi de durur, yüklü makinede deneme asılı kalır.
 */
export async function freshPackage() {
  vi.useRealTimers();
  const parts = { ...(await import('../../src/index.native.ts')), ...(await import('../../src/music.native.ts')), soundGate: (await import('@ds/core')).soundGate };
  vi.useFakeTimers({ now: 0 });
  return parts;
}
