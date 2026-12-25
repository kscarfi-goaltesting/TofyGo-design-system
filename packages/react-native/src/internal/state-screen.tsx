import type { ReactNode, Ref } from 'react';
import { StyleSheet, View, type HostInstance, type StyleProp, type ViewStyle } from 'react-native';
import type { SurfaceEmblem, SurfaceTone } from '@ds/core';
import { Surface } from '../Surface/Surface.tsx';
import { useTokens } from '../AppProvider/context.ts';
import { RowContext, useAtLeast } from './container.tsx';

export interface StateScreenProps {
  tone: SurfaceTone;
  emblem?: SurfaceEmblem | undefined;
  /** Çizim ve cümle. */
  children: ReactNode;
  /** Alttaki tek iş. */
  action?: ReactNode;
  /** Çizim ve cümlenin en geniş hâli. Tek satırlık büyük başlığa `default` yer açar. */
  width?: 'narrow' | 'default' | undefined;
  testID?: string | undefined;
  style?: StyleProp<ViewStyle>;
  ref?: Ref<HostInstance> | undefined;
}

/** Tam ekran durumların ortak düzeni: tek renkli yüzey, ortada çizim ve cümle, altta tek buton. */
export function StateScreen({ tone, emblem, children, action, width, testID, style, ref }: StateScreenProps) {
  return (
    <Surface ref={ref} testID={testID} tone={tone} emblem={emblem} fill style={style}>
      <Body action={action} width={width}>{children}</Body>
    </Surface>
  );
}

/** Kırılım yüzeyin genişliğine bakar, bu yüzden yüzeyin içindedir. */
function Body({ children, action, width = 'narrow' }: Pick<StateScreenProps, 'children' | 'action' | 'width'>) {
  const t = useTokens();
  // Dar kapta buton altta, başparmağın yanında durur. Geniş kapta yazının hemen altındadır.
  const wide = useAtLeast('md');
  const token = t.stateScreen;
  return (
    <View style={[styles.body, { gap: token.actionGap, minHeight: token.minHeight }]}>
      <RowContext value="aligned">
        <View style={[styles.main, !wide && styles.grow, { gap: token.gap, maxWidth: t.size.content[width] }]}>{children}</View>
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
