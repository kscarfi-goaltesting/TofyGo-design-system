import { act, fireEvent, userEvent } from '@testing-library/react-native';
import { resetWarnings, soundChannels, timing, type SoundChannel } from '@ds/core';
import { getTokens } from '@ds/tokens/native';
import { StyleSheet, type ViewStyle } from 'react-native';
import type { TestInstance } from 'test-renderer';
import { createRecorder } from '../../../player/src/recorder.ts';
import { render } from '../../test/render.tsx';
import { styleOf } from '../../test/style-of.ts';
import { SoundSettings } from './SoundSettings.tsx';

const tokens = getTokens();
/** Oynatıcının gerçek ayarları. Kanalları test söyler: markanın eksiği sonucu değiştirmez. */
const storeOf = (on: Partial<Record<SoundChannel, boolean>> = {}, channels: readonly SoundChannel[] = soundChannels) => {
  const { settings } = createRecorder({ settings: { effects: false, haptics: false, ...on } });
  return { ...settings, preview: jest.fn(() => 0), channels, missing: soundChannels.filter((channel) => !channels.includes(channel)) };
};
const layout = (width: number) => ({ nativeEvent: { layout: { x: 0, y: 0, width, height: 48 } } });

beforeEach(() => {
  jest.useFakeTimers();
});
afterEach(() => {
  jest.useRealTimers();
  jest.restoreAllMocks();
});
const user = () => userEvent.setup({ advanceTimers: jest.advanceTimersByTime });

