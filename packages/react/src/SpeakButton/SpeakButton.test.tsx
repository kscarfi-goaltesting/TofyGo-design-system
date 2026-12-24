import { userEvent } from 'vitest/browser';
import { act } from 'react';
import { createStore, soundGate, speakButtonSizes, speakPhases, useSpeech, type CreateSpeech, type SpeechAdapterEvent } from '@tofygo/core';
import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { SpeakButton } from './SpeakButton.tsx';

const nothing = () => {};

/** Sahte mikrofon: komutları kaydeder, olayları test verir. */
function fakeSpeech() {
  const calls: string[] = [];
  let emit: (event: SpeechAdapterEvent) => void = nothing;
  const createSpeech: CreateSpeech = (next) => {
    emit = next;
    return { start: () => calls.push('start'), stop: () => calls.push('stop'), cancel: () => calls.push('cancel'), dispose: () => calls.push('dispose') };
  };
  return { calls, createSpeech, send: (event: SpeechAdapterEvent) => act(() => emit(event)) };
}
function Talk({ createSpeech, onSkip }: { createSpeech: CreateSpeech; onSkip?: () => void }) {
  const speech = useSpeech({ createSpeech });
  return <SpeakButton text="I like cats." phase={speech.phase} onStart={speech.start} onStop={speech.stop} level={speech.level} onSkip={onSkip} />;
}

