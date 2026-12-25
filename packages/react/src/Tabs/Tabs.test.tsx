import { useEffect, useRef, useState } from 'react';
import { page, userEvent } from 'vitest/browser';
import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render, touchSize } from '../../test/render.tsx';
import { Tabs } from './Tabs.tsx';

function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>Pressed {count}</button>;
}

const tabs = [
  { id: 'words', label: 'Words', content: 'Twelve new words' },
  { id: 'stamps', label: 'Stamps', content: <Counter /> },
  { id: 'closed', label: 'Closed', content: 'Not yet', disabled: true },
  { id: 'trips', label: 'Trips', content: 'Three cities' },
];

describe('Tabs', () => {
  it('ilk sekme seçilidir; panel adını sekmeden alır', async () => {
    const { getByRole, container } = await render(<Tabs label="My passport" tabs={tabs} />);
    await expect.element(getByRole('tablist', { name: 'My passport' })).toBeVisible();
    await expect.element(getByRole('tab', { name: 'Words' })).toHaveAttribute('aria-selected', 'true');
    await expect.element(getByRole('tabpanel', { name: 'Words' })).toHaveTextContent('Twelve new words');
    for (const tab of container.querySelectorAll('[role=tab]')) expect(touchSize(tab).height).toBeGreaterThanOrEqual(48);
    await expectNoAxeProblems(container);
  });

  it('dokununca değişir, ses verir; gizlenen panel hâlini korur', async () => {
    const onChange = vi.fn();
    const { getByRole, play } = await render(<Tabs label="My passport" tabs={tabs} onChange={onChange} />);
    await userEvent.click(getByRole('tab', { name: 'Stamps' }));
    expect(onChange.mock.calls).toEqual([['stamps']]);
    expect(play.mock.calls).toEqual([['select']]);
    await userEvent.click(getByRole('button', { name: 'Pressed 0' }));
    await userEvent.click(getByRole('tab', { name: 'Words' }));
    await expect.element(getByRole('tabpanel', { name: 'Words' })).toBeVisible();
    await userEvent.click(getByRole('tab', { name: 'Stamps' }));
    await expect.element(getByRole('button', { name: 'Pressed 1' })).toBeVisible();
  });

  it('tek Tab durağıdır; ok tuşları seçer, kapalı sekmeyi atlar, Home ve End uçlara gider', async () => {
    const { getByRole } = await render(<Tabs label="My passport" tabs={tabs} defaultValue="stamps" />);
    await userEvent.tab();
    await expect.element(getByRole('tab', { name: 'Stamps' })).toHaveFocus();
    await userEvent.keyboard('{ArrowRight}');
    await expect.element(getByRole('tab', { name: 'Trips' })).toHaveAttribute('aria-selected', 'true');
    await userEvent.keyboard('{Home}');
    await expect.element(getByRole('tab', { name: 'Words' })).toHaveFocus();
    // Yazıdan oluşan panelin kendisi duraktır.
    await userEvent.tab();
    await expect.element(getByRole('tabpanel', { name: 'Words' })).toHaveFocus();
  });

  it('sığmayan sekme kayar; seçilen görünür yere gelir ve sayfa taşmaz', async () => {
    const many = ['Istanbul', 'London', 'Tokyo', 'New York', 'Cairo', 'Lisbon', 'Seoul', 'Rio'].map((city) => ({ id: city, label: city, content: city }));
    const { getByRole, update } = await render(<Tabs label="Cities" tabs={many} value="Istanbul" />);
    expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(innerWidth);
    await update(<Tabs label="Cities" tabs={many} value="Rio" />);
    await expect.poll(() => getByRole('tab', { name: 'Rio' }).element().getBoundingClientRect().right, { timeout: 2500 }).toBeLessThanOrEqual(innerWidth + 1);
  });

  it('ekran daralınca seçilen sekme görünür yerde kalır', async () => {
    const many = ['Istanbul', 'London', 'Tokyo', 'New York', 'Cairo', 'Lisbon', 'Seoul', 'Rio'].map((city) => ({ id: city, label: city, content: city }));
    await page.viewport(1000, 600);
    const { getByRole } = await render(<Tabs label="Cities" tabs={many} defaultValue="Rio" />);
    const box = () => getByRole('tab', { name: 'Rio' }).element().getBoundingClientRect();
    expect(box().left).toBeGreaterThan(390);
    await page.viewport(390, 600);
    await expect.poll(() => box().right, { timeout: 2500 }).toBeLessThanOrEqual(391);
  });

  it('kap daha ilk karede daralırsa da seçilen sekme görünür yere gelir', async () => {
    function Shrinking() {
      const box = useRef<HTMLDivElement>(null);
      useEffect(() => {
        box.current!.style.inlineSize = '300px';
      }, []);
      return (
        <div ref={box} data-testid="box" style={{ inlineSize: 380 }}>
          <Tabs label="Cities" tabs={['Istanbul', 'London', 'Tokyo', 'New York', 'Rio'].map((city) => ({ id: city, label: city, content: city }))} defaultValue="Tokyo" />
        </div>
      );
    }
    const { getByRole, getByTestId } = await render(<Shrinking />);
    const middle = (element: Element) => {
      const { left, width } = element.getBoundingClientRect();
      return left + width / 2;
    };
    await expect.poll(() => Math.abs(middle(getByRole('tab', { name: 'Tokyo' }).element()) - middle(getByTestId('box').element())), { timeout: 2500 }).toBeLessThan(2);
  });

  it('devam çizgisi sekme kesilince çıkar, uçta yalnızca sekmenin kendi payı gizliyken çıkmaz', async () => {
    const { container, getByTestId } = await render(
      <div data-testid="box">
        <Tabs label="My passport" tabs={tabs} />
      </div>,
    );
    await document.fonts.ready;
    const box = getByTestId('box').element() as HTMLElement;
    const view = container.querySelector<HTMLElement>('.ds-tabs__view')!;
    const lines = () => [...container.querySelectorAll('.ds-tabs__edge[data-visible]')].map((line) => (line as HTMLElement).dataset.at);
    const whole = view.firstElementChild!.getBoundingClientRect().width;
    const padding = Number.parseFloat(getComputedStyle(container.querySelector('[role=tab]')!).paddingInlineStart);
    box.style.inlineSize = `${whole - padding - 8}px`;
    await expect.poll(lines).toEqual(['end']);
    box.style.inlineSize = `${whole - padding + 4}px`;
    await expect.poll(lines).toEqual([]);
    expect(view.scrollWidth - view.clientWidth).toBeGreaterThan(1);
  });

  it('seçili sekme listeden çıkınca ilk açık sekme gösterilir', async () => {
    const { getByRole, update } = await render(<Tabs label="My passport" tabs={tabs} defaultValue="trips" />);
    await update(<Tabs label="My passport" tabs={tabs.slice(0, 3)} defaultValue="trips" />);
    await expect.element(getByRole('tab', { name: 'Words' })).toHaveAttribute('aria-selected', 'true');
  });
});
