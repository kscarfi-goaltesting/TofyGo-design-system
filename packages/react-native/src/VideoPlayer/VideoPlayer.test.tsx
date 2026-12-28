import { AccessibilityInfo, StyleSheet, View } from 'react-native';
import { act, fireEvent, userEvent, waitFor } from '@testing-library/react-native';
import type { AudioAdapterEvent, CreateVideo } from '@ds/core';
import { parseCaptions } from '../internal/captions.ts';
import { render } from '../../test/render.tsx';
import { VideoPlayer } from './VideoPlayer.tsx';

const files: Record<string, string> = {
  'en.vtt': 'WEBVTT\n\n00:00.000 --> 00:02.000\nThis is Istanbul.\n\n00:04.000 --> 00:06.000\nLook at the birds!',
  'tr.vtt': 'WEBVTT\n\n00:00.000 --> 00:02.000\nBurası İstanbul.',
};
const film = {
  title: 'A morning in Istanbul',
  source: 'film.mp4',
  captions: [
    { source: 'en.vtt', lang: 'en', label: 'English' },
    { source: 'tr.vtt', lang: 'tr', label: 'Türkçe' },
  ],
} as const;

/** Sahte video katmanı: komutları kaydeder, olayları test verir. */
const setUp = async (props: Partial<Parameters<typeof VideoPlayer>[0]> = {}, fullScreen?: () => void) => {
  const calls: string[] = [];
  let emit: (event: AudioAdapterEvent) => void = () => {};
  const createVideo: CreateVideo = (source, next) => {
    emit = next;
    calls.push(`create ${source}`);
    return {
      view: <View testID="layer" />,
      play: () => calls.push('play'),
      pause: () => calls.push('pause'),
      seek: (at) => calls.push(`seek ${at}`),
      setRate: () => {},
      setMuted: (muted) => calls.push(`muted ${muted}`),
      dispose: () => calls.push('dispose'),
      fullScreen,
    };
  };
  const view = await render(<VideoPlayer {...film} testID="video" {...props} />, { createVideo });
  const send = async (...events: AudioAdapterEvent[]) => act(async () => events.forEach((event) => emit(event)));
  return { ...view, calls, send };
};
const begin: AudioAdapterEvent[] = [{ type: 'ready', duration: 60 }, { type: 'playing' }];

beforeEach(() => {
  globalThis.fetch = jest.fn(async (source) => ({ ok: true, text: async () => files[String(source)] ?? '' })) as unknown as typeof fetch;
});
afterEach(() => {
  jest.useRealTimers();
  jest.restoreAllMocks();
});

