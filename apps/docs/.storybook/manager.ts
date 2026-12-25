import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming/create';
import { brand } from '@ds/brand';
import { getTokens } from '@ds/tokens/native';
import { dressShell } from './shell.ts';

/** Storybook'un kendi arayüzü de markanın renk, yazı ve köşeleriyle çizilir. Değerler token'dan okunur. */
function themeFor(theme: 'light' | 'dark') {
  const t = getTokens({ theme, audience: 'adult' });
  return create({
    base: theme,
    brandTitle: `${brand.name} Design System`,
    brandUrl: './',
    brandImage: `./marka/${theme === 'dark' ? 'on-dark' : 'primary'}.svg`,
    brandTarget: '_self',
    fontBase: '"Atkinson Hyperlegible Next", sans-serif',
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
  });
}

/** Ağaçtaki ikonlar tek renktir. Türü biçimi söyler: klasör, bileşen, belge, örnek. */
const paint = (theme: 'light' | 'dark') => document.documentElement.style.setProperty('--doc-tree-icon', getTokens({ theme, audience: 'adult' }).icon.primary);

paint('light');
addons.setConfig({
  theme: themeFor('light'),
  sidebar: { showRoots: true },
  panelPosition: 'bottom',
  // Zemini marka, renk görüşünü çubuğun kendi ayarı verir. Aynı işi yapan iki araç gizlenince bütün ayarlar dizüstü ekrana sığar.
  toolbar: { 'storybook/background': { hidden: true }, 'storybook/a11y/panel': { hidden: true } },
});

/** Araç çubuğunda koyu tema seçilince çerçeve de koyulaşır. */
addons.register('ds-docs/theme', (api) => {
  api.on('globalsUpdated', ({ globals }: { globals: { theme?: string } }) => {
    const theme = globals.theme === 'dark' ? 'dark' : 'light';
    addons.setConfig({ theme: themeFor(theme) });
    paint(theme);
  });
});

addons.register('ds-docs/kabuk', dressShell);
