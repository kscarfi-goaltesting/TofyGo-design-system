import { brandIds } from '../../../packages/brand/build/read.ts';
import { defaultBrand } from '../../../scripts/lib/site.ts';

/** Kitabın ve README'nin çizdiği sayfa. Playwright'ın `Page` türü ikisinde de aynıdır. */
type Page = import('playwright').Page;

/** Varsayılan marka baştadır, ardından depodaki öbür markalar. */
export const allBrands = [defaultBrand.id, ...brandIds().filter((id) => id !== defaultBrand.id)];

/**
 * Aynı ekran bütün markalarda, yan yana. Her telefon kendi markasının renginde durur; renk, önizlemenin kendisinden okunur.
 * `site` derlenmiş sitenin adresidir. Görselin eni `width`, telefonların boyu `scale` ile küçülür.
 */
export async function brandsPage(page: Page, site: string, story: string, theme: 'light' | 'dark', { width, height, scale }: { width: number; height: number; scale: number }): Promise<void> {
  const [w, h] = [390, 800];
  await page.setViewportSize({ width, height });
  const source = (id: string) => `${site}${id === defaultBrand.id ? '' : `/marka/${id}`}/storybook/iframe.html?id=${story}&viewMode=story&globals=theme:${theme};motion:reduce;a11y.manual:!true`;
  await page.setContent(`<!doctype html><style>
    body{margin:0;display:grid;grid-template-columns:repeat(${allBrands.length},1fr);width:${width}px;height:${height}px}
    .marka{display:grid;place-items:center;overflow:hidden}
    .telefon{width:${w * scale}px;height:${h * scale}px;overflow:hidden;border:${10 * scale}px solid;border-radius:${46 * scale}px}
    iframe{display:block;width:${w}px;height:${h}px;border:0;transform:scale(${scale});transform-origin:0 0}
  </style>${allBrands.map((id) => `<div class="marka"><div class="telefon"><iframe src="${source(id)}"></iframe></div></div>`).join('')}`);
  for (const [index, frame] of (await page.locator('iframe').all()).entries()) {
    const inside = frame.contentFrame();
    await inside.locator('#storybook-root > *').first().waitFor({ timeout: 30_000 });
    const [ground, edge] = await inside.locator('#storybook-root [data-theme]').first().evaluate((element) => {
      const style = getComputedStyle(element);
      return ['--ds-tone-brand-surface', '--ds-tone-finale-surface'].map((name) => style.getPropertyValue(name));
    });
    await page.locator('.marka').nth(index).evaluate((element, [back, line]) => {
      (element as HTMLElement).style.background = back!;
      (element.firstElementChild as HTMLElement).style.borderColor = line!;
    }, [ground, edge]);
  }
  // Cevap ekranı odağı butona taşır. Görselde klavye halkası görünmez.
  for (const frame of page.frames()) await frame.addStyleTag({ content: '*{outline:none!important}.ds-focus{display:none!important}' }).catch(() => {});
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2500);
}
