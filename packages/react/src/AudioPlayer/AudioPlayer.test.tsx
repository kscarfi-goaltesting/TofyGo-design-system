import { userEvent } from 'vitest/browser';
import { act } from 'react';
import type { AudioAdapterEvent, CreateAudio } from '@ds/core';
import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { AudioPlayer } from './AudioPlayer.tsx';

/** Sahte çalıcı: komutları kaydeder, olayları test verir. */
function fakeAudio() {
  const calls: string[] = [];
  let emit: (event: AudioAdapterEvent) => void = () => {};
  const createAudio: CreateAudio = (source, next) => {
    emit = next;
    calls.push(`create ${source}`);
    return { play: () => calls.push('play'), pause: () => calls.push('pause'), seek: (at) => calls.push(`seek ${at}`), setRate: (rate) => calls.push(`rate ${rate}`), dispose: () => calls.push('dispose') };
  };
  return { calls, createAudio, send: (...events: AudioAdapterEvent[]) => act(() => events.forEach((event) => emit(event))) };
}
const story = { title: 'The little seal', source: 'seal.mp3', transcript: 'Deniz has a small blue boat.' };
const setUp = async (props: Partial<Parameters<typeof AudioPlayer>[0]> = {}) => {
  const audio = fakeAudio();
  return { audio, ...(await render(<AudioPlayer {...story} {...props} />, { createAudio: audio.createAudio })) };
};

