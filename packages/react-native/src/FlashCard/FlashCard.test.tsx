import { act, userEvent } from '@testing-library/react-native';
import { wordNames } from '@ds/art';
import type { AudioAdapterEvent, CreateAudio } from '@ds/core';
import { getTokens } from '@ds/tokens/native';
import { Dimensions, StyleSheet } from 'react-native';
import { render } from '../../test/render.tsx';
import { FlashCard } from './FlashCard.tsx';

const user = userEvent.setup();

describe('FlashCard', () => {
  it('hangi yüzün açık olduğunu söyler ve döner', async () => {
    const onFlip = jest.fn();
    const { getByRole, play } = await render(<FlashCard text="umbrella" word="umbrella" back="It keeps you dry." onFlip={onFlip} />);
    const button = getByRole('button', { name: 'Front side. umbrella' });
    expect(button.props.accessibilityHint).toBe('Turn the card');
    await user.press(button);
    expect(getByRole('button', { name: 'Back side. It keeps you dry.' })).toBeTruthy();
    await user.press(getByRole('button'));
    expect(onFlip.mock.calls).toEqual([[true], [false]]);
    expect(play).toHaveBeenCalledWith('card-flip');
  });

  it('alçak ekranda kart ve çizimi küçülür, alttaki butona yer kalır', async () => {
    const window = jest.spyOn(Dimensions, 'get').mockReturnValue({ width: 375, height: 667, scale: 2, fontScale: 1 });
    const { container } = await render(<FlashCard text="umbrella" word="umbrella" back="It keeps you dry." />);
    const { flashCard, wordFace } = getTokens();
    const sizes = container.queryAll(() => true).map((node) => StyleSheet.flatten(node.props.style as never) as { minHeight?: number; width?: number } | undefined);
    expect(sizes.map((style) => style?.minHeight)).toContain(667 * flashCard.tallest.card);
    // Çizimi olmayan markada yalnızca kart küçülür.
    if (wordNames.length) expect(sizes.map((style) => style?.width)).toContain(667 * flashCard.tallest.picture);
    expect(sizes.map((style) => style?.width)).not.toContain(wordFace.art.lg);
    window.mockRestore();
  });

  it('uygulama yönetiyorsa kart kendiliğinden dönmez', async () => {
    const { getByRole } = await render(<FlashCard text="key" back="It opens a door." flipped={false} />);
    await user.press(getByRole('button'));
    expect(getByRole('button', { name: 'Front side. key' })).toBeTruthy();
  });

  it('dinlemek kartı çevirmez', async () => {
    const play = jest.fn();
    const createAudio: CreateAudio = () => ({ play, pause: jest.fn(), seek: jest.fn(), setRate: jest.fn(), dispose: jest.fn() });
    const { getByRole } = await render(<FlashCard text="key" back="It opens a door." audio="key.mp3" />, { createAudio });
    await user.press(getByRole('button', { name: 'Listen: key' }));
    expect(play).toHaveBeenCalledTimes(1);
    expect(getByRole('button', { name: 'Front side. key' })).toBeTruthy();
  });

  it('ses gelmeyince sözün yeri yazıyla birlikte büyür: buton kelimenin üstüne binmez', async () => {
    const window = jest.spyOn(Dimensions, 'get').mockReturnValue({ width: 390, height: 844, scale: 3, fontScale: 2 });
    const { flashCard, wordFace } = getTokens();
    let emit: (event: AudioAdapterEvent) => void = () => {};
    const createAudio: CreateAudio = (_source, send) => {
      emit = send;
      return { play: jest.fn(), pause: jest.fn(), seek: jest.fn(), setRate: jest.fn(), dispose: jest.fn() };
    };
    const { container, getByRole } = await render(<FlashCard text="key" back="It opens a door." audio="key.mp3" />, { createAudio });
    const rooms = () =>
      container
        .queryAll((node) => typeof node.type === 'string')
        .map((node) => StyleSheet.flatten(node.props.style) as { minHeight?: number; paddingBottom?: number } | undefined)
        .filter((style) => style?.minHeight === flashCard.height)
        .map((style) => style!.paddingBottom!);
    const before = rooms();
    await user.press(getByRole('button', { name: 'Listen: key' }));
    await act(async () => emit({ type: 'error' }));
    // İki yüz birlikte uzar, kart dönünce boyu değişmez.
    expect(rooms()).toEqual(before.map((room) => room + 2 * wordFace.message));
    expect(before).toHaveLength(2);
    window.mockRestore();
  });

  it('Türkçe arka yüz Türkçe okunur', async () => {
    const { getByRole } = await render(<FlashCard text="key" back="anahtar" backLang="tr" defaultFlipped />);
    expect(getByRole('button').props.accessibilityLanguage).toBe('tr');
  });
});
