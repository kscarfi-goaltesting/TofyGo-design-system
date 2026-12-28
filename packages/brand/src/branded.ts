import type { Brand } from './types.ts';

/**
 * Depodaki tarafsız ad → yayımlanan paketteki ad: `@ds/react` → `@acme/react`, `--ds-space-md` → `--ac-space-md`,
 * lint kuralı `ds/known-token` → `acme/known-token`. Paketleyici bütün dosyalara, belge gösterdiği koda uygular.
 * Önekin kendisi de çevrilir: `[class^='ds-']` → `[class^='ac-']`, `ds-${name}` → `ac-${name}`.
 */
export const brandedWith =
  ({ prefix, scope }: Pick<Brand, 'prefix' | 'scope'>) =>
  (text: string): string =>
    text
      .replace(/@ds(?=\\?\/)/g, scope)
      .replace(/--ds-|(?<![\w-])ds-(?=[a-z'"`\]]|\$\{)/g, (found) => found.replace('ds', prefix))
      .replace(/(?<![\w@/.\\-])ds\/(?=[a-z]+-[a-z]|recommended\b|system\b)/g, `${scope.slice(1)}/`);

/** Ters yönü: markanın adıyla yazılmış metin depodaki ada döner. */
export const neutralWith =
  ({ prefix, scope }: Pick<Brand, 'prefix' | 'scope'>) =>
  (text: string): string =>
    text
      .replaceAll(`${scope}/`, '@ds/')
      .replace(new RegExp(`--${prefix}-|(?<![\\w-])${prefix}-(?=[a-z'"\`\\]]|\\$\\{)`, 'g'), (found) => found.replace(prefix, 'ds'))
      .replace(new RegExp(`(?<![\\w@/.-])${scope.slice(1)}/(?=[a-z]+-[a-z]|recommended\\b|system\\b)`, 'g'), 'ds/');
