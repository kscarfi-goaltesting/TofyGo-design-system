import { page, userEvent } from 'vitest/browser';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { hasCharacter } from '@ds/brand';
import { PrinterIcon } from '@ds/icons';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Button } from '../Button/Button.tsx';
import { Card } from '../Card/Card.tsx';
import { CharacterStage } from '../CharacterStage/CharacterStage.tsx';
import { IconButton } from '../IconButton/IconButton.tsx';
import { SafeAreaScreen } from '../SafeAreaScreen/SafeAreaScreen.tsx';
import { PageHeader } from './PageHeader.tsx';

const print = <IconButton icon={PrinterIcon} label="Print" size="md" />;
/** Başlığın ilk satırının ortası. */
const firstLine = (container: Element) => {
  const heading = container.querySelector('h1')!;
  return heading.getBoundingClientRect().top + parseFloat(getComputedStyle(heading).lineHeight) / 2;
};
const middle = (element: Element) => {
  const { top, height } = element.getBoundingClientRect();
  return top + height / 2;
};

describe('PageHeader', () => {
  afterEach(async () => {
    document.documentElement.style.fontSize = '';
    await page.viewport(414, 896);
  });

  it('sayfanın birinci düzey başlığıdır; geri butonu yalnızca dönülecek yer varsa çıkar', async () => {
    const onBack = vi.fn();
    const { getByRole, container, update } = await render(<PageHeader title="Deniz" description="Eight weeks." onBack={onBack} backLabel="Back to Class 4B" action={print} />);
    await expect.element(getByRole('heading', { level: 1, name: 'Deniz' })).toBeVisible();
    await userEvent.click(getByRole('button', { name: 'Back to Class 4B' }));
    expect(onBack).toHaveBeenCalledOnce();
    await expectNoAxeProblems(container);
    await update(<PageHeader title="Deniz" onBack={onBack} />);
    await expect.element(getByRole('button', { name: 'Back' })).toBeVisible();
    await update(<PageHeader title="Deniz" />);
    expect(getByRole('button').elements()).toHaveLength(0);
  });

  it('karakter alttaki kartın kenarına basar; büyük yazıda başlık yerini korur, karakter küçülür', async () => {
    await page.viewport(390, 844);
    const { container } = await render(
      <SafeAreaScreen>
        <PageHeader title="Games" description="Play with today’s words." character={<CharacterStage motion="hello" grounded paused />} />
        <Card>Flashcards</Card>
      </SafeAreaScreen>,
    );
    const box = (part: string) => container.querySelector(part)?.getBoundingClientRect();
    if (!hasCharacter) return expect(box('.ds-page-header__character')).toBeUndefined();
    expect(Math.abs(box('.ds-character-stage')!.bottom - box('.ds-card')!.top)).toBeLessThan(1);
    const { width } = box('.ds-character-stage')!;
    await page.viewport(320, 844);
    document.documentElement.style.fontSize = '200%';
    await expect.poll(() => box('.ds-character-stage')!.width).toBeLessThan(width);
    expect(box('h1')!.right).toBeLessThanOrEqual(box('.ds-character-stage')!.left);
    expect(Math.abs(box('.ds-character-stage')!.bottom - box('.ds-card')!.top)).toBeLessThan(1);
    expect(document.documentElement.scrollWidth).toBe(320);
  });

  it('uzun başlık iki satıra iner; geri butonu ve sağdaki iş ilk satırın ortasında kalır', async () => {
    for (const width of [390, 1280]) {
      await page.viewport(width, 800);
      for (const size of ['md', 'lg'] as const)
        for (const title of ['Deniz', 'Bu haftanın okuma ve dinleme raporunun özeti']) {
          const { container, unmount } = await render(<PageHeader title={title} size={size} onBack={() => {}} action={print} />);
          await document.fonts.ready;
          const buttons = [...container.querySelectorAll('button')];
          for (const button of buttons) expect(Math.abs(middle(button) - firstLine(container))).toBeLessThan(1);
          // Butonlar başlığın kutusundan taşmaz, komşu satıra binmez.
          expect(buttons[0]!.getBoundingClientRect().top).toBeGreaterThanOrEqual(container.querySelector('header')!.getBoundingClientRect().top);
          await unmount();
        }
    }
  });

  it('yazılı buton dar kapta başlığı sıkıştırmaz, altına iner', async () => {
    await page.viewport(360, 800);
    const { container, getByRole } = await render(<PageHeader title="Reports for Class 4B" onBack={() => {}} action={<Button size="md">Print all pages</Button>} />);
    const heading = container.querySelector('h1')!.getBoundingClientRect();
    expect(getByRole('button', { name: 'Print all pages' }).element().getBoundingClientRect().top).toBeGreaterThanOrEqual(heading.bottom);
    expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(innerWidth);
  });

  it('büyük yazıda başlığın kelimesi bölünmez; ikon alta inse de sağ kenarda durur', async () => {
    await page.viewport(320, 800);
    document.documentElement.style.fontSize = '200%';
    const { container, getByRole } = await render(
      <div style={{ inlineSize: 272 }}>
        <PageHeader title="Bu haftanın okuma ve dinleme raporu" onBack={() => {}} action={print} />
      </div>,
    );
    await document.fonts.ready;
    const text = document.createTreeWalker(container.querySelector('h1')!, NodeFilter.SHOW_TEXT).nextNode()!;
    const lines = [...text.textContent!.matchAll(/\S+/g)].map((word) => {
      const range = document.createRange();
      range.setStart(text, word.index);
      range.setEnd(text, word.index + word[0].length);
      return [word[0], range.getClientRects().length];
    });
    expect(lines.filter(([, count]) => count !== 1)).toEqual([]);
    const icon = getByRole('button', { name: 'Print' }).element().querySelector('svg')!.getBoundingClientRect();
    expect(Math.abs(container.querySelector('header')!.getBoundingClientRect().right - icon.right)).toBeLessThanOrEqual(4);
    expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(innerWidth);
  });

  it('kaptan uzun buton yazısı ikinci satıra iner, sayfayı yana taşırmaz', async () => {
    await page.viewport(390, 800);
    const { getByRole, container } = await render(
      <div style={{ inlineSize: 240 }}>
        <PageHeader title="Class 4B" action={<Button size="md">Give a task to 24 children</Button>} />
      </div>,
    );
    const button = getByRole('button').element();
    expect(button.getBoundingClientRect().width).toBeLessThanOrEqual(240);
    expect(button.getBoundingClientRect().height).toBeGreaterThan(48);
    expect(container.scrollWidth).toBeLessThanOrEqual(container.clientWidth);
  });
});
