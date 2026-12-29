import { useRef } from 'react';
import { Image, StyleSheet } from 'react-native';
import Animated from 'react-native-reanimated';
import { wordSources } from '@ds/art/native';
import { hasCharacter } from '@ds/brand';
import { OfflineStateTexts, useMessages, type OfflineStateProps as CoreOfflineStateProps } from '@ds/core';
import { RetryIcon, WifiOffIcon } from '@ds/icons';
import { Button } from '../Button/Button.tsx';
import { EmptyState } from '../EmptyState/EmptyState.tsx';
import { Heading } from '../Heading/Heading.tsx';
import { Text } from '../Text/Text.tsx';
import { useApp, useTokens } from '../AppProvider/context.ts';
import { useAnnounce } from '../internal/announce.ts';
import { useAtLeast } from '../internal/container.tsx';
import { EmptyArt } from '../internal/empty-art.tsx';
import { useMoves } from '../internal/moving.tsx';
import type { NativeProps } from '../internal/native-props.ts';
import { StateScreen } from '../internal/state-screen.tsx';

export interface OfflineStateProps extends CoreOfflineStateProps, NativeProps {}

export function OfflineState({ reason = 'offline', title, description, icon = reason === 'offline' ? WifiOffIcon : RetryIcon, onRetry, retrying = false, size = 'md', testID, style, ref }: OfflineStateProps) {
  const messages = useMessages(OfflineStateTexts);
  const t = useTokens();
  const { audience } = useApp();
  // Çizim ve cümle birlikte gelir, `EmptyState` gibi.
  const { arriving } = useMoves('rise');
  const isChild = audience === 'child';
  const isOffline = reason === 'offline';
  const name = title ?? (isOffline ? messages.title : messages.notLoaded);
  // Damgası olan çocuktur: hazır açıklama yetişkine yazılmaz.
  const about = description ?? (isChild && !isOffline ? messages.safe : undefined);
  const full = size === 'full';
  // Mola çizimi olmayan markada yerinde ikon durur.
  const rest = isChild && !isOffline && (wordSources as Partial<typeof wordSources>).bench;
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
        tone={isChild ? (isOffline ? 'notice' : 'record') : 'page'}
        art={
          <Animated.View style={[styles.part, arriving]}>
            {rest ? <Rest source={rest} /> : <EmptyArt size="lg" icon={icon} character={hasCharacter && isChild && isOffline ? 'offline' : undefined} />}
          </Animated.View>
        }
        action={retry}
      >
        <Animated.View style={[styles.part, { gap: t.stateScreen.textGap }, arriving]}>
          <Heading level={2} size="title" align="center">
            {name}
          </Heading>
          {about !== undefined && <Text align="center">{about}</Text>}
        </Animated.View>
      </StateScreen>
    );
  return <EmptyState {...root} icon={icon} title={name} description={about} action={retry} />;
}

/** Ayrı parçadır: boyunu ekranın kendisi değil, içinde durduğu yüzey belirler. */
function Rest({ source }: { source: unknown }) {
  const { width, ratio } = useTokens().offlineState.drawing;
  const [wide, tall] = [useAtLeast('md'), useAtLeast('md', 'height')];
  const across = width[wide && tall ? 'wide' : 'narrow'];
  return <Image source={source as never} style={[styles.rest, { width: across, height: across / ratio }]} resizeMode="contain" accessible={false} />;
}

const styles = StyleSheet.create({
  part: { alignItems: 'center', maxWidth: '100%' },
  rest: { maxWidth: '100%' },
});
