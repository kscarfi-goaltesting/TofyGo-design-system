import { use, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { LocaleProvider, MessagesProvider, type TofyProviderProps as CoreTofyProviderProps } from '@tofygo/core';
import { ContainerProvider } from '../internal/container.tsx';
import type { NativeProps } from '../internal/native-props.ts';
import { InterruptArea } from '../internal/interrupt.tsx';
import { fallback, ReducedMotionContext, resolveTokens, TofyContext, TokensContext, type TofyContextValue } from './context.ts';
import { useDevice } from './device.ts';

export interface TofyProviderProps extends CoreTofyProviderProps, NativeProps {}

export function TofyProvider({ children, theme, audience, contrast, motion, locale, messages, onSound, onHaptic, createAudio, createVideo, createSpeech, style, ref }: TofyProviderProps) {
  const parent = use(TofyContext);
  const base = parent ?? fallback;
  const device = useDevice();
  const value = useMemo<TofyContextValue>(
    () => ({
      theme: theme ?? (parent ? base.theme : 'auto'),
      contrast: contrast ?? (parent ? base.contrast : 'auto'),
      audience: audience ?? base.audience,
      motion: motion ?? base.motion,
      onSound: onSound ?? base.onSound,
      onHaptic: onHaptic ?? base.onHaptic,
      createAudio: createAudio ?? base.createAudio,
      createVideo: createVideo ?? base.createVideo,
      createSpeech: createSpeech ?? base.createSpeech,
    }),
    [parent, base, theme, contrast, audience, motion, onSound, onHaptic, createAudio, createVideo, createSpeech],
  );
  const still = value.motion === 'reduce' || device.reducedMotion;
  const tokens = resolveTokens(value, device, still);
  const inside = messages ? <MessagesProvider messages={messages}>{children}</MessagesProvider> : children;
  const content = (
    <TofyContext value={value}>
      <ReducedMotionContext value={still}>
        <TokensContext value={tokens}>{locale ? <LocaleProvider locale={locale}>{inside}</LocaleProvider> : inside}</TokensContext>
      </ReducedMotionContext>
    </TofyContext>
  );
  // İçteki sağlayıcı düzeni değiştirmez; yalnızca kökteki sağlayıcı ekranı kaplar ve genişliği ölçer.
  if (parent)
    return style ? (
      <View ref={ref} style={style}>
        {content}
      </View>
    ) : (
      content
    );
  return (
    <InterruptArea>
      <ContainerProvider ref={ref} style={[styles.root, { backgroundColor: tokens.surface.canvas }, style]}>
        {content}
      </ContainerProvider>
    </InterruptArea>
  );
}

const styles = StyleSheet.create({ root: { flex: 1 } });
