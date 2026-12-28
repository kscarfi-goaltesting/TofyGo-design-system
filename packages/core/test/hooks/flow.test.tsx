import { settleTouch } from '@ds/brand';
import { useEffect, type ReactNode } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { render, renderHook } from 'vitest-browser-react';
import { configure } from 'vitest-browser-react/pure';
import {
  celebrationTimeline,
  CharacterHoldContext,
  createCharacterStageRegistry,
  PlayerContext,
  type Player,
  resetWarnings,
  timing,
  useAnswerFlow,
  useBreathLimit,
  useCelebration,
  useCelebrationTimeline,
  useDayDone,
  useFrameOrder,
  useHeldMoment,
  useInkCounter,
  useJourney,
  useLessonProgress,
  useLoadingDelay,
  useMomentWhenLoaded,
  useSkillProgress,
  useScreens,
  useStopwatch,
  useCharacterStage,
  type SkillSet,
  type CharacterStageOptions,
  type CharacterStageView,
} from '../../src/logic/index.ts';
import { fakeClock } from '../helpers.ts';

// Katı kipte etkiler iki kez kurulur; yarım bırakılan zamanlayıcı burada ortaya çıkar.
configure({ reactStrictMode: true });
const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
beforeEach(resetWarnings);
afterEach(() => warn.mockClear());

it('denemeler katı kipte yapılır', async () => {
  const onMount = vi.fn();
  await renderHook(() => useEffect(onMount, []));
  expect(onMount).toHaveBeenCalledTimes(2);
});

describe('useAnswerFlow', () => {
  it('soru değişince baştan başlar, eski sorunun sonucu yenisine taşınmaz', async () => {
    const onResult = vi.fn();
    const { result, rerender, act } = await renderHook((props?: { questionId: string; answer: string }) => useAnswerFlow({ ...(props ?? { questionId: '1', answer: 'cat' }), onResult }), { initialProps: { questionId: '1', answer: 'cat' } });
    await act(() => result.current.choose('dog'));
    await act(() => result.current.proceed());
    await act(() => result.current.choose('cat'));
    expect(result.current).toMatchObject({ feedback: 'correct', attempts: 2 });
    await rerender({ questionId: '2', answer: 'dog' });
    expect(result.current).toMatchObject({ feedback: null, attempts: 0, isFinished: false });
    expect(result.current.option('dog')).toEqual({ status: 'idle', isOpen: true });
    await act(() => result.current.choose('dog'));
    expect(result.current.feedback).toBe('correct');
    expect(onResult.mock.calls).toEqual([[2, true], [1, true]]);
  });

  it('ipucunun sırası ikinci denemeden sonra gelir, soru bitince geçer; ipucu olmayan soruda hiç gelmez', async () => {
    const { result, act } = await renderHook(() => ({ hinted: useAnswerFlow({ answer: 'cat' }), plain: useAnswerFlow({ answer: 'cat', hasHint: false }) }));
    const both = (move: (flow: ReturnType<typeof useAnswerFlow>) => void) => act(() => [result.current.hinted, result.current.plain].forEach(move));
    const ready = () => [result.current.hinted.isHintReady, result.current.plain.isHintReady];
    await both((flow) => flow.choose('dog'));
    await both((flow) => flow.proceed());
    expect(ready()).toEqual([false, false]);
    await both((flow) => flow.choose('bird'));
    expect(ready()).toEqual([true, false]);
    await both((flow) => flow.proceed());
    expect(ready()).toEqual([true, false]);
    await both((flow) => flow.choose('cat'));
    expect(ready()).toEqual([false, false]);
  });

  it('sonucu bir kez bildirir, hareket bitince son hâline oturur', async () => {
    const clock = fakeClock();
    const onChoose = vi.fn();
    const onResult = vi.fn();
    const { result, act } = await renderHook(() => useAnswerFlow({ answer: 'cat', onChoose, onResult, clock }));
    await act(() => result.current.choose('dog'));
    expect(result.current.feedback).toBe('not-yet');
    await act(() => clock.advance(2019));
    expect(result.current.settled).toBe(false);
    await act(() => clock.advance(1));
    expect(result.current.settled).toBe(true);
    await act(() => result.current.choose('cat'));
    expect(onChoose.mock.calls).toEqual([['dog'], ['cat']]);
    expect(onResult.mock.calls).toEqual([[2, true]]);
  });

  it('dokunuş hareketi keser ve zamanlayıcı kalmaz', async () => {
    const clock = fakeClock();
    const { result, act } = await renderHook(() => useAnswerFlow({ answer: 'cat', clock }));
    await act(() => result.current.choose('cat'));
    expect(clock.pending()).toBe(1);
    await act(() => result.current.settle());
    expect(result.current).toMatchObject({ settled: true, isFinished: true });
    expect(clock.pending()).toBe(0);
  });

  it('aynı anda gelen iki dokunuş sırayla işlenir', async () => {
    const onResult = vi.fn();
    const { result, act } = await renderHook(() => useAnswerFlow({ answer: 'cat', onResult, clock: fakeClock() }));
    await act(() => {
      result.current.choose('dog');
      result.current.choose('cat');
      result.current.choose('fish');
    });
    expect(result.current).toMatchObject({ phase: 'correct', attempts: 2 });
    expect(onResult).toHaveBeenCalledTimes(1);
  });

  it('sunucudan gelen sonucu bekler', async () => {
    const { result, act } = await renderHook(() => useAnswerFlow({ clock: fakeClock() }));
    await act(() => result.current.choose('dog'));
    expect(result.current.option('dog').status).toBe('selected');
    await act(() => result.current.resolve(true));
    expect(result.current.option('dog').status).toBe('correct');
  });
});

