import { page, userEvent } from 'vitest/browser';
import { describe, expect, it } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { List, ListItem } from '../ListItem/ListItem.tsx';
import { Text } from '../Text/Text.tsx';
import { ScrollArea } from './ScrollArea.tsx';

/** Görüntünün üst kenarının ortasındaki piksel. */
async function topPixel(element: Element) {
  const shot = (await page.screenshot({ element, base64: true, save: false })) as unknown as string | { base64: string };
  const image = await createImageBitmap(await (await fetch(`data:image/png;base64,${typeof shot === 'string' ? shot : shot.base64}`)).blob());
  const paper = new OffscreenCanvas(image.width, image.height).getContext('2d')!;
  paper.drawImage(image, 0, 0);
  return `rgb(${paper.getImageData(image.width / 2, 1, 1, 1).data.slice(0, 3).join(', ')})`;
}

const lines = (count: number) => Array.from({ length: count }, (_, index) => <Text key={index}>Word {index + 1}</Text>);

describe('ScrollArea', () => {
  it('sığmayan içerik klavyeyle kayar', async () => {
    const { getByRole, container } = await render(<ScrollArea label="Word list">{lines(40)}</ScrollArea>);
    const area = getByRole('group', { name: 'Word list' });
    await expect.element(area).toHaveAttribute('tabindex', '0');
    await userEvent.tab();
    await expect.element(area).toHaveFocus();
    await userEvent.keyboard('{End}');
    await expect.poll(() => area.element().scrollTop).toBeGreaterThan(100);
    await expectNoAxeProblems(container);
  });

  it('sığan içerikte boş bir Tab durağı olmaz', async () => {
    const { getByRole } = await render(<ScrollArea label="Word list">{lines(2)}</ScrollArea>);
    await expect.element(getByRole('group')).not.toHaveAttribute('tabindex');
  });

  it('devamı olan ucu çizgiyle gösterir', async () => {
    const { getByRole, container } = await render(<ScrollArea label="Word list">{lines(40)}</ScrollArea>);
    const edge = (at: string) => container.querySelector(`[data-at='${at}']`)!;
    await expect.poll(() => edge('end').hasAttribute('data-visible')).toBe(true);
    expect(edge('start').hasAttribute('data-visible')).toBe(false);
    const view = getByRole('group').element();
    view.scrollTop = view.scrollHeight;
    await expect.poll(() => edge('start').hasAttribute('data-visible')).toBe(true);
    await expect.poll(() => edge('end').hasAttribute('data-visible')).toBe(false);
  });

  it('odakta devam çizgisinin yerini halka alır', async () => {
    const { container } = await render(<ScrollArea label="Word list">{lines(40)}</ScrollArea>);
    const line = () => getComputedStyle(container.querySelector(`[data-at='end']`)!).opacity;
    await expect.poll(line).toBe('1');
    await userEvent.tab();
    await expect.poll(line).toBe('0');
  });

  it('kenara gelen seçili satır odak halkasını örtmez, basılabilir kalır', async () => {
    const { container, getByRole } = await render(
      <div style={{ padding: 24 }}>
        <ScrollArea label="Class 4B">
          <List>
            {Array.from({ length: 20 }, (_, index) => (
              <ListItem key={index} title={`Student ${index + 1}`} selected={index === 5} onPress={() => {}} />
            ))}
          </List>
        </ScrollArea>
      </div>,
    );
    const area = getByRole('group', { name: 'Class 4B' });
    await expect.element(area).toHaveAttribute('tabindex', '0');
    await userEvent.tab();
    await expect.element(area).toHaveFocus();
    const view = area.element();
    const row = container.querySelectorAll('.ds-list-item__row')[5]!;
    view.scrollTop = row.getBoundingClientRect().top - view.getBoundingClientRect().top + 20;
    expect(await topPixel(view)).toBe(getComputedStyle(view).outlineColor);
    const { left, width, bottom } = row.getBoundingClientRect();
    expect(row.contains(document.elementFromPoint(left + width / 2, bottom - 10))).toBe(true);
  });

  it('yana kayan alan sayfayı taşırmaz', async () => {
    const { container } = await render(
      <ScrollArea label="Cities" orientation="horizontal">
        <div style={{ width: 2000 }}>Istanbul</div>
      </ScrollArea>,
    );
    expect(container.scrollWidth).toBeLessThanOrEqual(container.clientWidth);
  });

  it('satırın seçili zemini ve odak halkası kenarda kesilmez, içerik yerinden oynamaz', async () => {
    const { container } = await render(
      <div style={{ padding: 24 }}>
        <ScrollArea label="Class 4B">
          <List>
            {Array.from({ length: 20 }, (_, index) => (
              <ListItem key={index} title={`Student ${index + 1}`} selected={index === 0} onPress={() => {}} />
            ))}
          </List>
        </ScrollArea>
      </div>,
    );
    const box = (selector: string) => container.querySelector(selector)!.getBoundingClientRect();
    const row = getComputedStyle(container.querySelector('.ds-list-item__row')!);
    const ring = Number.parseFloat(row.getPropertyValue('--ds-offset-focus')) + Number.parseFloat(row.getPropertyValue('--ds-line-width-focus'));
    const [area, seen, first] = [box('.ds-scroll-area'), box('.ds-scroll-area__view'), box('.ds-list-item__row')];
    expect(first.left - seen.left).toBeGreaterThanOrEqual(ring);
    expect(first.top - seen.top).toBeGreaterThanOrEqual(ring);
    const list = box('.ds-list');
    expect([list.left, list.top]).toEqual([area.left, area.top]);
  });

  it('ekranın kenarına dayanınca da sayfayı yana kaydırmaz', async () => {
    const { container } = await render(<ScrollArea label="Word list">{lines(40)}</ScrollArea>);
    expect(container.scrollWidth).toBeLessThanOrEqual(container.clientWidth);
  });
});
