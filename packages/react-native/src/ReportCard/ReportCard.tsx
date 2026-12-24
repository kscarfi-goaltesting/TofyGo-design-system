import type { ReactNode } from 'react';
import { StyleSheet, Text as NativeText, View } from 'react-native';
import { ReportCardTexts, useMessages, type ReportCardProps as CoreReportCardProps } from '@tofygo/core';
import { ChartIcon } from '@tofygo/icons';
import { EmptyState } from '../EmptyState/EmptyState.tsx';
import { Heading } from '../Heading/Heading.tsx';
import { Skeleton } from '../Skeleton/Skeleton.tsx';
import { Text } from '../Text/Text.tsx';
import { useTokens } from '../TofyProvider/context.ts';
import { ContainerScope, RowContext, useAtLeast, useContainer, useRowItem } from '../internal/container.tsx';
import { InkContext } from '../internal/ink.ts';
import type { NativeProps } from '../internal/native-props.ts';

export interface ReportCardProps extends CoreReportCardProps, NativeProps {}

export function ReportCard({ title, summary, children, nextStep, action, loading, emptyText, size = 'md', testID, style, ref }: ReportCardProps) {
  const messages = useMessages(ReportCardTexts);
  const t = useTokens();
  const { reached, onLayout } = useContainer();
  const rowItem = useRowItem();
  const token = t.reportCard;
  const empty = emptyText ?? (summary || children ? undefined : messages.empty);
  return (
    <View ref={ref} testID={testID} onLayout={onLayout} style={[{ gap: token.gap, padding: token.padding[size], borderRadius: token.radius, backgroundColor: token.fill }, rowItem, style]}>
      <ContainerScope reached={reached}>
        <InkContext value={t.text.default}>
          <View style={{ gap: token.textGap }}>
            <Heading level={2} size={size === 'lg' ? 'title' : 'card'}>
              {title}
            </Heading>
            {summary !== undefined && !loading && <Text>{summary}</Text>}
          </View>
          {loading ? <Skeleton label={messages.loading} /> : empty ? <EmptyState icon={ChartIcon} title={empty} /> : children}
          {!loading && <Next name={messages.nextStep} sentence={nextStep} action={action} />}
        </InkContext>
      </ContainerScope>
    </View>
  );
}

/** Kart yapılacak tek işle biter. Kırılım kartın genişliğine bakar, bu yüzden kartın içindedir. */
function Next({ name, sentence, action }: { name: string; sentence: string; action: ReactNode }) {
  const t = useTokens();
  const wide = useAtLeast('sm');
  const token = t.reportCard.next;
  const ink = { color: token.text };
  return (
    <View style={[wide ? styles.row : styles.column, { gap: token.gap, padding: token.padding, borderRadius: token.radius, backgroundColor: token.fill }]}>
      <View accessible style={[wide ? styles.step : styles.full, { gap: token.textGap }]}>
        <NativeText style={[token.name, ink]}>{name}</NativeText>
        <NativeText style={[token.type, ink]}>{sentence}</NativeText>
      </View>
      <RowContext value={wide}>{action}</RowContext>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', marginTop: 'auto' },
  column: { alignItems: 'flex-start', marginTop: 'auto' },
  step: { flex: 1, minWidth: 0 },
  full: { maxWidth: '100%' },
});