describe('VideoPlayer', () => {
  it('kendiliğinden başlamaz; oynatır, durdurur, bitince baştan oynatır', async () => {
    const user = userEvent.setup();
    const onEnd = jest.fn();
    const { calls, getAllByRole, getByRole, getByTestId, queryByTestId, send } = await setUp({ onEnd });
    expect(calls).toEqual([]);
    expect(queryByTestId('layer')).toBeNull();
    expect(getAllByRole('button')).toHaveLength(1);
    await user.press(getByRole('button', { name: 'Play' }));
    await send(...begin);
    expect(getByTestId('layer')).toBeTruthy();
    await user.press(getByRole('button', { name: 'Pause' }));
    expect(calls).toEqual(['create film.mp4', 'muted false', 'play', 'pause']);
    await user.press(getByRole('button', { name: 'Play' }));
    await send({ type: 'playing' }, { type: 'ended' });
    expect(onEnd).toHaveBeenCalledTimes(1);
    expect(getByRole('button', { name: 'Watch again' })).toBeTruthy();
  });

  it('uygulamanın içindeki film sayıyla gelir, çalıcıya olduğu gibi verilir', async () => {
    // Metro `require('./film.mp4')` yerine dosyanın sayısını koyar.
    const { calls, getByRole } = await setUp({ source: 7 });
    await userEvent.setup().press(getByRole('button', { name: 'Play' }));
    expect(calls[0]).toBe('create 7');
  });

  it('oran ile en küçük boy aynı kutuda durmaz: dar telefonda görüntü karttan taşmaz', async () => {
    const { getByTestId } = await setUp();
    const { props, parent } = getByTestId('ratio');
    expect(StyleSheet.flatten(props.style)).toEqual({ width: '100%', aspectRatio: 16 / 9 });
    expect(StyleSheet.flatten(parent!.props.style)).toMatchObject({ width: '100%', minHeight: expect.any(Number) });
    expect(StyleSheet.flatten(parent!.props.style)).not.toHaveProperty('aspectRatio');
  });

  it('altyazı açık gelir, zamanla değişir; buton dilleri ve kapalıyı sırayla seçer', async () => {
    const user = userEvent.setup();
    const { getByRole, getByText, queryByText, send } = await setUp();
    await user.press(getByRole('button', { name: 'Play' }));
    await send(...begin, { type: 'time', position: 1 });
    await waitFor(() => expect(getByText('This is Istanbul.')).toBeTruthy());
    expect(queryByText(film.title)).toBeNull();
    await send({ type: 'time', position: 5 });
    expect(getByText('Look at the birds!')).toBeTruthy();
    await send({ type: 'time', position: 1 });
    await user.press(getByRole('button', { name: 'Captions: English' }));
    await waitFor(() => expect(getByText('Burası İstanbul.')).toBeTruthy());
    await user.press(getByRole('button', { name: 'Captions: Türkçe' }));
    expect(getByRole('button', { name: 'Captions: Off' })).toBeTruthy();
    expect(getByText(film.title)).toBeTruthy();
  });

  it('WebVTT içindeki yer, renk ve biçim bilgisi atılır', () => {
    const file = 'WEBVTT\r\n\r\nNOTE bir not\r\n\r\n1\r\n01:02:03.500 --> 01:02:05.000 align:start line:0\r\n<v Ada><i>Hi</i> &amp; hello</v>\r\n- Bye\r\n\r\n00:01.000 --> 00:02.000\r\n';
    expect(parseCaptions(file)).toEqual([{ from: 3723.5, to: 3725, text: 'Hi & hello\n- Bye' }]);
  });

  it('oynarken kontroller çekilir; görüntüye dokununca döner', async () => {
    const { getByRole, getByTestId, send } = await setUp();
    await userEvent.setup().press(getByRole('button', { name: 'Play' }));
    jest.useFakeTimers();
    await send(...begin);
    expect(getByTestId('controls')).toHaveStyle({ opacity: 1 });
    await act(async () => jest.advanceTimersByTime(3000));
    expect(getByTestId('controls')).toHaveStyle({ opacity: 0, pointerEvents: 'none' });
    await fireEvent(getByTestId('video'), 'startShouldSetResponderCapture');
    expect(getByTestId('controls')).toHaveStyle({ opacity: 1 });
  });

  it('ekran okuyucu açıkken kontroller hiç çekilmez', async () => {
    jest.spyOn(AccessibilityInfo, 'isScreenReaderEnabled').mockResolvedValue(true);
    const { getByRole, getByTestId, send } = await setUp();
    await userEvent.setup().press(getByRole('button', { name: 'Play' }));
    jest.useFakeTimers();
    await send(...begin);
    await act(async () => jest.advanceTimersByTime(9000));
    expect(getByTestId('controls')).toHaveStyle({ opacity: 1 });
  });

  it('ses, atlama ve tam ekran video katmanına gider; tam ekran verilmezse butonu yoktur', async () => {
    const user = userEvent.setup();
    const fullScreen = jest.fn();
    const { calls, getByRole, send } = await setUp({}, fullScreen);
    await user.press(getByRole('button', { name: 'Play' }));
    await send(...begin, { type: 'time', position: 20 });
    await user.press(getByRole('button', { name: 'Turn the sound off' }));
    await user.press(getByRole('button', { name: 'Forward 10 seconds' }));
    await user.press(getByRole('button', { name: 'Full screen' }));
    expect(calls.slice(-2)).toEqual(['muted true', 'seek 30']);
    expect(fullScreen).toHaveBeenCalledTimes(1);
    const plain = await setUp();
    await user.press(plain.getByRole('button', { name: 'Play' }));
    await plain.send(...begin);
    expect(plain.queryByRole('button', { name: 'Full screen' })).toBeNull();
  });

  it('uygulama video katmanı vermediyse ne olduğu söylenir', async () => {
    jest.spyOn(console, 'warn').mockImplementation(() => {});
    const { getByRole, getByText } = await render(<VideoPlayer {...film} />);
    await userEvent.setup().press(getByRole('button', { name: 'Play' }));
    expect(getByText('No video right now. Try again.')).toBeTruthy();
  });

  it('kartın koyusu görüntünün köşesinden görünmez', async () => {
    const { getByTestId, getByRole, send } = await setUp({ poster: 'kapak.webp' });
    const picture = () => getByTestId('ratio').parent!;
    const card = () => getByTestId('video').children[0] as ReturnType<typeof picture>;
    const corner = (node: ReturnType<typeof picture>) => Number(StyleSheet.flatten(node.props.style).borderTopLeftRadius);
    // Köşesiz markada ikisi de düzdür.
    const isUnder = () => corner(card()) > corner(picture()) || corner(picture()) === 0;
    expect(isUnder()).toBe(true);
    expect(picture()).not.toHaveStyle({ backgroundColor: expect.any(String) });
    await fireEvent.press(getByRole('button', { name: 'Play' }));
    await send(...begin);
    expect(isUnder()).toBe(true);
  });
});
