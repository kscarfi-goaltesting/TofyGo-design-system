import { Fragment, useState } from 'react';
import { hasCharacter } from '@ds/brand';
import type { FeedbackBarProps } from '@ds/core';
import { HomeIcon, PassportIcon } from '@ds/icons';
import { afterEach, describe, expect, it } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from '../../test/render.tsx';
import { ActionBar } from '../ActionBar/ActionBar.tsx';
import { AnswerOption } from '../AnswerOption/AnswerOption.tsx';
import { Button } from '../Button/Button.tsx';
import { FeedbackBar } from '../FeedbackBar/FeedbackBar.tsx';
import { NavigationBar } from '../NavigationBar/NavigationBar.tsx';
import { SafeAreaScreen } from '../SafeAreaScreen/SafeAreaScreen.tsx';
import { TextField } from '../TextField/TextField.tsx';

const pages = [
  { id: 'home', label: 'Home', icon: HomeIcon },
  { id: 'passport', label: 'Passport', icon: PassportIcon },
  { id: 'journey', label: 'Journey', icon: PassportIcon },
];
const rows = Array.from({ length: 24 }, (_, index) => (
  <div key={index}>
    <Button variant="secondary">{`Row ${index + 1}`}</Button>
  </div>
));

/** Öğenin dört köşesi, ortası ve kenar ortaları gerçekten görünüyor mu? Üstünde başka bir şey varsa o döner. */
function covered(element: Element): string[] {
  const box = element.getBoundingClientRect();
  const spots = [box.top + 1, (box.top + box.bottom) / 2, box.bottom - 1].flatMap((y) => [box.left + box.width / 4, box.left + box.width / 2, box.right - box.width / 4].map((x) => [x, y] as const));
  return spots.flatMap(([x, y]) => {
    const top = document.elementFromPoint(x, y);
    return top && (element.contains(top) || top.contains(element)) ? [] : [`${element.textContent}: ${top?.className ?? 'ekranın dışında'}`];
  });
}

/** Sayfanın bir ucundan öbürüne Tab ile gider, her durakta öğenin örtülüp örtülmediğine bakar. */
async function walk(keys: '{Tab}' | '{Shift>}{Tab}{/Shift}', steps: number) {
  const problems: string[] = [];
  for (let step = 0; step < steps; step++) {
    await userEvent.keyboard(keys);
    // Yarısı görünen öğe bir sonraki karede yerine kayar.
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
    problems.push(...covered(document.activeElement!));
  }
  return problems;
}