describe('SpeakButton', () => {
  it('dokunca dinler, yeniden dokununca biter; basılı tutmak gerekmez', async () => {
    const mic = fakeSpeech();
    const { getByRole } = await render(<Talk createSpeech={mic.createSpeech} />);
    expect(mic.calls).toEqual([]);
    await getByRole('button', { name: 'Tap and say: I like cats.' }).click();
    expect(mic.calls).toEqual(['start']);
    await mic.send({ type: 'listening' });
    await expect.element(getByRole('status')).toHaveTextContent('I’m listening.');
    await getByRole('button', { name: 'Tap when you finish' }).click();
    expect(mic.calls).toEqual(['start', 'stop']);
    await mic.send({ type: 'heard', text: 'I like cats.' });
    await expect.element(getByRole('status')).toHaveTextContent('I heard you.');
  });

  it('klavyeyle çalışır, odak butonda kalır', async () => {
    const mic = fakeSpeech();
    const { getByRole } = await render(<Talk createSpeech={mic.createSpeech} />);
    await userEvent.tab();
    await userEvent.keyboard('{Enter}');
    await mic.send({ type: 'listening' });
    await expect.element(getByRole('button')).toHaveFocus();
    await userEvent.keyboard(' ');
    expect(mic.calls).toEqual(['start', 'stop']);
  });

  it('izin beklenirken dokunan vazgeçer', async () => {
    const mic = fakeSpeech();
    const { getByRole } = await render(<Talk createSpeech={mic.createSpeech} />);
    await getByRole('button').click();
    await getByRole('button').click();
    expect(mic.calls).toEqual(['start', 'cancel']);
    await expect.element(getByRole('status')).toHaveTextContent('Tap and speak');
  });

  it('izin yoksa suçlamaz, başka yol önerir; ayar açılınca yeniden denenir', async () => {
    const mic = fakeSpeech();
    const onSkip = vi.fn();
    const { getByRole, getByText } = await render(<Talk createSpeech={mic.createSpeech} onSkip={onSkip} />);
    await getByRole('button').click();
    await mic.send({ type: 'denied' });
    await expect.element(getByRole('status')).toHaveTextContent('The microphone is off. Let’s listen instead.');
    await expect.element(getByText('A grown-up can turn it on.')).toBeVisible();
    await getByRole('button', { name: 'Listen instead' }).click();
    expect(onSkip).toHaveBeenCalledTimes(1);
    await getByRole('button', { name: 'Tap and say: I like cats.' }).click();
    expect(mic.calls).toEqual(['start', 'start']);
  });

  it('zemin sesle büyür, azaltılmış harekette büyümez', async () => {
    const level = createStore(0);
    const ring = (container: Element) => container.querySelector('.tg-speak-button__ring')!.getBoundingClientRect().width;
    const ui = <SpeakButton text="cat" phase="listening" onStart={nothing} onStop={nothing} level={level} />;
    const { container, unmount } = await render(ui);
    await vi.waitFor(() => expect(ring(container)).toBeCloseTo(120 * 1.12, 0));
    act(() => level.set(1));
    await vi.waitFor(() => expect(ring(container)).toBeCloseTo(120 * 1.4, 0));
    await unmount();
    const still = await render(ui, { motion: 'reduce' });
    await vi.waitFor(() => expect(ring(still.container)).toBeCloseTo(120 * 1.12, 0));
  });

  it('dinleme başlayınca altındakiler kaymaz', async () => {
    const at = (container: Element) => container.querySelector('.tg-speak-button')!.getBoundingClientRect().height;
    const { container, update } = await render(<SpeakButton text="cat" phase="idle" onStart={nothing} onStop={nothing} />);
    const before = at(container);
    for (const phase of ['asking', 'listening', 'processing', 'heard', 'not-heard'] as const) {
      await update(<SpeakButton text="cat" phase={phase} onStart={nothing} onStop={nothing} />);
      expect(at(container)).toBe(before);
    }
  });

  it('dinlemeye başlarken ses ister; dinlerken efektler susar', async () => {
    const mic = fakeSpeech();
    const { getByRole, onSound, onHaptic } = await render(<Talk createSpeech={mic.createSpeech} />);
    await getByRole('button').click();
    expect(onSound.mock.calls).toEqual([['mic-on']]);
    expect(onHaptic).toHaveBeenCalledWith('tap');
    expect(soundGate.get()).toBe(true);
    await mic.send({ type: 'listening' });
    await getByRole('button').click();
    expect(onSound).toHaveBeenCalledTimes(1);
    await mic.send({ type: 'not-heard' });
    expect(soundGate.get()).toBe(false);
  });

  it('kapalıyken, işlerken ve cihaz dinleyemezken basılmaz ama odaklanır', async () => {
    const onStart = vi.fn();
    const { getByRole, update } = await render(<SpeakButton text="cat" phase="idle" onStart={onStart} onStop={onStart} disabled />);
    await userEvent.tab();
    await expect.element(getByRole('button')).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    for (const phase of ['processing', 'unavailable'] as const) {
      await update(<SpeakButton text="cat" phase={phase} onStart={onStart} onStop={onStart} />);
      await userEvent.keyboard('{Enter}');
    }
    expect(onStart).not.toHaveBeenCalled();
  });

  it('kayıt cümlesini yalnızca uygulama verirse yazar', async () => {
    const { container, getByText, update } = await render(<SpeakButton text="cat" phase="idle" onStart={nothing} onStop={nothing} />);
    expect(container.querySelector('.tg-speak-button__note')).toBeNull();
    await update(<SpeakButton text="cat" phase="idle" onStart={nothing} onStop={nothing} privacyNote="Your voice is not saved." />);
    await expect.element(getByText('Your voice is not saved.')).toBeVisible();
  });

  it('iki boy: 96 ve 120 px; bütün hâllerde erişilebilirlik sorunu yok', async () => {
    const { container, getByTestId } = await render(
      <>
        {speakButtonSizes.map((size) => (
          <SpeakButton key={size} text="cat" size={size} testID={size} phase="idle" onStart={nothing} onStop={nothing} />
        ))}
        {speakPhases.map((phase) => (
          <SpeakButton key={phase} text="cat" phase={phase} onStart={nothing} onStop={nothing} onSkip={nothing} privacyNote="Your voice is not saved." />
        ))}
      </>,
    );
    expect(speakButtonSizes.map((size) => getByTestId(size).element().getBoundingClientRect().height)).toEqual([96, 120]);
    await Promise.allSettled(document.getAnimations().map((animation) => animation.finished));
    await expectNoAxeProblems(container);
  });
});
