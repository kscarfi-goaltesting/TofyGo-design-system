import type { Preview } from '@storybook/react-vite';

type Types = NonNullable<Preview['globalTypes']>;
export const choice = (title: string, icon: string, items: Readonly<Record<string, string>>): Types[string] => ({
  description: title,
  toolbar: { title, icon: icon as never, items: Object.entries(items).map(([value, label]) => ({ value, title: label })), dynamicTitle: true },
});

/** İki Storybook'un ortak ayarları. Adları aynıdır: web sayfası native örneği bu değerlerle açar. Sözler kısadır: on ayar dizüstü ekrana sığar. */
export const shared = {
  brand: choice('Marka', 'paintbrush', Object.fromEntries(__BRANDS__.map(({ id, name }) => [id, name]))),
  theme: choice('Tema', 'circlehollow', { light: 'Açık', dark: 'Koyu' }),
  audience: choice('Kitle', 'user', { child: 'Çocuk', adult: 'Yetişkin' }),
  contrast: choice('Kontrast', 'contrast', { normal: 'Normal', high: 'Yüksek' }),
  motion: choice('Hareket', 'play', { auto: 'Hareketli', reduce: 'Az hareket' }),
  text: choice('Yazı boyu', 'zoom', { 100: '%100', 125: '%125', 150: '%150', 200: '%200' }),
  locale: choice('Dil', 'globe', { en: 'English', tr: 'Türkçe' }),
  sound: choice('Ses ve titreşim', 'speaker', { off: 'Sessiz', on: 'Sesli' }),
};
/** Kullanıcının yazı boyu. Sayfanın kökündedir: web `rem` ile, native önizleme `react-native.tsx` ile okur. */
export function applyText(text: string | undefined): void {
  document.documentElement.style.fontSize = text && text !== '100' ? `${text}%` : '';
}
export const sharedValues = { brand: __BRAND__, theme: 'light', audience: 'child', contrast: 'normal', motion: 'auto', text: '100', locale: 'en', sound: 'off', nested: 'none' };
