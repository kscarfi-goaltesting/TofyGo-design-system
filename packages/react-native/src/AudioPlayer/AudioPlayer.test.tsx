import { act, fireEvent, userEvent } from '@testing-library/react-native';
import { createGestureController } from 'react-native-gesture-handler/jest-utils';
import type { AudioAdapterEvent, CreateAudio } from '@ds/core';
import { getTokens } from '@ds/tokens/native';
import { render } from '../../test/render.tsx';
import { AudioPlayer } from './AudioPlayer.tsx';

const user = userEvent.setup();

/** Sahte çalıcı: komutları kaydeder, olayları test verir. */
function fakeAudio() {
  const calls: string[] = [];
  let emit: (event: AudioAdapterEvent) => void = () => {};
  const createAudio: CreateAudio = (source, next) => {
    emit = next;
    calls.push(`create ${source}`);
    return { play: () => calls.push('play'), pause: () => calls.push('pause'), seek: (at) => calls.push(`seek ${at}`), setRate: (rate) => calls.push(`rate ${rate}`), dispose: () => calls.push('dispose') };
  };
  return { calls, createAudio, send: async (...events: AudioAdapterEvent[]) => act(async () => events.forEach((event) => emit(event))) };
}
const story = { title: 'The little seal', source: 'seal.mp3', transcript: 'Deniz has a small blue boat.' };
const setUp = async (props: Partial<Parameters<typeof AudioPlayer>[0]> = {}) => {
  const audio = fakeAudio();
  return { audio, ...(await render(<AudioPlayer {...story} {...props} />, { createAudio: audio.createAudio })) };
};

