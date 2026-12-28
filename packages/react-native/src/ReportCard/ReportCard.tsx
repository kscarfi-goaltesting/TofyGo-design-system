import type { ReactNode } from 'react';
import { StyleSheet, Text as NativeText, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { ReportCardTexts, useFresh, useMessages, type ReportCardProps as CoreReportCardProps } from '@ds/core';
import { ChartIcon } from '@ds/icons';
import { EmptyState } from '../EmptyState/EmptyState.tsx';
import { Heading } from '../Heading/Heading.tsx';
import { Skeleton } from '../Skeleton/Skeleton.tsx';
import { Text } from '../Text/Text.tsx';
import { useTokens } from '../AppProvider/context.ts';
import { ContainerScope, RowContext, useBasisItem, useContainer } from '../internal/container.tsx';
import { InkContext } from '../internal/ink.ts';
import { MovingGroup, Passing, useMoves } from '../internal/moving.tsx';
import type { NativeProps } from '../internal/native-props.ts';

export interface ReportCardProps extends CoreReportCardProps, NativeProps {}

export function ReportCard({ title, summary, children, nextStep, action, loading, emptyText, size = 'md', testID, style, ref }: ReportCardProps) {
  const messages = useMessages(ReportCardTexts);
  const t = useTokens();
  const token = t.reportCard;
  const { reached, onLayout } = useContainer(token.padding[size] * 2);
  const place = useBasisItem(t.card.basis + 2 * token.padding[size]);
  const empty = emptyText ?? (summary || children ? undefined : messages.empty);
  // Başlık yerinde durur. Yüklenen özet, çubuklar ve sonraki adım birlikte belirir, yer tutucu onların üstünden solar.
  const turn = useFresh(Boolean(loading));
  const arrives = useMoves('still').arriving;
  const loaded = turn[1] && arrives;
  return (
    <MovingGroup>
      <View ref={ref} testID={testID} onLayout={onLayout} style={[{ gap: token.gap, padding: token.padding[size], borderRadius: token.radius, backgroundColor: token.fill }, place, style]}>
        <ContainerScope reached={reached}>
          <InkContext value={t.text.default}>
            <View style={{ gap: token.textGap }}>
              <Heading level={2} size={size === 'lg' ? 'title' : 'card'}>
                {title}
              </Heading>
              {summary !== undefined && !loading && (
                <Animated.View style={loaded}>
                  <Text>{summary}</Text>
                </Animated.View>
              )}
            </View>
            {loading ? (
              <Passing turn={turn} way="still">
                <Skeleton label={messages.loading} />
              </Passing>
            ) : empty ? (
              <EmptyState icon={ChartIcon} title={empty} />
            ) : (
              children && <Animated.View style={[{ gap: token.gap }, loaded]}>{children}</Animated.View>
            )}
            {loading ? (
              // Her kart yapılacak işle biter: onun da yeri baştan ayrılır.
              <Passing turn={turn} way="still" box={styles.last}>
                <Next>
                  <Skeleton count={2} />
                </Next>
              </Passing>
            ) : (
              <Animated.View style={[styles.last, loaded]}>
                <Next name={messages.nextStep} sentence={nextStep} action={action} />
              </Animated.View>
            )}
          </InkContext>
        </ContainerScope>
      </View>
    </MovingGroup>
  );
}

/** Kart yapılacak tek işle biter. Buton yazısını bölmeden cümlenin yanına sığıyorsa orada durur, sığmıyorsa altına iner. */
function Next({ name, sentence, action, children }: { name?: string; sentence?: string; action?: ReactNode; children?: ReactNode }) {
  const token = useTokens().reportCard.next;
  const ink = { color: token.text };
  return (
    <View testID="next" style={[styles.next, { gap: token.gap, padding: token.padding, borderRadius: token.radius, backgroundColor: token.fill }]}>
      <View accessible={!children} style={[styles.step, { gap: token.textGap, flexBasis: token.textBasis }]}>
        {children ?? (
          <>
            <NativeText style={[token.name, ink]}>{name}</NativeText>
            <NativeText style={[token.type, ink]}>{sentence}</NativeText>
          </>
        )}
      </View>
      <RowContext value="aligned">{action}</RowContext>
    </View>
  );
}

const styles = StyleSheet.create({
  next: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center' },
  last: { marginTop: 'auto' },
  // Daralabilseydi Yoga tabanını 0 sayar, sığmayan buton alta inmek yerine cümleyi ezerdi.
  step: { flexGrow: 1, flexShrink: 0, maxWidth: '100%' },
});
