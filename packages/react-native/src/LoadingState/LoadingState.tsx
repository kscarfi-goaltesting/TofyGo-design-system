import { useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { hasCharacter } from '@ds/brand';
import { LoadingStateTexts, useLoadingDelay, useMessages, type LoadingStateProps as CoreLoadingStateProps, type LoadingStateSize } from '@ds/core';
import type { Tokens } from '@ds/tokens/native';
import { Heading } from '../Heading/Heading.tsx';
import { Spinner } from '../Spinner/Spinner.tsx';
import { Text } from '../Text/Text.tsx';
import { CharacterStage } from '../CharacterStage/CharacterStage.tsx';
import { TokensContext, useApp, useTokens } from '../AppProvider/context.ts';
import { useAnnounce } from '../internal/announce.ts';
import { RowContext, useRowItem } from '../internal/container.tsx';
import { animate, fade, transition } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { StateScreen } from '../internal/state-screen.tsx';
import { fromTokens } from '../internal/styles.ts';

export interface LoadingStateProps extends CoreLoadingStateProps, NativeProps {}

/** Tam ekranda parçalar Spinner'ın en büyük boyundan geniştir. */
const bigEmblems = fromTokens((t: Tokens): Tokens => ({ ...t, spinner: { ...t.spinner, size: { ...t.spinner.size, lg: t.loadingState.size } } }));

export function LoadingState({ title, longMessage, action, size = 'lg', phase: fixed, testID, style, ref }: LoadingStateProps) {
  const messages = useMessages(LoadingStateTexts);
  const t = useTokens();
  const { audience } = useApp();
  const rowItem = useRowItem();
  const counted = useLoadingDelay(fixed === undefined);
  const phase = fixed ?? counted;
  const name = title ?? messages.title;
  const help = longMessage ?? messages.long;
  const long = phase === 'long';
  const shown = long || phase === 'loading';
  useAnnounce(long ? help : shown ? name : undefined, useRef(true));

  // Yardımın yeri baştan ayrılır: sekizinci saniyede parçalar yerinden oynamaz.
  const more = (
    <Animated.View
      style={[styles.center, { gap: t.loadingState.gap, opacity: long ? 1 : 0, pointerEvents: long ? 'auto' : 'none' }, transition(t.motion.fade, 'opacity')]}
      aria-hidden={!long}
      importantForAccessibility={long ? 'auto' : 'no-hide-descendants'}
    >
      <Text align="center">{help}</Text>
      <RowContext value="aligned">{action}</RowContext>
    </Animated.View>
  );
  const emblems = (
    <>
      {/* Çocuk ekranında valizi karakter hazırlar. Poz durur; tek hareket parçalarındır. */}
      {hasCharacter && size === 'lg' && audience === 'child' && <CharacterStage pose="suitcase" size="xl" alt="" />}
      <LargeSpinner size={size} />
      <Heading level={2} size={size === 'lg' ? 'title' : 'card'} align="center">
        {name}
      </Heading>
    </>
  );
  return (
    <Animated.View ref={ref} testID={testID} style={[size === 'lg' && styles.fill, rowItem, style, shown && animate([fade, t.motion.fade])]}>
      {shown &&
        (size === 'lg' ? (
          <StateScreen tone="calm" action={more}>
            {emblems}
          </StateScreen>
        ) : (
          <View style={[styles.center, { gap: t.loadingState.gap, paddingVertical: t.loadingState.padding }]}>
            {emblems}
            {more}
          </View>
        ))}
    </Animated.View>
  );
}

/** Boy, yüzeyin kendi renklerini bozmasın diye yüzeyin içinde değişir. */
function LargeSpinner({ size }: { size: LoadingStateSize }) {
  const t = useTokens();
  return (
    <TokensContext value={bigEmblems(t)}>
      <Spinner size={size} delayed={false} label="" />
    </TokensContext>
  );
}

const styles = StyleSheet.create({
  fill: { flexGrow: 1 },
  center: { alignItems: 'center', maxWidth: '100%' },
});
