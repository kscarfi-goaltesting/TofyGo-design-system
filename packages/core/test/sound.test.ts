import { describe, expect, it, vi } from 'vitest';
import {
  audioPlayer,
  audioRates,
  canPlayEffect,
  createSoundGate,
  isAudioBusy,
  isSpeechBusy,
  runMachine,
  speech,
  type AudioPlayerEvent,
  type SpeechEvent,
} from '../src/logic/index.ts';
import { trail } from './helpers.ts';

describe('ses kapısı', () => {
  it('kelime çalarken efekt susar, bitince döner', () => {
    const gate = createSoundGate();
    expect(canPlayEffect(true, gate)).toBe(true);
    const release = gate.speak();
    expect(canPlayEffect(true, gate)).toBe(false);
    release();
    expect(canPlayEffect(true, gate)).toBe(true);
    expect(canPlayEffect(false, gate)).toBe(false);
  });

  it('yeni kelime öncekini durdurur; öncekinin bitişi kapıyı açmaz', () => {
    const gate = createSoundGate();
    const stopFirst = vi.fn();
    const releaseFirst = gate.speak(stopFirst);
    const releaseSecond = gate.speak();
    expect(stopFirst).toHaveBeenCalledTimes(1);
    releaseFirst();
    expect(gate.get()).toBe(true);
    releaseSecond();
    expect(gate.get()).toBe(false);
  });

  it('durdurma işlevi kendi kapısını kapatsa da yeni kelime sürer', () => {
    const gate = createSoundGate();
    const release: () => void = gate.speak(() => release());
    gate.speak();
    expect(gate.get()).toBe(true);
  });

  it('uygulama ses çalarken kapı kapalıdır; ekranın çaldığı ses durmaz, bir bileşenin kelimesi susar', () => {
    const gate = createSoundGate();
    const [stopScreen, stopWord] = [vi.fn(), vi.fn()];
    const releaseScreen = gate.speak(stopScreen, true);
    const letGo = gate.hold();
    expect(stopScreen).not.toHaveBeenCalled();
    releaseScreen();
    expect(gate.get()).toBe(true);
    letGo();
    expect(gate.get()).toBe(false);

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
    expect(phases([{ type: 'start' }, { type: 'unavailable' }])).toEqual(['idle', 'asking', 'unavailable']);
    expect(isSpeechBusy('denied')).toBe(false);
  });

  it('vazgeçtikten sonra gelen sonuç sayılmaz', () => {
    const state = runMachine(machine, [{ type: 'start' }, { type: 'listening' }, { type: 'cancel' }]);
    expect(state).toEqual({ phase: 'idle', text: null });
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
    expect(machine.reduce(heard, { type: 'start' })).toEqual({ phase: 'asking', text: null });
    expect(phases([{ type: 'start' }, { type: 'listening' }, { type: 'not-heard' }, { type: 'start' }]).at(-1)).toBe('asking');
  });
});
