import { use, useRef } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { ErrorSummaryTexts, FormContext, useMessages, type ErrorSummaryProps as CoreErrorSummaryProps } from '@ds/core';
import { ChevronRightIcon } from '@ds/icons';
import { Icon } from '../Icon/Icon.tsx';
import { useTokens } from '../AppProvider/context.ts';
import { useAdultOnly } from '../internal/adult-only.ts';
import { useAnnounce } from '../internal/announce.ts';
import { restOfRow, useWideItem } from '../internal/container.tsx';
import { StatusIcon } from '../internal/field.tsx';
import { InkContext } from '../internal/ink.ts';
import { MovingGroup, useLate, useMoves } from '../internal/moving.tsx';
import type { NativeProps } from '../internal/native-props.ts';
import { PressBox } from '../internal/press.tsx';
import { SummaryTitleContext } from '../internal/summary-title.ts';

export interface ErrorSummaryProps extends CoreErrorSummaryProps, NativeProps {}

export function ErrorSummary({ errors, ...props }: ErrorSummaryProps) {
  useAdultOnly('ErrorSummary');
  return errors.length > 0 && <Box errors={errors} {...props} />;
}

function Box({ errors, title, onSelect, testID, style, ref }: ErrorSummaryProps) {
  const t = useTokens();
  const token = t.errorSummary;
  const messages = useMessages(ErrorSummaryTexts);
  const form = use(FormContext);
  const wideItem = useWideItem();
  const { arriving, exiting } = useMoves('descend');
  const row = useMoves('above');
  const isLate = useLate(errors.map(({ name }) => name));
  const heading = title ?? messages.title(errors.length);
  // Formda imleç başlığa taşınır ve o okunur. Tek başına çizilen listeyi duyuru söyler.
  const shown = useRef(true);
  useAnnounce(form ? undefined : heading, shown);
  const ink = { color: t.text.onDangerSubtle };
  const line = t.lineWidth.control;
  return (
    <Animated.View
      ref={ref as never}
      testID={testID}
      role="group"
      aria-label={heading}
      exiting={exiting}
      style={[
        {
          gap: token.gap,
          // Formda alanlar kadar geniştir: kenarı onlarınkiyle aynı çizgidedir.
          maxWidth: form ? undefined : token.maxWidth,
          padding: token.padding - line,
          // Son satırın basılı zemini kutunun üç kenarına eşit uzaklıkta durur.
          paddingBottom: token.padding - token.bleed - line,
          borderWidth: line,
          borderColor: t.border.danger,
          borderRadius: token.radius,
          backgroundColor: t.fill.danger.subtle,
        },
        wideItem,
        arriving,
        style,
      ]}
    >
      <MovingGroup>
        <View style={[styles.row, styles.top, { gap: token.gap }]}>
          <StatusIcon status="danger" />
          <Text ref={use(SummaryTitleContext) as never} style={[t.type.card.narrow, ink, styles.words]}>
            {heading}
          </Text>
        </View>
        {/* Satırlar bitişiktir: her biri 48 px'ten alçak değildir, aralarındaki boşluk kendi paylarıdır. */}
        <View role="list">
          {errors.map(({ name, label, message, hasField }) => {
            const words = (
              // Ad üstte, cümle altında: kısa ve uzun satır aynı düzende okunur.
              <View style={styles.words}>
                {label && <Text style={[t.type.label, ink]}>{label}</Text>}
                <Text style={[label ? t.type.helper : t.type.label, ink]}>{message}</Text>
              </View>
            );
            const box = [styles.row, { gap: token.gap, minHeight: t.size.touch, marginHorizontal: -token.bleed, paddingHorizontal: token.bleed, paddingVertical: token.rowPadding }];
            return (
              <Animated.View key={name} role="listitem" layout={row.layout} exiting={row.exiting} style={isLate(name) && row.arriving}>
                {(hasField ?? onSelect) ? (
                  <PressBox
                    still
                    onPress={() => (onSelect ? onSelect(name) : form?.focus(name))}
                    pressedFill={token.pressed}
                    // Satırın köşesi kutununkiyle eş merkezlidir.
                    radius={Math.max(0, token.radius - token.padding + token.bleed)}
                    style={box}
                  >
                    {words}
                    <InkContext value={ink.color}>
                      <Icon icon={ChevronRightIcon} tone="inherit" />
                    </InkContext>
                  </PressBox>
                ) : (
                  <View accessible style={box}>
                    {words}
                  </View>
                )}
              </Animated.View>
            );
          })}
        </View>
      </MovingGroup>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  top: { alignItems: 'flex-start' },
  words: { ...restOfRow },
});
