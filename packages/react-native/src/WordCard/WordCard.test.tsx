import { act, fireEvent, userEvent, waitFor } from '@testing-library/react-native';
import { wordNames } from '@ds/art';
import type { AudioAdapter, AudioAdapterEvent, CreateAudio } from '@ds/core';
import { getTokens } from '@ds/tokens/native';
import { Dimensions, StyleSheet } from 'react-native';
import { render } from '../../test/render.tsx';
import { styleOf } from '../../test/style-of.ts';
import { WordCard } from './WordCard.tsx';

const user = userEvent.setup();

const fakeAudio = () => {
  const play = jest.fn();
  let emit: (event: AudioAdapterEvent) => void = () => {};
  const createAudio: CreateAudio = (_source, send) => {
    emit = send;
    return { play, pause: jest.fn(), seek: jest.fn(), setRate: jest.fn(), dispose: jest.fn() };
  };
  return { createAudio, play, emit: (event: AudioAdapterEvent) => act(() => emit(event)) };
};

describe('WordCard', () => {
  it('basılmayan kart buton değildir', async () => {
    const { getByLabelText, queryByRole } = await render(<WordCard text="umbrella" word="umbrella" />);
    expect(getByLabelText('umbrella')).toBeTruthy();
    expect(queryByRole('button')).toBeNull();
  });

  it('en geniş hâli yazıyla birlikte büyür: tek sütuna inen ızgarada da gözünü doldurur', async () => {
    const window = jest.spyOn(Dimensions, 'get').mockReturnValue({ width: 390, height: 844, scale: 3, fontScale: 2 });
    const { getByTestId } = await render(<WordCard text="key" word="key" testID="card" />);
    expect(getByTestId('card')).toHaveStyle({ width: 480, maxWidth: '100%' });
    window.mockRestore();
  });

  it('aynı sıradaki çizimler hizalı dursun diye resimli kart üstten başlar, çizimsiz kelime ortalanır', async () => {
    for (const [word, place] of [['key', 'flex-start'], [undefined, 'center']] as const) {
      const { getByRole, unmount } = await render(<WordCard text="key" word={word} onPress={() => {}} />);
      expect(getByRole('button')).toHaveStyle({ justifyContent: place, flexGrow: 1 });
      await unmount();
    }
  });

  (wordNames.length ? it : it.skip)('renksiz kartta çizim lekenin üstündedir, sonuçlanan kartta leke yoktur', async () => {
    /** Kartın yumuşak kenarı da aynı renktedir: yalnızca dolgulara bakılır. */
    const spot = `"backgroundColor":"${getTokens().surface.picture}"`;
    const { toJSON, update } = await render(<WordCard text="key" word="key" />);
    expect(JSON.stringify(toJSON())).toContain(spot);
    await update(<WordCard text="key" word="key" status="correct" />);
    expect(JSON.stringify(toJSON())).not.toContain(spot);
  });

  it('kartın tamamına basılır', async () => {
    const onPress = jest.fn();
    const { getByRole, play } = await render(<WordCard text="key" word="key" onPress={onPress} />);
    await user.press(getByRole('button', { name: 'key' }));
    expect(onPress).toHaveBeenCalledTimes(1);
    expect(play).toHaveBeenCalledWith('select');
  });

  it('durum yazıyla görünür ve adın içinde okunur', async () => {
    const { getByRole, getByText, update } = await render(<WordCard text="key" word="key" status="selected" onPress={() => {}} />);
    expect(getByRole('button', { name: 'key, Picked' })).toBeTruthy();
    await update(<WordCard text="key" word="key" status="not-yet" onPress={() => {}} />);
    expect(getByRole('button', { name: 'key, Not yet' })).toBeTruthy();
    expect(getByText('Not yet', { includeHiddenElements: true })).toBeTruthy();
  });

  it('işaretin yeri kenarın içinden ölçülür: basılan ve basılmayan kartta aynı köşededir', async () => {
    for (const [onPress, line] of [[() => {}, getTokens().lineWidth.control], [undefined, 0]] as const) {
      const { getByText, unmount } = await render(<WordCard text="key" word="key" status="selected" onPress={onPress} />);
      // Sözden dışa doğru: hap, işaretin kabı, kenarın içi.
      const inside = getByText('Picked', { includeHiddenElements: true }).parent!.parent!.parent!;
      expect(inside).toHaveStyle({ top: line, end: line, pointerEvents: 'none' });
      await unmount();
    }
  });

  it('dinlemek kartı seçmez', async () => {
    const onPress = jest.fn();
    const audio = fakeAudio();
    const { getByRole } = await render(<WordCard text="hat" word="hat" audio="hat.mp3" onPress={onPress} />, { createAudio: audio.createAudio });
    await user.press(getByRole('button', { name: 'Listen: hat' }));
    expect(audio.play).toHaveBeenCalledTimes(1);
    expect(onPress).not.toHaveBeenCalled();
  });

  it('ses gelmezse ne yapılacağını söyler', async () => {
    const audio = fakeAudio();
    const { getByRole, getByText } = await render(<WordCard text="hat" word="hat" audio="hat.mp3" />, { createAudio: audio.createAudio });
    await user.press(getByRole('button', { name: 'Listen: hat' }));
    await audio.emit({ type: 'error' });
    expect(getByText('No sound right now. Try again.')).toBeTruthy();
  });

  it('sözün yeri yazıyla birlikte büyür: ses gelmeyince buton kelimenin üstüne binmez', async () => {
    const window = jest.spyOn(Dimensions, 'get').mockReturnValue({ width: 390, height: 844, scale: 3, fontScale: 2 });
    const audio = fakeAudio();
    const { getByRole } = await render(<WordCard text="hat" word="hat" audio="hat.mp3" />, { createAudio: audio.createAudio });
    const room = () => (StyleSheet.flatten(getByRole('article').props.style) as { paddingBottom: number }).paddingBottom;
    const before = room();
    await user.press(getByRole('button', { name: 'Listen: hat' }));
    await audio.emit({ type: 'error' });
    const { gap, message } = getTokens().audioButton;
    expect(room() - before).toBe(gap + 2 * 2 * message.lineHeight);
    window.mockRestore();
  });

  it('adı yalnızca kelimeyse İngilizce okunur', async () => {
    const { getByRole, update } = await render(<WordCard text="key" word="key" onPress={() => {}} />, { locale: 'tr' });
    expect(getByRole('button', { name: 'key' }).props.accessibilityLanguage).toBe('en');
    await update(<WordCard text="key" word="key" status="correct" onPress={() => {}} />);
    expect(getByRole('button', { name: 'key, Evet' }).props.accessibilityLanguage).toBeUndefined();
  });

  it('çalıcı bir sınıf örneği olabilir', async () => {
    const calls: string[] = [];
    class Player implements AudioAdapter {
      play() {
        calls.push('play');
      }
      pause() {
        calls.push('pause');
      }
      seek(position: number) {
        calls.push(`seek ${position}`);
      }
      setRate(rate: number) {
        calls.push(`rate ${rate}`);
      }
      dispose() {
        calls.push('dispose');
      }
    }
    const { getByRole, unmount } = await render(<WordCard text="key" word="key" audio="key.mp3" />, { createAudio: () => new Player() });
    await user.press(getByRole('button', { name: 'Listen: key' }));
    expect(calls).toEqual(['rate 1', 'play']);
    await unmount();
    expect(calls.at(-1)).toBe('dispose');
  });
});