describe('geri gitmeyen değerler', () => {
  it('ders ilerlemesi azalmaz, geliştirici bir kez uyarılır, yeni derste baştan başlar', async () => {
    const { result, rerender } = await renderHook((props?: { value: number; lessonId: string }) => useLessonProgress({ value: 0, total: 10, ...props }), {
      initialProps: { value: 6, lessonId: 'a' },
    });
    await rerender({ value: 4, lessonId: 'a' });
    await rerender({ value: 4, lessonId: 'a' });
    expect(result.current.value).toBe(6);
    expect(warn).toHaveBeenCalledTimes(1);
    await rerender({ value: 1, lessonId: 'b' });
    expect(result.current.value).toBe(1);
  });

  it('amblem dolu kalır, yeni parçalar arayla dolar, yeni şehirde boşalır', async () => {
    const initialProps: { skills: SkillSet; cityId: string } = { skills: { reading: true }, cityId: 'london' };
    const { result, rerender } = await renderHook((props?: typeof initialProps) => useSkillProgress(props ?? initialProps), { initialProps });
    expect(result.current.filling).toEqual([]);
    await rerender({ skills: { reading: true, speaking: true, writing: true }, cityId: 'london' });
    expect(result.current.filling.map((fill) => fill.delay)).toEqual([0, 110]);
    await rerender({ skills: {}, cityId: 'london' });
    expect(result.current.done).toEqual(['reading', 'speaking', 'writing']);
    expect(result.current.next).toEqual(['listening']);
    expect(warn).toHaveBeenCalledTimes(1);
    await rerender({ skills: {}, cityId: 'lisbon' });
    expect(result.current.done).toEqual([]);
  });

  it('art arda gelen mürekkep tek seferde duyurulur', async () => {
    const clock = fakeClock();
    const { result, rerender, act } = await renderHook((props?: { value: number }) => useInkCounter({ value: props?.value ?? 0, clock }), { initialProps: { value: 100 } });
    expect(result.current.news).toBeNull();
    await rerender({ value: 110 });
    await act(() => clock.advance(300));
    await rerender({ value: 125 });
    expect(result.current).toMatchObject({ value: 125, isIncreasing: true, news: null });
    await act(() => clock.advance(600));
    expect(result.current).toMatchObject({ isIncreasing: false, news: { gained: 25, total: 125 } });
    await rerender({ value: 90 });
    expect(result.current.value).toBe(125);
  });
});

