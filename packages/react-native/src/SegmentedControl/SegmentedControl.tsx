import { useState } from 'react';
import { StyleSheet, Text, useWindowDimensions, View, type LayoutChangeEvent } from 'react-native';
import { useControllableState, type SegmentedControlProps as CoreSegmentedControlProps } from '@tofygo/core';
import { Icon } from '../Icon/Icon.tsx';
import { useTokens } from '../TofyProvider/context.ts';
import { useDisabled } from '../internal/disabled.ts';
import { FieldShell } from '../internal/field.tsx';
import { InkContext } from '../internal/ink.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { PressBox } from '../internal/press.tsx';
import { Slide, useSlide } from '../internal/slide.tsx';

export interface SegmentedControlProps extends CoreSegmentedControlProps, NativeProps {}

type Size = NonNullable<SegmentedControlProps['size']>;
type Option = SegmentedControlProps['options'][number];

interface SegmentProps {
  option: Option;
  size: Size;
  /** Yan boşluk. Bütün genişliği kaplayan parçada yazı ortada durur, boşluk alt sınırdır. */
  padding: number;
  selected: boolean;
  disabled: boolean | undefined;
  onChoose: () => void;
  text: { key: string; onLayout: (event: LayoutChangeEvent) => void };
}

function Segment({ option, size, padding, selected, disabled, onChoose, text }: SegmentProps) {
  const t = useTokens();
  const token = t.segmentedControl;
  const [picks, setPicks] = useState(0);
  const height = token.height[size] - 2 * token.inset;
  const ink = disabled ? token.textDisabled : selected ? token.textSelected : token.text;
  return (
    <PressBox
      role="radio"
      aria-checked={selected}
      accessibilityLanguage={option.lang}
      inactive={disabled}
      onPress={() => {
        if (selected) return;
        setPicks((count) => count + 1);
        onChoose();
      }}
      sound={selected ? null : 'select'}
      haptic={selected ? null : 'tap'}
      still={selected}
      pressedFill={selected ? 'transparent' : token.pressed}
      radius={token.radius[size] - token.inset}
      touch={{ height }}
      style={[styles.segment, { gap: token.gap, minHeight: height, paddingHorizontal: padding }]}
    >
      {option.icon && (
        <InkContext value={ink}>
          <Icon icon={option.icon} tone={disabled ? 'inherit' : selected ? 'primary' : 'soft'} playKey={picks} />
        </InkContext>
      )}
      <Text
        key={text.key}
        onLayout={text.onLayout}
        style={[
          token.type[size],
          styles.text,
          { color: ink },
          // Kapalı seçenek yalnızca renkle değil, ince yazıyla da ayrılır.
          disabled && !selected && { fontFamily: t.type.body.fontFamily },
        ]}
      >
        {option.label}
      </Text>
    </PressBox>
  );
}

export function SegmentedControl({ label, hideLabel, options, value: given, defaultValue, onChange, size = 'md', fullWidth, disabled: off, testID, style, ref }: SegmentedControlProps) {
  const disabled = useDisabled(off);
  const t = useTokens();
  const token = t.segmentedControl;
  // Seçim hiç boş kalmaz: değer verilmezse açık olan ilk seçenek seçilidir.
  const [value, setValue] = useControllableState({ value: given, defaultValue: defaultValue ?? options.find((option) => !option.disabled)?.value ?? '', onChange });
  const slide = useSlide(value);
  const padding = fullWidth ? t.space.xs : token.padding[size];
  const share = useShares(options, size, fullWidth ? padding : undefined);
  return (
    <FieldShell label={label} hideLabel={hideLabel} group="radiogroup" style={style}>
      <View ref={ref} testID={testID} style={[styles.track, fullWidth && styles.full, { padding: token.inset, borderRadius: token.radius[size], backgroundColor: token.track }]}>
        <Slide
          slide={slide}
          fill={disabled ? 'transparent' : token.ground}
          border={disabled ? token.groundBorderDisabled : token.groundBorder}
          line={size === 'xs' ? t.lineWidth.control : t.lineWidth.selected}
          radius={token.radius[size] - token.inset}
        />
        {options.map((option) => (
          <View key={option.value} onLayout={slide.measure(option.value)} style={[styles.share, { minWidth: t.size.touch }, share.style(option)]}>
            <Segment
              option={option}
              size={size}
              padding={padding}
              selected={option.value === value}
              disabled={disabled || option.disabled}
              onChoose={() => setValue(option.value)}
              text={share.text(option)}
            />
          </View>
        ))}
      </View>
    </FieldShell>
  );
}

/**
 * Bütün genişliği kaplayan parçalar eşittir; yazısı eşit paya sığmayan, kendi yazısı kadar yer alır.
 * Web'de `min-inline-size: fit-content` bunu tek başına yapar. Burada yazılar önce ölçülür, sonra eşitlenir.
 */
function useShares(options: readonly Option[], size: Size, padding: number | undefined) {
  const t = useTokens();
  const { fontScale } = useWindowDimensions();
  const [widths, setWidths] = useState<Readonly<Record<string, number>>>({});
  const key = (option: Option) => [size, fontScale, option.label].join();
  const known = padding !== undefined && options.every((option) => key(option) in widths);
  return {
    text: (option: Option) => ({
      // Yazı ya da boyu değişince yeniden doğar; eni aynı kalsa bile ölçüsü gelir.
      key: key(option),
      onLayout: (event: LayoutChangeEvent) => {
        const { width } = event.nativeEvent.layout;
        // Yalnızca ilk ölçü sayılır: daralan parçada alt satıra inen yazının ölçüsü gerçek eni değildir.
        setWidths((held) => (key(option) in held ? held : { ...held, [key(option)]: width }));
      },
    }),
    style: (option: Option) => {
      if (!known) return undefined;
      const icon = option.icon ? t.size.icon.sm + t.segmentedControl.gap : 0;
      // Ölçü aşağı yuvarlanmış olabilir. Bir piksellik pay olmazsa son harf alt satıra düşer.
      return { flexBasis: 0, minWidth: Math.max(t.size.touch, Math.ceil(widths[key(option)]! + icon + 2 * padding) + 1) }; // token-dışı: yuvarlama payı
    },
  };
}

const styles = StyleSheet.create({
  track: { flexDirection: 'row', flexWrap: 'wrap', alignSelf: 'flex-start', maxWidth: '100%' },
  full: { alignSelf: 'stretch' },
  share: { flexGrow: 1, flexShrink: 1, maxWidth: '100%' },
  segment: { flexGrow: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  text: { flexShrink: 1, textAlign: 'center' },
});
