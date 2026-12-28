import { use, useRef } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { ErrorSummaryTexts, FormContext, useMessages, type ErrorSummaryProps as CoreErrorSummaryProps } from '@ds/core';
import { CheckCircleIcon, ChevronRightIcon } from '@ds/icons';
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
  const left = errors.filter(({ fixed }) => !fixed).length;
  const done = left === 0;
  const heading = done ? messages.allFixed : (title ?? messages.title(left));
  // Formda imleç başlığa taşınır ve o okunur. Tek başına çizilen listeyi ve son düzelen satırı duyuru söyler.
  const shown = useRef(true);
  useAnnounce(form && !done ? undefined : heading, shown);
  const good = { color: t.text.onCorrectSubtle };
  const ink = done ? good : { color: t.text.onDangerSubtle };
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
          // Hepsi düzelince kutu yerinde kalır, rengi döner. Form kabul edilince kalkar.
          borderColor: done ? t.border.correct : t.border.danger,
          borderRadius: token.radius,
          backgroundColor: done ? t.fill.correct.subtle : t.fill.danger.subtle,
        },
        wideItem,
        arriving,
        style,
      ]}
    >
      <MovingGroup>
        <View style={[styles.row, styles.top, { gap: token.gap }]}>
          {done ? (
            <InkContext value={good.color}>
              <Icon icon={CheckCircleIcon} tone="inherit" />
            </InkContext>
          ) : (
            <StatusIcon status="danger" />
          )}
          <Text ref={use(SummaryTitleContext) as never} style={[t.type.card.narrow, ink, styles.words]}>
            {heading}
          </Text>
        </View>
        <View role="list" style={{ gap: token.gap }}>
          {errors.map(({ name, label, message, hasField, fixed }) => {
            // Düzelen satır aynı yazıyla ve aynı boyda kalır, sonundaki ok tike döner: yazılan alan kımıldamaz.
            const color = fixed ? good : ink;
            // Satırın köşesi kutununkiyle eş merkezlidir.
            const radius = Math.max(0, token.radius - token.padding + token.bleed);
            const words = (
              // Ad üstte, cümle altında: kısa ve uzun satır aynı düzende okunur.
              <View style={styles.words}>
                {label && <Text style={[t.type.label, color]}>{label}</Text>}
                <Text style={[label ? t.type.helper : t.type.label, color]}>{message}</Text>
              </View>
            );
            // Rengi yazınınkidir: koyu yüksek karşıtlıkta yeşil ikon yeşil zeminde kaybolurdu.
            const end = (
              <InkContext value={color.color}>
                <Icon icon={fixed ? CheckCircleIcon : ChevronRightIcon} tone="inherit" label={fixed ? messages.fixed : undefined} />
              </InkContext>
            );
            const box = [styles.row, { gap: token.gap, minHeight: t.size.touch, marginHorizontal: -token.bleed, paddingHorizontal: token.bleed, paddingVertical: token.rowPadding }, fixed && { borderRadius: radius, backgroundColor: t.fill.correct.subtle }];
            return (
              <Animated.View key={name} role="listitem" layout={row.layout} exiting={row.exiting} style={isLate(name) && row.arriving}>
                {(hasField ?? onSelect) ? (
                  <PressBox
                    still
                    onPress={() => (onSelect ? onSelect(name) : form?.focus(name))}
                    pressedFill={token.pressed}
                    radius={radius}
                    style={box}
                  >
                    {words}
                    {end}
                  </PressBox>
                ) : (
                  <View accessible style={box}>
                    {words}
                    {fixed && end}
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
