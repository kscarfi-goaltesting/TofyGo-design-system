import { addons, types } from 'storybook/manager-api';
import { create } from 'storybook/theming/create';
import type { Shell } from './dress.ts';
import { BookLink } from './manager-kitap.tsx';
import { dressShell } from './shell.ts';

const shell = (window as unknown as { __DS_SHELL__: Shell }).__DS_SHELL__;

/** Çerçeve seçilen temayla birlikte koyulaşır. Ağaçtaki ikonlar tek renktir; türü biçimi söyler: klasör, bileşen, belge, örnek. */
function wear(theme: string | undefined) {
  const look = shell[theme === 'dark' ? 'dark' : 'light'];
  document.documentElement.style.setProperty('--doc-tree-icon', look.icon);
  addons.setConfig({ theme: create(look.theme) });
}

addons.setConfig({
  sidebar: { showRoots: true },
  panelPosition: 'bottom',
  // Zemini marka, renk görüşünü çubuğun kendi ayarı verir. Aynı işi yapan iki araç gizlenince bütün ayarlar dizüstü ekrana sığar.
  toolbar: { 'storybook/background': { hidden: true }, 'storybook/a11y/panel': { hidden: true } },
});
// Tema adreste yazılıysa çerçeve ilk karede de onunla çizilir.
wear(new URLSearchParams(location.search).get('globals')?.match(/(?:^|;)theme:(\w+)/)?.[1]);
addons.register('ds-docs/tema', (api) => {
  api.on('globalsUpdated', ({ globals }: { globals: { theme?: string } }) => wear(globals.theme));
});
addons.register('ds-docs/kabuk', (api) => dressShell(api, shell));
addons.register('ds-docs/kitap', () => addons.add('ds-docs/kitap', { type: types.TOOL, title: 'Kitap', render: BookLink }));
