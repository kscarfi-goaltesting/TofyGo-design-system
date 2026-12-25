import { use, useMemo } from 'react';
import { LocaleProvider, localeTag, MessagesProvider, useLocale, type AppProviderProps as CoreAppProviderProps } from '@ds/core';
import { cx } from '../internal/cx.ts';
import type { WebProps } from '../internal/web-props.ts';
import { fallback, AppContext, type AppContextValue } from './context.ts';

export interface AppProviderProps extends CoreAppProviderProps, WebProps<HTMLDivElement> {}

export function AppProvider({ children, theme, audience, contrast, motion, locale, messages, onSound, onHaptic, createAudio, createSpeech, className, id, ref }: AppProviderProps) {
  const parent = use(AppContext);
  const base = parent ?? fallback;
  const inherited = useLocale();
  const value = useMemo<AppContextValue>(
    () => ({
      theme: theme ?? (parent ? base.theme : 'auto'),
      contrast: contrast ?? (parent ? base.contrast : 'auto'),
      audience: audience ?? base.audience,
      motion: motion ?? base.motion,
      onSound: onSound ?? base.onSound,
      onHaptic: onHaptic ?? base.onHaptic,
      createAudio: createAudio ?? base.createAudio,
      createSpeech: createSpeech ?? base.createSpeech,
    }),
    [parent, base, theme, contrast, audience, motion, onSound, onHaptic, createAudio, createSpeech],
  );
  // İçteki sağlayıcı yalnızca değiştirdiğini yazar; gerisi en yakın üst kapsamdan miras kalır.
  const own = parent ? { theme, contrast, audience, motion } : value;
  const inside = messages ? <MessagesProvider messages={messages}>{children}</MessagesProvider> : children;
  return (
    <AppContext value={value}>
      <div
        ref={ref}
        id={id}
        className={cx('ds-scope', !parent && 'ds-root', className)}
        // Kökte her zaman yazılır: dil verilmese de hazır metinler bir dildedir, okuyucu onları sayfanın diliyle okumasın.
        lang={locale ? localeTag[locale] : parent ? undefined : inherited.tag}
        data-theme={own.theme}
        data-contrast={own.contrast}
        data-audience={own.audience}
        data-motion={own.motion === 'reduce' ? 'reduce' : undefined}
      >
        {locale ? <LocaleProvider locale={locale}>{inside}</LocaleProvider> : inside}
      </div>
    </AppContext>
  );
}
