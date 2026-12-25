import type { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { renderHook } from 'vitest-browser-react';
import { configure } from 'vitest-browser-react/pure';
import {
  createSoundGate,
  PlayerContext,
  timing,
  toSharedAudio,
  useAudioPlayer,
  useMoment,
  useSpeaking,
  useSpeech,
  useSpeechHelp,
  type AudioAdapterEvent,
  type Clock,
  type CreateAudio,
  type CreateSpeech,
  type SpeechAdapterEvent,
  useWatchedAudio,
} from '../../src/logic/index.ts';

configure({ reactStrictMode: true });

/** Çağrıları yazan sahte çalıcı. */
function fakeAudio(onPlay?: (emit: (event: AudioAdapterEvent) => void) => void) {
  const made: { source: string | number; emit: (event: AudioAdapterEvent) => void; log: string[] }[] = [];
  const createAudio: CreateAudio = (source, emit) => {
    const log: string[] = [];
    made.push({ source, emit, log });
    return {
      play: () => {
        log.push('play');
        onPlay?.(emit);
      },
      pause: () => log.push('pause'),
      seek: (position) => log.push(`seek ${position}`),
      setRate: (rate) => log.push(`rate ${rate}`),
      dispose: () => log.push('dispose'),
    };
  };
  return { made, createAudio };
}

/** Çağrıları yazan sahte mikrofon. */
function fakeSpeech() {
  const made: { emit: (event: SpeechAdapterEvent) => void; log: string[] }[] = [];
  const createSpeech: CreateSpeech = (emit) => {
    const log: string[] = [];
    made.push({ emit, log });
    return { start: () => log.push('start'), stop: () => log.push('stop'), cancel: () => log.push('cancel'), dispose: () => log.push('dispose') };
  };
  return { made, createSpeech };
}

/** Elle ilerletilen saat. */
function fakeClock() {
  let now = 0;
  const timers = new Map<number, { at: number; run: () => void }>();
  let last = 0;
  const clock = {
    now: () => now,
    setTimeout: (run: () => void, ms: number) => {
      timers.set(++last, { at: now + ms, run });
      return last;
    },
    clearTimeout: (id: number) => void timers.delete(id),
  } as unknown as Clock;
  return {
    clock,
    pass(ms: number) {
      now += ms;
      for (const [id, timer] of [...timers]) {
        if (timer.at > now) continue;
        timers.delete(id);
        timer.run();
      }
    },
  };
}

describe('useAudioPlayer', () => {
  it('ses ilk dokunuşa kadar kurulmaz; çalarken efekt kapısı kapalıdır', async () => {
    const gate = createSoundGate();
    const { made, createAudio } = fakeAudio();
    const onPhaseChange = vi.fn();
    const { result, act } = await renderHook(() => useAudioPlayer({ source: 'cat.mp3', createAudio, onPhaseChange, gate }));
    expect(made).toHaveLength(0);
    await act(() => result.current.play());
    expect(gate.get()).toBe('word');
    expect(made[0]).toMatchObject({ source: 'cat.mp3', log: ['rate 1', 'play'] });
    await act(() => {
      made[0]?.emit({ type: 'ready', duration: 2 });
      made[0]?.emit({ type: 'playing' });
    });
    expect(result.current).toMatchObject({ phase: 'playing', duration: 2, isBusy: true });
    await act(() => made[0]?.emit({ type: 'ended' }));
    expect(gate.get()).toBeNull();
    expect(onPhaseChange.mock.calls.flat()).toEqual(['loading', 'playing', 'ended']);
    await act(() => result.current.play());
    expect(made).toHaveLength(1);
    expect(made[0]?.log.slice(-2)).toEqual(['seek 0', 'play']);
  });

  it('çalıcı hemen "başladı" derse haber kaçmaz', async () => {
    const { createAudio } = fakeAudio((emit) => emit({ type: 'playing' }));
    const { result, act } = await renderHook(() => useAudioPlayer({ source: 'cat.mp3', createAudio, gate: createSoundGate() }));
    await act(() => result.current.play());
    expect(result.current.phase).toBe('playing');
  });

  it('başka kelime başlayınca bu durur, kapı kapalı kalır', async () => {
    const gate = createSoundGate();
    const first = fakeAudio();
    const second = fakeAudio();
    const { result, act } = await renderHook(() => ({
      a: useAudioPlayer({ source: 'a.mp3', createAudio: first.createAudio, gate }),
      b: useAudioPlayer({ source: 'b.mp3', createAudio: second.createAudio, gate }),
      isSpeaking: useSpeaking(gate),
    }));
    await act(() => result.current.a.play());
    await act(() => result.current.b.play());
    expect(result.current.a.phase).toBe('paused');
    expect(first.made[0]?.log.at(-1)).toBe('pause');
    expect(result.current.isSpeaking).toBe(true);
    await act(() => result.current.b.toggle());
    expect(result.current.isSpeaking).toBe(false);
  });

  it('ses değişince eskisi bırakılır; sayfa kapanınca kapı açılır', async () => {
    const gate = createSoundGate();
    const { made, createAudio } = fakeAudio();
    const { result, rerender, act, unmount } = await renderHook(
      // İşlev her çizimde yeniden kurulsa da çalan ses bırakılmaz.
      (source?: string) => useAudioPlayer({ source: source ?? '', createAudio: (...values) => createAudio(...values), gate }),
      { initialProps: 'a.mp3' },
    );
    await act(() => result.current.play());
    await rerender('a.mp3');
    expect(made[0]?.log).not.toContain('dispose');
    await rerender('b.mp3');
    expect(made[0]?.log.at(-1)).toBe('dispose');
    expect(result.current).toMatchObject({ phase: 'idle', position: 0 });
    expect(gate.get()).toBeNull();
    await act(() => result.current.play());
    expect(made[1]?.source).toBe('b.mp3');
    await unmount();
    expect(made[1]?.log.at(-1)).toBe('dispose');
    expect(gate.get()).toBeNull();
  });

  it('ses gelmezse yeniden denemede yeni çalıcı kurulur, seçilen hız korunur', async () => {
    const { made, createAudio } = fakeAudio();
    const { result, act } = await renderHook(() => useAudioPlayer({ source: 'cat.mp3', createAudio, gate: createSoundGate() }));
    await act(() => result.current.setRate(0.75));
    await act(() => result.current.play());
    await act(() => made[0]?.emit({ type: 'error' }));
    expect(result.current.phase).toBe('error');
    await act(() => result.current.play());
    expect(made).toHaveLength(2);
    expect(made[0]?.log.at(-1)).toBe('dispose');
    expect(made[1]?.log).toEqual(['rate 0.75', 'play']);
  });

  it('dışarıdan verilen hız çalan sese de uygulanır', async () => {
    const { made, createAudio } = fakeAudio();
    const gate = createSoundGate();
    const { result, rerender, act } = await renderHook((rate?: number) => useAudioPlayer({ source: 'cat.mp3', createAudio, rate: rate ?? 1, gate }), { initialProps: 1 });
    await act(() => result.current.play());
    await rerender(1.25);
    expect(result.current.rate).toBe(1.25);
    expect(made[0]?.log.at(-1)).toBe('rate 1.25');
  });

  it('paylaşılan ses istenen hızda baştan çalar; hız söylenmezse son hızda kalır', async () => {
    const { made, createAudio } = fakeAudio((emit) => emit({ type: 'playing' }));
    const { result, act } = await renderHook(() => toSharedAudio(useAudioPlayer({ source: 'cat.mp3', createAudio, shared: true })));
    const since = (count: number) => made.at(-1)!.log.slice(count);
    await act(() => result.current.replay('slow'));
    expect(since(0)).toContain('rate 0.75');
    expect(since(0)).toContain('play');
    await act(() => made.at(-1)!.emit({ type: 'ended' }));
    let before = made.at(-1)!.log.length;
    await act(() => result.current.replay());
    expect(since(before).filter((line) => line.startsWith('rate') && line !== 'rate 0.75')).toEqual([]);
    expect(since(before)).toContain('play');
    await act(() => made.at(-1)!.emit({ type: 'ended' }));
    before = made.at(-1)!.log.length;
    await act(() => result.current.replay('normal'));
    expect(since(before)).toContain('rate 1');
    expect(since(before)).toContain('play');
  });

  it('hatadan sonra yeni çalıcı kaldığı yerden başlar', async () => {
    const { made, createAudio } = fakeAudio();
    const { result, act } = await renderHook(() => useAudioPlayer({ source: 'story.mp3', createAudio }));
    await act(() => result.current.play());
    await act(() => {
      made[0]?.emit({ type: 'ready', duration: 60 });
      made[0]?.emit({ type: 'playing' });
      made[0]?.emit({ type: 'time', position: 42 });
      made[0]?.emit({ type: 'error' });
    });
    await act(() => result.current.play());
    expect(made[1]?.log).toEqual(['rate 1', 'seek 42', 'play']);
  });

  it('izlenen çalıcı bir sınıf örneği olabilir; bırakılınca ses bitmiş sayılır', async () => {
    const log: string[] = [];
    let send: (event: AudioAdapterEvent) => void = () => {};
    class Player {
      play() {
        log.push('play');
      }
      pause() {
        log.push('pause');
      }
      seek(position: number) {
        log.push(`seek ${position}`);
      }
      setRate(rate: number) {
        log.push(`rate ${rate}`);
      }
      dispose() {
        log.push('dispose');
      }
    }
    const { result, act } = await renderHook(() =>
      useWatchedAudio((_source, emit) => {
        send = emit;
        return new Player();
      }),
    );
    const player = result.current.createAudio('cat.mp3', () => {});
    player.setRate(1);
    player.seek(3);
    player.play();
    await act(() => send({ type: 'playing' }));
    expect(result.current.speaking).toBe(true);
    await act(() => player.dispose());
    expect(result.current.speaking).toBe(false);
    await act(() => send({ type: 'error' }));
    expect(result.current.failed).toBe(true);
    await act(() => player.pause());
    expect(result.current.failed).toBe(false);
    expect(log).toEqual(['rate 1', 'seek 3', 'play', 'dispose', 'pause']);
  });
});

describe('useSpeech', () => {
  it('dinlerken çalan kelime durur, duyulan söz bir kez bildirilir', async () => {
    const gate = createSoundGate();
    const audio = fakeAudio();
    const mic = fakeSpeech();
    const onHeard = vi.fn();
    const { result, act } = await renderHook(() => ({
      word: useAudioPlayer({ source: 'cat.mp3', createAudio: audio.createAudio, gate }),
      speech: useSpeech({ createSpeech: mic.createSpeech, onHeard, gate }),
    }));
    await act(() => result.current.word.play());
    await act(() => result.current.speech.toggle());
    expect(result.current.word.phase).toBe('paused');
    expect(result.current.speech.phase).toBe('asking');
    await act(() => mic.made[0]?.emit({ type: 'listening' }));
    await act(() => result.current.speech.toggle());
    expect(result.current.speech.phase).toBe('processing');
    await act(() => mic.made[0]?.emit({ type: 'heard', text: 'cat' }));
    expect(onHeard.mock.calls).toEqual([['cat']]);
    expect(gate.get()).toBeNull();
    expect(mic.made[0]?.log).toEqual(['start', 'stop']);
  });

  it('ses yüksekliği bileşeni yenilemez, bitince sıfırlanır', async () => {
    const mic = fakeSpeech();
    const gate = createSoundGate();
    let renders = 0;
    const { result, act } = await renderHook(() => {
      renders += 1;
      return useSpeech({ createSpeech: mic.createSpeech, gate });
    });
    await act(() => result.current.start());
    await act(() => mic.made[0]?.emit({ type: 'listening' }));
    const before = renders;
    await act(() => {
      for (const level of [0.2, 0.9, 4]) mic.made[0]?.emit({ type: 'level', level });
    });
    expect(renders).toBe(before);
    expect(result.current.level.get()).toBe(1);
    await act(() => result.current.cancel());
    expect(result.current.level.get()).toBe(0);
  });

  it('izin beklerken durdurmak vazgeçmektir; sayfa kapanınca mikrofon bırakılır', async () => {
    const gate = createSoundGate();
    const mic = fakeSpeech();
    const { result, act, unmount } = await renderHook(() => useSpeech({ createSpeech: mic.createSpeech, gate }));
    await act(() => result.current.start());
    await act(() => result.current.stop());
    expect(result.current.phase).toBe('idle');
    expect(mic.made[0]?.log).toEqual(['start', 'cancel']);
    await act(() => result.current.start());
    await unmount();
    expect(mic.made[0]?.log.at(-1)).toBe('dispose');
    expect(gate.get()).toBeNull();
  });

  /** Olup biten her şey sırasıyla tek listede: anlar, mikrofonun komutları ve kapının hâli. */
  async function talk(durations: Partial<Record<string, number>> = {}, speaker?: 'child' | 'adult') {
    const log: string[] = [];
    const gate = createSoundGate();
    const time = fakeClock();
    let emit: (event: SpeechAdapterEvent) => void = () => {};
    const createSpeech: CreateSpeech = (next) => {
      emit = next;
      return { start: () => log.push('mikrofon açıldı'), stop: () => log.push('mikrofon kapandı'), cancel: () => log.push('vazgeçildi'), dispose: () => {} };
    };
    const player = {
      play: (moment: string) => {
        log.push(`an ${moment}, kapı ${gate.get()}`);
        return durations[moment] ?? 0;
      },
    };
    const wrapper = ({ children }: { children: ReactNode }) => <PlayerContext value={player}>{children}</PlayerContext>;
    const hook = await renderHook(() => ({ speech: useSpeech({ createSpeech, gate, clock: time.clock, speaker }), moment: useMoment(gate) }), { wrapper });
    return { log, gate, ...hook, send: (event: SpeechAdapterEvent) => hook.act(() => emit(event)), pass: (ms: number) => hook.act(() => time.pass(ms)) };
  }

  it('"sıra sende" bütünüyle duyulur, kayıt ancak ondan sonra açılır; kayıt kapanınca "kayıt bitti" duyulur', async () => {
    const { log, gate, result, act, send, pass } = await talk({ 'your-turn': 206 });
    await act(() => result.current.speech.start());
    expect(log).toEqual(['an your-turn, kapı null']);
    await pass(205);
    expect(log).toHaveLength(1);
    await pass(1);
    expect(log.at(-1)).toBe('mikrofon açıldı');
    expect(gate.get()).toBe('recording');
    await send({ type: 'listening' });
    // Kayıt sürerken istenen hiçbir an çalmaz ve hissedilmez.
    await act(() => void result.current.moment('tap'));
    await act(() => result.current.speech.stop());
    expect(log.slice(1)).toEqual(['mikrofon açıldı', 'mikrofon kapandı']);
    await send({ type: 'processing' });
    expect(log.at(-1)).toBe('an recorded, kapı null');
    await send({ type: 'heard', text: 'cat' });
    expect(log.filter((line) => line.includes('recorded'))).toHaveLength(1);
  });

  it('söz hemen tanınırsa sonuç "kayıt bitti"nin bitmesini bekler; vazgeçilirse hiç gelmez', async () => {
    const { log, result, act, send, pass } = await talk({ recorded: 320 });
    const talkOnce = async () => {
      await act(() => result.current.speech.start());
      await send({ type: 'listening' });
      await act(() => result.current.speech.stop());
      await send({ type: 'heard', text: 'cat' });
    };
    await talkOnce();
    expect(log.at(-1)).toBe('an recorded, kapı null');
    expect(result.current.speech.phase).toBe('processing');
    await pass(319);
    expect(result.current.speech.phase).toBe('processing');
    await pass(1);
    expect(result.current.speech).toMatchObject({ phase: 'heard', text: 'cat' });
    await talkOnce();
    await act(() => result.current.speech.cancel());
    await pass(1000);
    expect(result.current.speech.phase).toBe('idle');
  });

  it('ses kapalıysa sonuç hiç beklemez', async () => {
    const { result, act, send } = await talk();
    await act(() => result.current.speech.start());
    await send({ type: 'listening' });
    await send({ type: 'heard', text: 'cat' });
    expect(result.current.speech.phase).toBe('heard');
  });

  it('uygulamanın kendi çaldığı kelime bitmeden ne "sıra sende" duyulur ne mikrofon açılır', async () => {
    const { log, gate, result, act, pass } = await talk({ 'your-turn': 206 });
    const done = gate.hold();
    await act(() => result.current.speech.start());
    await pass(1000);
    expect([result.current.speech.phase, log]).toEqual(['asking', []]);
    await act(() => done());
    expect(log).toEqual(['an your-turn, kapı null']);
    await pass(206);
    expect(log.at(-1)).toBe('mikrofon açıldı');
  });

  it('uygulamanın kelimesi beklenirken vazgeçilirse kelime bitince de bir şey olmaz', async () => {
    const { log, gate, result, act, pass } = await talk({ 'your-turn': 206 });
    const done = gate.hold();
    await act(() => result.current.speech.start());
    await act(() => result.current.speech.stop());
    await act(() => done());
    await pass(1000);
    expect([result.current.speech.phase, log]).toEqual(['idle', []]);
  });

  it('ses ve titreşim kapalıysa mikrofon dokunuşla birlikte açılır', async () => {
    const { log, result, act } = await talk();
    await act(() => result.current.speech.start());
    expect(log).toEqual(['an your-turn, kapı null', 'mikrofon açıldı']);
  });

  it('"sıra sende" çalarken vazgeçilirse mikrofon hiç açılmaz ve "kayıt bitti" de duyulmaz', async () => {
    const { log, result, act, pass } = await talk({ 'your-turn': 206 });
    await act(() => result.current.speech.start());
    await act(() => result.current.speech.stop());
    await pass(1000);
    expect(result.current.speech.phase).toBe('idle');
    expect(log).toEqual(['an your-turn, kapı null']);
  });

  it('izin verilmezse biten bir kayıt yoktur: "kayıt bitti" duyulmaz', async () => {
    const { log, result, act, send } = await talk();
    await act(() => result.current.speech.start());
    await send({ type: 'denied' });
    expect(log.join()).not.toContain('recorded');
  });

  it.each([
    ['child', timing.speechStart, timing.speechPause],
    ['adult', timing.speechStartAdult, timing.speechPauseAdult],
  ] as const)('sessizlikte bekler: %s için ilk söze %i ms, duraksamaya %i ms', async (speaker, start, pause) => {
    const { log, result, act, send, pass } = await talk({}, speaker);
    await act(() => result.current.speech.start());
    await send({ type: 'listening' });
    await send({ type: 'level', level: 0 });
    await pass(start - 1);
    expect(log.at(-1)).toBe('mikrofon açıldı');
    // Söz başlayınca sayaç durur, sonraki sessizlikte daha kısa beklenir.
    await send({ type: 'level', level: 0.6 });
    await pass(start);
    expect(log.at(-1)).toBe('mikrofon açıldı');
    await send({ type: 'level', level: 0.02 });
    await pass(pause - 1);
    expect(log.at(-1)).toBe('mikrofon açıldı');
    await pass(1);
    expect(log.at(-1)).toBe('mikrofon kapandı');
    expect(result.current.speech.phase).toBe('processing');
  });

  it('çocuk yetişkinden uzun beklenir', () => {
    expect(timing.speechStart).toBeGreaterThan(timing.speechStartAdult);
    expect(timing.speechPause).toBeGreaterThan(timing.speechPauseAdult);
  });
});

describe('useSpeechHelp', () => {
  it('duyulmayınca örneği önce olağan, sonra yavaş ister; üçüncüde istemez', async () => {
    vi.useFakeTimers();
    try {
      const onSample = vi.fn();
      const { result, rerender, act } = await renderHook((props?: { phase: 'idle' | 'asking' | 'not-heard' | 'heard'; misses: number }) => useSpeechHelp({ ...(props ?? { phase: 'idle', misses: 0 }), onSample }), {
        initialProps: { phase: 'idle', misses: 0 },
      });
      const wait = () => act(() => vi.advanceTimersByTimeAsync(timing.characterBreath));
      expect(result.current).toBe('none');
      await rerender({ phase: 'not-heard', misses: 1 });
      expect(onSample).not.toHaveBeenCalled();
      await wait();
      expect(onSample.mock.calls).toEqual([['normal']]);
      await rerender({ phase: 'asking', misses: 1 });
      await rerender({ phase: 'not-heard', misses: 2 });
      await wait();
      expect(result.current).toBe('slow');
      expect(onSample.mock.calls).toEqual([['normal'], ['slow']]);
      await rerender({ phase: 'not-heard', misses: 3 });
      await wait();
      expect(result.current).toBe('other-way');
      expect(onSample).toHaveBeenCalledTimes(2);
    } finally {
      vi.useRealTimers();
    }
  });

  it('çocuk beklemeden yeniden dokunursa örnek çalmaz', async () => {
    vi.useFakeTimers();
    try {
      const onSample = vi.fn();
      const { rerender, act } = await renderHook((phase?: 'not-heard' | 'asking') => useSpeechHelp({ phase: phase ?? 'asking', misses: 1, onSample }), { initialProps: 'not-heard' });
      await rerender('asking');
      await act(() => vi.advanceTimersByTimeAsync(timing.characterBreath * 2));
      expect(onSample).not.toHaveBeenCalled();
    } finally {
      vi.useRealTimers();
    }
  });
});