describe('AudioPlayer', () => {
  it('kendiliğinden başlamaz; oynatır, durdurur, bitince baştan çalar', async () => {
    const onEnd = jest.fn();
    const { audio, getByRole } = await setUp({ onEnd });
    expect(audio.calls).toEqual([]);
    await user.press(getByRole('button', { name: 'Play' }));
    await audio.send({ type: 'ready', duration: 60 }, { type: 'playing' });
    await user.press(getByRole('button', { name: 'Pause' }));
    expect(audio.calls).toEqual(['create seal.mp3', 'rate 1', 'play', 'pause']);
    await user.press(getByRole('button', { name: 'Play' }));
    await audio.send({ type: 'playing' }, { type: 'ended' });
    expect(onEnd).toHaveBeenCalledTimes(1);
    await user.press(getByRole('button', { name: 'Listen again' }));
    expect(audio.calls.slice(-2)).toEqual(['seek 0', 'play']);
  });

  it('on saniye geri ve ileri gider; gidilecek yer yoksa buton kapalıdır', async () => {
    const { audio, getByRole } = await setUp();
    expect(getByRole('button', { name: 'Back 10 seconds' })).toBeDisabled();
    expect(getByRole('button', { name: 'Forward 10 seconds' })).toBeDisabled();
    await user.press(getByRole('button', { name: 'Play' }));
    await audio.send({ type: 'ready', duration: 60 }, { type: 'playing' }, { type: 'time', position: 30 });
    await user.press(getByRole('button', { name: 'Forward 10 seconds' }));
    await user.press(getByRole('button', { name: 'Back 10 seconds' }));
    expect(audio.calls.slice(-2)).toEqual(['seek 40', 'seek 30']);
  });

  it('atlama butonu yazıyla büyür: boyu en azdır, payı 56 px içinde kalır', async () => {
    const { getByRole } = await setUp();
    const { player, size } = getTokens();
    const { size: side, padding, number } = player.jump;
    expect(getByRole('button', { name: 'Back 10 seconds' })).toHaveStyle({ minWidth: side, minHeight: side, padding });
    expect(size.icon.sm + number.lineHeight + 2 * padding).toBeLessThanOrEqual(side);
  });

  it('çubuk ekran okuyucunun kaydırışıyla beşer saniye gider ve yerini söyler', async () => {
    const { audio, getByRole } = await setUp();
    await user.press(getByRole('button', { name: 'Play' }));
    await audio.send({ type: 'ready', duration: 60 }, { type: 'playing' }, { type: 'time', position: 12 });
    const slider = getByRole('slider', { name: 'Position' });
    expect(slider).toHaveAccessibilityValue({ min: 0, max: 60, now: 12, text: '0:12 of 1:00' });
    await fireEvent(slider, 'accessibilityAction', { nativeEvent: { actionName: 'increment' } });
    await fireEvent(getByRole('slider'), 'accessibilityAction', { nativeEvent: { actionName: 'decrement' } });
    expect(audio.calls.slice(-2)).toEqual(['seek 17', 'seek 12']);
  });

  it('sürüklerken saat oynar, ses ancak bırakınca gider', async () => {
    const { audio, getByRole, getByText } = await setUp();
    await user.press(getByRole('button', { name: 'Play' }));
    await audio.send({ type: 'ready', duration: 100 }, { type: 'playing' });
    await fireEvent(getByRole('slider'), 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 224, height: 48 } } });
    const drag = createGestureController<{ x: number }>('scrubber-drag');
    await act(async () => {
      drag.begin({ x: 12 });
      drag.activate({ x: 12 });
      drag.update({ x: 112 });
    });
    expect(getByText('0:50', { includeHiddenElements: true })).toBeTruthy();
    expect(audio.calls.some((call) => call.startsWith('seek'))).toBe(false);
    await act(async () => drag.end({ x: 112 }));
    expect(audio.calls.at(-1)).toBe('seek 50');
  });

  it('hız sırayla değişir; tek hız varsa buton yoktur', async () => {
    const { audio, getByRole, queryByRole, update } = await setUp();
    await user.press(getByRole('button', { name: 'Play' }));
    await user.press(getByRole('button', { name: 'Speed, 1×' }));
    expect(audio.calls.at(-1)).toBe('rate 1.25');
    expect(getByRole('button', { name: 'Speed, 1.25×' })).toBeTruthy();
    await update(<AudioPlayer {...story} speeds={[1]} />);
    expect(queryByRole('button', { name: /Speed/ })).toBeNull();
  });

  it('metin açılıp okunur', async () => {
    const { getByRole, getByText, queryByText } = await setUp();
    expect(queryByText(story.transcript)).toBeNull();
    await user.press(getByRole('button', { name: 'Show the words' }));
    expect(getByText(story.transcript)).toBeTruthy();
    expect(getByRole('button', { name: 'Hide the words' })).toBeExpanded();
  });

  it('koyu temada kayıt kâğıdı ışıklıdır; içindeki her yazı ve açılan metin kartın rengini alır', async () => {
    const audio = fakeAudio();
    const { getByRole, getByText } = await render(<AudioPlayer {...story} tone="record" />, { theme: 'dark', createAudio: audio.createAudio });
    const { audioPlayer: token, text } = getTokens();
    expect(getByText('1×')).toHaveStyle({ color: token.chip.text });
    await user.press(getByRole('button', { name: 'Show the words' }));
    expect(getByText('Hide the words')).toHaveStyle({ color: token.chip.text });
    expect(getByText(story.transcript)).toHaveStyle({ color: token.words.text });
    expect(getByText(story.transcript).parent).toHaveStyle({ backgroundColor: token.words.fill });
    await user.press(getByRole('button', { name: 'Play' }));
    await audio.send({ type: 'error' });
    expect(getByText('No sound right now. Try again.')).toHaveStyle({ color: text.default });
  });

  it('ses gelmezse söyler ve yeniden denenir', async () => {
    const { audio, getByRole, getByText } = await setUp();
    await user.press(getByRole('button', { name: 'Play' }));
    await audio.send({ type: 'error' });
    expect(getByText('No sound right now. Try again.')).toBeTruthy();
    await user.press(getByRole('button', { name: 'Play' }));
    expect(audio.calls.filter((call) => call.startsWith('create'))).toHaveLength(2);
  });

  it('hatadan sonra yeni çalıcı kaldığı yerden başlar', async () => {
    const { audio, getByRole } = await setUp();
    await user.press(getByRole('button', { name: /^Play/ }));
    await audio.send({ type: 'ready', duration: 60 }, { type: 'playing' }, { type: 'time', position: 42 }, { type: 'error' });
    audio.calls.length = 0;
    await user.press(getByRole('button', { name: /^Play/ }));
    expect(audio.calls.slice(-4)).toEqual(['create seal.mp3', 'rate 1', 'seek 42', 'play']);
  });

  it('zemini kendiliğinden karttır: koyu temada yazısı da koyu temanındır', async () => {
    const audio = fakeAudio();
    const { getByText } = await render(<AudioPlayer {...story} />, { theme: 'dark', createAudio: audio.createAudio });
    expect(getByText(story.title)).toHaveStyle({ color: getTokens({ theme: 'dark' }).text.default });
  });
});
