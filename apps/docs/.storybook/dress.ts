import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import type { ThemeVarsPartial } from 'storybook/theming/create';
import type * as Tokens from '@ds/tokens/native';
import { readBrand } from '../../../packages/brand/build/read.ts';
import { outputOf } from '../../../packages/brand/build/write.ts';
import { turkishWords } from '../../../scripts/lib/ai-catalog.ts';
import { components } from '../../../scripts/lib/components.ts';

/** Storybook'un kendi arayüzünün giysisi. Derlemede markanın token'larından okunur, sayfaya veri olarak yazılır: hangi markayla derlenirse onun olur. */
export interface Shell {
  name: string;
  light: Look;
  dark: Look;
  /** Bileşenlerin Türkçe arama sözleri. Kitabın araması da aynı listeyi okur. */
  words: [id: string, name: string, words: string][];
}
interface Look {
  /** Ağaçtaki ikonların tek rengi. */
  icon: string;
  theme: ThemeVarsPartial;
}

function lookOf(theme: 'light' | 'dark', { getTokens }: typeof Tokens, name: string, font: string): Look {
  const t = getTokens({ theme, audience: 'adult' });
  return {
    icon: t.icon.primary,
    theme: {
      base: theme,
      brandTitle: `${name} Design System`,
      brandUrl: './',
      brandImage: `./marka/${theme === 'dark' ? 'on-dark' : 'primary'}.svg`,
      brandTarget: '_self',
      fontBase: font,
      fontCode: 'ui-monospace, "SF Mono", Menlo, Consolas, monospace',
      colorPrimary: t.fill.primary.default,
      colorSecondary: t.fill.primary.default,
      appBg: t.surface.sunken,
      appContentBg: t.surface.canvas,
      appPreviewBg: t.surface.canvas,
      appBorderColor: t.border.divider,
      appBorderRadius: t.radius.inner,
      textColor: t.text.default,
      textMutedColor: t.text.soft,
      textInverseColor: t.surface.canvas,
      barTextColor: t.text.soft,
      barSelectedColor: t.text.link,
      barHoverColor: t.text.link,
      barBg: t.surface.raised,
      inputBg: t.surface.raised,
      inputBorder: t.border.control,
      inputTextColor: t.text.default,
      inputBorderRadius: t.radius.inner,
      buttonBg: t.surface.raised,
      buttonBorder: t.border.divider,
      booleanBg: t.surface.sunken,
      booleanSelectedBg: t.surface.raised,
    },
  };
}

/** Düz yazının ailesi, yedeğiyle: `"Archivo", sans-serif`. Başlık yüzünün düz ağırlığı yoktur. */
const fontOf = (brand: string) => `"${readBrand(brand).fonts.faces.find(({ weight }) => weight === 400)!.family}", sans-serif`;

/** İki Storybook'un da sunduğu dosyalar: kabuğun fontu, logosu ve simgesi, hikâyelerin örnek filmi. */
export const shellFiles = (brand: string) => [
  ...Object.entries({ font: '/fonts', logo: '/marka', 'app-icon': '/simge' }).map(([folder, to]) => ({ from: `${outputOf(brand, 'art')}/assets/${folder}`, to })),
  { from: fileURLToPath(new URL('../src/media/film', import.meta.url)), to: '/' },
];

const favicon = '<link rel="icon" href="./simge/favicon.svg" type="image/svg+xml" />';
/** Örneğin çizildiği sayfa: simgesi ve hangi markayla derlendiği. Denetçiler markayı buradan okur. */
export const previewHead = (brand: string) => `${favicon}<script>document.documentElement.dataset.brand = ${JSON.stringify(brand)};</script>`;

export async function shellHead(brand: string): Promise<string> {
  const tokens = (await import(pathToFileURL(join(outputOf(brand, 'tokens'), 'native.js')).href)) as typeof Tokens;
  const font = fontOf(brand);
  const { name } = readBrand(brand).json;
  const shell: Shell = { name, light: lookOf('light', tokens, name, font), dark: lookOf('dark', tokens, name, font), words: components.map((one) => [one.id, one.name, turkishWords[one.name] ?? '']) };
  return `
    ${favicon}
    <link rel="stylesheet" href="./fonts/fonts.css" />
    <script>window.__DS_SHELL__ = ${JSON.stringify(shell).replaceAll('<', '\\u003c')};</script>
    <style>
      body { font-family: ${font}; }
      .sidebar-header img { max-inline-size: 132px; }
      .sidebar-item, .sidebar-subheading button { font-size: 15px !important; }
      .sidebar-item { border-radius: 10px !important; margin-inline: 8px; }
      .sidebar-container svg[viewBox="0 0 14 14"] { color: var(--doc-tree-icon); }
      [data-selected="true"] > svg[viewBox="0 0 14 14"], [data-selected="true"] svg[viewBox="0 0 14 14"] { color: inherit; }
      .sidebar-subheading { letter-spacing: 0 !important; text-transform: none !important; font-size: 15px !important; }
      [data-ds-offer] { display: grid; gap: 4px; margin-block-start: 8px; }
      [data-ds-offer] > strong { padding-inline: 20px; font-size: 13px; }
      [data-ds-offer] a { padding: 8px 12px; border-radius: 10px; color: inherit; font-size: 15px; font-weight: 700; }
      [data-ds-offer]:has(> strong) { margin-block: 0 8px; }
      [data-ds-offer] > strong ~ a { margin-inline: 8px; }
      [data-ds-offer] a:hover { background: color-mix(in srgb, currentColor 10%, transparent); }
      [data-ds-offer] a:focus-visible { outline: 2px solid var(--doc-tree-icon); outline-offset: -2px; }
    </style>`;
}
