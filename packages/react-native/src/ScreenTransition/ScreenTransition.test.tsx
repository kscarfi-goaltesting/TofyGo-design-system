import { character, emblemShape, hasCharacter } from '@ds/brand';
import { useEffect, type ReactNode } from 'react';
import { AccessibilityInfo, Dimensions, Text, View } from 'react-native';
import { act, fireEvent } from '@testing-library/react-native';
import { HomeIcon } from '@ds/icons';
import { getTokens } from '@ds/tokens/native';
import { render } from '../../test/render.tsx';
import { styleOf } from '../../test/style-of.ts';
import { Button } from '../Button/Button.tsx';
import { CharacterStage } from '../CharacterStage/CharacterStage.tsx';
import { NavigationBar } from '../NavigationBar/NavigationBar.tsx';
import { SkillProgress } from '../SkillProgress/SkillProgress.tsx';
import { Stamp } from '../Stamp/Stamp.tsx';
import { ContainerScope, useAtLeast } from '../internal/container.tsx';
import { boxOf, useOrigin } from '../internal/origin.tsx';
import { RevealContext } from '../internal/screen.ts';
import { ScreenTransition, type ScreenTransitionProps } from './ScreenTransition.tsx';

// Testte ölçü yoktur: kutuyu test söyler.
jest.mock('../internal/origin.tsx', () => ({ ...jest.requireActual<object>('../internal/origin.tsx'), boxOf: jest.fn(() => null) }));

const screen = (key: string, extra: Partial<ScreenTransitionProps> = {}) => (
  <ScreenTransition screenKey={key} {...extra}>
    <Text>Screen {key}</Text>
  </ScreenTransition>
);
const wait = (ms: number) => act(async () => new Promise((done) => setTimeout(done, ms)));
const hidden = { includeHiddenElements: true };

