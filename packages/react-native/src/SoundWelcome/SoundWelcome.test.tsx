import { fireEvent, waitFor } from '@testing-library/react-native';
import { Dimensions, StyleSheet } from 'react-native';
import { hasCharacter } from '@ds/brand';
import { resetWarnings, soundChannels, type SoundChannel } from '@ds/core';
import { getTokens } from '@ds/tokens/native';
import { createRecorder } from '../../../player/src/recorder.ts';
import { render } from '../../test/render.tsx';
import { styleOf } from '../../test/style-of.ts';
import { SoundWelcome } from './SoundWelcome.tsx';

const storeOf = (on: Partial<Record<SoundChannel, boolean>> = {}) => {
  const { settings } = createRecorder({ settings: { effects: false, haptics: false, music: false, ...on } });
  return { ...settings, preview: jest.fn(() => 400), channels: soundChannels };
};

describe('SoundWelcome', () => {
  it('açan cevap efektleri ve titreşimi açar, müziğe dokunmaz; çocuk cevabını duyar', async () => {
    const store = storeOf();
    const onDone = jest.fn();
    const { getByRole, play } = await render(<SoundWelcome store={store} onDone={onDone} />);
    await fireEvent.press(getByRole('button', { name: 'Turn sounds on' }));
    expect(store.get()).toEqual({ effects: true, haptics: true, music: false });
    expect(onDone.mock.calls).toEqual([[true]]);
    // Sesin dosyası ayar açılınca iner; cevap o gelince duyulur.
    await waitFor(() => expect(play.mock.calls.at(-1)).toEqual(['switch-on']));
  });

  it('efekt sesi olmayan uygulamada soru çizilmez, akış takılmaz', async () => {
    const onDone = jest.fn();
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    resetWarnings();
    const { queryByRole } = await render(<SoundWelcome store={{ ...storeOf(), channels: ['haptics'] }} onDone={onDone} />);
    await waitFor(() => expect(onDone.mock.calls).toEqual([[false]]));
    expect(queryByRole('heading')).toBeNull();
    expect(warn).toHaveBeenCalledTimes(1);
    warn.mockRestore();
  });

  it('"Not now" hepsini kapatır', async () => {
    const store = storeOf({ effects: true, music: true });
    const onDone = jest.fn();
    const { getByRole } = await render(<SoundWelcome store={store} onDone={onDone} />);
    await fireEvent.press(getByRole('button', { name: 'Not now' }));
    expect(store.get()).toEqual({ effects: false, haptics: false, music: false });
    expect(onDone.mock.calls).toEqual([[false]]);
  });

  it('hiçbir ses kendiliğinden çalmaz; örnek yalnızca dokunuşla çalar ve seçim yerine geçmez', async () => {
    const store = storeOf();
    const onDone = jest.fn();
    const { getByRole } = await render(<SoundWelcome store={store} onDone={onDone} />);
    expect(store.preview).not.toHaveBeenCalled();
    await fireEvent.press(getByRole('button', { name: 'Hear a sound' }));
    expect(store.preview.mock.calls).toEqual([['effects']]);
    expect(store.get()).toEqual({ effects: false, haptics: false, music: false });
    expect(onDone).not.toHaveBeenCalled();
  });

  it('iki cevap aynı ağırlıktadır', async () => {
    const { getByRole } = await render(<SoundWelcome store={storeOf()} onDone={() => {}} />);
    const look = (name: string) => styleOf(getByRole('button', { name }));
    expect(look('Turn sounds on')).toEqual(look('Not now'));
  });

  it('yatay telefonda soru küçülür, iki cevap yan yana ve eşittir', async () => {
    const { type, soundWelcome } = getTokens();
    const drawn = async (width: number, height: number) => {
      const window = jest.spyOn(Dimensions, 'get').mockReturnValue({ width, height, scale: 3, fontScale: 1 });
      const { getByRole, unmount } = await render(<SoundWelcome store={storeOf()} onDone={() => {}} />);
      const buttons = ['Turn sounds on', 'Not now'].map((name) => getByRole('button', { name }));
      const found = {
        way: StyleSheet.flatten(buttons[0]!.parent!.props.style).flexDirection as string | undefined,
        sides: buttons.map((button) => styleOf(button).width),
        size: StyleSheet.flatten(getByRole('heading').props.style).fontSize as number,
      };
      await unmount();
      window.mockRestore();
      return found;
    };
    expect(await drawn(844, 390)).toEqual({ way: 'row', sides: [soundWelcome.answer, soundWelcome.answer], size: type.title.wide.fontSize });
    expect(await drawn(390, 844)).toEqual({ way: undefined, sides: ['100%', '100%'], size: type.display.narrow.fontSize });
  });

  (hasCharacter ? it.skip : it)('maskotu olmayan markada ses dalgası ortadadır', async () => {
    const { getByTestId } = await render(<SoundWelcome testID="ask" store={storeOf()} onDone={() => {}} />);
    const [wave] = getByTestId('ask').queryAll((node) => styleOf(node).height === getTokens().waveform.height.lg);
    expect(styleOf(wave!).alignSelf).toBeUndefined();
  });
});
