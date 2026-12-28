import { hasCharacter } from '@ds/brand';
import { useEffect } from 'react';
import { AccessibilityInfo, Dimensions, Text, View } from 'react-native';
import { act, fireEvent } from '@testing-library/react-native';
import { HomeIcon } from '@ds/icons';
import { getTokens } from '@ds/tokens/native';
import { render } from '../../test/render.tsx';
import { styleOf } from '../../test/style-of.ts';
import { NavigationBar } from '../NavigationBar/NavigationBar.tsx';
import { ContainerScope, useAtLeast } from '../internal/container.tsx';
import { RevealContext } from '../internal/screen.ts';
import { ScreenTransition, type ScreenTransitionProps } from './ScreenTransition.tsx';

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
});
