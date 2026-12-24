import { act, userEvent } from '@testing-library/react-native';
import { audioButtonSizes, soundGate, type AudioAdapterEvent, type CreateAudio } from '@tofygo/core';
import { render } from '../../test/render.tsx';
import { Button } from '../Button/Button.tsx';
import { AudioButton } from './AudioButton.tsx';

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
  return { calls, createAudio, send: async (event: AudioAdapterEvent) => act(async () => emit(event)) };
}

describe('AudioButton', () => {
  it('ses ilk dokunuşta istenir, bitince haber verir', async () => {
    const audio = fakeAudio();
    const onEnd = jest.fn();
    const { getByRole } = await render(<AudioButton text="cat" source="cat.mp3" onEnd={onEnd} />, { createAudio: audio.createAudio });
    expect(audio.calls).toEqual([]);
    await user.press(getByRole('button', { name: 'Listen: cat' }));
    expect(audio.calls).toEqual(['create cat.mp3', 'rate 1', 'play']);
    await audio.send({ type: 'playing' });
    await audio.send({ type: 'ended' });
    expect(onEnd).toHaveBeenCalledTimes(1);
  });

  it('çalarken yeniden dokununca kelime baştan başlar, susmaz', async () => {
    const audio = fakeAudio();
    const { getByRole } = await render(<AudioButton text="cat" source="cat.mp3" />, { createAudio: audio.createAudio });
    await user.press(getByRole('button'));
    await audio.send({ type: 'playing' });
    await user.press(getByRole('button'));
    expect(audio.calls.at(-1)).toBe('seek 0');
    expect(audio.calls).not.toContain('pause');
  });

  it('kendi tıklama sesi yoktur ve çalarken öbür efektler de susar', async () => {
    const audio = fakeAudio();
    const { getByRole, onSound, onHaptic } = await render(
      <>
        <AudioButton text="cat" source="cat.mp3" />
        <Button>Next</Button>
      </>,
      { createAudio: audio.createAudio },
    );
    await user.press(getByRole('button', { name: 'Listen: cat' }));
    expect(onHaptic).toHaveBeenCalledWith('tap');
    await user.press(getByRole('button', { name: 'Next' }));
    expect(onSound).not.toHaveBeenCalled();
    await audio.send({ type: 'playing' });
    await audio.send({ type: 'ended' });
    await user.press(getByRole('button', { name: 'Next' }));
    expect(onSound).toHaveBeenCalledTimes(1);
  });

  it('yavaş dinleme hızı düşürür ve adında söyler', async () => {
    const audio = fakeAudio();
    const { getByRole } = await render(<AudioButton text="cat" source="cat.mp3" slow />, { createAudio: audio.createAudio });
    await user.press(getByRole('button', { name: 'Listen slowly: cat' }));
    expect(audio.calls).toContain('rate 0.75');
  });

  it('cevabı ele veren yazı yerine `label` okunur', async () => {
    const { getByRole } = await render(<AudioButton text="cat" label="Listen to the word" />);
    expect(getByRole('button', { name: 'Listen to the word' })).toBeTruthy();
  });

  it('uygulama çalıcı vermediyse sessiz kalmaz, ses olmadığını yazar', async () => {
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    const { getByRole, getByText } = await render(<AudioButton text="cat" source="cat.mp3" />);
    await user.press(getByRole('button'));
    expect(getByText('No sound right now. Try again.')).toBeTruthy();
    warn.mockRestore();
  });

  it('sesi uygulama çalıyorsa o sürede efektleri susturur', async () => {
    const onPress = jest.fn();
    const { getByRole, update } = await render(<AudioButton text="cat" onPress={onPress} />);
    await user.press(getByRole('button'));
    expect(onPress).toHaveBeenCalledTimes(1);
    await update(<AudioButton text="cat" onPress={onPress} playing />);
    expect(soundGate.get()).toBe(true);
    await update(<AudioButton text="cat" onPress={onPress} />);
    expect(soundGate.get()).toBe(false);
  });

  it('kapalıyken çalmaz', async () => {
    const audio = fakeAudio();
    const { getByRole } = await render(<AudioButton text="cat" source="cat.mp3" disabled />, { createAudio: audio.createAudio });
    await user.press(getByRole('button'));
    expect(getByRole('button')).toBeDisabled();
    expect(audio.calls).toEqual([]);
  });

  it('üç boy: 56, 80 ve 96 px', async () => {
    const { getByTestId } = await render(
      <>
        {audioButtonSizes.map((size) => (
          <AudioButton key={size} text="cat" size={size} testID={size} />
        ))}
      </>,
    );
    expect(getByTestId('md')).toHaveStyle({ width: 56, height: 56 });
    expect(getByTestId('lg')).toHaveStyle({ width: 80, height: 80 });
    expect(getByTestId('xl')).toHaveStyle({ width: 96, height: 96 });
  });
});