describe('süre ve bekleme', () => {
  it('ileri sayan süre durur ve kaldığı yerden sürer', async () => {
    const clock = fakeClock();
    const { result, rerender, act } = await renderHook((running?: boolean) => useStopwatch({ running: running ?? false, clock }), { initialProps: true });
    await act(() => clock.advance(3500));
    expect(result.current).toBe(3);
    await rerender(false);
    await act(() => clock.advance(60_000));
    expect(result.current).toBe(3);
    await rerender(true);
    await act(() => clock.advance(499));
    expect(result.current).toBe(3);
    await act(() => clock.advance(1));
    expect(result.current).toBe(4);
  });

  it('kısa bekleme hiçbir şey göstermez', async () => {
    const clock = fakeClock();
    const { result, rerender, act } = await renderHook((active?: boolean) => useLoadingDelay(active ?? false, { clock }), { initialProps: true });
    expect(result.current).toBe('waiting');
    await act(() => clock.advance(900));
    await rerender(false);
    expect(result.current).toBe('idle');
    await act(() => clock.advance(10_000));
    expect(result.current).toBe('idle');
    await rerender(true);
    await act(() => clock.advance(1000));
    expect(result.current).toBe('loading');
    await act(() => clock.advance(7000));
    expect(result.current).toBe('long');
  });

  it('saat verilmezse cihazın saati kullanılır', async () => {
    const { result } = await renderHook(() => useLoadingDelay(true, { showAfter: 20, longAfter: 60 }));
    expect(result.current).toBe('waiting');
    await expect.poll(() => result.current).toBe('long');
  });

  it('mola yalnızca oynanan sürede dolar, görev bitince açılır', async () => {
    const clock = fakeClock();
    const onBreak = vi.fn();
    const onFinish = vi.fn();
    const { result, rerender, act } = await renderHook((isPlaying?: boolean) => useDayDone({ minutes: 20, isPlaying: isPlaying ?? false, onBreak, onFinish, clock }), {
      initialProps: true,
    });
    await act(() => clock.advance(10 * 60_000));
    await rerender(false);
    await act(() => clock.advance(60 * 60_000));
    expect(result.current.played).toBe(10 * 60_000);
    await rerender(true);
    await act(() => clock.advance(10 * 60_000));
    expect(result.current.phase).toBe('due');
    expect(onBreak).not.toHaveBeenCalled();
    await act(() => result.current.taskEnded());
    expect(result.current.phase).toBe('break');
    await act(() => result.current.finish());
    expect([onBreak.mock.calls.length, onFinish.mock.calls.length]).toEqual([1, 1]);
    expect(clock.pending()).toBe(0);
  });
});

describe('useJourney ve useCelebration', () => {
  it('karakter yeni durağa yürür ve bir kez varır', async () => {
    const clock = fakeClock();
    const onArrive = vi.fn();
    const { result, rerender, act } = await renderHook((current?: number) => useJourney({ stopCount: 4, current: current ?? 0, onArrive, clock }), { initialProps: 0 });
    const walk = async (steps: number) => {
      for (let step = 0; step < steps; step += 1) await act(() => clock.advance(170));
    };
    await rerender(1);
    expect(result.current).toMatchObject({ isWalking: true, at: 0, ratio: 0 });
    await walk(3);
    expect(result.current.ratio).toBe(0.5);
    await walk(3);
    expect(result.current).toMatchObject({ isWalking: false, at: 1 });
    expect(onArrive.mock.calls).toEqual([[1]]);
    await rerender(3);
    await act(() => result.current.arrive());
    expect(result.current.at).toBe(3);
    await rerender(0);
    await act(() => result.current.arrive());
    expect([0, 1, 2, 3].map(result.current.status)).toEqual(['current', 'done', 'done', 'done']);
    expect(clock.pending()).toBe(0);
  });

  it('kutlama bir kez açılır, süresi dolunca durur, dokunuş atlar', async () => {
    const clock = fakeClock();
    const onShow = vi.fn();
    const { result, act } = await renderHook(() => useCelebration({ onShow, clock }));
    await act(() => result.current.task(3));
    await act(() => clock.advance(1899));
    expect(result.current.show?.settled).toBe(false);
    await act(() => clock.advance(1));
    expect(result.current.show?.settled).toBe(true);
    await act(() => result.current.city('london'));
    await act(() => result.current.settle());
    await act(() => result.current.city('london'));
    expect(result.current.show).toMatchObject({ kind: 'city', settled: true });
    expect(onShow).toHaveBeenCalledTimes(2);
    expect(clock.pending()).toBe(0);
  });
});

