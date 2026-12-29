import { hasCharacter } from '@ds/brand';
import { characterMotionNames, enMessages, type CharacterMotion } from '@ds/core';
import { characterMotions } from '@ds/motion';
import { characterStillSources } from '@ds/motion/native/stills';
import { getTokens } from '@ds/tokens/native';
import { act, fireEvent, userEvent, waitFor } from '@testing-library/react-native';
import { AppState, Text, type AppStateStatus } from 'react-native';
import { render } from '../../test/render.tsx';
import { styleOf } from '../../test/style-of.ts';
import { SceneContext } from '../internal/scene.ts';
import { CharacterStage } from './CharacterStage.tsx';

/** Çizimin açılması sürer; test onu bekletebilir, sonra `animationLoaded` ile açar. */
const mockDrawing = { opensAtOnce: true };
jest.mock('lottie-react-native', () => {
  const { createElement, useEffect } = jest.requireActual<typeof import('react')>('react');
  const { View } = jest.requireActual<typeof import('react-native')>('react-native');
  const Lottie = ({ source: _source, autoPlay: _autoPlay, ...rest }: { source: unknown; autoPlay: boolean; onAnimationLoaded: () => void }) => {
    // eslint-disable-next-line react-hooks/exhaustive-deps -- gerçek Lottie de yalnızca ilk yüklemede haber verir
    useEffect(() => (mockDrawing.opensAtOnce ? rest.onAnimationLoaded() : undefined), []);
    return createElement(View, { ...rest, testID: 'lottie' } as object);
  };
  return { __esModule: true, default: Lottie };
});

const user = userEvent.setup();
const hidden = { includeHiddenElements: true };
type Screen = Awaited<ReturnType<typeof render>>;

/** Ekrandaki duran kareler. */
const stills = (screen: Screen) => screen.container.queryAll((node) => node.type === 'Image').map((node) => node.props.source as unknown);
const still = (motion: CharacterMotion) => characterStillSources[motion];

/** Markanın çiziminde karakter kenardan mı geliyor? */
const comesFromEdge = hasCharacter && characterMotions['pass-by'].trim.start === 0;

