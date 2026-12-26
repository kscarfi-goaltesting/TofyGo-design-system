import { stampSpot } from '@ds/core';
import { getTokens } from '@ds/tokens/native';
import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Surface } from '../Surface/Surface.tsx';
import { PassportPage } from './PassportPage.tsx';

const stamps = [
  { city: 'london', stamped: true, note: '24 May' },
  { city: 'istanbul', stamped: true },
  { city: 'tokyo', stamped: false },
] as const;

describe('PassportPage', () => {
  it('sayfanın adını, damga sayısını ve damgaları okur', async () => {
    const { container, getByRole, getByText } = await render(<PassportPage title="My passport" stamps={stamps} />);
    await expect.element(getByRole('region', { name: 'My passport' })).toBeVisible();
    await expect.element(getByRole('heading', { name: 'My passport', level: 2 })).toBeVisible();
    await expect.element(getByText('2 stamps', { exact: true })).toBeVisible();
    await expect.element(getByRole('img', { name: 'London stamp', exact: true })).toBeVisible();
    await expect.element(getByRole('img', { name: 'A space for the Tokyo stamp' })).toBeVisible();
    expect(container.querySelectorAll('li')).toHaveLength(3);
    expect(container.querySelector('button')).toBeNull();
    await expectNoAxeProblems(container);
  });

  it('basılan damga butondur, boş yer değildir', async () => {
    const press = vi.fn();
    const { container, getByRole } = await render(<PassportPage title="My passport" stamps={stamps} onPressStamp={press} />);
    expect(container.querySelectorAll('button')).toHaveLength(2);
    await getByRole('button', { name: 'London stamp 24 May' }).click();
    expect(press).toHaveBeenCalledExactlyOnceWith('london');
    await expectNoAxeProblems(container);
  });

  it('sayfa hışırtıyla açılır, yalnızca yeni damga basılır, sayfa onunla iner', async () => {
    const { container, play } = await render(<PassportPage title="My passport" stamps={stamps} newStamp="istanbul" />);
    // Yeni damga sayfa yatışınca iner; o ana dek yeri boştur.
    expect(container.querySelectorAll('[data-playing]')).toHaveLength(0);
    await expect.poll(() => container.querySelectorAll('[data-playing]').length).toBe(1);
    await expect.poll(() => getComputedStyle(container.querySelector('section')!).animationName).toBe('ds-passport-page-sink');
    await expect.poll(() => play.mock.calls).toEqual([['passport-open'], ['stamp']]);
    await expect.poll(() => container.querySelector('[data-playing]'), { timeout: 4000 }).toBeNull();
  });

  it('damga yokken ilk şehri sorar', async () => {
    const { getByText } = await render(<PassportPage title="My passport" stamps={[{ city: 'tokyo', stamped: false }]} />);
    await expect.element(getByText('No stamps yet. Where first?')).toBeVisible();
  });

  it('damganın altında şehrin adı ve günü yazar, boş yerde yalnızca ad durur', async () => {
    const { container } = await render(<PassportPage title="My passport" stamps={[...stamps.slice(0, 2), { city: 'tokyo', stamped: false, note: 'Soon' }]} />);
    expect([...container.querySelectorAll('.ds-passport-page__label')].map((label) => [...label.children].map((line) => line.textContent))).toEqual([['London', '24 May'], ['Istanbul'], ['Tokyo']]);
  });

  it.each([
    [342, 2, 'lg'],
    [600, 2, 'xl'],
    [1100, 4, 'xl'],
  ] as const)('%i px sayfada %i sütun durur, damga sayfayla büyür', async (width, columns, step) => {
    const four = [...stamps, { city: 'cairo', stamped: false }] as const;
    const { container } = await render(
      <div style={{ inlineSize: width }}>
        <PassportPage title="My passport" stamps={four} />
      </div>,
    );
    const list = container.querySelector('ul')!;
    const most = parseFloat(getComputedStyle(list).getPropertyValue(`--ds-stamp-size-${step}`));
    // Damga en çok kendi boyundadır; sütunu daha darsa onun belli bir payını doldurur, kalanında kayar.
    const fill = parseFloat(getComputedStyle(list).getPropertyValue('--ds-passport-page-fill'));
    const column = parseFloat(getComputedStyle(list).gridTemplateColumns) * fill;
    await expect.poll(() => Math.round(container.querySelector<HTMLElement>('.ds-stamp')!.offsetWidth)).toBe(Math.round(Math.min(most, column)));
    expect(getComputedStyle(list).gridTemplateColumns.split(' ')).toHaveLength(columns);
    const page = container.querySelector('.ds-surface')!;
    expect(page.scrollWidth).toBeLessThanOrEqual(page.clientWidth);
  });

  it.each([
    [342, 4, 'narrow', 'lg'],
    [600, 4, 'narrow', 'xl'],
    [600, 5, 'wide', 'lg'],
    [1100, 4, 'wide', 'xl'],
  ] as const)('%i px sayfada %i damga: ikişer duruyorsa basamak alçaktır, alttaki sıra uzağa itilmez', async (width, many, drop, step) => {
    const page = (['london', 'istanbul', 'tokyo', 'cairo', 'rio'] as const).slice(0, many).map((city) => ({ city, stamped: true }));
    const { container } = await render(
      <div style={{ inlineSize: width }}>
        <PassportPage title="My passport" stamps={page} />
      </div>,
    );
    const token = (name: string) => parseFloat(getComputedStyle(container.querySelector('ul')!).getPropertyValue(name));
    const second = container.querySelectorAll('li')[1]!;
    expect(parseFloat(getComputedStyle(second).marginTop)).toBeCloseTo(stampSpot(1).drop * token(`--ds-passport-page-drop-${drop}`) * token(`--ds-stamp-size-${step}`), 1);
  });

  it('yeni damganın çevresinde mürekkep kalır, ötekilerde yoktur', async () => {
    const { container } = await render(<PassportPage title="My passport" stamps={stamps} newStamp="istanbul" />, { motion: 'reduce' });
    const inks = container.querySelectorAll('.ds-passport-page__ink');
    expect(inks).toHaveLength(1);
    expect(inks[0]!.closest('li')!.textContent).toContain('Istanbul');
  });

  it('kâğıt ekranın içinde yazılar ekranın başlığıyla aynı yerden başlar', async () => {
    const { container, getByRole } = await render(
      <Surface tone="record" padding="none">
        <h1>Passport</h1>
        <PassportPage title="My passport" stamps={stamps} />
      </Surface>,
    );
    const left = (name: string) => getByRole('heading', { name, exact: true }).element().getBoundingClientRect().left;
    expect(left('My passport')).toBe(left('Passport'));
    await expectNoAxeProblems(container);
  });

  it('basılan damga da sayfanın verdiği çizgi kalınlığını alır', async () => {
    const { container } = await render(<PassportPage title="My passport" stamps={stamps} onPressStamp={() => {}} />);
    const lines = [...container.querySelectorAll('.ds-passport-page__stamp')].map((stamp) => getComputedStyle(stamp).getPropertyValue('--ds-stamp-line-md'));
    expect(lines).toEqual(stamps.map(() => `${getTokens().stamp.line.lg}px`));
  });
});
