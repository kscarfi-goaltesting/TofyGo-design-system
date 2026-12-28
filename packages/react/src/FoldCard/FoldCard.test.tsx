import { useState, type ReactNode } from 'react';
import { userEvent } from 'vitest/browser';
import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render, touchSize } from '../../test/render.tsx';
import { Button } from '../Button/Button.tsx';
import { TextField } from '../TextField/TextField.tsx';
import { FoldCard } from './FoldCard.tsx';

const adult = { audience: 'adult' } as const;
const still = { ...adult, motion: 'reduce' } as const;

/** Kaydedince katlanan, "Change" ile açılan kart. */
function ClassCard({ start = true, tall = 0, summary = ['First words', 'Autumn term'], below }: { start?: boolean; tall?: number; summary?: string[]; below?: (open: boolean) => ReactNode }) {
  const [open, setOpen] = useState(start);
  return (
    <FoldCard testID="card" label="Class 4B" summary={summary} open={open} onOpenChange={setOpen} below={below?.(open)}>
      <TextField label="Class name" />
      <div style={{ height: tall }} />
      <Button onPress={() => setOpen(false)}>Save the class</Button>
    </FoldCard>
  );
}
const parts = (container: Element) => {
  const [card, row, content] = ['card', 'row', 'content'].map((name) => container.querySelector<HTMLElement>(`.ds-fold-card__${name}`)!) as [HTMLElement, HTMLElement, HTMLElement];
  return { card, row, content };
};
/** Süren hareketlerin süresi, gecikmesi ve oynattığı özellikler. */
const running = (element: Element) =>
  element
    .getAnimations()
    .filter(({ playState }) => playState === 'running')
    .map(({ effect }) => {
      const { duration, delay } = effect!.getTiming();
      return { duration, delay, moves: Object.keys((effect as KeyframeEffect).getKeyframes()[0]!).filter((key) => /opacity|block/i.test(key)) };
    });
const settled = (container: Element) => expect.poll(() => container.getAnimations({ subtree: true }).length).toBe(0);

