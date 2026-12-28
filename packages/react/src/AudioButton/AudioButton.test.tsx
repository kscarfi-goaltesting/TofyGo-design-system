import { userEvent } from 'vitest/browser';
import { act } from 'react';
import { audioButtonSizes, soundGate, type AudioAdapterEvent, type CreateAudio } from '@ds/core';
import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render, touchSize } from '../../test/render.tsx';
import { Button } from '../Button/Button.tsx';
import { AudioButton } from './AudioButton.tsx';

/** Sahte çalıcı: komutları kaydeder, olayları test verir. */
function fakeAudio() {
  const calls: string[] = [];
  let emit: (event: AudioAdapterEvent) => void = () => {};
  const createAudio: CreateAudio = (source, next) => {
    emit = next;
    calls.push(`create ${source}`);
    return { play: () => calls.push('play'), pause: () => calls.push('pause'), seek: (at) => calls.push(`seek ${at}`), setRate: (rate) => calls.push(`rate ${rate}`), dispose: () => calls.push('dispose') };
  };
  return { calls, createAudio, send: (event: AudioAdapterEvent) => act(() => emit(event)) };
}

describe('AudioButton', () => {
  it('ses ilk dokunuşta istenir; fare, Enter ve Boşluk çalar', async () => {
    const audio = fakeAudio();
    const onEnd = vi.fn();
    const { getByRole } = await render(<AudioButton text="cat" source="cat.mp3" onEnd={onEnd} />, { createAudio: audio.createAudio });
    const button = getByRole('button', { name: 'Listen: cat' });
    expect(audio.calls).toEqual([]);
    await button.click();
    expect(audio.calls).toEqual(['create cat.mp3', 'rate 1', 'play']);
    await audio.send({ type: 'playing' });
    await audio.send({ type: 'ended' });
    expect(onEnd).toHaveBeenCalledTimes(1);
    await userEvent.keyboard('{Enter}');
    await audio.send({ type: 'playing' });
    await audio.send({ type: 'ended' });
    await userEvent.keyboard(' ');
    expect(audio.calls.filter((call) => call === 'play')).toHaveLength(3);
  });

  it('çalarken yeniden dokununca kelime baştan başlar, susmaz', async () => {
    const audio = fakeAudio();
    const { getByRole } = await render(<AudioButton text="cat" source="cat.mp3" />, { createAudio: audio.createAudio });
    await getByRole('button').click();
    await audio.send({ type: 'playing' });
    await getByRole('button').click();
    expect(audio.calls.slice(-1)).toEqual(['seek 0']);
    expect(audio.calls).not.toContain('pause');
  });

  it('dokunuş yalnızca hissedilir, sesi kelimenin kendisidir; çalarken öbür anlar da susar', async () => {
    const audio = fakeAudio();
    const { getByRole, play } = await render(
      <>
        <AudioButton text="cat" source="cat.mp3" />
        <Button>Next</Button>
      </>,
      { createAudio: audio.createAudio },
    );
    await getByRole('button', { name: 'Listen: cat' }).click();
    await getByRole('button', { name: 'Next' }).click();
    expect(play.mock.calls).toEqual([['listen']]);
    await audio.send({ type: 'playing' });
    await audio.send({ type: 'ended' });
    await getByRole('button', { name: 'Next' }).click();
    expect(play.mock.calls).toEqual([['listen'], ['press']]);
  });

  it('başka bir kelime başlayınca öncekini durdurur', async () => {
    const first = fakeAudio();
    const { getByRole } = await render(
      <>
        <AudioButton text="cat" source="cat.mp3" />
        <AudioButton text="dog" source="dog.mp3" />
      </>,
      { createAudio: first.createAudio },
    );
    await getByRole('button', { name: 'Listen: cat' }).click();
    await getByRole('button', { name: 'Listen: dog' }).click();
    expect(first.calls.indexOf('pause')).toBeLessThan(first.calls.indexOf('create dog.mp3'));
    expect(first.calls).toContain('pause');
  });

  it('yavaş dinleme hızı düşürür ve adında söyler', async () => {
    const audio = fakeAudio();
    const { getByRole } = await render(<AudioButton text="cat" source="cat.mp3" slow />, { createAudio: audio.createAudio });
    await getByRole('button', { name: 'Listen slowly: cat' }).click();
    expect(audio.calls).toContain('rate 0.75');
  });

  it('cevabı ele veren yazı yerine `label` okunur', async () => {
    const { getByRole } = await render(<AudioButton text="cat" label="Listen to the word" />);
    await expect.element(getByRole('button', { name: 'Listen to the word', exact: true })).toBeVisible();
  });

  it('ses gelmezse söyler, yeniden dokununca yeniden dener', async () => {
    const audio = fakeAudio();
    const { getByRole, getByText } = await render(<AudioButton text="cat" source="cat.mp3" />, { createAudio: audio.createAudio });
    await getByRole('button').click();
    await audio.send({ type: 'error' });
    await expect.element(getByText('No sound right now. Try again.')).toBeVisible();
    await getByRole('button').click();
    expect(getByText('No sound right now. Try again.').query()).toBeNull();
    expect(audio.calls.filter((call) => call.startsWith('create'))).toHaveLength(2);
  });

  it.each([
    ['en', 'No sound right now. Try again.'],
    ['tr', 'Şu an ses yok. Yeniden dene.'],
  ] as const)('ses gelmeyince söz iki satırdır (%s): buton parmağın altında kalır, yanındaki soru sıkışmaz', async (locale, words) => {
    const audio = fakeAudio();
    const { container, getByRole } = await render(
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <AudioButton text="cat" source="cat.mp3" />
        <p style={{ flex: 1 }}>Where is the cat?</p>
      </div>,
      { createAudio: audio.createAudio, locale },
    );
    const question = container.querySelector('p')!;
    const button = getByRole('button').element();
    const { left, top, width, height } = button.getBoundingClientRect();
    const before = question.offsetWidth;
    await getByRole('button').click();
    await audio.send({ type: 'error' });
    await expect.element(getByRole('status')).toHaveTextContent(words);
    const message = getByRole('status').element() as HTMLElement;
    expect(message.offsetHeight / parseFloat(getComputedStyle(message).lineHeight)).toBe(2);
    expect(button.contains(document.elementFromPoint(left + width / 4, top + height / 2))).toBe(true);
    expect(before - question.offsetWidth).toBeLessThan(width / 2);
  });

  it('sesi uygulama çalıyorsa haber verir ve o sürede efektleri susturur', async () => {
    const onPress = vi.fn();
    const { getByRole, update } = await render(<AudioButton text="cat" onPress={onPress} />);
    await getByRole('button').click();
    expect(onPress).toHaveBeenCalledTimes(1);
    expect(soundGate.get()).toBeNull();
    await update(<AudioButton text="cat" onPress={onPress} playing />);
    expect(soundGate.get()).toBe('word');
    await update(<AudioButton text="cat" onPress={onPress} />);
    expect(soundGate.get()).toBeNull();
  });

  it('kapalıyken odaklanır ama çalmaz', async () => {
    const audio = fakeAudio();
    const { getByRole } = await render(<AudioButton text="cat" source="cat.mp3" disabled />, { createAudio: audio.createAudio });
    await userEvent.tab();
    await expect.element(getByRole('button')).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    expect(audio.calls).toEqual([]);
  });

  it('uygulama çalıcı vermezse tarayıcı çalar; dosya bozuksa söyler', async () => {
    const { getByRole, getByText } = await render(<AudioButton text="cat" source="data:audio/mp3;base64,AAAA" />);
    await getByRole('button').click();
    await expect.element(getByText('No sound right now. Try again.')).toBeVisible();
  });

  it('üç boy: 56, 80 ve 96 px', async () => {
    const { getByTestId } = await render(audioButtonSizes.map((size) => <AudioButton key={size} text="cat" size={size} testID={size} />));
    const heights = audioButtonSizes.map((size) => getByTestId(size).element().getBoundingClientRect().height);
    expect(heights).toEqual([56, 80, 96]);
    expect(touchSize(getByTestId('md').element()).width).toBeGreaterThanOrEqual(48);
  });

  it('erişilebilirlik sorunu yok', async () => {
    const { container } = await render(
      <>
        <AudioButton text="cat" />
        <AudioButton text="cat" slow />
        <AudioButton text="cat" playing />
        <AudioButton text="cat" loading />
        <AudioButton text="cat" disabled />
      </>,
    );
    await expectNoAxeProblems(container);
  });

  it('adında kelime İngilizce, gerisi arayüzün dilinde okunur', async () => {
    const { getByRole } = await render(<AudioButton text="cat" onPress={() => {}} />, { locale: 'tr' });
    const button = getByRole('button').element();
    expect(button.hasAttribute('aria-label')).toBe(false);
    expect([...button.querySelectorAll('[lang=en]')].map((node) => node.textContent)).toEqual(['cat']);
    await expect.element(getByRole('button', { name: /cat/ })).toBeVisible();
  });
});
