import { wordNames } from '@ds/art';
import { useAnswerFlow, type AnswerFlowOptions } from '@ds/core';
import { page, userEvent } from 'vitest/browser';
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
  it('kalan yeri dolduran çizimli şıklar yere göre büyür ve küçülür; çizim 48 pikselin altına inmez, yatay telefonda kelimenin yanına geçer', async () => {
    // Çizimin arkasındaki leke yuvarlaktır, kutusu kare kalmalıdır. Uygulamanın kendi resminde leke yoktur, oranını resim korur.
    const things = ['umbrella', 'suitcase', 'hat', 'key'].map((value, index) => ({ value, label: value, ...(wordNames[index] ? { word: wordNames[index] } : { source: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1"/>' }) }));
    const measure = async (room: number, inlineSize = 342) => {
      const { container, unmount } = await render(
        <div style={{ display: 'flex', flexDirection: 'column', inlineSize, blockSize: room }}>
          <AnswerGroup label="It is raining. What do you need?" layout="grid" size="fill" options={things} answer="umbrella" />
        </div>,
      );
      const [group, art, word] = ['.ds-answer-group', '.ds-answer-option__art', '.ds-answer-option__label'].map((part) => container.querySelector(part)!.getBoundingClientRect()) as [DOMRect, DOMRect, DOMRect];
      await unmount();
      return { group: Math.round(group.height), art: Math.round(art.height), isRound: !wordNames.length || Math.abs(art.width - art.height) <= 1, isBeside: art.right <= word.left };
    };
    await page.viewport(390, 844);
    const [short, tall] = [await measure(100), await measure(342)];
    expect(short).toMatchObject({ art: 48, isRound: true, isBeside: false });
    expect(tall).toMatchObject({ group: 342, isRound: true, isBeside: false });
    expect(tall.art).toBe(48 + (342 - short.group) / 2);
    await page.viewport(844, 390);
    expect(await measure(100, 386)).toMatchObject({ group: 144, art: 48, isRound: true, isBeside: true });
    await page.viewport(390, 844);
  });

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
    const { getByRole, play } = await render(<Question onResult={onResult} />);
    await getByRole('radio', { name: 'a cat' }).click();
    await expect.element(getByRole('button', { name: 'Next' })).toHaveFocus();
    await expect.element(getByRole('status').first()).toHaveTextContent('Yes! That’s the one.');
    expect(play.mock.calls.map(([name]) => name)).toEqual(['select', 'correct']);
    await expect.poll(() => onResult.mock.calls.length).toBe(1);
  });

  it('dokunuş hareketi son hâline getirir', async () => {
    const { container, getByRole } = await render(<Question />);
    await getByRole('radio', { name: 'a cat' }).click();
    const group = container.querySelector('.ds-answer-group')!;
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

  it('dört kart ikişer durur, geniş kapta tek sıra olur; çizim kartla birlikte büyür', async () => {
    const four = ['apple', 'ball', 'bus', 'hat'].map((word) => ({ value: word, label: word, word: word as 'apple' }));
    const seen: [number, number][] = [];
    for (const [width, options] of [[342, four], [680, four], [680, four.slice(0, 3)], [1232, four]] as const) {
      const { container, getByRole, unmount } = await render(
        <div style={{ width }}>
          <AnswerGroup label="Which one can you eat?" options={options} answer="apple" layout="grid" />
        </div>,
      );
      const art = container.querySelector('.ds-answer-option__art')!.getBoundingClientRect();
      seen.push([getComputedStyle(getByRole('radiogroup').element()).gridTemplateColumns.split(' ').filter((track) => track !== '0px').length, Math.round(art.height)]);
      await unmount();
    }
    expect(seen).toEqual([
      [2, 96],
      [2, 160],
      [3, 110],
      [4, 158],
    ]);
  });

  it('yazısı alt satıra inen kartın yanında çizimler hizalı kalır', async () => {
    const pictures = [
      { value: 'hat', label: 'a hat', word: 'hat' },
      { value: 'umbrella', label: 'a big yellow umbrella', word: 'umbrella' },
    ] as const;
    const { container } = await render(
      <div style={{ width: 342 }}>
        <AnswerGroup label="Which one keeps you dry?" options={pictures} answer="umbrella" layout="grid" />
      </div>,
    );
    const [labels, arts] = ['label', 'art'].map((part) => [...container.querySelectorAll(`.ds-answer-option__${part}`)].map((element) => element.getBoundingClientRect()));
    expect(labels![1]!.height).toBeGreaterThan(labels![0]!.height * 1.5);
    expect(arts![0]!.top).toBe(arts![1]!.top);
  });

  it('erişilebilirlik sorunu yok', async () => {
    const { container, getByRole } = await render(<Question />);
    await expectNoAxeProblems(container);
    await getByRole('radio', { name: 'a dog' }).click();
    await expect.element(getByRole('button', { name: 'Listen' })).toBeVisible();
    await expect.poll(() => container.querySelector('.ds-answer-group')!.hasAttribute('data-settled'), { timeout: 4000 }).toBe(true);
    await expectNoAxeProblems(container);
  });

  it('soru kendi dilinde, klavye ipucu arayüzün dilinde okunur', async () => {
    const { getByRole, container } = await render(<AnswerGroup label="Which one is a cat?" options={options} answer="cat" />, { locale: 'tr' });
    const group = getByRole('radiogroup');
    await expect.element(group).toHaveAttribute('lang', 'en');
    const hint = document.getElementById(group.element().getAttribute('aria-describedby')!)!;
    expect(hint.textContent).not.toBe('');
    expect(hint.closest('[lang]')!.getAttribute('lang')).toMatch(/^tr/);
    await userEvent.click(getByRole('radio', { name: 'a cat' }));
    expect(container.querySelector('.ds-answer-option__result')!.getAttribute('lang')).toMatch(/^tr/);
  });

  it('ipucu yalnızca klavyeyle gelince görünür, yer kaplamaz', async () => {
    const { getByRole, container } = await render(<AnswerGroup label="Which one is a cat?" options={options} answer="cat" />);
    const hint = container.querySelector('.ds-keyboard-hint')!;
    const height = getByRole('radiogroup').element().getBoundingClientRect().height;
    expect(getComputedStyle(hint).display).toBe('none');
    await userEvent.tab();
    expect(getComputedStyle(hint).display).not.toBe('none');
    expect(getByRole('radiogroup').element().getBoundingClientRect().height).toBe(height);
    await vi.waitFor(() => expectNoAxeProblems(container));
  });

  it('yazı iki katına çıkınca ızgara tek sütuna iner, kelime bölünmez', async () => {
    const { container } = await render(
      <div style={{ width: 342 }}>
        <AnswerGroup label="Which one can you ride?" layout="grid" options={[{ value: 'backpack', label: 'a backpack', word: 'backpack' }, { value: 'ball', label: 'a ball', word: 'ball' }]} answer="ball" />
      </div>,
    );
    const lefts = () => new Set([...container.querySelectorAll('.ds-answer-option')].map((node) => Math.round(node.getBoundingClientRect().left))).size;
    expect(lefts()).toBe(2);
    document.documentElement.style.fontSize = '200%';
    await vi.waitFor(() => expect(lefts()).toBe(1));
    document.documentElement.style.fontSize = '';
  });
});
