import { useAnswerFlow, type AnswerFlowOptions } from '@tofygo/core';
import { userEvent } from 'vitest/browser';
import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { FeedbackBar } from '../FeedbackBar/FeedbackBar.tsx';
import { AnswerGroup } from './AnswerGroup.tsx';

const options = [
  { value: 'cat', label: 'a cat' },
  { value: 'dog', label: 'a dog' },
  { value: 'bird', label: 'a bird' },
];
const Question = (props: Omit<AnswerFlowOptions, 'answer'>) => {
  const flow = useAnswerFlow({ answer: 'cat', ...props });
  return (
    <>
      <AnswerGroup label="Which one is a cat?" options={options} flow={flow} />
      <FeedbackBar kind={flow.feedback} playKey={flow.attempts} onAction={flow.proceed} />
    </>
  );
};

describe('AnswerGroup', () => {
  it('ok tuşları yalnızca odağı taşır, Boşluk cevap verir', async () => {
    const onChoose = vi.fn();
    const { getByRole } = await render(<AnswerGroup label="Which one is a cat?" options={options} answer="cat" onChoose={onChoose} />);
    await userEvent.tab();
    await expect.element(getByRole('radio', { name: 'a cat' })).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}{ArrowDown}');
    await expect.element(getByRole('radio', { name: 'a bird' })).toHaveFocus();
    expect(onChoose).not.toHaveBeenCalled();
    await userEvent.keyboard(' ');
    expect(onChoose).toHaveBeenCalledExactlyOnceWith('bird');
  });

  it('tek Tab durağıdır', async () => {
    const { getByRole } = await render(
      <>
        <AnswerGroup label="Which one is a cat?" options={options} answer="cat" />
        <button>next</button>
      </>,
    );
    await userEvent.tab();
    await userEvent.tab();
    await expect.element(getByRole('button', { name: 'next' })).toHaveFocus();
  });

  it('ilk yanlışta doğru şık açılmaz: yeniden dinle, ipucu, cevap', async () => {
    const onChoose = vi.fn();
    const { getByRole } = await render(<Question onChoose={onChoose} />);
    const cat = getByRole('radio', { name: 'a cat' });
    const status = getByRole('status').first();

    await getByRole('radio', { name: 'a dog' }).click();
    await expect.element(status).toHaveTextContent('Not yet. Listen once more.');
    await expect.element(cat).toHaveAttribute('data-status', 'idle');
    await getByRole('button', { name: 'Listen' }).click();

    // Denenmiş şık bir daha açılmaz.
    await getByRole('radio', { name: /^a dog/ }).click({ force: true });
    expect(onChoose).toHaveBeenCalledTimes(1);

    await getByRole('radio', { name: 'a bird' }).click();
    await expect.element(status).toHaveTextContent('Let’s look at it together.');
    await expect.element(cat).toHaveAttribute('data-status', 'idle');
  });

  it('doğru cevapta odak "Next" butonuna geçer, sonuç bir kez duyurulur', async () => {
    const onResult = vi.fn();
    const { getByRole, onSound } = await render(<Question onResult={onResult} />);
    await getByRole('radio', { name: 'a cat' }).click();
    await expect.element(getByRole('button', { name: 'Next' })).toHaveFocus();
    await expect.element(getByRole('status').first()).toHaveTextContent('Yes! That’s the one.');
    expect(onSound.mock.calls.map(([name]) => name)).toEqual(['select', 'correct']);
    await expect.poll(() => onResult.mock.calls.length).toBe(1);
  });

  it('dokunuş hareketi son hâline getirir', async () => {
    const { container, getByRole } = await render(<Question />);
    await getByRole('radio', { name: 'a cat' }).click();
    const group = container.querySelector('.tg-answer-group')!;
    expect(group.hasAttribute('data-settled')).toBe(false);
    window.dispatchEvent(new PointerEvent('pointerdown'));
    await expect.poll(() => group.hasAttribute('data-settled')).toBe(true);
  });

  it('resimli ızgarada ok tuşları sütunları bilir', async () => {
    const pictures = ['apple', 'ball', 'bus', 'hat'].map((word) => ({ value: word, label: word, word: word as 'apple' }));
    const { getByRole } = await render(<AnswerGroup label="Which one can you eat?" options={pictures} answer="apple" layout="grid" />);
    await userEvent.tab();
    await userEvent.keyboard('{ArrowDown}');
    await expect.element(getByRole('radio', { name: 'bus' })).toHaveFocus();
  });

  it('erişilebilirlik sorunu yok', async () => {
    const { container, getByRole } = await render(<Question />);
    await expectNoAxeProblems(container);
    await getByRole('radio', { name: 'a dog' }).click();
    await expect.element(getByRole('button', { name: 'Listen' })).toBeVisible();
    await expect.poll(() => container.querySelector('.tg-answer-group')!.hasAttribute('data-settled'), { timeout: 4000 }).toBe(true);
    await expectNoAxeProblems(container);
  });
});
