import type { ReactNode, Ref } from 'react';
import { StyleSheet, View, type HostInstance, type StyleProp, type ViewStyle } from 'react-native';
import type { SurfacePaw, SurfaceTone } from '@tofygo/core';
import { Surface } from '../Surface/Surface.tsx';
import { useTokens } from '../TofyProvider/context.ts';
import { RowContext, useAtLeast } from './container.tsx';

export interface StateScreenProps {
  tone: SurfaceTone;
  paw?: SurfacePaw | undefined;
  /** Çizim ve cümle. */
  children: ReactNode;
  /** Alttaki tek iş. */
  action?: ReactNode;
  testID?: string | undefined;
  style?: StyleProp<ViewStyle>;
  ref?: Ref<HostInstance> | undefined;
}

/** Tam ekran durumların ortak düzeni: tek renkli yüzey, ortada çizim ve cümle, altta tek buton. */
export function StateScreen({ tone, paw, children, action, testID, style, ref }: StateScreenProps) {
  return (
    <Surface ref={ref} testID={testID} tone={tone} paw={paw} fill style={style}>
      <Body action={action}>{children}</Body>
    </Surface>
  );
}

/** Kırılım yüzeyin genişliğine bakar, bu yüzden yüzeyin içindedir. */
function Body({ children, action }: Pick<StateScreenProps, 'children' | 'action'>) {
  const t = useTokens();
  // Dar kapta buton altta, başparmağın yanında durur. Geniş kapta yazının hemen altındadır.
  const wide = useAtLeast('md');
  const token = t.stateScreen;
  return (
    <View style={[styles.body, { gap: token.actionGap, minHeight: token.minHeight }]}>
      <RowContext value="aligned">
        <View style={[styles.main, !wide && styles.grow, { gap: token.gap, maxWidth: t.size.content.narrow }]}>{children}</View>
        {action && <View style={[styles.action, { maxWidth: token.actionWidth }]}>{action}</View>}
      </RowContext>
    </View>
  );
}

const styles = StyleSheet.create({
  body: { flexGrow: 1, alignItems: 'center', justifyContent: 'center' },
  main: { width: '100%', alignItems: 'center', justifyContent: 'center' },
  grow: { flexGrow: 1 },
  action: { width: '100%', alignItems: 'center' },
});