describe('useCharacterStage', () => {
  const views: Record<string, CharacterStageView> = {};
  function Stage({ name, ...options }: { name: string } & CharacterStageOptions) {
    views[name] = useCharacterStage(options);
    return null;
  }

  it('istenen hareketi oynatır, aralara en az 400 ms nefes koyar', async () => {
    const clock = fakeClock();
    const registry = createCharacterStageRegistry();
    const onEnd = vi.fn();
    const { result, rerender, act } = await renderHook(
      (motion?: CharacterStageOptions['motion']) => useCharacterStage({ motion: motion ?? 'breathe', registry, clock, onEnd }),
      { initialProps: 'hello' },
    );
    expect(result.current).toMatchObject({ phase: 'playing', motion: 'hello', isActive: true });
    await act(() => clock.advance(1000));
    await act(() => result.current.end());
    expect(result.current).toMatchObject({ phase: 'breathing', motion: 'breathe' });
    await rerender('correct');
    expect(result.current.phase).toBe('breathing');
    await act(() => clock.advance(399));
    expect(result.current.phase).toBe('breathing');
    await act(() => clock.advance(1));
    expect(result.current).toMatchObject({ phase: 'playing', motion: 'correct' });
    expect(onEnd.mock.calls).toEqual([['hello']]);
    expect(warn).not.toHaveBeenCalled();
  });

  it('zamanlayıcı saatten erken çalsa da nefes biter: karakter takılıp kalmaz', async () => {
    const real = fakeClock();
    // Zamanlayıcı ile saat aynı sayaçtan okumaz: Node'da on zamanlayıcıdan biri bir milisaniye erken çalar.
    const clock = { ...real, setTimeout: (run: () => void, ms: number) => real.setTimeout(run, ms - 1) };
    const registry = createCharacterStageRegistry();
    const { result, rerender, act } = await renderHook((motion?: CharacterStageOptions['motion']) => useCharacterStage({ motion: motion ?? 'breathe', registry, clock }), { initialProps: 'hello' });
    await act(() => result.current.end());
    await rerender('correct');
    await act(() => real.advance(1000));
    expect(result.current).toMatchObject({ phase: 'playing', motion: 'correct' });
  });

  it('arayüz durana kadar bekler, bekleme bitmeden durdurulursa hiç oynamaz', async () => {
    const clock = fakeClock();
    const registry = createCharacterStageRegistry();
    const { result, rerender, act } = await renderHook((paused?: boolean) => useCharacterStage({ motion: 'correct', delay: 380, paused: paused ?? false, registry, clock }), {
      initialProps: false,
    });
    expect(result.current).toMatchObject({ phase: 'still', motion: 'correct' });
    await rerender(true);
    await act(() => clock.advance(1000));
    expect(result.current.phase).toBe('still');
    await rerender(false);
    await act(() => clock.advance(380));
    expect(result.current.phase).toBe('playing');
  });

  it('aynı hareket playKey ile yeniden oynar', async () => {
    const clock = fakeClock();
    const registry = createCharacterStageRegistry();
    const { result, rerender, act } = await renderHook((playKey?: number) => useCharacterStage({ motion: 'correct', playKey, registry, clock }), { initialProps: 1 });
    await act(() => result.current.end());
    await act(() => clock.advance(5000));
    expect(result.current.phase).toBe('breathing');
    await rerender(2);
    expect(result.current.phase).toBe('playing');
  });

  it('ikinci sahne açılınca ilki durur, kapanınca ilki sürer', async () => {
    const clock = fakeClock();
    const registry = createCharacterStageRegistry();
    const both = (second: boolean) => (
      <>
        <Stage name="first" motion="hello" registry={registry} clock={clock} />
        {second && <Stage name="second" motion="jump" registry={registry} clock={clock} />}
      </>
    );
    const screen = await render(both(false));
    expect(views['first']?.phase).toBe('playing');
    await screen.rerender(both(true));
    expect(views['first']).toMatchObject({ isActive: false, phase: 'still' });
    expect(views['second']).toMatchObject({ isActive: true, phase: 'playing' });
    expect(warn).toHaveBeenCalledTimes(1);
    await screen.rerender(both(false));
    expect(views['first']).toMatchObject({ isActive: true, phase: 'playing' });
    await screen.unmount();
    expect(registry.get()).toBeNull();
  });

  it('tutulan karakter sahneye çıkmaz: öndeki tek başına oynar, bırakılınca sıradaki kendi hareketine başlar', async () => {
    const clock = fakeClock();
    const registry = createCharacterStageRegistry();
    const both = (walks: boolean) => (
      <>
        {walks && <Stage name="walker" motion="walk" registry={registry} clock={clock} />}
        <CharacterHoldContext value={walks}>
          <Stage name="waiting" motion="hello" registry={registry} clock={clock} />
        </CharacterHoldContext>
      </>
    );
    const screen = await render(both(true));
    expect(views['walker']).toMatchObject({ isActive: true, phase: 'playing' });
    expect(views['waiting']).toMatchObject({ isActive: false, phase: 'still' });
    expect(warn).not.toHaveBeenCalled();
    await screen.rerender(both(false));
    expect(views['waiting']).toMatchObject({ isActive: true, phase: 'playing' });
    expect(warn).not.toHaveBeenCalled();
  });

  it('okunan ekranda nefes bir turdan sonra durur, yeni hareketten sonra yeniden sayılır', async () => {
    const { result, rerender, act } = await renderHook((playKey?: number) => useBreathLimit(1, playKey), { initialProps: 1 });
    expect(result.current.stopped).toBe(false);
    await act(() => result.current.loop());
    expect(result.current.stopped).toBe(true);
    await rerender(2);
    expect(result.current.stopped).toBe(false);
  });
});

