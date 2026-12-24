import { useState } from 'react';
import type { FeedbackBarProps } from '@tofygo/core';
import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { FeedbackBar } from './FeedbackBar.tsx';

const noop = () => {};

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
    await listen.click();
    expect(container.querySelector('[data-phase="closing"]')?.textContent).toContain('Not yet. Listen once more.');
    await expect.poll(() => container.querySelector('.tg-feedback-bar__panel')).toBeNull();
    await expect.element(getByRole('button', { name: 'answer' })).toHaveFocus();
  });

  it('aynı sonuç ikinci kez gelince sesi yeniden ister', async () => {
    const { onSound, update } = await render(<FeedbackBar kind="not-yet" playKey={1} onAction={noop} />);
    await update(<FeedbackBar kind="not-yet" playKey={2} onAction={noop} />);
    expect(onSound.mock.calls).toEqual([['not-yet'], ['not-yet']]);
  });

  it('Tofy yalnızca doğruda ve henüz değilde görünür, okuyucu onu atlar', async () => {
    const { container, update } = await render(<FeedbackBar kind="hint" message="It says “meow”." onAction={noop} />);
    expect(container.querySelector('.tg-tofy-stage')).toBeNull();
    await update(<FeedbackBar kind="correct" onAction={noop} />);
    await expect.poll(() => container.querySelector('.tg-tofy-stage')?.getAttribute('aria-hidden')).toBe('true');
  });

  it('işlem yalnızca uygulamanındır', async () => {
    const onAction = vi.fn();
    const { container, getByRole } = await render(<FeedbackBar kind="revealed" actionLabel="Go on" onAction={onAction} />);
    await getByRole('button', { name: 'Go on' }).click();
    expect(onAction).toHaveBeenCalledOnce();
    await expectNoAxeProblems(container);
  });
});