describe('SoundSettings', () => {
  it('anahtar kendi kanalını açar ve kapatır, öbürlerine dokunmaz', async () => {
    const store = storeOf({ music: true });
    const { getByRole } = await render(<SoundSettings store={store} />);
    await user().press(getByRole('switch', { name: 'Vibration', checked: false }));
    expect(store.get()).toEqual({ effects: false, haptics: true, music: true });
    await user().press(getByRole('switch', { name: 'Vibration', checked: true }));
    expect(store.get()).toEqual({ effects: false, haptics: false, music: true });
    expect(store.preview).not.toHaveBeenCalled();
  });

  it('uygulamada olmayan kanalın satırı yoktur; cihazın yapamadığı kanalın adı durur', async () => {
    const store = { ...storeOf({}, ['effects']), missing: ['haptics'] as const };
    const { getAllByRole, getByText, queryByText } = await render(<SoundSettings store={store} />);
    expect(getAllByRole('switch')).toHaveLength(1);
    expect(getByText('Vibration')).toBeVisible();
    expect(queryByText('Music')).toBeNull();
  });

  it('buton kapalı kanaldan da örnek ister, ayarı değiştirmez; kendi sesi örneğin başını örtmez', async () => {
    const store = storeOf();
    const { getByRole, play } = await render(<SoundSettings store={store} />);
    for (const name of ['Try: Sound effects', 'Try: Vibration', 'Try: Music']) await user().press(getByRole('button', { name }));
    expect(store.preview.mock.calls).toEqual([['effects'], ['haptics'], ['music']]);
    expect(store.get()).toEqual({ effects: false, haptics: false, music: false });
    expect(play.mock.calls).toEqual([['listen'], ['listen'], ['listen']]);
  });

  it('örnek sürerken yalnızca basılan butonun izi açıktır, sonra kapanır', async () => {
    const { getByRole } = await render(<SoundSettings store={storeOf()} />);
    // İz, butonu saran kutunun ilk parçasıdır.
    const haloOf = (name: string) => {
      let box = getByRole('button', { name }).parent!;
      while (box.children.length < 2) box = box.parent!;
      return styleOf(box.children[0] as never);
    };
    const open = () => ['Try: Sound effects', 'Try: Vibration', 'Try: Music'].map((name) => haloOf(name).opacity === 1);
    expect(open()).toEqual([false, false, false]);
    await user().press(getByRole('button', { name: 'Try: Sound effects' }));
    expect(open()).toEqual([true, false, false]);
    await user().press(getByRole('button', { name: 'Try: Music' }));
    expect(open()).toEqual([false, false, true]);
    await act(async () => jest.advanceTimersByTime(timing.copied));
    expect(open()).toEqual([false, false, false]);
  });

  it('cihazda olmayan kanal gizlenmez: adı ve nedeni birlikte okunur, anahtarı ve butonu yoktur', async () => {
    const { getByText, getAllByRole } = await render(<SoundSettings store={storeOf({}, ['effects', 'music'])} />);
    let row = getByText('Not on this device.').parent!;
    while (row.props.accessible !== true) row = row.parent!;
    expect(row).toHaveTextContent('Vibration', { exact: false });
    expect(getAllByRole('switch')).toHaveLength(2);
    expect(getAllByRole('button')).toHaveLength(2);
  });

  it('ayar başka yerden değişince ekran da değişir', async () => {
    const store = storeOf();
    const { getByRole } = await render(<SoundSettings store={store} />);
    await act(async () => store.set({ effects: true }));
    expect(getByRole('switch', { name: 'Sound effects', checked: true })).toBeOnTheScreen();
    expect(getByRole('switch', { name: 'Music', checked: false })).toBeOnTheScreen();
  });

  it('`store` verilmezse sağlayıcının oynatıcısındaki ayarı okur', async () => {
    const settings = storeOf({ haptics: true });
    const { getByRole } = await render(<SoundSettings />, { player: { play: () => 0, settings } });
    expect(getByRole('switch', { name: 'Vibration', checked: true })).toBeOnTheScreen();
    await user().press(getByRole('switch', { name: 'Sound effects' }));
    expect(settings.get()).toEqual({ effects: true, haptics: true, music: false });
  });

  it('oynatıcı yoksa üçü de kapalıdır ve basılmaz; geliştirici bir kez uyarılır', async () => {
    resetWarnings();
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    const { getAllByRole, update } = await render(<SoundSettings />);
    await update(<SoundSettings />);
    expect(warn).toHaveBeenCalledTimes(1);
    expect(warn.mock.calls[0]![0]).toContain('store');
    for (const control of getAllByRole('switch')) expect(control).not.toBeChecked();
    for (const control of [...getAllByRole('switch'), ...getAllByRole('button')]) expect(control).toBeDisabled();
  });

  it('kelimenin sesinin bunlara bağlı olmadığını yazar', async () => {
    const { getByText } = await render(<SoundSettings store={storeOf()} />);
    expect(getByText('Words always play when you tap Listen.')).toBeOnTheScreen();
  });

  it('sözün üstünde çizgi yoktur, çizginin yeri de boş kalmaz: arasını yalnızca dizinin boşluğu verir', async () => {
    const { getByTestId } = await render(<SoundSettings testID="sounds" store={storeOf()} />);
    const list = getByTestId('sounds');
    const parts = list.children as TestInstance[];
    // Üç ayar, aralarında iki çizgi, en altta söz.
    expect(parts).toHaveLength(6);
    expect(styleOf(list).gap).toBe(tokens.soundSettings.rowGap);
    expect(parts.at(-1)).toHaveTextContent('Words always play when you tap Listen.');
    expect(styleOf(parts.at(-1)!).marginTop).toBeUndefined();
  });

  it('dar kapta buton anahtarın altındadır; geniş kapta başa geçer ve olmayan kanalın ikonu onun enini alır', async () => {
    const { getByTestId, getByRole, getByText } = await render(<SoundSettings testID="sounds" store={storeOf({}, ['effects', 'music'])} />);
    const flat = (view: { props: { style?: unknown } }): ViewStyle => StyleSheet.flatten(view.props.style as ViewStyle) ?? {};
    /** Buton ile anahtarı birlikte saran kutu. */
    const rowOf = (name: string) => {
      let box = getByRole('button', { name: `Try: ${name}` }).parent!;
      while (!box.queryAll(({ props }) => props.role === 'switch' || props.accessibilityRole === 'switch').length) box = box.parent!;
      return box;
    };
    await fireEvent(getByTestId('sounds'), 'layout', layout(342));
    expect(flat(rowOf('Music'))).toMatchObject({ flexDirection: 'column-reverse', gap: tokens.soundSettings.gap });
    await fireEvent(getByTestId('sounds'), 'layout', layout(600));
    expect(flat(rowOf('Music'))).toMatchObject({ flexDirection: 'row', gap: tokens.soundSettings.columnGap });
    await fireEvent(rowOf('Music').children[0] as never, 'layout', layout(130));
    // İki satırda da ikon sütunun ortasındadır: `BesideLine` kendini başa yaslar, yan yana dizilen kap onu ortada tutar.
    for (const text of ['Not on this device.', 'Words always play when you tap Listen.']) {
      const columns: ViewStyle[] = [];
      for (let box = getByText(text).parent!; box.props.accessible !== true; box = box.parent!) columns.push(...box.children.flatMap((child) => (typeof child === 'string' ? [] : [flat(child as never)])));
      expect(columns.find(({ minWidth }) => minWidth === 130)).toMatchObject({ flexDirection: 'row', justifyContent: 'center' });
    }
  });
});