describe('parçalarına ayrılan kelime', () => {
  const parts = ['um', 'brel', 'la'];
  const hidden = { includeHiddenElements: true };
  type Screen = Awaited<ReturnType<typeof render>>;
  const Card = ({ text = 'umbrella', ...props }: { text?: string; parts?: readonly string[]; spokenPart?: number | null }) => <WordCard text={text} word="umbrella" size="lg" {...props} />;
  /** Kartın iç eni 390 piksellik telefonda 278 pikseldir. */
  const settle = async ({ container }: Screen) => {
    for (const face of container.queryAll((node) => node.props.onLayout !== undefined)) await fireEvent(face, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 278, height: 251 } } });
  };
  const fontOf = (screen: Screen, part: string) => StyleSheet.flatten(screen.getByText(part, hidden).props.style as object) as { fontSize: number; color: string; opacity?: number };
  /** Parçanın vurgu katmanı. */
  const lit = (screen: Screen) => {
    const { spoken } = getTokens().wordFace.part.fill;
    return screen.container.queryAll((node) => styleOf(node).backgroundColor === spoken).map((node) => styleOf(node).opacity);
  };

  beforeEach(() => {
    jest.spyOn(Dimensions, 'get').mockReturnValue({ width: 390, height: 844, scale: 3, fontScale: 1 });
  });
  afterEach(() => jest.restoreAllMocks());

  it('kelime yerinde ayrılır: bütünü görünmeden yerini tutar, okuyucu kelimeyi bütün okur', async () => {
    const screen = await render(<Card />);
    expect(fontOf(screen, 'umbrella').opacity).toBeUndefined();
    await screen.update(<Card parts={parts} />);
    await settle(screen);
    expect(screen.getByLabelText('umbrella')).toBeTruthy();
    expect(fontOf(screen, 'umbrella').opacity).toBe(getTokens().opacity.hidden);
    for (const part of parts) expect(screen.getByText(part, hidden)).toBeTruthy();
    // Parçaları okuyucu görmez.
    expect(screen.queryByText('brel')).toBeNull();
    await screen.update(<Card />);
    await waitFor(() => expect(screen.queryByText('brel', hidden)).toBeNull());
    expect(fontOf(screen, 'umbrella').opacity).toBeUndefined();
  });

  it('hece arttıkça harf küçülür: parçalar karttan taşmaz', async () => {
    const sizeOf = async (text: string, split: string[]) => {
      const screen = await render(<Card text={text} parts={split} />);
      await settle(screen);
      return fontOf(screen, split[0]!).fontSize;
    };
    const three = await sizeOf('umbrella', parts);
    const four = await sizeOf('watermelon', ['wa', 'ter', 'mel', 'on']);
    const five = await sizeOf('hippopotamus', ['hip', 'po', 'pot', 'a', 'mus']);
    expect(three).toBe(getTokens().type.word.fontSize);
    expect(four).toBeLessThanOrEqual(three);
    expect(five).toBeLessThan(four);
    expect(five).toBeGreaterThan(26);
  });

  it('duyulan parça vurgu rengindedir; koyu temada üstündeki yazı koyu kalır', async () => {
    const screen = await render(<Card parts={parts} spokenPart={1} />, { theme: 'dark' });
    await settle(screen);
    expect(lit(screen)).toEqual([0, 1, 0]);
    expect(fontOf(screen, 'brel').color).toBe(getTokens({ theme: 'light' }).text.default);
    expect(fontOf(screen, 'um').color).toBe(getTokens({ theme: 'dark' }).text.default);
    await screen.update(<Card parts={parts} spokenPart={null} />);
    expect(lit(screen)).toEqual([0, 0, 0]);
  });

  it('azaltılmış harekette yol almaz; tek parça ayrılmış sayılmaz', async () => {
    const screen = await render(<Card parts={parts} />, { motion: 'reduce' });
    await settle(screen);
    const frames = screen.container.queryAll((node) => Array.isArray(styleOf(node).animationName)).flatMap((node) => styleOf(node).animationName as object[]);
    expect(frames).toHaveLength(parts.length);
    expect(new Set(frames.map((frame) => JSON.stringify(frame)))).toEqual(new Set([JSON.stringify({ from: { opacity: 0 }, to: { opacity: 1 } })]));
    await screen.update(<Card parts={['umbrella']} />);
    await waitFor(() => expect(screen.queryByText('brel', hidden)).toBeNull());
    expect(fontOf(screen, 'umbrella').opacity).toBeUndefined();
  });
});
