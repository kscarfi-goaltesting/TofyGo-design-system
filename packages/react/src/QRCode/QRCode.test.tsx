import { enMessages, qrCodeSizes, qrLevels, resetWarnings } from '@ds/core';
import readCode from 'jsqr';
import { renderToString } from 'react-dom/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { page } from 'vitest/browser';
import { canForceColors, withForcedColors } from '../../test/forced.ts';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { AppProvider } from '../AppProvider/AppProvider.tsx';
import { QRCode } from './QRCode.tsx';

const link = 'https://example.com/join/4A?code=RIVER27';
const label = 'Scan to join class 4A';
const adult = { audience: 'adult' } as const;
const card = (container: Element) => container.querySelector<HTMLElement>('.ds-qrcode')!;
const box = (element: Element) => element.getBoundingClientRect();

/** Ekrandaki piksellerin görüntüsünü ayrı bir okuyucuya verir. Ters kodu çevirip okumaz: her telefon çevirmez. */
async function scan(element: Element) {
  const base64 = (await page.screenshot({ element, base64: true, save: false })) as unknown as string | { base64: string };
  const image = await createImageBitmap(await (await fetch(`data:image/png;base64,${typeof base64 === 'string' ? base64 : base64.base64}`)).blob());
  const paper = new OffscreenCanvas(image.width, image.height).getContext('2d')!;
  paper.drawImage(image, 0, 0);
  return readCode(paper.getImageData(0, 0, image.width, image.height).data, image.width, image.height, { inversionAttempts: 'dontInvert' })?.data;
}

beforeEach(resetWarnings);

