import { describe, expect, it, vi } from 'vitest';
import {
  audioPlayer,
  audioRates,
  createSoundGate,
  isAudioBusy,
  isSpeechBusy,
  runMachine,
  speech,
  speechHelp,
  type AudioPlayerEvent,
  type SpeechEvent,
} from '../src/logic/index.ts';
import { trail } from './helpers.ts';

describe('ses kapısı', () => {
  it('kapıyı kimin tuttuğunu söyler: kelime, kayıt ya da kimse', () => {
    const gate = createSoundGate();
    expect(gate.get()).toBeNull();
    const release = gate.speak();
    expect(gate.get()).toBe('word');
    release();
    expect(gate.get()).toBeNull();
    const close = gate.record();
    expect(gate.get()).toBe('recording');
    close();
    expect(gate.get()).toBeNull();
  });

  it('mikrofon açılınca kelime durur; kayıt sürerken başlayan kelime de kaydı durdurur', () => {
    const gate = createSoundGate();
    const [stopWord, stopRecording] = [vi.fn(), vi.fn()];
    gate.speak(stopWord);
    gate.record(stopRecording);
    expect(stopWord).toHaveBeenCalledOnce();
    expect(gate.get()).toBe('recording');
    gate.speak();
    expect(stopRecording).toHaveBeenCalledOnce();
    expect(gate.get()).toBe('word');
  });

  it('`hush` çalan kelimeyi durdurur ve kapıyı açık bırakır', () => {
    const gate = createSoundGate();
    const stop = vi.fn();
    const release = gate.speak(stop);
    gate.hush();
    expect(stop).toHaveBeenCalledOnce();
    expect(gate.get()).toBeNull();
    release();
    expect(gate.get()).toBeNull();
  });

  it('yeni kelime öncekini durdurur; öncekinin bitişi kapıyı açmaz', () => {
    const gate = createSoundGate();
    const stopFirst = vi.fn();
    const releaseFirst = gate.speak(stopFirst);
    const releaseSecond = gate.speak();
    expect(stopFirst).toHaveBeenCalledTimes(1);
    releaseFirst();
    expect(gate.get()).toBe('word');
    releaseSecond();
    expect(gate.get()).toBeNull();
  });

  it('durdurma işlevi kendi kapısını kapatsa da yeni kelime sürer', () => {
    const gate = createSoundGate();
    const release: () => void = gate.speak(() => release());
    gate.speak();
    expect(gate.get()).toBe('word');
  });

  it('uygulama ses çalarken kapı kapalıdır; ekranın çaldığı ses durmaz, bir bileşenin kelimesi susar', () => {
    const gate = createSoundGate();
    const [stopScreen, stopWord] = [vi.fn(), vi.fn()];
    const releaseScreen = gate.speak(stopScreen, true);
    const letGo = gate.hold();
    expect(stopScreen).not.toHaveBeenCalled();
    releaseScreen();
    expect(gate.get()).toBe('word');
    letGo();
    expect(gate.get()).toBeNull();

    gate.speak(stopWord);
    gate.hold();
    expect(stopWord).toHaveBeenCalledOnce();
  });
});

describe('ses çalma', () => {
  const player = audioPlayer();
  const phases = (events: AudioPlayerEvent[]) => trail(player, events).map((state) => state.phase);

  it('gelir, çalar, biter', () => {
    expect(phases([{ type: 'play' }, { type: 'ready', duration: 2 }, { type: 'playing' }, { type: 'time', position: 1 }, { type: 'ended' }])).toEqual([
      'idle',
      'loading',
      'loading',
      'playing',
      'playing',
      'ended',
    ]);
  });

  it('bitince konum sonda durur, yeniden çalınca başa döner', () => {
    const ended = runMachine(player, [{ type: 'play' }, { type: 'ready', duration: 2 }, { type: 'playing' }, { type: 'ended' }]);
    expect(ended.position).toBe(2);
    expect(player.reduce(ended, { type: 'play' })).toMatchObject({ phase: 'loading', position: 0 });
  });

  it('gelirken durdurulursa geç gelen haberler onu başlatmaz', () => {
    const paused = runMachine(player, [{ type: 'play' }, { type: 'pause' }]);
    expect(paused.phase).toBe('paused');
    expect(player.reduce(paused, { type: 'playing' })).toBe(paused);
    expect(player.reduce(paused, { type: 'ended' })).toBe(paused);
  });

  it('durunca kaldığı yerden sürer', () => {
    const state = runMachine(player, [{ type: 'play' }, { type: 'playing' }, { type: 'time', position: 1.5 }, { type: 'pause' }, { type: 'play' }]);
    expect(state).toMatchObject({ phase: 'loading', position: 1.5 });
  });

  it('konum süreyi aşmaz, bittikten sonra geri sarınca durur', () => {
    const ended = runMachine(player, [{ type: 'play' }, { type: 'ready', duration: 10 }, { type: 'playing' }, { type: 'ended' }]);
    expect(player.reduce(ended, { type: 'seek', position: 4 })).toMatchObject({ phase: 'paused', position: 4 });
    expect(player.reduce(ended, { type: 'seek', position: 99 }).position).toBe(10);
    expect(player.reduce(ended, { type: 'seek', position: -1 }).position).toBe(0);
    expect(player.reduce(player.initial, { type: 'seek', position: Number.POSITIVE_INFINITY })).toBe(player.initial);
  });

  it('ses gelmezse yeniden denenebilir', () => {
    const error = runMachine(player, [{ type: 'play' }, { type: 'error' }]);
    expect(error.phase).toBe('error');
    expect(isAudioBusy(error.phase)).toBe(false);
    expect(player.reduce(error, { type: 'play' }).phase).toBe('loading');
  });

  it('yeni ses gelince konum ve süre silinir, seçilen hız kalır', () => {
    const state = runMachine(player, [{ type: 'rate', rate: 0.75 }, { type: 'play' }, { type: 'ready', duration: 9 }, { type: 'playing' }, { type: 'reset' }]);
    expect(state).toEqual({ phase: 'idle', position: 0, duration: null, rate: 0.75 });
  });

  it('hız anlaşılır aralıkta kalır, bilinmeyen süre yazılmaz', () => {
    expect(audioRates[0]).toBeLessThan(1);
    const fast = player.reduce(player.initial, { type: 'rate', rate: 9 });
    expect(fast.rate).toBe(2);
    expect(player.reduce(fast, { type: 'rate', rate: 9 })).toBe(fast);
    expect(audioPlayer(0).initial.rate).toBe(0.5);
    expect(player.reduce(player.initial, { type: 'ready', duration: Number.POSITIVE_INFINITY })).toBe(player.initial);
  });
});

