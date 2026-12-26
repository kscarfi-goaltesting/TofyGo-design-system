import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Button } from '../Button/Button.tsx';
import { ParentGate } from './ParentGate.tsx';

const onPass = vi.fn();
const questions = () => {
  const list = [{ a: 14, b: 6 }, { a: 15, b: 4 }, { a: 16, b: 5 }];
  let next = 0;
  return () => list[next++ % list.length]!;
};
function Settings({ createQuestion }: { createQuestion: () => { a: number; b: number } }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onPress={() => setOpen(true)}>Settings</Button>
      <ParentGate open={open} onOpenChange={setOpen} onPass={onPass} createQuestion={createQuestion} />
    </>
  );
}
const gate = () => page.getByRole('dialog', { name: 'Ask a grown-up' });
const answer = () => page.getByRole('textbox', { name: 'Answer' });
async function openGate() {
  onPass.mockClear();
  const screen = await render(<Settings createQuestion={questions()} />);
  await userEvent.click(page.getByRole('button', { name: 'Settings' }));
  await expect.element(gate()).toBeVisible();
  return screen;
}

describe('ParentGate', () => {
  it('tuşlarla doğru yanıtlanınca geçer, kapanır ve odak kapıyı açan butona döner', async () => {
    const { play } = await openGate();
    await expect.element(gate()).toHaveAccessibleDescription('This part is for grown-ups.');
    await expect.element(page.getByText('What is 14 × 6?')).toBeVisible();
    await userEvent.click(page.getByRole('button', { name: '8' }));
    await userEvent.click(page.getByRole('button', { name: '4' }));
    await userEvent.click(page.getByRole('button', { name: 'Check' }));
    expect(onPass).toHaveBeenCalledOnce();
    expect(play).toHaveBeenLastCalledWith('press');
    await expect.element(gate()).not.toBeInTheDocument();
    await expect.element(page.getByRole('button', { name: 'Settings' })).toHaveFocus();
  });

  it('klavyeyle yazılır, Enter onaylar', async () => {
    await openGate();
    await userEvent.type(answer(), '84{Enter}');
    expect(onPass).toHaveBeenCalledOnce();
  });

  it('tutmayan cevapta suçlamaz ve kilitlenmez: yeni soru gelir ve söylenir, tuşlar yerinden oynamaz', async () => {
    await openGate();
    const top = () => answer().element().getBoundingClientRect().top;
    await expect.poll(() => gate().element().closest('.ds-overlay')!.getAnimations({ subtree: true }).length).toBe(0);
    const before = top();
    for (const next of ['What is 15 × 4?', 'What is 16 × 5?']) {
      await userEvent.type(answer(), '11{Enter}');
      await expect.element(page.getByText(next, { exact: true })).toBeVisible();
      await expect.element(page.getByText('Not yet. Here is a new question.', { exact: true })).toBeVisible();
      await expect.element(answer()).toHaveValue('');
      await expect.poll(() => [...gate().element().querySelectorAll('[role=status]')].some((region) => region.textContent?.replaceAll('\u00a0', ' ') === `Not yet. Here is a new question. ${next}`)).toBe(true);
    }
    expect(top()).toBe(before);
    expect(onPass).not.toHaveBeenCalled();
    await userEvent.type(answer(), '80{Enter}');
    expect(onPass).toHaveBeenCalledOnce();
  });

  it('Escape geri götürür; kapı her açılışta yeni soru sorar', async () => {
    await openGate();
    await userEvent.type(answer(), '1');
    await userEvent.keyboard('{Escape}');
    await expect.element(gate()).not.toBeInTheDocument();
    await expect.element(page.getByRole('button', { name: 'Settings' })).toHaveFocus();
    expect(onPass).not.toHaveBeenCalled();
    await userEvent.click(page.getByRole('button', { name: 'Settings' }));
    await expect.element(answer()).toHaveValue('');
    await expect.element(page.getByText('What is 14 × 6?')).not.toBeInTheDocument();
  });

  it('başlık, alan ve tuşlar dar ve geniş ekranda aynı çizgide başlar, tuşlar pencereyi doldurur', async () => {
    await openGate();
    await expect.poll(() => gate().element().closest('.ds-overlay')!.getAnimations({ subtree: true }).length).toBe(0);
    const box = (selector: string) => gate().element().querySelector(selector)!.getBoundingClientRect();
    for (const [width, height] of [[320, 640], [390, 844], [1024, 768]] as const) {
      await page.viewport(width, height);
      const body = box('.ds-parent-gate__body');
      expect(body.left, `${width}`).toBeCloseTo(box('.ds-overlay__title').left, 0);
      for (const selector of ['.ds-field__box', '.ds-number-pad__keys']) {
        expect(box(selector).left, `${width} ${selector}`).toBeCloseTo(body.left, 0);
        expect(box(selector).right, `${width} ${selector}`).toBeCloseTo(body.right, 0);
      }
    }
  });

  it('açıkken erişilebilirlik sorunu yok', async () => {
    await openGate();
    await userEvent.type(answer(), '11{Enter}');
    await expect.poll(() => gate().element().closest('.ds-overlay')!.getAnimations({ subtree: true }).length).toBe(0);
    await expectNoAxeProblems(document.body);
  });

  it('açılınca odak yanıt alanındadır: yetişkin hemen yazar', async () => {
    await openGate();
    await expect.element(answer()).toHaveFocus();
    await userEvent.keyboard('84{Enter}');
    expect(onPass).toHaveBeenCalledOnce();
  });

  it('alçak ekranda yanlış cevaptan sonra pencere yeni soruya döner', async () => {
    await page.viewport(667, 320);
    try {
      await openGate();
      const isSeen = (text: string) => {
        const { top, bottom } = page.getByText(text).element().getBoundingClientRect();
        const body = document.querySelector('.ds-overlay__body')!.getBoundingClientRect();
        return top >= body.top && bottom <= body.bottom;
      };
      await userEvent.click(page.getByRole('button', { name: '1', exact: true }));
      await userEvent.click(page.getByRole('button', { name: 'Check' }));
      await expect.element(page.getByText('What is 15 × 4?')).toBeInTheDocument();
      await expect.poll(() => isSeen('What is 15 × 4?')).toBe(true);
    } finally {
      await page.viewport(390, 800);
    }
  });
});
