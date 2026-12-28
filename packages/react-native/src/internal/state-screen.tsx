import type { ReactNode, Ref } from 'react';
import { StyleSheet, View, type HostInstance, type StyleProp, type ViewStyle } from 'react-native';
import type { SurfaceEmblem, SurfaceTone } from '@ds/core';
import type { Tokens } from '@ds/tokens/native';
import { Surface } from '../Surface/Surface.tsx';
import { TokensContext, useTokens } from '../AppProvider/context.ts';
import { RowContext, useAtLeast, useShort } from './container.tsx';
import { fromTokens } from './styles.ts';

export interface StateScreenProps {
  tone: SurfaceTone;
  emblem?: SurfaceEmblem | undefined;
  /** Çizim: karakter, damga ya da ikonun yeri. Yatay telefonda cümlenin yanına geçer. */
  art?: ReactNode;
  /** Cümle ve yanındaki küçük parçalar. */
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
export function StateScreen({ tone, emblem, testID, style, ref, ...body }: StateScreenProps) {
  return (
    <Surface ref={ref} testID={testID} tone={tone} emblem={emblem} fill style={style}>
      <Body {...body} />
    </Surface>
  );
}

/** Yan yana duran karakter ekranın boyunu daha çok kullanır. */
const beside = fromTokens((t: Tokens): Tokens => ({ ...t, characterStage: { ...t.characterStage, tallest: { narrow: t.stateScreen.tallestShort, wide: t.stateScreen.tallestShort } } }));

/** Kırılım yüzeyin genişliğine bakar, bu yüzden yüzeyin içindedir. */
function Body({ art, children, action, width = 'narrow' }: Pick<StateScreenProps, 'art' | 'children' | 'action' | 'width'>) {
  const t = useTokens();
  const wide = useAtLeast('md');
  const short = useShort();
  const token = t.stateScreen;
  // Dar kapta buton altta, başparmağın yanındadır; çizim ve cümle üstte kalan yerin ortasında durur. Geniş kapta buton yazının hemen altındadır.
  const low = !wide && !short;
  const most = { maxWidth: t.size.content[width] };
  return (
    <View style={[styles.body, short ? [styles.beside, { gap: token.gapShort }] : { gap: token.gap, minHeight: token.minHeight }]}>
      <View style={[styles.above, { display: low ? 'flex' : 'none', marginBottom: -token.gap }]} />
      <RowContext value="aligned">
        {art && (
          <View style={[styles.art, !short && [styles.wide, most]]}>
            <TokensContext value={short ? beside(t) : t}>{art}</TokensContext>
          </View>
        )}
        <View style={[styles.side, { gap: short ? token.actionGapShort : token.actionGap }, short ? { flexBasis: t.size.content.narrow } : styles.wide, low && styles.grow]}>
          <View style={[styles.main, most, { gap: token.gap }]}>{children}</View>
          {action && <View style={[styles.action, { maxWidth: token.actionWidth }]}>{action}</View>}
        </View>
      </RowContext>
    </View>
  );
}

const styles = StyleSheet.create({
  body: { flexGrow: 1, alignItems: 'center', justifyContent: 'center' },
  beside: { flexDirection: 'row-reverse' },
  above: { flexGrow: 1 },
  grow: { flexGrow: 1 },
  wide: { width: '100%' },
  art: { alignItems: 'center', flexShrink: 0 },
  side: { flexShrink: 1, alignItems: 'center' },
  main: { width: '100%', alignItems: 'center' },
  // Boş yer cümle ile buton arasında toplanır.
  action: { width: '100%', alignItems: 'center', marginTop: 'auto' },
});