describe('QRCode', () => {
  it.each(qrCodeSizes.flatMap((size) => qrLevels.flatMap((level) => (['light', 'dark'] as const).map((theme) => [size, level, theme] as const))))('%s, %s, %s: ekrana çizilen kod ayrı bir okuyucuyla aynen geri okunur', async (size, level, theme) => {
    const { container } = await render(<QRCode value={link} label={label} caption="RIVER 27" size={size} level={level} />, { ...adult, theme });
    expect(await scan(card(container))).toBe(link);
  });

  it('uzun bağlantı büyük boyda okunur', async () => {
    const long = `${link}&from=poster&city=london&teacher=example&week=12`;
    const { container } = await render(<QRCode value={long} label={label} size="lg" />, adult);
    expect(await scan(card(container))).toBe(long);
  });

  it('ekran okuyucu ne işe yaradığını söyler, elle yazılacak kod yazıdır', async () => {
    const { container, getByRole, getByText } = await render(<QRCode value={link} label={label} caption="RIVER 27" testID="join" />, adult);
    await expect.element(getByRole('img', { name: label })).toBeVisible();
    await expect.element(getByText('RIVER 27')).toBeVisible();
    expect(card(container).dataset.testid).toBe('join');
    await expectNoAxeProblems(container);
  });

  it('alt yazı tek dokunuşla seçilir', async () => {
    const { getByText } = await render(<QRCode value={link} label={label} caption="RIVER 27" />, adult);
    await getByText('RIVER 27').click();
    expect(getSelection()!.toString()).toBe('RIVER 27');
  });

  it('kartın ve karelerin rengi temayla ve sistemin yüksek karşıtlığıyla değişmez', async () => {
    const colors = async (provider: Parameters<typeof render>[1]) => {
      const { container } = await render(<QRCode value={link} label={label} />, { ...adult, ...provider });
      const { backgroundColor, color } = getComputedStyle(card(container));
      return [backgroundColor, color, getComputedStyle(container.querySelector('path')!).fill];
    };
    const light = await colors({ theme: 'light' });
    expect(light[0]).toBe('rgb(255, 255, 255)');
    expect(light[2]).toBe(light[1]);
    expect(await colors({ theme: 'dark' })).toEqual(light);
    expect(await colors({ theme: 'dark', contrast: 'high' })).toEqual(light);
    if (canForceColors) await withForcedColors(async () => expect(await colors({ theme: 'dark' })).toEqual(light));
  });

  it('kodun çevresinde dört karelik boşluk vardır, alt yazı o boşluğa girmez', async () => {
    const { container, getByText } = await render(<QRCode value={link} label={label} caption="RIVER 27" />, adult);
    const [frame, whole] = [box(container.querySelector('svg')!), box(card(container))];
    const squares = [...container.querySelectorAll('path')].map(box);
    const one = frame.width / Number(container.querySelector('svg')!.getAttribute('viewBox')!.split(' ')[2]);
    expect(Math.min(...squares.map(({ left }) => left)) - whole.left).toBeCloseTo(4 * one, 0);
    expect(whole.right - Math.max(...squares.map(({ right }) => right))).toBeCloseTo(4 * one, 0);
    expect(Math.min(...squares.map(({ top }) => top)) - whole.top).toBeCloseTo(4 * one, 0);
    expect(box(getByText('RIVER 27').element()).top - Math.max(...squares.map(({ bottom }) => bottom))).toBeGreaterThanOrEqual(4 * one - 1);
  });

  it('boylar büyür, dar kapta kod kabına sığar ve kare kalır', async () => {
    const width = async (size: (typeof qrCodeSizes)[number], inlineSize: number) => {
      const { container } = await render(
        <div style={{ display: 'flex', inlineSize }}>
          <QRCode value={link} label={label} size={size} caption="RIVER 27" />
          <p style={{ inlineSize: 600 }}>Open the camera and point it at the code.</p>
        </div>,
        adult,
      );
      const { width, height } = box(container.querySelector('svg')!);
      expect(height).toBeCloseTo(width, 0);
      return width;
    };
    const [sm, md, lg] = [await width('sm', 390), await width('md', 390), await width('lg', 390)];
    expect([sm < md, md < lg]).toEqual([true, true]);
    expect(await width('lg', 160)).toBe(160);
  });

  it('kısa kod 320 px telefonun kartında da tek satırda kalır', async () => {
    const { container } = await render(
      <div style={{ width: 224 }}>
        <QRCode size="lg" value="https://example.com/join/4B" label="Scan to join Class 4B" caption="RIVER 27" />
      </div>,
    );
    expect(container.querySelector('.ds-qrcode__caption .ds-whole')!.getClientRects()).toHaveLength(1);
  });

  it('uzun alt yazı kartın içinde kalır', async () => {
    const { container } = await render(<QRCode value={link} label={label} size="sm" caption="example.com/join/RIVERBANK-27" />, adult);
    await document.fonts.ready;
    expect(card(container).scrollWidth).toBeLessThanOrEqual(card(container).clientWidth);
  });

  it('kod gelmeden yeri ayrılır: kare aynı boydadır, okunacak resim yoktur', async () => {
    const { container, getByRole, update } = await render(<QRCode value="" label={label} />, adult);
    expect(getByRole('img').elements()).toHaveLength(0);
    const empty = box(card(container));
    expect(empty.height).toBeCloseTo(empty.width, 0);
    await expectNoAxeProblems(container);
    await update(<QRCode value={link} label={label} />);
    const full = box(card(container));
    expect([full.width, full.height].map(Math.round)).toEqual([empty.width, empty.height].map(Math.round));
  });

  it.each(['en', 'tr'] as const)('%s: sığmayan bağlantıda yanlış kod çizilmez, ne yapılacağı yazar', async (locale) => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const { container, getByRole, getByText } = await render(<QRCode value={'a'.repeat(700)} label={label} size="sm" caption="RIVER 27" />, { ...adult, locale });
    expect(getByRole('img').elements()).toHaveLength(0);
    if (locale === 'en') await expect.element(getByText(enMessages.QRCode.tooLong)).toBeVisible();
    await expect.element(getByText('RIVER 27')).toBeVisible();
    expect(card(container).scrollWidth).toBeLessThanOrEqual(card(container).clientWidth);
    expect(warn).toHaveBeenCalledTimes(1);
    warn.mockRestore();
    await expectNoAxeProblems(container);
  });

  it('büyük yazıda sığmama cümlesinin kelimeleri bölünmez, kare gerekirse uzar', async () => {
    const root = document.documentElement;
    root.style.fontSize = '200%';
    const { container } = await render(<QRCode value={'a'.repeat(700)} label={label} size="sm" />, { ...adult, locale: 'tr' });
    await document.fonts.ready;
    const text = container.querySelector('.ds-qrcode__place .ds-whole')!.firstChild!;
    const range = document.createRange();
    for (const { index, 0: word } of text.textContent!.matchAll(/\S+/g)) {
      range.setStart(text, index);
      range.setEnd(text, index + word.length);
      expect([word, new Set([...range.getClientRects()].map(({ top }) => Math.round(top))).size]).toEqual([word, 1]);
    }
    expect(card(container).scrollWidth).toBeLessThanOrEqual(card(container).clientWidth);
    root.style.fontSize = '';
  });

  it('sunucuda da çizilir: sayfa betik yüklenmeden okutulur', () => {
    const html = renderToString(
      <AppProvider audience="adult">
        <QRCode value={link} label={label} />
      </AppProvider>,
    );
    expect(html).toContain(`aria-label="${label}"`);
    expect(html.match(/<path/g)).toHaveLength(2);
  });
});
