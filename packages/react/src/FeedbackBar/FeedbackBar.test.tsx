import { useState } from 'react';
import { hasCharacter } from '@ds/brand';
import { useAnswerFlow, type FeedbackBarProps } from '@ds/core';
import { describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { AnswerGroup } from '../AnswerGroup/AnswerGroup.tsx';
import { FeedbackBar } from './FeedbackBar.tsx';

const noop = () => {};

/** Basılı tutulan Enter'ın tarayıcıdan gelen tekrarlarından kaçı bu öğeye düştü? */
const heldOn = (target: () => Element | null) => {
  let count = 0;
  const look = (event: KeyboardEvent) => {
    if (event.repeat && event.isTrusted && event.target === target()) count += 1;
  };
  window.addEventListener('keydown', look, true);
  return () => {
    window.removeEventListener('keydown', look, true);
    return count;
  };
};

const options = [
  { value: 'cat', label: 'a cat' },
  { value: 'dog', label: 'a dog' },
];
const onAction = vi.fn();
function Question() {
  const flow = useAnswerFlow({ answer: 'cat' });
  return (
    <>
      <AnswerGroup label="Which one is a cat?" options={options} flow={flow} />
      <FeedbackBar
        kind={flow.feedback}
        playKey={flow.attempts}
        onAction={() => {
          onAction();
          flow.proceed();
        }}
      />
    </>
  );
}

describe('FeedbackBar', () => {
  it('duyuru bölgesi çubuk kapalıyken de sayfadadır', async () => {
    const { getByRole, update } = await render(<FeedbackBar kind={null} onAction={noop} />);
    const status = getByRole('status').element();
    expect(status.textContent).toBe('');
    await update(<FeedbackBar kind="correct" onAction={noop} />);
    expect(status.isConnected).toBe(true);
    await expect.element(getByRole('status')).toHaveTextContent('Yes! That’s the one.');
  });

  it('kapanınca odak geldiği yere döner, çubuk son yazısıyla kapanır', async () => {
    const Flow = () => {
      const [kind, setKind] = useState<FeedbackBarProps['kind']>(null);
      return (
        <>
          <button onClick={() => setKind('not-yet')}>answer</button>
          <FeedbackBar kind={kind} onAction={() => setKind(null)} />
        </>
      );
    };
    const { container, getByRole } = await render(<Flow />);
    await getByRole('button', { name: 'answer' }).click();
    const listen = getByRole('button', { name: 'Listen' });
    await expect.element(listen).toHaveFocus();
    // Kapanış kısa sürer: gerçek tıklama yavaş makinede çubuk gittikten sonra döner.
    (listen.element() as HTMLElement).click();
    await expect.poll(() => container.querySelector('[data-phase="closing"]')?.textContent, { interval: 10 }).toContain('Not yet. Listen once more.');
    await expect.poll(() => container.querySelector('.ds-feedback-bar__panel')).toBeNull();
    await expect.element(getByRole('button', { name: 'answer' })).toHaveFocus();
  });

  it('aynı sonuç ikinci kez gelince sesi yeniden ister', async () => {
    const { onSound, update } = await render(<FeedbackBar kind="not-yet" playKey={1} onAction={noop} />);
    await update(<FeedbackBar kind="not-yet" playKey={2} onAction={noop} />);
    expect(onSound.mock.calls).toEqual([['not-yet'], ['not-yet']]);
  });

  it('karakter yalnızca doğruda ve henüz değilde görünür, okuyucu onu atlar', async () => {
    const { container, update } = await render(<FeedbackBar kind="hint" message="It says “meow”." onAction={noop} />);
    expect(container.querySelector('.ds-character-stage')).toBeNull();
    await update(<FeedbackBar kind="correct" onAction={noop} />);
    await expect.poll(() => container.querySelector('.ds-character-stage')?.getAttribute('aria-hidden')).toBe(hasCharacter ? 'true' : undefined);
  });

  it('işlem yalnızca uygulamanındır', async () => {
    const onAction = vi.fn();
    const { container, getByRole } = await render(<FeedbackBar kind="revealed" actionLabel="Go on" onAction={onAction} />);
    await getByRole('button', { name: 'Go on' }).click();
    expect(onAction).toHaveBeenCalledOnce();
    await expectNoAxeProblems(container);
  });

  it('şıkta basılı tutulan Enter çubuğun butonuna basmaz: geri bildirim okunmadan kapanmaz', async () => {
    onAction.mockClear();
    const { getByRole } = await render(<Question />);
    getByRole('radio', { name: 'a dog' }).element().focus();
    const repeats = heldOn(() => getByRole('button', { name: 'Listen' }).query());
    await userEvent.keyboard('{Enter>12/}');
    // Tekrarın bir bölümü gerçekten yeni butona düştü, yoksa bu deneme bir şey kanıtlamaz.
    expect(repeats()).toBeGreaterThan(0);
    expect(onAction).not.toHaveBeenCalled();
    await expect.element(getByRole('button', { name: 'Listen' })).toHaveFocus();
    // Tuş bırakılıp yeniden basılınca iş yapar.
    await userEvent.keyboard('{Enter}');
    expect(onAction).toHaveBeenCalledOnce();
  });

  it('cümle bir kez okunur: çubuğun ayrıca adı yoktur, duyuru söylendikten sonra silinir', async () => {
    const { container, getByRole } = await render(<FeedbackBar kind="not-yet" onAction={noop} />);
    await expect.element(getByRole('status')).toHaveTextContent('Not yet. Listen once more.');
    expect(container.querySelector('[role="group"], [aria-labelledby]')).toBeNull();
    await expect.poll(() => getByRole('status').element().textContent, { timeout: 7000 }).toBe('');
    expect(container.querySelector('.ds-feedback-bar__panel')!.textContent).toContain('Not yet. Listen once more.');
  });

  it('karakter en az 96 px görünür, butonla aynı hizada başlar ve çubuğu büyütmez', async () => {
    const { container, update } = await render(<FeedbackBar kind="correct" onAction={noop} />, { motion: 'reduce' });
    const height = () => container.querySelector('.ds-feedback-bar__panel')!.getBoundingClientRect().height;
    if (hasCharacter) {
      await expect.poll(() => container.querySelector('.ds-character-stage__still svg')).not.toBeNull();
      const shapes = [...container.querySelectorAll('.ds-character-stage__still path')].map((shape) => shape.getBoundingClientRect()).filter((box) => box.width > 0);
      const [left, top, bottom] = [Math.min(...shapes.map((box) => box.left)), Math.min(...shapes.map((box) => box.top)), Math.max(...shapes.map((box) => box.bottom))];
      expect(bottom - top).toBeGreaterThanOrEqual(96);
      // Firefox çizimin kutusunu 2-3 px geniş verir; kutu orada da aynı yerdedir.
      expect(Math.abs(left - container.querySelector('.ds-button')!.getBoundingClientRect().left)).toBeLessThanOrEqual(3);
      expect(top).toBeLessThan(container.querySelector('.ds-feedback-bar__panel')!.getBoundingClientRect().top);
    }
    const withCharacter = height();
    await update(<FeedbackBar kind="correct" character={false} onAction={noop} />);
    // Karaktersiz çubuktan en çok, tek satırlık yazı ile buton boyu arasındaki fark kadar yüksektir. Maskotu olmayan markada fark yoktur.
    expect(withCharacter - height()).toBeLessThanOrEqual(hasCharacter ? 24 : 0);
  });
});