// Maskotu olmayan markada sahne boştur; onu internal/bare-brand.test.tsx denetler.
(hasCharacter ? describe : describe.skip)('CharacterStage', () => {
  it('hareketi bir kez oynar, bitince haber verir', async () => {
    const onEnd = jest.fn();
    const { getByTestId } = await render(<CharacterStage motion="hello" onEnd={onEnd} />);
    expect(getByTestId('lottie', hidden).props.loop).toBe(false);
    await fireEvent(getByTestId('lottie', hidden), 'animationFinish', false);
    expect(onEnd.mock.calls).toEqual([['hello']]);
  });

  it('azaltılmış harekette oynamaz ama uygulamayı bekletmez', async () => {
    const onEnd = jest.fn();
    const { queryByTestId, play } = await render(<CharacterStage motion="jump" onEnd={onEnd} />, { motion: 'reduce' });
    expect(queryByTestId('lottie', hidden)).toBeNull();
    await waitFor(() => expect(onEnd.mock.calls).toEqual([['jump']]));
    expect(play).not.toHaveBeenCalled();
  });

  it('sırasını beklerken hareketin başladığı duruşta durur', async () => {
    const screen = await render(<CharacterStage motion="stamp" delay={60_000} />);
    expect(stills(screen)).toEqual([still('breathe')]);
    await screen.update(<CharacterStage motion="listen" delay={60_000} />);
    expect(stills(screen)).toEqual([still('listen')]);
    await screen.update(<CharacterStage motion="pass-by" delay={60_000} />);
    // Kenardan gelen karakter gelmeden görünmez.
    expect(stills(screen)).toEqual(comesFromEdge ? [] : [still('breathe')]);
  });

  it('hareket değişince eskisi, yenisi açılana kadar yerinde durur: karakter kaybolmaz', async () => {
    mockDrawing.opensAtOnce = false;
    const screen = await render(<CharacterStage motion="breathe" />);
    const layers = () => screen.queryAllByTestId('lottie', hidden);
    const seen = () => layers().map((layer) => styleOf(layer).opacity ?? 1);
    // İlk çizim açılana kadar duran kare görünür.
    expect([stills(screen), seen()]).toEqual([[still('breathe')], [0]]);
    await fireEvent(layers()[0]!, 'animationLoaded');
    expect([stills(screen), seen()]).toEqual([[], [1]]);
    await screen.update(<CharacterStage motion="walk" />);
    expect([stills(screen), seen()]).toEqual([[], [1, 0]]);
    await fireEvent(layers()[1]!, 'animationLoaded');
    expect([stills(screen), seen()]).toEqual([[], [1]]);
    // Durup yeniden başlayınca da çizim açılana kadar duran kare görünür.
    await screen.update(<CharacterStage motion="walk" paused />);
    expect([stills(screen), seen()]).toEqual([[still('walk')], []]);
    await screen.update(<CharacterStage motion="walk" />);
    expect([stills(screen), seen()]).toEqual([[still('walk')], [0]]);
    mockDrawing.opensAtOnce = true;
  });

  it('sahne değişince karakter tek karede boy değiştirmez, yeni boyuna oturur', async () => {
    const small = (['stamp', 'jump'] as const).find((name) => characterMotions[name].stand);
    if (!small) return;
    const screen = await render(<CharacterStage motion="breathe" />);
    type Resize = { animationName?: [{ from: { transform: object[] }; to: { transform: object[] } }]; animationDuration?: [number] };
    const resize = () => {
      let view = screen.getAllByTestId('lottie', hidden)[0]!;
      while (view.parent && !(styleOf(view) as Resize).animationName) view = view.parent;
      return styleOf(view) as Resize;
    };
    expect(resize().animationName).toBeUndefined();
    await screen.update(<CharacterStage motion={small} />);
    const { scale } = characterMotions[small].stand!;
    const [smaller] = resize().animationName!;
    expect(smaller.from.transform).toContainEqual({ scale: 1 / scale });
    expect(smaller.to.transform).toContainEqual({ scale: 1 });
    expect(resize().animationDuration).toEqual([getTokens({ theme: 'light' }).motion.place.duration]);
    await screen.update(<CharacterStage motion="breathe" />);
    expect(resize().animationName![0].from.transform).toContainEqual({ scale });
  });

  it('iz bırakan hareket bitince son karesinde kalır, öbürleri nefese döner', async () => {
    const { getByRole, getByTestId, update } = await render(<CharacterStage motion="stamp" />);
    await fireEvent(getByTestId('lottie', hidden), 'animationFinish', false);
    expect(getByRole('img').props['aria-label']).toBe(enMessages.CharacterStage.stamp);
    await update(<CharacterStage motion="correct" />);
    await waitFor(() => expect(getByRole('img').props['aria-label']).toBe(enMessages.CharacterStage.correct));
    await fireEvent(getByTestId('lottie', hidden), 'animationFinish', false);
    expect(getByRole('img').props['aria-label']).toBe(enMessages.CharacterStage.breathe);
  });

  it('kenardan gelen karakter yarıda kesilince duran karesine geçer', async () => {
    const onEnd = jest.fn();
    const screen = await render(
      <>
        <CharacterStage motion="pass-by" onEnd={onEnd} />
        <Text>Ekran</Text>
      </>,
    );
    await fireEvent(screen.getByText('Ekran'), 'startShouldSetResponderCapture');
    expect(onEnd.mock.calls).toEqual([['pass-by']]);
    if (!comesFromEdge) return;
    expect(screen.queryByTestId('lottie', hidden)).toBeNull();
    expect(stills(screen)).toEqual([still('pass-by')]);
  });

  it('hareket açılmazsa duran karesinde kalır, uygulamayı bekletmez', async () => {
    const onEnd = jest.fn();
    const screen = await render(<CharacterStage motion="correct" onEnd={onEnd} />);
    await fireEvent(screen.getByTestId('lottie', hidden), 'animationFailure', 'Çizim açılmadı.');
    expect(onEnd.mock.calls).toEqual([['correct']]);
    expect(screen.queryByTestId('lottie', hidden)).toBeNull();
    expect(stills(screen)).toEqual([still('correct')]);
  });

  it('karaktere dokununca selam verir', async () => {
    const onEnd = jest.fn();
    const { getByRole, getByTestId } = await render(<CharacterStage motion="breathe" interactive onEnd={onEnd} />);
    await user.press(getByRole('button', { name: enMessages.CharacterStage.greet }));
    await fireEvent(getByTestId('lottie', hidden), 'animationFinish', false);
    expect(onEnd).toHaveBeenCalledWith('hello');
  });

  it.each([{ grounded: true }, { size: 'fill' }] as const)('kenara basan karakterin dokunma alanı bastığı karta değmez: %j', async (given) => {
    const { getByRole } = await render(<CharacterStage motion="breathe" {...given} interactive />);
    expect(getByRole('button')).toHaveStyle({ top: 0, bottom: 8, height: 'auto' });
  });

  it('uygulama arkada kalınca durur, dönünce sürer', async () => {
    let send: (state: AppStateStatus) => void = () => {};
    jest.mocked(AppState.addEventListener).mockImplementationOnce((_name, handler) => {
      send = handler as typeof send;
      return { remove() {} } as never;
    });
    const { queryByTestId } = await render(<CharacterStage motion="listen" />);
    expect(queryByTestId('lottie', hidden)).toBeTruthy();
    await act(async () => send('background'));
    expect(queryByTestId('lottie', hidden)).toBeNull();
    await act(async () => send('active'));
    expect(queryByTestId('lottie', hidden)).toBeTruthy();
  });

  it('önce hareketi oynar, sonra pozunda kalır', async () => {
    const { getByTestId, queryByTestId, getByRole } = await render(<CharacterStage motion="hello" pose="welcome" size="xl" />);
    expect(getByRole('img').props['aria-label']).toBe(enMessages.CharacterStage.welcome);
    await fireEvent(getByTestId('lottie', hidden), 'animationFinish', false);
    expect(queryByTestId('lottie', hidden)).toBeNull();
  });

  it('kenardan bakan karakter tam ekranda kutusunun altından taşmaz', async () => {
    const { container, update } = await render(<CharacterStage motion="peek-in" size="xl" paused />);
    const below = () => {
      const { top, height } = styleOf(container.queryAll((node) => styleOf(node).overflow === 'hidden' && typeof styleOf(node).top === 'string')[0]!);
      return Number.parseFloat(String(top)) + Number.parseFloat(String(height)) - 100;
    };
    expect(below()).toBeCloseTo(0);
    // Öbür duruşların altındaki saydam pay kutunun dışında kalır.
    await update(<CharacterStage motion="hello" size="xl" paused />);
    expect(below()).toBeGreaterThan(1);
  });

  it('tam ekranda hiçbir hareketin başı kutusunun üstünden taşmaz: zıplayan, ekranın kenarında kesilmez', async () => {
    const { container, update } = await render(<CharacterStage motion="hello" size="xl" paused />);
    const above: Partial<Record<CharacterMotion, number>> = {};
    for (const motion of characterMotionNames) {
      const { trim } = characterMotions[motion];
      if (trim.start === 0) continue; // Kenardan gelen, karesini doldurur.
      await update(<CharacterStage motion={motion} size="xl" paused />);
      const { top, height } = styleOf(container.queryAll((node) => styleOf(node).overflow === 'hidden' && typeof styleOf(node).top === 'string')[0]!);
      const over = -(Number.parseFloat(String(top)) + trim.top * Number.parseFloat(String(height)));
      if (over > 0.01) above[motion] = over;
    }
    expect(above).toEqual({});
  });

  it('kenara basan karakterin saydam payı yer tutmaz: kutusu karesinden kısadır', async () => {
    const ratio = (screen: Screen) => Number(styleOf(screen.container.queryAll((node) => styleOf(node).aspectRatio !== undefined)[0]!).aspectRatio);
    const screen = await render(<CharacterStage motion="hello" size="sm" paused testID="character" />);
    expect(ratio(screen)).toBe(1);
    expect(styleOf(screen.getByTestId('character')).width).toBe(getTokens().characterStage.size.sm);
    await screen.update(<CharacterStage motion="hello" size="sm" grounded paused testID="character" />);
    const { width } = styleOf(screen.getByTestId('character'));
    expect(Number(width) / ratio(screen)).toBeLessThan(getTokens().characterStage.size.sm);
  });

  it('kalan yeri doldurur: ölçülen kutuya sığan en büyük boydadır', async () => {
    const { getByTestId, container } = await render(<CharacterStage motion="hello" size="fill" paused testID="room" />);
    const room = getByTestId('room');
    expect(styleOf(room)).toMatchObject({ flexGrow: 1, flexShrink: 1, flexBasis: 0 });
    const figure = () => styleOf(container.queryAll((node) => node.parent === room)[0]!);
    await fireEvent(room, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 360, height: 400 } } });
    const tall = figure();
    await fireEvent(room, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 360, height: 200 } } });
    const short = figure();
    expect(Number(short.height)).toBeCloseTo(200, 0);
    expect(Number(tall.height)).toBeGreaterThan(Number(short.height));
    expect(Number(tall.width)).toBeLessThanOrEqual(360);
  });

  it('hareketsiz verilen poz baştan durur', async () => {
    const { queryByTestId, getByRole } = await render(<CharacterStage pose="loading" />);
    expect(queryByTestId('lottie', hidden)).toBeNull();
    expect(getByRole('img').props['aria-label']).toBe(enMessages.CharacterStage.loading);
  });

  it('markanın çizmediği pozda hareketiyle kalır, kaybolmaz', async () => {
    const { queryByTestId, getByRole } = await render(<CharacterStage motion="breathe" pose={'atlantis' as never} />);
    expect(queryByTestId('lottie', hidden)).not.toBeNull();
    expect(getByRole('img').props['aria-label']).toBe(enMessages.CharacterStage.breathe);
  });

  it('duruşunu anlatır; süs olunca okuyucu atlar', async () => {
    const { getByRole, getByTestId, update } = await render(<CharacterStage motion="rest" paused testID="character" />);
    expect(getByRole('img').props['aria-label']).toBe(enMessages.CharacterStage.rest);
    await update(<CharacterStage motion="rest" paused alt="" testID="character" />);
    expect(getByTestId('character', hidden)).toHaveProp('aria-hidden', true);
  });

  it('aynı sahnedeki nefes ve poz, asıl hareketteki karakterin boyundadır', async () => {
    const { stand } = characterMotions.stamp;
    const screen = await render(
      <SceneContext value="stamp">
        <CharacterStage motion="breathe" paused />
      </SceneContext>,
    );
    const image = () => screen.container.queryAll((node) => node.type === 'Image').at(-1)!;
    const scale = () => (styleOf(image()).transform as { scale?: number }[] | undefined)?.find((step) => step.scale !== undefined)?.scale;
    expect(scale()).toBe(stand?.scale);
    await screen.update(
      <SceneContext value="stamp">
        <CharacterStage pose="welcome" />
      </SceneContext>,
    );
    expect(scale()).toBe(stand?.scale);
    await screen.update(<CharacterStage motion="stamp" paused />);
    expect(scale()).toBeUndefined();
  });
});
