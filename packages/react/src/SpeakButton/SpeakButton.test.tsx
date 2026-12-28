import { userEvent } from 'vitest/browser';
import { act } from 'react';
import { createStore, soundGate, speakButtonSizes, speakPhases, useSpeech, type CreateSpeech, type SpeechAdapterEvent } from '@ds/core';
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
    await expect.element(getByRole('status')).toHaveTextContent('Your turn. I’m listening.');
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
    const ring = (container: Element) => container.querySelector('.ds-speak-button__ring')!.getBoundingClientRect().width;
    const ui = <SpeakButton text="cat" phase="listening" onStart={nothing} onStop={nothing} level={level} />;
    const { container, unmount } = await render(ui);
    await vi.waitFor(() => expect(ring(container)).toBeCloseTo(120 * 1.12, 0));
    act(() => level.set(1));
    await vi.waitFor(() => expect(ring(container)).toBeCloseTo(120 * 1.4, 0));
    await unmount();
    const still = await render(ui, { motion: 'reduce' });
    await vi.waitFor(() => expect(ring(still.container)).toBeCloseTo(120 * 1.12, 0));
  });

  it('azaltılmış harekette zemin son boyunda belirir: büyümez, yalnızca saydamlığı değişir', async () => {
    const at = (phase: 'idle' | 'listening') => <SpeakButton text="cat" phase={phase} onStart={nothing} onStop={nothing} />;
    const { container, update } = await render(at('idle'), { motion: 'reduce' });
    const ring = container.querySelector('.ds-speak-button__ring')!;
    expect(getComputedStyle(ring).opacity).toBe('0');
    await update(at('listening'));
    const moving = ring.getAnimations() as CSSTransition[];
    expect(moving.map((motion) => motion.transitionProperty)).toEqual(['opacity']);
  });

  it('önceki yüz yenisi gelirken söner: butonun içi boş kalmaz', async () => {
    const at = (phase: 'idle' | 'listening') => <SpeakButton text="cat" phase={phase} onStart={nothing} onStop={nothing} />;
    const { container, update } = await render(at('idle'));
    const faces = () => [...container.querySelectorAll<HTMLElement>('.ds-speak-button__face')];
    expect(faces()).toHaveLength(1);
    await update(at('listening'));
    const [fresh, last] = faces();
    expect([fresh!, last!].map((face) => face.hasAttribute('data-last'))).toEqual([false, true]);
    const middle = (face: HTMLElement) => face.getBoundingClientRect().left + face.getBoundingClientRect().width / 2;
    expect(middle(last!)).toBeCloseTo(middle(fresh!), 0);
    // Hareketin başında yalnızca eskisi görünür. Sönünce yerinden kalkar: görünmeyen bir şey oynamaz.
    const motions = [fresh!, last!].flatMap((face) => face.getAnimations());
    for (const motion of motions) {
      motion.pause();
      motion.currentTime = 0;
    }
    expect([fresh!, last!].map((face) => Number(getComputedStyle(face).opacity))).toEqual([0, 1]);
    for (const motion of motions) motion.play();
    await expect.poll(() => faces().map((face) => face.hasAttribute('data-last'))).toEqual([false]);
  });

  it('dinleme başlayınca altındakiler kaymaz', async () => {
    const at = (container: Element) => container.querySelector('.ds-speak-button')!.getBoundingClientRect().height;
    const { container, update } = await render(<SpeakButton text="cat" phase="idle" onStart={nothing} onStop={nothing} />);
    const before = at(container);
    for (const phase of ['asking', 'listening', 'processing', 'heard', 'not-heard'] as const) {
      await update(<SpeakButton text="cat" phase={phase} onStart={nothing} onStop={nothing} />);
      expect(at(container)).toBe(before);
    }
  });

  it('dinlemeye başlarken "sıra sende", kayıt kapanınca "kayıt bitti" anını ister; dinlerken hiçbir an çalmaz', async () => {
    const mic = fakeSpeech();
    const { getByRole, play } = await render(<Talk createSpeech={mic.createSpeech} />);
    await getByRole('button').click();
    expect(play.mock.calls).toEqual([['your-turn']]);
    expect(soundGate.get()).toBe('recording');
    await mic.send({ type: 'listening' });
    await getByRole('button').click();
    expect(play).toHaveBeenCalledTimes(1);
    await mic.send({ type: 'processing' });
    expect(soundGate.get()).toBeNull();
    expect(play.mock.calls).toEqual([['your-turn'], ['recorded']]);
    // Duyulmadıysa "henüz değil" sesi yoktur: çocuk yanlış yapmadı.
    await mic.send({ type: 'not-heard' });
    expect(play).toHaveBeenCalledTimes(2);
  });

  it('duyulmayınca basamak basamak yardım eder: örnek, yavaş örnek ve parçalar, sonra başka yol', async () => {
    const mic = fakeSpeech();
    const onSample = vi.fn();
    const onSkip = vi.fn();
    function Lesson() {
      const speech = useSpeech({ createSpeech: mic.createSpeech });
      return <SpeakButton text="umbrella" parts={['um', 'brel', 'la']} phase={speech.phase} misses={speech.misses} onSample={onSample} onStart={speech.start} onStop={speech.stop} onSkip={onSkip} />;
    }
    const { container, getByRole, getByText } = await render(<Lesson />);
    const height = () => container.querySelector('.ds-speak-button__text')!.getBoundingClientRect().height;
    const miss = async () => {
      await getByRole('button', { name: 'Tap and say: umbrella' }).click();
      await mic.send({ type: 'listening' });
      await mic.send({ type: 'not-heard' });
    };
    const before = height();
    await miss();
    await expect.element(getByRole('status')).toHaveTextContent('Let’s say it once more.');
    await vi.waitFor(() => expect(onSample.mock.calls).toEqual([['normal']]));
    expect(getByText('brel').query()).toBeNull();
    await miss();
    await expect.element(getByRole('status')).toHaveTextContent('Let’s say it slowly.');
    await expect.element(getByText('brel')).toBeVisible();
    await vi.waitFor(() => expect(onSample.mock.calls).toEqual([['normal'], ['slow']]));
    expect(height()).toBe(before);
    // Renkli parçalar cümleye yapışmaz.
    const box = (selector: string) => container.querySelector(selector)!.getBoundingClientRect();
    expect(box('.ds-speak-button__parts').top - box('.ds-speak-button__label').bottom).toBe(parseFloat(getComputedStyle(container.querySelector('.ds-speak-button')!).getPropertyValue('--ds-speak-button-part-above')));
    expect(getByRole('button', { name: 'Listen instead' }).query()).toBeNull();
    // Parçalar konuşurken de önündedir.
    await getByRole('button', { name: 'Tap and say: umbrella' }).click();
    await mic.send({ type: 'listening' });
    await expect.element(getByText('brel')).toBeVisible();
    await mic.send({ type: 'not-heard' });
    await expect.element(getByRole('status')).toHaveTextContent('That’s okay. Let’s try another way.');
    await getByRole('button', { name: 'Listen instead' }).click();
    expect(onSkip).toHaveBeenCalledOnce();
    // Mikrofon açık kalır: isteyen yeniden dener, duyulunca yardım kalkar.
    await getByRole('button', { name: 'Tap and say: umbrella' }).click();
    await mic.send({ type: 'heard', text: 'umbrella' });
    expect(getByText('brel').query()).toBeNull();
    expect(getByRole('button', { name: 'Listen instead' }).query()).toBeNull();
  });

  it('izin, mikrofon, gürültü ve bağlantı ayrı ayrı anlatılır; hepsinden sonra yeniden denenir ya da öbür yola geçilir', async () => {
    const onStart = vi.fn();
    const at = (phase: 'denied' | 'unavailable' | 'noisy' | 'offline') => <SpeakButton text="cat" phase={phase} onStart={onStart} onStop={nothing} onSkip={nothing} />;
    const { getByRole, update } = await render(at('denied'));
    const said = new Set<string>();
    for (const phase of ['denied', 'unavailable', 'noisy', 'offline'] as const) {
      await update(at(phase));
      said.add(getByRole('status').element().textContent);
      expect(getByRole('button', { name: 'Listen instead' }).query() !== null).toBe(phase !== 'noisy');
      onStart.mockClear();
      (getByRole('button', { name: 'Tap and say: cat' }).element() as HTMLElement).click();
      expect(onStart).toHaveBeenCalledTimes(phase === 'unavailable' ? 0 : 1);
    }
    expect(said.size).toBe(4);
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
    expect(container.querySelector('.ds-speak-button__note')).toBeNull();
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
