import { hasCharacter } from '@ds/brand';
import { AccessibilityInfo, Text, View } from 'react-native';
import { act, fireEvent } from '@testing-library/react-native';
import { render } from '../../test/render.tsx';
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
    expect(reveal.mock.calls).toEqual([[expect.anything(), 'start']]);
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
});
