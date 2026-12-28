import { wordNames } from '@ds/art';
import { sheet, type PageFace } from '@ds/core';
import { afterEach, describe, expect, it } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { PagePreview } from './PagePreview.tsx';

const adult = { audience: 'adult' } as const;
const cards: PageFace = { kind: 'cards', cards: [{ text: 'map', word: 'map' }, { text: 'island' }, { text: 'bread', word: 'bread' }] };
const paper = (container: Element) => container.querySelector('.ds-page-preview__paper')!;

describe('PagePreview', () => {
  afterEach(() => {
    document.documentElement.style.fontSize = '';
  });

  it('ekran okuyucu için tek resimdir: yalnızca verilen cümle okunur', async () => {
    const { getByRole, container } = await render(<PagePreview label="Word cards: map, island and bread." face={cards} />, adult);
    await expect.element(getByRole('img', { name: 'Word cards: map, island and bread.' })).toBeVisible();
    await expectNoAxeProblems(container);
  });

  it('kâğıt A4 oranındadır: 240 px boyda 170 px en', async () => {
    const { getByRole, update } = await render(<PagePreview label="Cards" face={cards} />, adult);
    const box = () => getByRole('img').element().getBoundingClientRect();
    expect([Math.round(box().width), Math.round(box().height)]).toEqual([170, 240]);
    await update(<PagePreview label="Cards" face={cards} size="sm" />);
    expect([Math.round(box().width), Math.round(box().height)]).toEqual([85, 120]);
  });

  it('dar kapta oranı bozulmadan küçülür, içindeki yazı da onunla küçülür; büyük yazı ayarı baskıyı değiştirmez', async () => {
    const show = (width: number) => (
      <div style={{ width }}>
        <PagePreview label="Cards" face={cards} />
      </div>
    );
    const { container, getByRole, update } = await render(show(400), adult);
    const type = () => parseFloat(getComputedStyle(container.querySelector('.ds-page-preview__word')!).fontSize);
    const full = type();
    await update(show(85));
    const box = getByRole('img').element().getBoundingClientRect();
    expect(box.width).toBe(85);
    expect(box.height / box.width).toBeCloseTo(sheet.height / sheet.width, 1);
    expect(type()).toBeCloseTo(full / 2, 0);
    await update(show(400));
    document.documentElement.style.fontSize = '200%';
    expect(type()).toBe(full);
  });

  it('kâğıt koyu temada da beyazdır', async () => {
    const look = async (theme: 'light' | 'dark') => {
      const { container, unmount } = await render(<PagePreview label="Cards" face={cards} />, { ...adult, theme });
      const { backgroundColor, color } = getComputedStyle(paper(container));
      await unmount();
      return [backgroundColor, color];
    };
    const light = await look('light');
    expect(light[0]).toBe('rgb(255, 255, 255)');
    expect(await look('dark')).toEqual(light);
  });

  it('kâğıtta altı kart vardır; çizimi olan kelime resimlidir, olmayanın kartında yalnızca yazı durur', async () => {
    const { container } = await render(<PagePreview label="Cards" face={cards} />, adult);
    const all = [...container.querySelectorAll('.ds-page-preview__card')];
    expect(all).toHaveLength(6);
    const known = (wordNames as readonly string[]).includes('map');
    expect(all.map((card) => card.querySelector('.ds-art') !== null)).toEqual([known, false, known, false, false, false]);
    expect(all.map((card) => card.textContent)).toEqual(['map', 'island', 'bread', '', '', '']);
  });

  it('uzun kelime kartın dışına taşmaz', async () => {
    const { container } = await render(<PagePreview label="Cards" face={{ kind: 'cards', cards: [{ text: 'museum' }, { text: 'environment' }, { text: 'umbrella', word: 'umbrella' }] }} />, adult);
    for (const word of container.querySelectorAll('.ds-page-preview__word')) {
      const card = word.closest('.ds-page-preview__card')!.getBoundingClientRect();
      expect(word.getBoundingClientRect().width, word.textContent).toBeLessThanOrEqual(card.width * 0.95);
      expect(word.scrollWidth).toBeLessThanOrEqual(word.clientWidth);
    }
  });

  it('birden çok sayfada arkada ikinci kâğıt durur; yer istemez, kâğıtlar aynı hizada kalır', async () => {
    const { container, getByRole } = await render(
      <div style={{ display: 'flex' }}>
        <PagePreview label="One page" face={{ kind: 'lines', letters: ['Aa', 'Bb'] }} />
        <PagePreview label="Four pages" face={{ kind: 'rounds', title: 'My passport' }} pages={4} />
      </div>,
      adult,
    );
    expect(container.querySelectorAll('.ds-page-preview__behind')).toHaveLength(1);
    const [one, four] = ['One page', 'Four pages'].map((name) => getByRole('img', { name }).element().getBoundingClientRect());
    expect(four!.top).toBe(one!.top);
    expect(four!.width).toBe(one!.width);
  });

  it('harf iki çizginin arasındadır: tabanı alttaki çizgiye oturur', async () => {
    const { container } = await render(<PagePreview label="Letter lines" face={{ kind: 'lines', letters: ['Aa', 'Bb', 'Cc', 'Dd', 'Ee', 'Ff'] }} />, adult);
    const rows = [...container.querySelectorAll('.ds-page-preview__line')];
    expect(rows).toHaveLength(5);
    const range = document.createRange();
    range.selectNodeContents(rows[0]!.firstElementChild!);
    const middle = (box: DOMRect) => (box.top + box.bottom) / 2;
    expect(Math.abs(middle(range.getBoundingClientRect()) - middle(rows[0]!.getBoundingClientRect()))).toBeLessThan(2);
  });
});
