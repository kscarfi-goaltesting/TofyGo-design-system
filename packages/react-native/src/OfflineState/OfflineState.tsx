import { useRef } from 'react';
import { StyleSheet } from 'react-native';
import Animated from 'react-native-reanimated';
import { hasCharacter } from '@ds/brand';
import { OfflineStateTexts, useMessages, type OfflineStateProps as CoreOfflineStateProps } from '@ds/core';
import { WifiOffIcon } from '@ds/icons';
import { Button } from '../Button/Button.tsx';
import { EmptyState } from '../EmptyState/EmptyState.tsx';
import { Heading } from '../Heading/Heading.tsx';
import { Text } from '../Text/Text.tsx';
import { useApp, useTokens } from '../AppProvider/context.ts';
import { useAnnounce } from '../internal/announce.ts';
import { EmptyArt } from '../internal/empty-art.tsx';
import { useMoves } from '../internal/moving.tsx';
import type { NativeProps } from '../internal/native-props.ts';
import { StateScreen } from '../internal/state-screen.tsx';

export interface OfflineStateProps extends CoreOfflineStateProps, NativeProps {}

export function OfflineState({ title, description, icon = WifiOffIcon, onRetry, retrying = false, size = 'md', testID, style, ref }: OfflineStateProps) {
  const messages = useMessages(OfflineStateTexts);
  const t = useTokens();
  const { audience } = useApp();
  // Çizim ve cümle birlikte gelir, `EmptyState` gibi.
  const { arriving } = useMoves('rise');
  const name = title ?? messages.title;
  const full = size === 'full';
  // Ekran yerinde değişir: okuyucu bağlantının gittiğini hemen, deneme sonuçsuz bitince de yeniden duyar.
  useAnnounce(retrying ? messages.retrying : name, useRef(true));
  const retry = (
    // Kartın içinde beklerken okunan uzun yazı da tek satırda kalsın diye buton bir boy küçüktür.
    <Button onPress={onRetry} loading={retrying} loadingLabel={messages.retrying} accessibilityLabel={retrying ? messages.retrying : messages.retry} fullWidth={full} size={full ? undefined : 'md'}>
      {messages.retry}
    </Button>
  );
  const root = { ref, testID, style };
  if (full)
    return (
      <StateScreen
        {...root}
        tone={audience === 'child' ? 'notice' : 'page'}
        emblem="top-right"
        art={
          <Animated.View style={[styles.part, arriving]}>
            <EmptyArt size="lg" icon={icon} character={hasCharacter && audience === 'child' ? 'offline' : undefined} />
          </Animated.View>
        }
        action={retry}
      >
        <Animated.View style={[styles.part, { gap: t.stateScreen.textGap }, arriving]}>
          <Heading level={2} size="title" align="center">
            {name}
          </Heading>
          {description !== undefined && <Text align="center">{description}</Text>}
        </Animated.View>
      </StateScreen>
    );
  return <EmptyState {...root} icon={icon} title={name} description={description} action={retry} />;
}

const styles = StyleSheet.create({
  part: { alignItems: 'center', maxWidth: '100%' },
});
