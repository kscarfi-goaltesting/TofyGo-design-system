import { use, useCallback, useEffect, useMemo } from 'react';
import { ClipboardContext, LocaleProvider, localeTag, MessagesProvider, PlayerContext, StillContext, useLocale, type AppProviderProps as CoreAppProviderProps } from '@ds/core';
import { cx } from '../internal/cx.ts';
import { devicePrefersLess } from '../internal/reduced-motion.ts';
import { useSteadyColors } from '../internal/steady-colors.ts';
import type { WebProps } from '../internal/web-props.ts';
import { fallback, AppContext, type AppContextValue } from './context.ts';

export interface AppProviderProps extends CoreAppProviderProps, WebProps<HTMLDivElement> {}

export function AppProvider({ children, theme, audience, contrast, motion, locale, messages, player, createAudio, createSpeech, clipboard, className, id, ref }: AppProviderProps) {
  const parent = use(AppContext);
  const base = parent ?? fallback;
  const inherited = useLocale();
  const value = useMemo<AppContextValue>(
    () => ({
      theme: theme ?? (parent ? base.theme : 'auto'),
      contrast: contrast ?? (parent ? base.contrast : 'auto'),
      audience: audience ?? base.audience,
      motion: motion ?? base.motion,
      createAudio: createAudio ?? base.createAudio,
      createSpeech: createSpeech ?? base.createSpeech,
    }),
    [parent, base, theme, contrast, audience, motion, createAudio, createSpeech],
  );
  useSteadyColors(`${value.theme} ${value.contrast} ${value.audience}`, !parent);
  // İçteki sağlayıcı yalnızca değiştirdiğini yazar; gerisi en yakın üst kapsamdan miras kalır.
  const own = parent ? { theme, contrast, audience, motion } : value;
  const isStill = useCallback(() => value.motion === 'reduce' || devicePrefersLess(), [value.motion]);
  // Oynatıcı değişince eskisi susar: iki ses üst üste binmez.
  useEffect(() => () => player?.stop?.(), [player]);
  const played = player ? <PlayerContext value={player}>{children}</PlayerContext> : children;
  const copied = clipboard ? <ClipboardContext value={clipboard}>{played}</ClipboardContext> : played;
  const worded = messages ? <MessagesProvider messages={messages}>{copied}</MessagesProvider> : copied;
  const inside = <StillContext value={isStill}>{worded}</StillContext>;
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