describe('AudioPlayer', () => {
  it('başlığın sayfadaki sırası verilir, boyu değişmez', async () => {
    const { getByRole, update } = await render(<AudioPlayer title="The little seal" source="a.mp3" transcript="Deniz has a boat." />);
    const size = () => getComputedStyle(getByRole('heading').element()).fontSize;
    await expect.element(getByRole('heading', { level: 3 })).toBeInTheDocument();
    const before = size();
    await update(<AudioPlayer title="The little seal" source="a.mp3" transcript="Deniz has a boat." level={2} />);
    await expect.element(getByRole('heading', { level: 2 })).toBeInTheDocument();
    expect(size()).toBe(before);
  });

  it('kendiliğinden başlamaz; oynatır, durdurur, bitince baştan çalar', async () => {
    const onEnd = vi.fn();
    const { audio, getByRole } = await setUp({ onEnd });
    expect(audio.calls).toEqual([]);
    await getByRole('button', { name: 'Play' }).click();
    await audio.send({ type: 'ready', duration: 60 }, { type: 'playing' });
    await getByRole('button', { name: 'Pause' }).click();
    expect(audio.calls).toEqual(['create seal.mp3', 'rate 1', 'play', 'pause']);
    await userEvent.keyboard('{Enter}');
    await audio.send({ type: 'playing' }, { type: 'ended' });
    expect(onEnd).toHaveBeenCalledTimes(1);
    await getByRole('button', { name: 'Listen again' }).click();
    expect(audio.calls.slice(-2)).toEqual(['seek 0', 'play']);
  });

  it('on saniye geri ve ileri gider; gidilecek yer yoksa buton kapalıdır', async () => {
    const { audio, getByRole } = await setUp();
    const back = getByRole('button', { name: 'Back 10 seconds' });
    const forward = getByRole('button', { name: 'Forward 10 seconds' });
    await expect.element(back).toHaveAttribute('aria-disabled', 'true');
    await expect.element(forward).toHaveAttribute('aria-disabled', 'true');
    await getByRole('button', { name: 'Play' }).click();
    await audio.send({ type: 'ready', duration: 60 }, { type: 'playing' }, { type: 'time', position: 30 });
    await forward.click();
    await back.click();
    await back.click();
    expect(audio.calls.filter((call) => call.startsWith('seek'))).toEqual(['seek 40', 'seek 30', 'seek 20']);
  });

  it('atlama butonu yazıyla büyür: ikon ve sayı kenarına dayanmaz', async () => {
    const { getByRole } = await setUp();
    const back = getByRole('button', { name: 'Back 10 seconds' }).element();
    const size = () => [back.clientWidth, back.clientHeight];
    expect(size()).toEqual([56, 56]);
    document.documentElement.style.fontSize = '200%';
    try {
      const outer = back.getBoundingClientRect();
      const inner = [...back.children].map((child) => child.getBoundingClientRect());
      expect(outer.height).toBeGreaterThan(56);
      expect(Math.min(...inner.map(({ top }) => top)) - outer.top).toBeGreaterThanOrEqual(4);
      expect(outer.bottom - Math.max(...inner.map(({ bottom }) => bottom))).toBeGreaterThanOrEqual(4);
    } finally {
      document.documentElement.style.fontSize = '';
    }
  });

  it('çubuk klavyeyle beşer saniye gider ve yerini söyler', async () => {
    const { audio, getByRole } = await setUp();
    const slider = getByRole('slider', { name: 'Position' });
    await expect.element(slider).toBeDisabled();
    await getByRole('button', { name: 'Play' }).click();
    await audio.send({ type: 'ready', duration: 60 }, { type: 'playing' }, { type: 'time', position: 12 });
    await expect.element(slider).toHaveAttribute('aria-valuetext', '0:12 of 1:00');
    (slider.element() as HTMLElement).focus();
    await userEvent.keyboard('{ArrowRight}{ArrowLeft}{ArrowLeft}{Home}');
    expect(audio.calls.filter((call) => call.startsWith('seek'))).toEqual(['seek 17', 'seek 12', 'seek 7', 'seek 0']);
  });

  it('sürüklerken saat oynar, ses ancak bırakınca gider', async () => {
    const { audio, getByRole, container } = await setUp();
    await getByRole('button', { name: 'Play' }).click();
    await audio.send({ type: 'ready', duration: 100 }, { type: 'playing' });
    const input = getByRole('slider').element() as HTMLInputElement;
    const move = (value: string) =>
      act(() => {
        Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(input, value);
        input.dispatchEvent(new Event('input', { bubbles: true }));
      });
    await act(() => input.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })));
    await move('40');
    await move('50');
    expect(container.querySelector('.ds-scrubber__times')!.textContent).toBe('0:501:40');
    expect(audio.calls.some((call) => call.startsWith('seek'))).toBe(false);
    await act(() => input.dispatchEvent(new PointerEvent('pointerup', { bubbles: true })));
    expect(audio.calls.filter((call) => call.startsWith('seek'))).toEqual(['seek 50']);
  });

  it('dolu kısım ve topuz sesle birlikte ilerler, kabın dışına taşmaz', async () => {
    const { audio, getByRole, container } = await setUp();
    await getByRole('button', { name: 'Play' }).click();
    await audio.send({ type: 'ready', duration: 100 }, { type: 'playing' }, { type: 'time', position: 100 });
    const lane = container.querySelector('.ds-scrubber__lane')!.getBoundingClientRect();
    const thumb = container.querySelector('.ds-scrubber__thumb')!.getBoundingClientRect();
    expect(thumb.right).toBeCloseTo(lane.right, 0);
    expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(innerWidth);
  });

  it('hız sırayla değişir ve söylenir; tek hız varsa buton yoktur', async () => {
    const { audio, getByRole, update } = await setUp();
    await getByRole('button', { name: 'Play' }).click();
    // Ses çalıyor: gelmeyen sesin sözü ("The sound is coming…") yavaş makinede hızın sözünün önüne geçmez.
    await audio.send({ type: 'ready', duration: 100 }, { type: 'playing' });
    await getByRole('button', { name: 'Speed, 1×' }).click();
    expect(audio.calls.at(-1)).toBe('rate 1.25');
    await expect.element(getByRole('status')).toHaveTextContent('1.25×');
    await getByRole('button', { name: 'Speed, 1.25×' }).click();
    expect(audio.calls.at(-1)).toBe('rate 0.75');
    await update(<AudioPlayer {...story} speeds={[1]} />);
    expect(getByRole('button', { name: /Speed/ }).query()).toBeNull();
  });

  it('metin açılıp okunur, kapanınca kalkar', async () => {
    const { getByRole, getByText } = await setUp();
    expect(getByText(story.transcript).query()).toBeNull();
    await getByRole('button', { name: 'Show the words' }).click();
    await expect.element(getByText(story.transcript)).toBeVisible();
    await expect.element(getByRole('button', { name: 'Hide the words' })).toHaveAttribute('aria-expanded', 'true');
    await getByRole('button', { name: 'Hide the words' }).click();
    await expect.element(getByText(story.transcript)).not.toBeInTheDocument();
  });

  it('ses gelmezse söyler ve yeniden denenir', async () => {
    const { audio, getByRole, container } = await setUp();
    await getByRole('button', { name: 'Play' }).click();
    await audio.send({ type: 'error' });
    expect(container.querySelector('.ds-audio-player__message')!.textContent).toBe('No sound right now. Try again.');
    await getByRole('button', { name: 'Play' }).click();
    expect(audio.calls.filter((call) => call.startsWith('create'))).toHaveLength(2);
  });

  it('erişilebilirlik sorunu yok', async () => {
    const { audio, container, getByRole } = await setUp({ size: 'lg' });
    await getByRole('button', { name: 'Show the words' }).click();
    await getByRole('button', { name: 'Play' }).click();
    await audio.send({ type: 'ready', duration: 60 }, { type: 'playing' }, { type: 'time', position: 20 });
    await Promise.allSettled(document.getAnimations().map((animation) => animation.finished));
    await expectNoAxeProblems(container);
  });

  it('zemini beyaz karttır; `record` kayıt kâğıdına geçer', async () => {
    const { container } = await render([<AudioPlayer key="a" {...story} />, <AudioPlayer key="b" {...story} tone="record" />]);
    const [plain, record] = [...container.querySelectorAll('.ds-audio-player > :first-child')].map((box) => getComputedStyle(box).backgroundColor);
    expect(plain).toBe('rgb(255, 255, 255)');
    expect(record).not.toBe(plain);
    await expectNoAxeProblems(container);
  });

  it('krem zemin koyu temada da açık temanın renklerini taşır: buton ve söz dıştaki koyu değeri almaz', async () => {
    const colors = async (theme: 'light' | 'dark') => {
      const { container, unmount } = await render(
        <div className="ds-scope" data-theme={theme}>
          <AudioPlayer {...story} tone="record" />
        </div>,
      );
      const { backgroundColor, color } = getComputedStyle(container.querySelector('.ds-audio-player__chip')!);
      await unmount();
      return { backgroundColor, color };
    };
    expect(await colors('dark')).toEqual(await colors('light'));
  });
});
