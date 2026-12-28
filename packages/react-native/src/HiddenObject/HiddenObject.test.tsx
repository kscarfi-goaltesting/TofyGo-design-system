import { fireEvent, userEvent } from '@testing-library/react-native';
import { hasCharacter } from '@ds/brand';
import type { HiddenObjectTarget } from '@ds/core';
import { getTokens } from '@ds/tokens/native';
import { StyleSheet } from 'react-native';
import { render } from '../../test/render.tsx';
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

  it('karakterin yalnızca görünen boyu ayrılır; maskotu olmayan markada yer ayrılmaz', async () => {
    const { getByText } = await render(<HiddenObject label="Find the objects" scene="istanbul" alt="A ferry." objects={objects} />);
    const { minHeight } = StyleSheet.flatten(getByText('Find the cup.').parent!.parent!.props.style) as { minHeight?: number };
    if (!hasCharacter) return expect(minHeight).toBeUndefined();
    expect(minHeight).toBeGreaterThan(0);
    expect(minHeight).toBeLessThan(getTokens().hiddenObject.character.wide);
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