describe('sıralama, ekran geçişi ve kutlamanın anları', () => {
  it('yerini bulan kare kilitlenir, öbürleri onun üstünden atlar', async () => {
    const answer = ['a', 'b', 'c', 'd'];
    const onOrder = vi.fn();
    const { result, rerender, act } = await renderHook((checked?: boolean) => useFrameOrder({ ids: ['c', 'b', 'a', 'd'], answer, checked, onOrder }), { initialProps: false });
    expect(result.current.status('b')).toBeNull();
    await rerender(true);
    expect(['a', 'b', 'c', 'd'].map(result.current.status)).toEqual(['not-yet', 'correct', 'not-yet', 'correct']);
    expect(result.current.free).toEqual([0, 2]);
    expect(result.current.next('c', 1)).toBe(2);
    expect(result.current.next('a', 1)).toBeUndefined();
    await rerender(false);
    let moved: readonly string[] = [];
    await act(() => {
      moved = result.current.place('c', 2);
      result.current.commit(moved);
    });
    expect(result.current.order).toEqual(answer);
    expect(onOrder.mock.calls).toEqual([[answer]]);
    // Taşıdıktan sonra kilit durur, taşınan karenin eski sonucu silinir.
    expect(result.current.status('b')).toBe('correct');
    expect(result.current.isDone).toBe(false);
    await rerender(true);
    expect(result.current.isDone).toBe(true);
  });

  it('eski ekran geçiş bitene kadar son hâliyle durur', async () => {
    const { result, rerender, act } = await renderHook((props?: { screenKey: string; children: string }) => useScreens(props ?? { screenKey: 'a', children: 'A' }), { initialProps: { screenKey: 'a', children: 'A' } });
    expect(result.current).toMatchObject({ run: 0, playing: false, leaving: null });
    await rerender({ screenKey: 'a', children: 'A2' });
    await rerender({ screenKey: 'b', children: 'B' });
    expect(result.current).toMatchObject({ run: 1, playing: true, now: { key: 'b', children: 'B' }, leaving: { key: 'a', children: 'A2' } });
    await act(() => result.current.end());
    expect(result.current).toMatchObject({ run: 1, playing: false, leaving: null });
  });

  it('görev ezgisi son akoru damganın ve karakterin elinin vurduğu karede çalacak kadar erken başlar', () => {
    // Damga 320. ms'de basar: ezgi onunla birlikte başlar. Karakter 1060. ms'de el çakar: ezgi onu bekler.
    expect(celebrationTimeline('stamp', 320, 3)).toEqual({ melody: 0, stamp: 0, first: 400, title: 730, ink: 950 });
    expect(celebrationTimeline('high-five', 1060, 1)).toEqual({ melody: 740, stamp: 740, first: 1140, title: 1250, ink: 1470 });
    // Karakteri olmayan markada bekleyecek vuruş yoktur.
    expect(celebrationTimeline('high-five', undefined, 1)).toMatchObject({ melody: 0, first: 400 });
  });

  it('şehir ezgisinde damga 760, kalkış 1080, iniş ve başlık 1700. ms’de vurur', () => {
    const { melody, stamp, first, title } = celebrationTimeline('jump', 270, 0);
    // Başlık yerine oturmadan değer: markanın eğrisi hedefi ilk geçtiği anda vurur.
    expect([melody, stamp + timing.stampLand, first + 270, Math.round(title + timing.place * settleTouch)]).toEqual([0, 760, 1080, 1700]);
  });

  it('süren sonuç bitmeden açılan kutlama onu bekler; oynatıcı yoksa beklemez', async () => {
    vi.useFakeTimers();
    let left = 250;
    const wrapper = ({ children }: { children: ReactNode }) => <PlayerContext value={{ play: () => 0, wait: () => left }}>{children}</PlayerContext>;
    const { result, act } = await renderHook(() => useHeldMoment('task-done'), { wrapper });
    expect(result.current).toBe(true);
    await act(() => vi.advanceTimersByTime(249));
    expect(result.current).toBe(true);
    left = 0;
    await act(() => vi.advanceTimersByTime(1));
    expect(result.current).toBe(false);
    const alone = await renderHook(() => useHeldMoment('task-done'));
    expect(alone.result.current).toBe(false);
    vi.useRealTimers();
  });

  it('sesi yeni açılan an dosyası gelince istenir; bir saniyede gelmezse istenmez', async () => {
    vi.useFakeTimers();
    const play = vi.fn(() => 200);
    let land = () => {};
    const load = () => new Promise<void>((done) => (land = done));
    const ask = async (player: Player) => {
      play.mockClear();
      const { result, act, unmount } = await renderHook(() => useMomentWhenLoaded(), { wrapper: ({ children }: { children: ReactNode }) => <PlayerContext value={player}>{children}</PlayerContext> });
      await act(() => result.current('switch-on'));
      // Cevaptan sonra ekran değişir.
      await unmount();
    };
    await ask({ play, load });
    await vi.advanceTimersByTimeAsync(300);
    expect(play).not.toHaveBeenCalled();
    land();
    await vi.advanceTimersByTimeAsync(0);
    expect(play.mock.calls).toEqual([['switch-on']]);
    await ask({ play, load });
    await vi.advanceTimersByTimeAsync(1000);
    land();
    await vi.advanceTimersByTimeAsync(0);
    expect(play).not.toHaveBeenCalled();
    await ask({ play, load: () => Promise.reject(new Error('inmedi')) });
    await vi.advanceTimersByTimeAsync(0);
    expect(play).not.toHaveBeenCalled();
    // Yüklemeyi bilmeyen oynatıcıdan hemen istenir.
    await ask({ play });
    expect(play.mock.calls).toEqual([['switch-on']]);
    vi.useRealTimers();
  });

  it('ezgi vaktinde bir kez istenir; hareket atlanırsa istenmez, son kare hemen görünür', async () => {
    vi.useFakeTimers();
    const onMelody = vi.fn();
    const timeline = { melody: 150, stamp: 0, first: 100, title: 200, ink: 300 };
    const { result, rerender, act } = await renderHook((playing?: boolean) => useCelebrationTimeline(timeline, playing ?? true, onMelody), { initialProps: true });
    expect(result.current('stamp')).toBe(false);
    await act(() => vi.advanceTimersByTime(100));
    expect([result.current('stamp'), result.current('first'), result.current('title')]).toEqual([true, true, false]);
    expect(onMelody).not.toHaveBeenCalled();
    await rerender(false);
    expect(result.current('ink')).toBe(true);
    await act(() => vi.advanceTimersByTime(400));
    expect(onMelody).not.toHaveBeenCalled();
    await rerender(true);
    await act(() => vi.advanceTimersByTime(400));
    expect(onMelody).toHaveBeenCalledTimes(1);
    vi.useRealTimers();
  });
});