// Kırk elli durak tek tek gezilir: yavaş makinede süre yetmeyebilir.
describe('alta yapışan çubuk', { timeout: 30_000 }, () => {
  afterEach(async () => {
    window.scrollTo(0, 0);
    await page.viewport(390, 800);
  });

  it.each([
    ['NavigationBar', <NavigationBar key="bar" items={pages} value="home" />, 3],
    ['ActionBar', <ActionBar key="bar" secondary={<Button variant="quiet">Skip</Button>} children={<Button>Check</Button>} />, 2],
    ['FeedbackBar', <FeedbackBar key="bar" kind="not-yet" onAction={() => {}} />, 1],
    [
      'Üst üste duran ActionBar ve NavigationBar',
      <Fragment key="bar">
        <ActionBar>
          <Button>Check</Button>
        </ActionBar>
        <NavigationBar items={pages} value="home" />
      </Fragment>,
      4,
    ],
  ])('%s Tab ve Shift + Tab ile gelen öğeyi örtmez', async (_name, bar, own) => {
    await page.viewport(390, 664);
    await render(<SafeAreaScreen footer={bar}>{rows}</SafeAreaScreen>);
    (document.activeElement as HTMLElement | null)?.blur();
    await userEvent.click(page.getByRole('button', { name: 'Row 1', exact: true }));
    expect(await walk('{Tab}', rows.length - 1 + own)).toEqual([]);
    expect(await walk('{Shift>}{Tab}{/Shift}', rows.length - 1 + own)).toEqual([]);
  });

  it('alana gelince kutusu da odak halkası da çubuğun üstünde görünür', async () => {
    await page.viewport(390, 664);
    const sizes = ['sm', 'md', 'xl'] as const;
    const fields = Array.from({ length: 12 }, (_, index) => <TextField key={index} label={`Field ${index + 1}`} size={sizes[index % 3]!} />);
    await render(<SafeAreaScreen footer={<NavigationBar items={pages} value="home" testID="bar" />}>{fields}</SafeAreaScreen>, { audience: 'adult' });
    const hidden = async (keys: '{Tab}' | '{Shift>}{Tab}{/Shift}') => {
      const problems: string[] = [];
      for (let step = 1; step < fields.length; step++) {
        await userEvent.keyboard(keys);
        await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
        const field = document.activeElement!;
        const box = field.closest('.ds-field__box')!;
        const { outlineOffset, outlineWidth } = getComputedStyle(box);
        const ring = Number.parseFloat(outlineOffset) + Number.parseFloat(outlineWidth);
        const { top, bottom } = box.getBoundingClientRect();
        const least = page.getByTestId('bar').element().getBoundingClientRect().top;
        if (top - ring < -1 || bottom + ring > least + 1) problems.push(`${(field as HTMLInputElement).labels?.[0]?.textContent}: ${Math.round(top - ring)}…${Math.round(bottom + ring)}, çubuk ${Math.round(least)}`);
      }
      return problems;
    };
    await userEvent.click(page.getByRole('textbox', { name: 'Field 1', exact: true }));
    expect(await hidden('{Tab}')).toEqual([]);
    expect(await hidden('{Shift>}{Tab}{/Shift}')).toEqual([]);
  });

  it('yarısı çubuğun arkasında kalan öğe, odaklanınca tamamen görünür', async () => {
    await page.viewport(390, 664);
    await render(<SafeAreaScreen footer={<NavigationBar items={pages} value="home" testID="bar" />}>{rows}</SafeAreaScreen>);
    await userEvent.tab();
    const row = page.getByRole('button', { name: 'Row 12', exact: true }).element();
    const edge = () => page.getByTestId('bar').element().getBoundingClientRect().top - row.getBoundingClientRect().bottom;
    window.scrollBy(0, -edge() - row.getBoundingClientRect().height / 2);
    expect(edge()).toBeLessThan(0);
    // Firefox'un yaptığı gibi: odak gelir, sayfa kaymaz.
    row.focus({ preventScroll: true });
    await expect.poll(edge).toBeGreaterThan(0);
    expect(covered(row)).toEqual([]);
  });

  it('kendi butonuna odaklanınca sayfa yerinden oynamaz', async () => {
    await page.viewport(390, 664);
    await render(<SafeAreaScreen footer={<NavigationBar items={pages} value="home" />}>{rows}</SafeAreaScreen>);
    window.scrollTo(0, 300);
    for (const name of ['Home', 'Passport']) {
      page.getByRole('button', { name }).element().focus();
      expect(window.scrollY).toBe(300);
    }
  });

  it('kendi kayan kutusunda da ölçülür; uygulamanın verdiği pay korunur ve çubuk gidince geri gelir', async () => {
    const inside = (bar: boolean) => (
      <div data-testid="scroller" style={{ blockSize: 400, overflow: 'auto', scrollPaddingBlockEnd: 10 }}>
        <div style={{ blockSize: 900 }} />
        {bar && <ActionBar testID="bar" children={<Button>Check</Button>} />}
      </div>
    );
    const { getByTestId, update } = await render(inside(true));
    const pad = () => Number.parseFloat(getComputedStyle(getByTestId('scroller').element()).scrollPaddingBlockEnd);
    const height = getByTestId('bar').element().getBoundingClientRect().height;
    expect(pad()).toBeGreaterThanOrEqual(10 + height);
    expect(document.documentElement.style.scrollPaddingBlockEnd).toBe('');
    await update(inside(false));
    expect(pad()).toBe(10);
  });

  it('iki çubuk varsa ikisinin boyu, biri gidince kalanı sayılır', async () => {
    const two = (feedback: FeedbackBarProps['kind']) => (
      <SafeAreaScreen
        footer={
          <>
            <NavigationBar items={pages} value="home" testID="menu" />
            <FeedbackBar kind={feedback} character={false} onAction={() => {}} />
          </>
        }
      >
        {rows}
      </SafeAreaScreen>
    );
    const { container, getByTestId, update } = await render(two('correct'));
    const pad = () => Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingBlockEnd);
    const menu = getByTestId('menu').element().getBoundingClientRect().height;
    expect(pad()).toBeGreaterThanOrEqual(menu + container.querySelector('.ds-feedback-bar__panel')!.getBoundingClientRect().height);
    await update(two(null));
    await expect.poll(pad).toBeLessThan(menu + 16);
    expect(pad()).toBeGreaterThanOrEqual(menu);
  });

  it('çubuktan yukarı taşan karakter de örtülen boya girer, tek başınayken de menünün üstündeyken de', async () => {
    const feedback = <FeedbackBar kind="correct" onAction={() => {}} testID="feedback" />;
    const pad = () => Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingBlockEnd);
    for (const footer of [
      feedback,
      <Fragment key="two">
        {feedback}
        <NavigationBar items={pages} value="home" />
      </Fragment>,
    ]) {
      const { container, unmount } = await render(<SafeAreaScreen footer={footer}>{rows}</SafeAreaScreen>);
      const top = container.querySelector('[data-covers]')!.getBoundingClientRect().top;
      const bar = page.getByTestId('feedback').element().getBoundingClientRect().top;
      // Maskotu olmayan markada çubuktan taşan bir şey yoktur.
      if (hasCharacter) expect(top).toBeLessThan(bar);
      else expect(top).toBe(bar);
      expect(pad()).toBeGreaterThanOrEqual(Math.floor(window.innerHeight - top));
      await unmount();
      expect(document.documentElement.style.scrollPaddingBlockEnd).toBe('');
    }
  });

  it('ekranın yarısını geçen çubuk yapışmaz, ekran büyüyünce yeniden yapışır', async () => {
    await page.viewport(390, 280);
    const { getByTestId } = await render(<SafeAreaScreen footer={<ActionBar testID="bar" children={<Button>Check</Button>} secondary={<Button variant="secondary">Listen to the whole story again</Button>} />}>{rows}</SafeAreaScreen>);
    const bar = getByTestId('bar').element();
    expect(bar.getBoundingClientRect().top).toBeGreaterThan(window.innerHeight);
    expect(document.documentElement.style.scrollPaddingBlockEnd).toBe('');
    await page.viewport(390, 800);
    await expect.poll(() => bar.getBoundingClientRect().bottom).toBeCloseTo(800, 0);
  });

  const Answer = ({ options }: { options: number }) => {
    const [kind, setKind] = useState<FeedbackBarProps['kind']>(null);
    return (
      <SafeAreaScreen footer={<FeedbackBar kind={kind} onAction={() => setKind(null)} />}>
        {Array.from({ length: options }, (_, index) => (
          <AnswerOption key={index} value={`${index}`} label={`Option ${index + 1}`} onChoose={() => setKind('not-yet')} />
        ))}
      </SafeAreaScreen>
    );
  };

  it('yatay telefonda çubuk tek satırdır, basılan şık çubuğun üstünde görünür kalır', async () => {
    await page.viewport(844, 390);
    const { container } = await render(<Answer options={6} />);
    const option = page.getByRole('radio', { name: 'Option 5' });
    await userEvent.click(option);
    await expect.element(page.getByRole('button', { name: 'Listen' })).toHaveFocus();
    const panel = container.querySelector('.ds-feedback-bar__panel')!;
    expect(panel.getBoundingClientRect().height).toBeLessThanOrEqual(390 / 4);
    await expect.poll(() => covered(option.element())).toEqual([]);
  });

  it('yapışmayan geri bildirim çubuğuna sayfa kendisi iner', async () => {
    await page.viewport(320, 300);
    const { container } = await render(<Answer options={6} />);
    await userEvent.click(page.getByRole('radio', { name: 'Option 1' }));
    await expect.poll(() => Math.round(container.querySelector('.ds-feedback-bar__panel')?.getBoundingClientRect().bottom ?? 0)).toBeLessThanOrEqual(300);
    expect(container.querySelector('.ds-feedback-bar__panel')!.getBoundingClientRect().top).toBeGreaterThanOrEqual(0);
  });
});
