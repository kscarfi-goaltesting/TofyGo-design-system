import type { ReactNode } from 'react';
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

  it('karakter satırı uzatmaz: ilk kart en çok bir tutam iner, karakterin başı ekranda kalır', async () => {
    const screen = (character?: ReactNode) => (
      <SafeAreaScreen width="wide">
        <PageHeader title="Games" description="Play with today’s words." character={character} />
        <Card>Flashcards</Card>
      </SafeAreaScreen>
    );
    // Telefonda kart hiç inmez. Geniş ekranda karakter büyüktür, kart birkaç piksel iner.
    for (const [width, height, most] of [[390, 844, 0], [820, 1180, 20], [1280, 800, 12], [844, 390, 12]] as const) {
      await page.viewport(width, height);
      const { container, update, unmount } = await render(screen());
      const top = (part: string) => container.querySelector(part)!.getBoundingClientRect().top;
      const alone = top('.ds-card');
      await update(screen(<CharacterStage motion="hello" grounded paused />));
      expect(top('.ds-card') - alone).toBeLessThanOrEqual(most);
      if (hasCharacter) expect(top('.ds-character-stage')).toBeGreaterThanOrEqual(0);
      await unmount();
    }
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

describe('PageHeader, yapışan başlık', () => {
  afterEach(async () => {
    document.documentElement.style.fontSize = '';
    await page.viewport(414, 896);
  });
  const show = async (width: number, height: number) => {
    await page.viewport(width, height);
    const onPress = vi.fn();
    const screen = await render(
      <SafeAreaScreen scroll width="wide">
        <PageHeader sticky title="Class 4B" description="28 children" note="3 children picked" action={<Button size="md">Give a task</Button>} />
        <button type="button" onClick={onPress} style={{ blockSize: 60, flex: 'none' }}>
          Altından geçen
        </button>
        <div style={{ blockSize: 2000, flex: 'none' }} />
      </SafeAreaScreen>,
      { audience: 'adult' },
    );
    const scroller = document.documentElement;
    const header = screen.container.querySelector<HTMLElement>('.ds-page-header')!;
    const shown = (part: string) => getComputedStyle(header.querySelector(`.ds-page-header__${part}`)!).opacity;
    return { ...screen, scroller, header, onPress, shown };
  };

  it('kayınca başlık ve iş 64 px’lik şeritte kalır, açıklamanın yerine `note` gelir', async () => {
    const { container, scroller, header, shown, getByRole } = await show(1280, 800);
    expect([shown('description'), shown('note')]).toEqual(['1', '0']);
    const rest = getByRole('button', { name: 'Give a task' }).element().getBoundingClientRect().top;
    scroller.scrollTo(0, 400);
    await expect.poll(() => [shown('description'), shown('note')]).toEqual(['0', '1']);
    // Bir pikseli markanın başlık satırı verir.
    expect(Math.abs(parseFloat(getComputedStyle(header, '::before').blockSize) - 64)).toBeLessThanOrEqual(1);
    const button = getByRole('button', { name: 'Give a task' }).element().getBoundingClientRect();
    expect({ top: button.top, height: button.height }).toEqual({ top: 8, height: 48 });
    expect(Math.abs(middle(container.querySelector('h1')!) - middle(getByRole('button', { name: 'Give a task' }).element()))).toBeLessThan(1);
    // Notun aynısı sayfada da yazar: ekran okuyucu ikinci kez okumaz.
    expect(container.querySelector('.ds-page-header__note')!.getAttribute('aria-hidden')).toBe('true');
    await expectNoAxeProblems(container);
    scroller.scrollTo(0, 0);
    await expect.poll(() => [shown('description'), shown('note')]).toEqual(['1', '0']);
    expect(getByRole('button', { name: 'Give a task' }).element().getBoundingClientRect().top).toBe(rest);
  });

  it('karakterle duran başlık yapışmaz, sayfayla kayar', async () => {
    const { container } = await render(<PageHeader sticky title="Games" character={<CharacterStage motion="hello" grounded paused />} />);
    expect(container.querySelector('.ds-page-header')!.hasAttribute('data-sticky')).toBe(!hasCharacter);
  });

  it('görünmeyen açıklamanın yeri dokunuşu tutmaz: altındaki buton basılır', async () => {
    const { container, scroller, header, onPress } = await show(1280, 800);
    const under = container.querySelector<HTMLElement>('button[style]')!;
    scroller.scrollTo(0, under.getBoundingClientRect().top - 66);
    await expect.poll(() => header.hasAttribute('data-stuck')).toBe(true);
    const about = header.querySelector('.ds-page-header__description')!.getBoundingClientRect();
    expect(under.contains(document.elementFromPoint(about.left + 4, Math.max(68, about.top + about.height / 2)))).toBe(true);
    await userEvent.click(under);
    expect(onPress).toHaveBeenCalledOnce();
  });

  it('iş başlığın altına inince yapışmaz: buton kayan içeriğin üstünde yüzmez', async () => {
    const { header, scroller, getByRole, container } = await show(320, 800);
    const button = getByRole('button', { name: 'Give a task' }).element();
    expect(button.getBoundingClientRect().top).toBeGreaterThan(container.querySelector('h1')!.getBoundingClientRect().bottom);
    expect(header.hasAttribute('data-pinned')).toBe(false);
    scroller.scrollTo(0, 400);
    await expect.poll(() => button.getBoundingClientRect().bottom).toBeLessThan(0);
    // Yer açılınca buton başlığın yanına döner, şerit yeniden yapışır.
    await page.viewport(1280, 800);
    await expect.poll(() => button.getBoundingClientRect().top).toBe(8);
  });

  it('600 px’ten kısa pencerede ve şerit ekranın üçte birini geçince yapışmaz', async () => {
    const short = await show(1280, 590);
    expect(short.header.hasAttribute('data-pinned')).toBe(false);
    short.scroller.scrollTo(0, 400);
    await expect.poll(() => short.header.getBoundingClientRect().bottom).toBeLessThan(0);
    await page.viewport(1280, 800);
    await expect.poll(() => short.header.hasAttribute('data-pinned')).toBe(true);
    await short.unmount();
    // Dar ekranda ve çok büyük yazıda başlık birkaç satırdır.
    document.documentElement.style.fontSize = '400%';
    const big = await show(320, 640);
    expect(big.header.hasAttribute('data-pinned')).toBe(false);
  });
});