describe('FoldCard', () => {
  it('katlıyken özet ve "Change" okunur, içerik saklanır; açılınca tersi olur', async () => {
    const onOpenChange = vi.fn();
    const card = (open: boolean) => (
      <FoldCard label="Class 4B" summary={['First words', 'Autumn term']} open={open} onOpenChange={onOpenChange}>
        <TextField label="Class name" />
      </FoldCard>
    );
    const { getByRole, getByText, container, update } = await render(card(false), still);
    const { row, content } = parts(container);
    expect([row.inert, content.inert]).toEqual([false, true]);
    await expect.element(getByText('Autumn term')).toBeVisible();
    const change = getByRole('button', { name: 'Change Class 4B' });
    expect(change.element().textContent).toContain('Change');
    expect(touchSize(change.element()).height).toBe(48);
    await expectNoAxeProblems(container);
    await userEvent.click(change);
    expect(onOpenChange.mock.calls).toEqual([[true]]);
    // Denetimlidir: ekran vermeden açılmaz.
    expect(content.inert).toBe(true);
    await update(card(true));
    expect([row.inert, content.inert]).toEqual([true, false]);
    await expect.element(getByRole('textbox', { name: 'Class name' })).toBeVisible();
    await settled(container);
    await expectNoAxeProblems(container);
  });

  it('dolu kart 72 piksellik satıra iner, yazılanlar yerindedir', async () => {
    const { getByRole, container } = await render(<ClassCard tall={300} />, adult);
    const { card } = parts(container);
    const open = card.offsetHeight;
    await userEvent.type(getByRole('textbox', { name: 'Class name' }), 'Class 4B');
    await userEvent.click(getByRole('button', { name: 'Save the class' }));
    expect(running(card)).toEqual([{ duration: 360, delay: 0, moves: ['blockSize'] }]);
    await settled(container);
    expect(card.offsetHeight).toBe(72);
    await userEvent.click(getByRole('button', { name: 'Change Class 4B' }));
    await settled(container);
    expect(card.offsetHeight).toBe(open);
    await expect.element(getByRole('textbox', { name: 'Class name' })).toHaveValue('Class 4B');
  });

  it('gelen yüz, giden solduktan sonra belirir: iki yazı üst üste okunmaz', async () => {
    const { getByRole, container } = await render(<ClassCard />, adult);
    const { row, content } = parts(container);
    await userEvent.click(getByRole('button', { name: 'Save the class' }));
    expect(running(content)).toEqual([{ duration: 150, delay: 0, moves: ['opacity'] }]);
    expect(running(row)).toEqual([{ duration: 150, delay: 150, moves: ['opacity'] }]);
  });

  it('azaltılmış harekette hiçbir şey yol almaz, gelen 150 ms belirir', async () => {
    const { getByRole, container } = await render(<ClassCard below={(open) => (open ? 'Delete the class' : 'RIVER 27')} />, still);
    const { card, row, content } = parts(container);
    await userEvent.click(getByRole('button', { name: 'Save the class' }));
    expect(card.offsetHeight).toBe(72);
    expect(running(card)).toEqual([]);
    expect(running(content)).toEqual([]);
    expect(running(row)).toEqual([{ duration: 150, delay: 0, moves: ['opacity'] }]);
    await expect.poll(() => container.querySelectorAll('.ds-fold-card__below').length).toBe(1);
  });

  it('odak saklanan yüzde kaldıysa görünen yüze geçer, sıradaki Tab onun butonudur', async () => {
    const { getByRole, container } = await render(<ClassCard />, still);
    const { row, content } = parts(container);
    await userEvent.click(getByRole('button', { name: 'Save the class' }));
    expect(document.activeElement).toBe(row);
    expect(row).toHaveAccessibleName('Class 4B');
    await userEvent.tab();
    await expect.element(getByRole('button', { name: 'Change Class 4B' })).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    expect(document.activeElement).toBe(content);
    await userEvent.tab();
    await expect.element(getByRole('textbox', { name: 'Class name' })).toHaveFocus();
  });

  it('odak başka yerdeyse kart onu almaz', async () => {
    const card = (open: boolean) => (
      <>
        <Button>Outside</Button>
        <FoldCard label="Class 4B" summary={['First words']} open={open} onOpenChange={() => {}}>
          Form
        </FoldCard>
      </>
    );
    const { getByRole, update } = await render(card(true), still);
    await userEvent.click(getByRole('button', { name: 'Outside' }));
    (getByRole('button', { name: 'Outside' }).element() as HTMLElement).focus();
    await update(card(false));
    await expect.element(getByRole('button', { name: 'Outside' })).toHaveFocus();
  });

  it('altındaki yenisiyle değişir: eskisinin görüntüsü okunmaz, yenisi onun ardından belirir', async () => {
    const { getByRole, container } = await render(<ClassCard start={false} below={(open) => <p>{open ? 'Delete the class' : 'RIVER 27'}</p>} />, adult);
    const under = () => [...container.querySelectorAll<HTMLElement>('.ds-fold-card__below')];
    // Kartla birlikte gelen oynamaz.
    expect(running(under()[0]!)).toEqual([]);
    await userEvent.click(getByRole('button', { name: 'Change Class 4B' }));
    const [now, gone] = under();
    expect([now!.textContent, now!.inert]).toEqual(['Delete the class', false]);
    expect([gone!.textContent, gone!.inert, gone!.ariaHidden]).toEqual(['RIVER 27', true, 'true']);
    expect(getComputedStyle(now!).opacity).toBe('0');
    await settled(container);
    expect(under().map(({ textContent }) => textContent)).toEqual(['Delete the class']);
  });

  it('uzun içeriğin sonunda katlanınca kartın başı görünür yerdedir', async () => {
    const { getByRole, getByTestId, container } = await render(
      <div data-testid="page" tabIndex={0} role="region" aria-label="Page" style={{ height: 300, overflow: 'auto' }}>
        <div style={{ height: 120 }} />
        <ClassCard tall={900} below={(open) => !open && <div style={{ height: 600 }} />} />
      </div>,
      adult,
    );
    const page = getByTestId('page').element() as HTMLElement;
    page.scrollTop = page.scrollHeight;
    await userEvent.click(getByRole('button', { name: 'Save the class' }));
    await settled(container);
    const { card } = parts(container);
    const above = () => card.getBoundingClientRect().top - page.getBoundingClientRect().top;
    // Üstünde bir nefes kalır.
    await expect.poll(() => Math.round(above())).toBe(24);
  });

  it('yarıda çevrilen kart bulunduğu boydan döner', async () => {
    const { getByRole, container } = await render(<ClassCard tall={300} />, adult);
    const { card } = parts(container);
    const open = card.offsetHeight;
    await userEvent.click(getByRole('button', { name: 'Save the class' }));
    await expect.poll(() => card.offsetHeight, { interval: 10 }).toBeLessThan(open - 40);
    const [edge] = card.getAnimations();
    edge!.pause();
    const middle = card.offsetHeight;
    edge!.play();
    (getByRole('button', { name: 'Change Class 4B' }).element() as HTMLElement).click();
    await expect.poll(() => parts(container).content.inert, { interval: 5 }).toBe(false);
    const from = parseFloat(String((card.getAnimations()[0]!.effect as KeyframeEffect).getKeyframes()[0]!.blockSize));
    expect(Math.abs(from - middle)).toBeLessThan(open / 2);
    await settled(container);
    expect(card.offsetHeight).toBe(open);
  });

  it('dar kapta uzun özet sarar, buton alta iner, hiçbir şey taşmaz', async () => {
    const { getByRole, container } = await render(
      <div style={{ inlineSize: 220 }}>
        <ClassCard start={false} summary={['Words and longer sentences', 'Autumn term', 'Wednesdays']} />
      </div>,
      still,
    );
    const { card, row } = parts(container);
    const box = card.getBoundingClientRect();
    const change = getByRole('button', { name: 'Change Class 4B' }).element().getBoundingClientRect();
    expect(change.right).toBeLessThanOrEqual(box.right);
    expect(change.top).toBeGreaterThanOrEqual(row.querySelector('.ds-fold-card__summary')!.getBoundingClientRect().bottom);
    for (const part of row.querySelectorAll('.ds-fold-card__part')) expect(part.scrollWidth).toBeLessThanOrEqual(part.clientWidth + 1);
    expect(card.scrollWidth).toBeLessThanOrEqual(card.clientWidth);
  });
});
