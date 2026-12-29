import { fireEvent, userEvent } from '@testing-library/react-native';
import { sceneAspectRatio } from '@ds/art';
import { hasCharacter } from '@ds/brand';
import type { HiddenObjectTarget } from '@ds/core';
import { getTokens } from '@ds/tokens/native';
import { createRef } from 'react';
import { Dimensions } from 'react-native';
import type { TestInstance } from 'test-renderer';
import { render } from '../../test/render.tsx';
import { styleOf } from '../../test/style-of.ts';
import { PressedPartContext, type PressedPart } from '../internal/screen.ts';
import { HiddenObject } from './HiddenObject.tsx';

const user = userEvent.setup();
const objects: HiddenObjectTarget[] = [
  { id: 'cup', text: 'cup', x: 0.1, y: 0.5, width: 0.01, height: 0.01 },
  { id: 'boat', text: 'boat', x: 0.05, y: 0.4, width: 0.5, height: 0.4 },
];

/** Dokunur ve bırakır; yer dokunduğu andan alınır. */
const touch = async (scene: Parameters<typeof fireEvent.press>[0], event: { nativeEvent: { locationX: number; locationY: number } }) => {
  await fireEvent(scene, 'pressIn', event);
  await fireEvent.press(scene);
};

describe('HiddenObject', () => {
  it('sahnede dokunulan nesne bulunur; küçük nesne 48 px’lik alandan sayılır', async () => {
    const onFound = jest.fn();
    const { getByTestId, getByText, play } = await render(<HiddenObject label="Find the objects" scene="istanbul" alt="A ferry." objects={objects} onFound={onFound} />);
    const scene = getByTestId('scene', { includeHiddenElements: true });
    await fireEvent(scene, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 400, height: 225 } } });
    await touch(scene, { nativeEvent: { locationX: 62, locationY: 134 } });
    expect(onFound.mock.calls).toEqual([['cup']]);
    expect(getByText('You found the cup.')).toBeTruthy();
    await touch(scene, { nativeEvent: { locationX: 180, locationY: 135 } });
    expect(onFound).toHaveBeenLastCalledWith('boat');
    expect(play).toHaveBeenCalledWith('object-found');
  });

  it('boş yere dördüncü dokunuşta yeri gösterilir', async () => {
    const { getByTestId, getByText } = await render(<HiddenObject label="Find the objects" scene="istanbul" alt="A ferry." objects={objects} />);
    const scene = getByTestId('scene', { includeHiddenElements: true });
    await fireEvent(scene, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 400, height: 225 } } });
    for (let count = 0; count < 4; count++) await touch(scene, { nativeEvent: { locationX: 380, locationY: 10 } });
    expect(getByText('Look here for the cup.')).toBeTruthy();
  });

  it('karaktere boş satır ayrılmaz; gelince resmin alt kenarına basar, iki köşede de aranan nesne varsa gelmez', async () => {
    const corner = (id: string, x: number): HiddenObjectTarget => ({ id, text: id, x, y: 0.7, width: 0.1, height: 0.2 });
    const play = async (targets: HiddenObjectTarget[], locationX: number) => {
      const { getByTestId, getByText, unmount } = await render(<HiddenObject label="Find the objects" scene="istanbul" alt="A ferry." objects={targets} />);
      const scene = getByTestId('scene', { includeHiddenElements: true });
      expect(styleOf(getByText(/^Find the/).parent!)).not.toHaveProperty('minHeight');
      await fireEvent(scene, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 400, height: 225 } } });
      expect(scene.parent!.children).toHaveLength(1);
      await touch(scene, { nativeEvent: { locationX, locationY: 170 } });
      const guest = scene.parent!.children[1] as TestInstance | undefined;
      const style = guest && styleOf(guest);
      await unmount();
      return style;
    };
    const style = await play([...objects], 180);
    if (!hasCharacter) return expect(style).toBeUndefined();
    expect(style).toMatchObject({ position: 'absolute', bottom: 0, pointerEvents: 'none' });
    expect(style!.right).toBeLessThan(0);
    expect(await play([corner('hat', 0.02), corner('key', 0.45), corner('map', 0.88)], 200)).toBeUndefined();
  });

  it('yatay telefonda cümle ve kelimeler resmin yanındadır', async () => {
    const [window, screen] = [Dimensions.get('window'), Dimensions.get('screen')];
    try {
      Dimensions.set({ window: { ...window, width: 844, height: 390 }, screen });
      const { getByTestId } = await render(<HiddenObject testID="game" label="Find the objects" scene="istanbul" alt="A ferry." objects={objects} />);
      expect(getByTestId('game')).toHaveStyle({ flexDirection: 'row' });
      const [picture, aside] = getByTestId('game').children as [TestInstance, TestInstance];
      const { tallest, aside: least } = getTokens().hiddenObject;
      expect(Number(styleOf(picture).width) / sceneAspectRatio).toBeCloseTo(390 * tallest);
      expect(styleOf(aside)).toMatchObject({ width: least, flexGrow: 1, justifyContent: 'space-between' });
    } finally {
      Dimensions.set({ window, screen });
    }
  });

  it('oyun bitince gelen çubuk resmi örtmez: ekrana parmağın yeri değil resmin bütünü bildirilir', async () => {
    const pressed = createRef<PressedPart>();
    const { getByTestId } = await render(
      <PressedPartContext value={pressed}>
        <HiddenObject label="Find the objects" scene="istanbul" alt="A ferry." objects={objects} />
      </PressedPartContext>,
    );
    const scene = getByTestId('scene', { includeHiddenElements: true });
    await fireEvent(scene, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 400, height: 225 } } });
    await touch(scene, { nativeEvent: { locationX: 180, locationY: 135 } });
    expect(pressed.current?.box).toBeTruthy();
  });

  it('uzun ad listedeki kutusundan taşmaz, alt satıra iner', async () => {
    const { getByText } = await render(<HiddenObject label="Find the objects" scene="istanbul" alt="A ferry." objects={objects} />);
    expect(getByText('boat')).toHaveStyle({ flexShrink: 1 });
  });

  it('listeden aynı iş yapılır: seç, yerini gör, bul', async () => {
    const onDone = jest.fn();
    const { getByRole, getByText } = await render(<HiddenObject label="Find the objects" scene="istanbul" alt="A ferry." objects={objects} onDone={onDone} />);
    await user.press(getByRole('button', { name: 'boat' }));
    expect(getByText('Find the boat.')).toBeTruthy();
    await user.press(getByRole('button', { name: 'boat' }));
    await user.press(getByRole('button', { name: 'Look here for the boat.' }));
    expect(getByRole('button', { name: 'You found the boat.' })).toBeDisabled();
    await user.press(getByRole('button', { name: 'cup' }));
    await user.press(getByRole('button', { name: 'Look here for the cup.' }));
    expect(onDone).toHaveBeenCalledTimes(1);
  });
});