describe('ScreenTransition', () => {
  it('ilk ekran hareketsiz gelir', async () => {
    const onEnd = jest.fn();
    const { getByText } = await render(screen('one', { onEnd }));
    expect(getByText('Screen one')).toBeOnTheScreen();
    await wait(400);
    expect(onEnd).not.toHaveBeenCalled();
  });

  it('eski ekran okuyucuya kapanır, geçiş bitince kalkar', async () => {
    const onEnd = jest.fn();
    const { getByText, queryByText, update } = await render(screen('one', { onEnd }));
    await update(screen('two', { onEnd }));
    expect(getByText('Screen two')).toBeOnTheScreen();
    expect(queryByText('Screen one')).toBeNull();
    expect(getByText('Screen one', hidden)).toBeOnTheScreen();
    await wait(400);
    expect(queryByText('Screen one', hidden)).toBeNull();
    expect(onEnd).toHaveBeenCalledTimes(1);
  });

  it('yeni ekran başından başlar: kayan ekranda yukarıda kalan baş görünür olur, ilk ekran kaydırmaz', async () => {
    const reveal = jest.fn();
    const inScreen = (key: string) => <RevealContext value={reveal}>{screen(key, { testID: 'box' })}</RevealContext>;
    const { getByTestId, update } = await render(inScreen('one'));
    expect(reveal).not.toHaveBeenCalled();
    await update(inScreen('two'));
    expect(reveal.mock.calls).toEqual([[expect.anything(), 'start', 0, expect.any(Function)]]);
    // Kaydırılan yer geçişin kendi kutusudur, içindeki yazı değil.
    expect(getByTestId('box')).toBeOnTheScreen();
  });

  it('araya yeni bir kap koymaz: içindeki ekran kırılımını dışarıdaki kaptan alır', async () => {
    const Told = () => <Text>{String(useAtLeast('lg'))}</Text>;
    const { getByTestId, getByText } = await render(
      <View>
        <ContainerScope reached={['sm', 'md', 'lg']}>
          <ScreenTransition screenKey="one" testID="box">
            <Told />
          </ScreenTransition>
        </ContainerScope>
      </View>,
    );
    await fireEvent(getByTestId('box'), 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 800, height: 640 } } });
    expect(getByText('true')).toBeOnTheScreen();
  });

  it('dar kapta yeni şehre karakterle geçilir', async () => {
    const focus = jest.spyOn(AccessibilityInfo, 'sendAccessibilityEvent').mockImplementation(() => {});
    const onEnd = jest.fn();
    const { getByText, getByTestId, update } = await render(screen('one', { kind: 'city', onEnd, testID: 'box' }));
    await fireEvent(getByTestId('box'), 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 360, height: 640 } } });
    await update(screen('two', { kind: 'city', onEnd, testID: 'box' }));
    await wait(400);
    expect(getByText('Screen two')).toBeOnTheScreen();
    // Sayfa geçişi bu sürede biter. Karakter varsa hâlâ yürüyordur.
    expect(onEnd).toHaveBeenCalledTimes(hasCharacter ? 0 : 1);
    if (hasCharacter) {
      // Yeni ekran altta saydam bekler: okuyucunun imleci o görününce geçer.
      expect(focus).not.toHaveBeenCalled();
      await fireEvent(getByTestId('lottie', hidden), 'animationFinish', false);
    }
    await wait(300);
    expect(onEnd).toHaveBeenCalledTimes(1);
    expect(focus.mock.calls.map(([, event]) => event)).toEqual(['focus']);
    focus.mockRestore();
  });

  it('giden ekran yeniden kurulmaz: yazılan yazı ve süren iş geçişte yerinde kalır', async () => {
    const mounted = jest.fn();
    function Page({ name }: { name: string }) {
      useEffect(() => void mounted(name), [name]);
      return <Text>{name}</Text>;
    }
    const at = (key: string) => (
      <ScreenTransition screenKey={key}>
        <Page name={key} />
      </ScreenTransition>
    );
    const { update, getByText } = await render(at('one'));
    await update(at('two'));
    expect(getByText('one', hidden)).toBeOnTheScreen();
    expect(mounted.mock.calls.flat()).toEqual(['one', 'two']);
  });

  it('giden ekran görüldüğü yerden ve kendi boyunda gider: başına sıçramaz, altındaki buton aşağı kaymaz', async () => {
    // Ekran 184 nokta kaydırılmıştı, yeni ekranın başı görünsün diye geri alınır.
    const reveal = jest.fn((_part: unknown, _how?: unknown, _room?: unknown, then?: (by: number) => void) => then?.(-184));
    const inScreen = (key: string) => <RevealContext value={reveal}>{screen(key, { testID: 'box' })}</RevealContext>;
    const { getByTestId, getByText, update } = await render(inScreen('one'));
    const layout = (height: number) => fireEvent(getByTestId('box'), 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 360, height } } });
    await layout(700);
    await update(inScreen('two'));
    await layout(1200);
    const leaving = getByText('Screen one', hidden).parent!.parent!;
    expect(styleOf(leaving)).toMatchObject({ position: 'absolute', top: -184, height: 700 });
  });

  it('giden ekran solmaz, yalnızca kayar: altından uygulamanın zemini parlamaz', async () => {
    const { getByText, update } = await render(screen('one'));
    await update(screen('two'));
    const motions = JSON.stringify(styleOf(getByText('Screen one', hidden).parent!.parent!).animationName);
    expect(motions).toContain('translateX');
    expect(motions).not.toContain('opacity');
  });

  it('sayfa kayarken alttaki menü yerinde durur: aynı süre ve eğriyle karşı yöne gider', async () => {
    const items = ['Today', 'Passport', 'Journey'].map((label) => ({ id: label, label, icon: HomeIcon }));
    const at = (key: string) => (
      <ScreenTransition screenKey={key} testID="box">
        <NavigationBar items={items} value="Today" onChange={() => {}} testID={key} />
      </ScreenTransition>
    );
    const { getByTestId, update } = await render(at('one'));
    expect(styleOf(getByTestId('one')).animationName).toBeUndefined();
    await update(at('two'));
    const shift = (from: number, to: number) => ({ from: { transform: [{ translateX: `${from * 100}%` }] }, to: { transform: [{ translateX: `${to * 100}%` }] } });
    expect(styleOf(getByTestId('one', hidden)).animationName).toEqual([shift(0, 1)]);
    expect(styleOf(getByTestId('two')).animationName).toEqual([shift(-1, 0)]);
    const page = styleOf(getByTestId('two').parent!.parent!);
    expect(page.animationName).toContainEqual(shift(1, 0));
    expect(styleOf(getByTestId('two')).animationDuration).toEqual([(page.animationDuration as number[])[0]]);
    await wait(400);
    expect(styleOf(getByTestId('two')).animationName).toBeUndefined();
  });

  it('giden ekranda menü yoksa gelen menü sayfasıyla kayar: giden ekranın butonunu örtmez', async () => {
    const items = ['Today', 'Passport', 'Journey'].map((label) => ({ id: label, label, icon: HomeIcon }));
    const at = (key: string, menu: boolean) => (
      <ScreenTransition screenKey={key}>
        <Text>Screen {key}</Text>
        {menu && <NavigationBar items={items} value="Today" onChange={() => {}} testID="menu" />}
      </ScreenTransition>
    );
    const { getByTestId, getByText, update } = await render(at('one', false));
    await update(at('two', true));
    expect(JSON.stringify(styleOf(getByText('Screen two').parent!.parent!).animationName)).toContain('translateX');
    expect(styleOf(getByTestId('menu')).animationName).toBeUndefined();
  });

  (hasCharacter ? it : it.skip)('sayfa kayarken tek karakter görünür: yeni ekranda da varsa gidendeki hemen çekilir, yoksa sayfasıyla gider', async () => {
    const at = (key: string, inside?: ReactNode) => (
      <ScreenTransition screenKey={key}>
        <Text>Screen {key}</Text>
        {inside}
      </ScreenTransition>
    );
    const { getByTestId, update } = await render(at('one', <CharacterStage alt="" testID="first" />));
    const seen = (id: string) => styleOf(getByTestId(id, hidden)).opacity ?? 1;
    await update(at('two'));
    expect(seen('first')).toBe(1);
    // Sonradan gelen karakter de sayılır: bağlantı yoksa sahne ekrandan sonra çizilir.
    await update(at('two', <CharacterStage alt="" testID="second" />));
    expect([seen('first'), seen('second')]).toEqual([0, 1]);
    await wait(400);
    await update(at('three', <CharacterStage alt="" testID="third" />));
    expect([seen('second'), seen('third')]).toEqual([0, 1]);
  });

  (hasCharacter ? it : it.skip)('yeni şehre yürürken giden sayfadaki karakter hemen çekilir, içteki bir geçişin içinde olsa da', async () => {
    const at = (key: string) => (
      <ScreenTransition screenKey={key} kind="city" testID="box">
        <ScreenTransition screenKey="same">
          <CharacterStage motion="breathe" alt="" testID={key} />
        </ScreenTransition>
      </ScreenTransition>
    );
    const { getByTestId, update } = await render(at('one'));
    await fireEvent(getByTestId('box'), 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 360, height: 640 } } });
    expect(styleOf(getByTestId('one', hidden)).opacity).toBeUndefined();
    await update(at('two'));
    expect(styleOf(getByTestId('one', hidden)).opacity).toBe(0);
    expect(styleOf(getByTestId('two', hidden)).opacity).toBeUndefined();
  });

  (hasCharacter ? it : it.skip)('yeni şehre yürürken karakter ekranın ortasındadır; geçince zemin yeni ekranın üstünden açılır', async () => {
    const { getByText, getByTestId, queryByTestId, update } = await render(screen('one', { kind: 'city', testID: 'box' }));
    await fireEvent(getByTestId('box'), 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 360, height: 1400 } } });
    await update(screen('two', { kind: 'city', testID: 'box' }));
    const page = () => styleOf(getByText('Screen two').parent!.parent!);
    expect(page().opacity).toBe(0);
    const { walk } = getTokens().screenTransition;
    const ground = () => getByTestId('box').queryAll((node) => styleOf(node).backgroundColor === walk);
    expect(ground()).toHaveLength(1);
    expect(ground()[0]!.queryAll((node) => styleOf(node).maxHeight === Dimensions.get('window').height)).toHaveLength(1);
    await fireEvent(getByTestId('lottie', hidden), 'animationFinish', false);
    expect(page().opacity).toBe(1);
    expect(queryByTestId('lottie', hidden)).toBeNull();
    expect(styleOf(ground()[0]!).pointerEvents).toBe('none');
    await wait(300);
    expect(ground()).toHaveLength(0);
  });

  describe('kapak ve gece', () => {
    const passport = character?.passport;
    const measured = jest.mocked(boxOf);
    const page = { x: 0, y: 0, width: 360, height: 640 };
    const own = { x: 100, y: 200, width: 160, height: 128 };
    /** İlk ölçülen geçişin kutusudur, sonra parçası. */
    const measure = () => {
      measured.mockReset();
      measured.mockImplementation((part) => (part ? own : null)).mockReturnValueOnce(page);
    };
    afterEach(() => measured.mockReset());
    /** CharacterStage'in pozu yerine: kendini bildiren bir kutu. */
    const Held = () => <View ref={useOrigin('passport').ref} />;
    const kinds = ['cover', 'night'] as const;
    const plays = { cover: passport !== undefined, night: emblemShape.own };
    const lasts = { cover: 660, night: 426 };
    const source = { cover: <Held />, night: <SkillProgress skills={{ reading: true }} /> };
    const go = jest.fn();
    const at = (key: string, kind: (typeof kinds)[number], from = source[kind], extra: Partial<ScreenTransitionProps> = {}) => (
      <ScreenTransition screenKey={key} kind={kind} testID="box" {...extra}>
        <Text>Screen {key}</Text>
        {key === 'one' ? from : <Button onPress={go}>Next</Button>}
      </ScreenTransition>
    );
    type Show = Awaited<ReturnType<typeof render>>;
    /** Ekrandaki her hareketin kareleri. */
    const frames = ({ root }: Show) => root!.queryAll(() => true).map((part) => ({ part, name: JSON.stringify(styleOf(part).animationName) ?? '' }));
    const grows = (show: Show) => frames(show).filter(({ name }) => name.includes('"scale"') && !name.includes('translateX'));
    const coming = (show: Show) => styleOf(show.getByText('Screen two').parent!.parent!);

    it.each(kinds)('%s: hareketi markada varsa oynar, yoksa 150 ms\'de belirir; ses ve bitiş bir kezdir', async (kind) => {
      const onEnd = jest.fn();
      const show = await render(at('one', kind, source[kind], { onEnd }));
      measure();
      await show.update(at('two', kind, source[kind], { onEnd }));
      const length = plays[kind] ? lasts[kind] : 150;
      const { animationDuration, animationDelay, pointerEvents } = coming(show);
      if (plays[kind]) {
        // Daha görünmeyen ekranın butonuna basılmaz.
        expect(pointerEvents).toBe('none');
      } else {
        expect([animationDuration, animationDelay]).toEqual([[150], [0]]);
      }
      expect(show.queryByText('Screen one')).toBeNull();
      // Yarısında sorulur: yüklü makinede beklemenin kendisi uzar.
      await wait(length / 2);
      expect(onEnd).not.toHaveBeenCalled();
      await wait(length / 2 + 120);
      expect(onEnd).toHaveBeenCalledTimes(1);
      expect(show.queryByText('Screen one', hidden)).toBeNull();
      expect(coming(show).pointerEvents).toBeUndefined();
      expect(show.play.mock.calls.filter(([moment]) => moment === 'screen-change')).toHaveLength(1);
    });

    it.each(kinds)('%s: azaltılmış harekette ölçülmez, 150 ms\'de belirir', async (kind) => {
      const onEnd = jest.fn();
      const show = await render(at('one', kind, source[kind], { onEnd }), { motion: 'reduce' });
      measure();
      await show.update(at('two', kind, source[kind], { onEnd }));
      expect(coming(show)).toMatchObject({ animationDuration: [150], animationName: [{ from: { opacity: 0 }, to: { opacity: 1 } }] });
      expect(measured).not.toHaveBeenCalled();
      await wait(210);
      expect(onEnd).toHaveBeenCalledTimes(1);
    });

    (hasCharacter ? it : it.skip)('yeni ekran belirirken giden ekranın karakteri altından görünmez', async () => {
      const show = await render(at('one', 'night', <CharacterStage pose="welcome" alt="" testID="gone" />), { motion: 'reduce' });
      expect(styleOf(show.getByTestId('gone', hidden)).opacity).not.toBe(0);
      await show.update(at('two', 'night'));
      expect(styleOf(show.getByTestId('gone', hidden)).opacity).toBe(0);
    });

    it.each(kinds)('%s: dokunuş hareketi keser', async (kind) => {
      const onEnd = jest.fn();
      const show = await render(at('one', kind, source[kind], { onEnd }));
      measure();
      await show.update(at('two', kind, source[kind], { onEnd }));
      await fireEvent(show.getByTestId('box'), 'startShouldSetResponderCapture');
      expect(show.queryByText('Screen one', hidden)).toBeNull();
      expect(onEnd).toHaveBeenCalledTimes(1);
      await wait(700);
      expect(onEnd).toHaveBeenCalledTimes(1);
    });

    (passport ? it : it.skip)('yeni ekran yerine oturunca, kapak dönmeyi bitirmeden de basılır', async () => {
      const show = await render(at('one', 'cover'));
      measure();
      await show.update(at('two', 'cover'));
      await wait(570);
      expect(coming(show).pointerEvents).toBe('none');
      await wait(50);
      expect(show.queryByText('Screen one', hidden)).not.toBeNull();
      expect(coming(show).pointerEvents).toBeUndefined();
    });

    it('pasaportu bildiren parça yoksa kapak açılmaz, yeni ekran belirir', async () => {
      const show = await render(at('one', 'cover', <Text>No one</Text>));
      measure();
      await show.update(at('two', 'cover'));
      expect(coming(show)).toMatchObject({ animationDuration: [150] });
      expect(frames(show).some(({ name }) => name.includes('rotateY'))).toBe(false);
    });

    (passport ? it : it.skip)('kapak sol kenarından açılır, yeni ekran pasaportla aynı yolda büyür', async () => {
      const show = await render(at('one', 'cover'));
      measure();
      await show.update(at('two', 'cover'));
      const front = frames(show).find(({ name }) => name.includes('rotateY'))!;
      expect(styleOf(front.part)).toMatchObject({ transformOrigin: '0% 50%', animationDuration: [480], animationDelay: [180] });
      const paths = frames(show).filter(({ name }) => name.includes('skewX'));
      // Arka kapak, yeni ekran ve ön kapak: üçü tek parça gibi büyür.
      expect(paths).toHaveLength(3);
      expect(new Set(paths.map(({ part }) => JSON.stringify((styleOf(part).animationName as object[])[0]))).size).toBe(1);
    });

    (emblemShape.own ? it : it.skip)('gece günün izinden, damgalı günde damganın ortasından büyür; izin kendisi söner', async () => {
      const show = await render(at('one', 'night'));
      measure();
      await show.update(at('two', 'night'));
      const [print] = grows(show);
      const { left, width, animationName, transformOrigin } = styleOf(print!.part) as unknown as { left: number; width: number; animationName: { from: { transform: [{ scale: number }] } }[]; transformOrigin: number[] };
      const start = animationName[0]!.from.transform[0].scale;
      expect(width * start).toBeCloseTo(own.width, 0);
      // Ölçek çekirdekten büyür: izin ortası baştaki izin ortasındadır.
      const core = left + transformOrigin[0]!;
      expect(core + (left + width / 2 - core) * start).toBeCloseTo(own.x + own.width / 2, 0);
      expect(frames(show).filter(({ name }) => name === JSON.stringify([{ from: { opacity: 1 }, to: { opacity: 0 } }]))).toHaveLength(1);
      // Gece her yeri örtünce giden ekran kalkar: iki ekranın karakteri aynı anda görünmez.
      const [away] = frames(show).filter(({ name }) => name.includes('"1%":{"opacity":0}'));
      expect(styleOf(away!.part)).toMatchObject({ animationDelay: [276], animationFillMode: ['both'] });
      expect(coming(show)).toMatchObject({ animationDelay: [276] });
      await show.unmount();

      const stamped = await render(at('one', 'night', <Stamp city="london" />));
      measure();
      await stamped.update(at('two', 'night'));
      const onStamp = styleOf(grows(stamped)[0]!.part) as unknown as { width: number; animationName: { from: { transform: [{ scale: number }] } }[] };
      expect(onStamp.width * onStamp.animationName[0]!.from.transform[0].scale).toBeCloseTo(own.height / 2, 0);
    });
  });
});
