import { answerOptionStatuses } from '@ds/core';
import { getTokens } from '@ds/tokens/native';
import { userEvent } from 'vitest/browser';
import { describe, expect, it, vi } from 'vitest';
import { rgbOf } from '../../test/color.ts';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { AnswerOption } from './AnswerOption.tsx';

describe('AnswerOption', () => {
  it('dokunuş cevaptır: kendi değerini haber verir', async () => {
    const onChoose = vi.fn();
    const { getByRole, play } = await render(<AnswerOption value="apple" label="an apple" onChoose={onChoose} />);
    await getByRole('radio', { name: 'an apple' }).click();
    expect(onChoose.mock.calls).toEqual([['apple']]);
    expect(play).toHaveBeenCalledExactlyOnceWith('select');
  });

  it('klavyeyle de cevap verilir', async () => {
    const onChoose = vi.fn();
    await render(<AnswerOption value="apple" label="an apple" onChoose={onChoose} />);
    await userEvent.tab();
    await userEvent.keyboard('{Enter}');
    expect(onChoose).toHaveBeenCalledOnce();
  });

  it('koyu temada bekleyen şık koyudur, sonuçlanan şıkkın ışığı yanar', async () => {
    const { container } = await render(
      answerOptionStatuses.map((status) => <AnswerOption key={status} value={status} label={status} status={status} />),
      { theme: 'dark' },
    );
    const ink = Object.fromEntries([...container.querySelectorAll('.ds-answer-option')].map((option) => [option.querySelector('.ds-answer-option__label')!.textContent, getComputedStyle(option.querySelector('.ds-answer-option__label')!).color]));
    for (const status of ['correct', 'not-yet', 'revealed']) expect(ink[status]).toBe(rgbOf(getTokens({ theme: 'light' }).text.default));
    for (const status of ['idle', 'selected']) expect(ink[status]).toBe(rgbOf(getTokens({ theme: 'dark' }).text.default));
  });

  it('denenmiş şık iki temada da öbürlerinden ayrılır', async () => {
    for (const theme of ['light', 'dark'] as const) {
      const { container, unmount } = await render(
        (['idle', 'disabled'] as const).map((status) => <AnswerOption key={status} value={status} label={status} status={status} />),
        { theme },
      );
      const [idle, tried] = [...container.querySelectorAll('.ds-answer-option')].map((option) => getComputedStyle(option).backgroundColor);
      expect(tried).not.toBe(idle);
      await unmount();
    }
  });

  it('sonucu yalnızca renkle değil, kelimeyle de söyler', async () => {
    const said = { correct: 'an apple Yes', 'not-yet': 'an apple Not yet', revealed: 'an apple This one', selected: 'an apple Checking…', disabled: 'an apple Tried' } as const;
    for (const [status, name] of Object.entries(said)) {
      const { getByRole, unmount } = await render(<AnswerOption value="apple" label="an apple" status={status as keyof typeof said} />);
      await expect.element(getByRole('radio')).toHaveAccessibleName(name);
      await unmount();
    }
  });

  it('sonuçlanmış şık bir daha seçilmez ama odaklanır', async () => {
    const onChoose = vi.fn();
    const { getByRole } = await render(<AnswerOption value="apple" label="an apple" status="not-yet" onChoose={onChoose} />);
    const option = getByRole('radio');
    await option.click({ force: true });
    expect(onChoose).not.toHaveBeenCalled();
    (option.element() as HTMLElement).focus();
    await expect.element(option).toHaveFocus();
  });

  it('boylar 56 ve 64 px, sonuç gelince kutu uzamaz', async () => {
    const { getByTestId } = await render(
      answerOptionStatuses.flatMap((status) => [
        <AnswerOption key={`lg-${status}`} testID={`lg-${status}`} value="a" label="a cat" status={status} />,
        <AnswerOption key={`xl-${status}`} testID={`xl-${status}`} size="xl" value="a" label="a cat" status={status} />,
      ]),
    );
    const height = (id: string) => Math.round(getByTestId(id).element().getBoundingClientRect().height);
    expect(answerOptionStatuses.map((status) => height(`lg-${status}`))).toEqual(answerOptionStatuses.map(() => 56));
    expect(answerOptionStatuses.map((status) => height(`xl-${status}`))).toEqual(answerOptionStatuses.map(() => 64));
  });

  it('dar kapta uzun yazı sarılır; hiçbir durumda erişilebilirlik sorunu yok', async () => {
    const { container } = await render(
      <div role="radiogroup" aria-label="Pick one" style={{ inlineSize: 272 }}>
        {answerOptionStatuses.map((status) => (
          <AnswerOption key={status} value={status} label="She has a small umbrella in her left hand." status={status} onChoose={() => {}} />
        ))}
      </div>,
    );
    for (const option of container.querySelectorAll('.ds-answer-option')) {
      const edge = option.getBoundingClientRect().right;
      for (const part of option.querySelectorAll('.ds-answer-option__label, .ds-answer-option__result')) expect(part.getBoundingClientRect().right).toBeLessThan(edge);
    }
    await expect.poll(() => container.getAnimations?.({ subtree: true }).length ?? 0).toBe(0);
    await expectNoAxeProblems(container);
  });

  it('sonuç uzun kelimeyi ortadan bölmez: sığmazsa alt satıra iner', async () => {
    const { container, rerender } = await render(<AnswerOption value="a" label="strawberries" />);
    const line = () => container.querySelector('.ds-answer-option__label')!.getBoundingClientRect();
    const alone = line().height;
    await rerender(
      <div style={{ inlineSize: 220 }}>
        <AnswerOption value="a" label="strawberries" status="selected" />
      </div>,
    );
    expect(line().height).toBe(alone);
    expect(container.querySelector('.ds-answer-option__result')!.getBoundingClientRect().top).toBeGreaterThanOrEqual(line().bottom);
  });

  it('uygulamanın açtığı cevap seçili sayılmaz: çocuk onu seçmedi', async () => {
    const checked = { idle: 'false', selected: 'true', correct: 'true', 'not-yet': 'false', revealed: 'false', disabled: 'false' };
    for (const layout of ['list', 'grid'] as const)
      for (const status of answerOptionStatuses) {
        const { getByRole, unmount } = await render(<AnswerOption value="apple" label="an apple" layout={layout} status={status} />);
        await expect.element(getByRole('radio')).toHaveAttribute('aria-checked', checked[status]);
        await unmount();
      }
  });

  it('ızgarada sonuç gelince resim ve kelime yerinden oynamaz, işaret sağ üst köşeye basılır', async () => {
    const at = (status: (typeof answerOptionStatuses)[number]) => (
      <div style={{ inlineSize: 160 }}>
        <AnswerOption value="apple" label="an apple" word="apple" layout="grid" status={status} />
      </div>
    );
    const { container, getByRole, update } = await render(at('idle'));
    const boxes = () => ['', '__art', '__label'].map((part) => container.querySelector(`.ds-answer-option${part}`)!.getBoundingClientRect()).map(({ x, y, width, height }) => [x, y, width, height].map(Math.round));
    await vi.waitFor(() => expect(boxes()[1]![3]).toBeGreaterThan(80));
    const before = boxes();
    for (const [status, word] of [['selected', 'Checking…'], ['correct', 'Yes'], ['not-yet', 'Not yet'], ['revealed', 'This one'], ['disabled', 'Tried']] as const) {
      await update(at(status));
      expect(boxes()).toEqual(before);
      await expect.element(getByRole('radio')).toHaveAccessibleName(`an apple ${word}`);
      const pill = container.querySelector('.ds-face-badge__pill')!;
      expect(pill.textContent).toBe(word);
      await vi.waitFor(() => {
        const [card, mark] = [container.querySelector('.ds-answer-option')!.getBoundingClientRect(), pill.getBoundingClientRect()];
        expect(Math.abs(mark.right - card.right)).toBeLessThan(6);
        expect(mark.top).toBeLessThan(card.top);
      });
    }
    await vi.waitFor(() => expectNoAxeProblems(container.querySelector('.ds-answer-option__label')!));
  });
});
