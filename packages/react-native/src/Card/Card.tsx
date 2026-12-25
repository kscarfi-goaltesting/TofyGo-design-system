import { use } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import type { CardProps as CoreCardProps } from '@ds/core';
import { CheckCircleIcon } from '@ds/icons';
import { overrideColors, type Tokens } from '@ds/tokens/native';
import { TokensContext, useTokens } from '../AppProvider/context.ts';
import { ContainerScope, RowContext, useContainer, useRowItem } from '../internal/container.tsx';
import { InkContext } from '../internal/ink.ts';
import { Mark } from '../internal/Mark.tsx';
import type { NativeProps } from '../internal/native-props.ts';
import { PressBox, pressedState } from '../internal/press.tsx';
import { StateLayer } from '../internal/StateLayer.tsx';
import { fromTokens } from '../internal/styles.ts';
import { SurfaceContext } from '../internal/surface.ts';

export interface CardProps extends CoreCardProps, NativeProps {}

/** Pasif kartta ikonlar da yazının rengindedir. */
const inactiveTokens = fromTokens((t: Tokens) => {
  const ink = t.card.disabledText;
  return overrideColors(t, { 'icon.default': ink, 'icon.primary': ink, 'icon.reward': ink });
});

/**
 * Basılan kartta bütün kart tek öğedir: ekran okuyucu içindeki yazıları birlikte okur.
 * Bu yüzden içine ayrıca buton konmaz.
 */
export function Card({ children, size = 'lg', onPress, selected, disabled, accessibilityLabel, testID, style, ref }: CardProps) {
  const t = useTokens();
  const { reached, onLayout } = useContainer(t.card.padding[size] * 2);
  const row = use(RowContext);
  const rowItem = useRowItem();
  // Kart genişliğini yazısından almaz: tek harfli kart da komşusu kadardır. Yer dar gelirse küçülür.
  const place: StyleProp<ViewStyle> = row === true || row === 'aligned' ? [{ width: t.card.basis + 2 * t.card.padding[size], maxWidth: '100%' }, rowItem] : rowItem;
  const selectable = selected !== undefined;
  const line = onPress && !disabled ? t.lineWidth.control : 0;
  const box = {
    padding: t.card.padding[size] - line,
    borderWidth: line,
    borderColor: t.card.border,
    borderRadius: t.card.radius,
    backgroundColor: disabled ? t.card.disabledFill : t.card.fill,
  };
  const inside = (
    <ContainerScope reached={reached}>
      <TokensContext value={disabled ? inactiveTokens(t) : t}>
        <InkContext value={disabled ? t.card.disabledText : t.text.default}>
          {selectable && <StateLayer under visible={selected} fill={t.card.selectedFill} border={t.card.selectedBorder} line={t.lineWidth.selected} radius={t.card.radius} boxLine={line} />}
          <View style={selectable && { paddingEnd: t.size.icon.sm + t.space.xs }}>
            <SurfaceContext value={null}>{children}</SurfaceContext>
          </View>
          {selectable && (
            <View style={[styles.mark, { top: t.space.sm - line, end: t.space.sm - line }]}>
              <Mark icon={CheckCircleIcon} visible={selected} tone="primary" />
            </View>
          )}
        </InkContext>
      </TokensContext>
    </ContainerScope>
  );
  if (!onPress)
    return (
      <View ref={ref} testID={testID} onLayout={onLayout} style={[box, place, style]} aria-label={accessibilityLabel}>
        {inside}
      </View>
    );
  return (
    <View onLayout={onLayout} style={[place, style]}>
      <PressBox ref={ref} testID={testID} onPress={onPress} inactive={disabled} moment={selectable ? 'select' : 'tap'} pressedFill={selected ? t.card.selectedPressed : t.card.pressed} radius={t.card.radius} line={line} within={selected ? t.lineWidth.selected - line : 0} aria-label={accessibilityLabel} {...pressedState(selected)} style={box}>
        {inside}
      </PressBox>
    </View>
  );
}

const styles = StyleSheet.create({ mark: { position: 'absolute' } });