describe('konuşma', () => {
  const machine = speech();
  const phases = (events: SpeechEvent[]) => trail(machine, events).map((state) => state.phase);

  it('izin ister, dinler, işler, duyar', () => {
    expect(phases([{ type: 'start' }, { type: 'listening' }, { type: 'stop' }, { type: 'heard', text: 'I like cats' }])).toEqual([
      'idle',
      'asking',
      'listening',
      'processing',
      'heard',
    ]);
  });

  it('izin verilmezse ya da cihaz dinleyemezse öbür yola geçilir', () => {
    expect(phases([{ type: 'start' }, { type: 'denied' }])).toEqual(['idle', 'asking', 'denied']);
    for (const type of ['unavailable', 'noisy', 'offline'] as const) expect(phases([{ type: 'start' }, { type }])).toEqual(['idle', 'asking', type]);
    expect(isSpeechBusy('denied')).toBe(false);
  });

  it('vazgeçtikten sonra gelen sonuç sayılmaz', () => {
    const state = runMachine(machine, [{ type: 'start' }, { type: 'listening' }, { type: 'cancel' }]);
    expect(state).toEqual({ phase: 'idle', text: null, misses: 0 });
    expect(machine.reduce(state, { type: 'heard', text: 'geç' })).toBe(state);
    expect(machine.reduce(state, { type: 'denied' })).toBe(state);
  });

  it('dinlerken ikinci başlatma sayılmaz; izin beklerken durdurmak vazgeçmektir', () => {
    const asking = runMachine(machine, [{ type: 'start' }]);
    expect(machine.reduce(asking, { type: 'start' })).toBe(asking);
    expect(machine.reduce(asking, { type: 'stop' }).phase).toBe('idle');
  });

  it('duyulmazsa yeniden denenir, önceki söz silinir', () => {
    const heard = runMachine(machine, [{ type: 'start' }, { type: 'listening' }, { type: 'heard', text: 'cat' }]);
    expect(machine.reduce(heard, { type: 'start' })).toEqual({ phase: 'asking', text: null, misses: 0 });
    expect(phases([{ type: 'start' }, { type: 'listening' }, { type: 'not-heard' }, { type: 'start' }]).at(-1)).toBe('asking');
  });

  it('kayıt kendiliğinden bitince de söz işlenir', () => {
    expect(phases([{ type: 'start' }, { type: 'listening' }, { type: 'processing' }, { type: 'heard', text: 'cat' }]).slice(-2)).toEqual(['processing', 'heard']);
  });

  it('duyulmadıkça yardım basamak basamak artar, duyulunca sıfırlanır; gürültü ve bağlantı çocuğa sayılmaz', () => {
    const miss: SpeechEvent[] = [{ type: 'start' }, { type: 'listening' }, { type: 'not-heard' }];
    const helps = [1, 2, 3, 4].map((times) => speechHelp(runMachine(machine, Array.from({ length: times }, () => miss).flat()).misses));
    expect(helps).toEqual(['again', 'slow', 'other-way', 'other-way']);
    expect(speechHelp(0)).toBe('none');
    const twice = runMachine(machine, [...miss, ...miss]);
    for (const type of ['noisy', 'offline', 'denied', 'unavailable'] as const) expect(runMachine(machine, [{ type: 'start' }, { type }], twice).misses).toBe(2);
    expect(runMachine(machine, [{ type: 'start' }, { type: 'heard', text: 'cat' }], twice).misses).toBe(0);
  });
});
