import { useState } from 'react';
import { StyleSheet, Text, useWindowDimensions, View, type LayoutChangeEvent } from 'react-native';
import { useControllableState, type SegmentedControlProps as CoreSegmentedControlProps } from '@ds/core';
import { Icon } from '../Icon/Icon.tsx';
import { useTokens } from '../AppProvider/context.ts';
import { useAdultOnly } from '../internal/adult-only.ts';
import { useDisabled } from '../internal/disabled.ts';
import { FieldShell } from '../internal/field.tsx';
import { InkContext } from '../internal/ink.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { usePill } from '../internal/pill.ts';
import { PressBox } from '../internal/press.tsx';
import { useRoom } from '../internal/room.tsx';
import { Slide, useSlide } from '../internal/slide.tsx';

export interface SegmentedControlProps extends CoreSegmentedControlProps, NativeProps {}

type Size = NonNullable<SegmentedControlProps['size']>;
type Option = SegmentedControlProps['options'][number];

interface SegmentProps {
  option: Option;
  size: Size;
  /** Tek satıra sığmayınca ikonlar gider: anlamı yazı taşır, yazının iki yanı ezilmez. */
  icons: boolean;
  /** Yazının iki yanındaki boşluk. */
  padding: number;
  /** Zeminin köşesi. */
  radius: number;
  selected: boolean;
  disabled: boolean | undefined;
  onChoose: () => void;
  /** Yazının tek satırda sığdığı ölçüldü: daralmaz. */
  whole: boolean;
  text: { key: string; onLayout: (event: LayoutChangeEvent) => void };
}

function Segment({ option, size, icons, padding, radius, selected, disabled, onChoose, whole, text }: SegmentProps) {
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
      moment={selected ? null : 'select'}
      still={selected}
      pressedFill={selected ? 'transparent' : token.pressed}
      radius={radius}
      touch={{ height }}
      style={[styles.segment, { gap: token.gap, minHeight: height, paddingHorizontal: padding }]}
    >
      {icons && option.icon && (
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
          whole && styles.natural,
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

export function SegmentedControl({ label, hideLabel, options, value: given, defaultValue, onChange, size = 'md', shape, fullWidth, disabled: off, testID, style, ref }: SegmentedControlProps) {
  const disabled = useDisabled(off);
  useAdultOnly('xs', size === 'xs');
  const t = useTokens();
  const token = t.segmentedControl;
  // Seçim hiç boş kalmaz: değer verilmezse açık olan ilk seçenek seçilidir.
  const [value, setValue] = useControllableState({ value: given, defaultValue: defaultValue ?? options.find((option) => !option.disabled)?.value ?? '', onChange });
  const slide = useSlide(value);
  const { radius, room } = usePill(shape, token.height[size], token.radius[size]);
  const share = useShares(options, size, room, fullWidth ?? false);
  return (
    <FieldShell label={label} hideLabel={hideLabel} group="radiogroup" hug style={style}>
      <View>
        {share.probe}
        <View ref={ref} testID={testID} style={[styles.track, share.fills && styles.full, (share.measuring || share.single) && styles.measuring, { padding: token.inset, borderRadius: radius, backgroundColor: token.track }]}>
          {!share.measuring && (
            <Slide
              slide={slide}
              fill={disabled ? 'transparent' : token.ground}
              border={disabled ? token.groundBorderDisabled : token.groundBorder}
              line={size === 'xs' ? t.lineWidth.control : t.lineWidth.selected}
              radius={radius - token.inset}
            />
          )}
          {options.map((option) => (
            <View key={option.value} onLayout={slide.measure(option.value)} style={[styles.share, { minWidth: t.size.touch }, (share.fills || share.wraps || slide.wraps) && styles.grow, share.measuring && styles.natural, share.style(option)]}>
              <Segment
                option={option}
                size={size}
                icons={share.icons}
                padding={share.padding}
                radius={radius - token.inset}
                selected={option.value === value}
                disabled={disabled || option.disabled}
                onChoose={() => setValue(option.value)}
                whole={share.single}
                text={share.text(option)}
              />
            </View>
          ))}
        </View>
      </View>
    </FieldShell>
  );
}

/** Eşit pay. İhtiyacı paydan büyük olan kendi yerini alır, kalanı öbürleri bölüşür. Toplam sığmıyorsa pay yoktur. */
function equalShare(needs: readonly number[], room: number): number | undefined {
  const share = room / needs.length;
  const wide = needs.filter((need) => need > share);
  if (wide.length === 0) return share;
  return wide.length === needs.length ? undefined : equalShare(needs.filter((need) => need <= share), wide.reduce((rest, need) => rest - need, room));
}

interface Form {
  icons: boolean;
  padding: number;
}

/**
 * Bütün genişliği kaplayan parçalar eşittir; yazısı eşit paya sığmayan, kendi yazısı kadar yer alır.
 * Web'de `min-inline-size: fit-content` bunu tek başına yapar. Yoga ise büyütmeye tabandan değil alt sınırdan başlar,
 * uzun yazıya büyük pay düşer. Bu yüzden yazılar ve oluk önce ölçülür, sonra eşitlenir.
 * İkonların sığıp sığmadığı da aynı ölçüden çıkar.
 */
function useShares(options: readonly Option[], size: Size, side: number, fullWidth: boolean) {
  const t = useTokens();
  const token = t.segmentedControl;
  const { fontScale } = useWindowDimensions();
  const [widths, setWidths] = useState<Readonly<Record<string, number>>>({});
  const { room: track, probe } = useRoom();
  const key = (option: Option) => [size, fontScale, option.label].join();
  const known = track > 0 && options.every((option) => key(option) in widths);
  const natural = (option: Option, { icons, padding }: Form) => widths[key(option)]! + (icons && option.icon ? t.size.icon.sm + token.gap : 0) + 2 * padding;
  // Ölçü aşağı yuvarlanmış olabilir. Bir piksellik pay olmazsa son harf alt satıra düşer.
  const width = (option: Option, form: Form) => Math.max(t.size.touch, Math.ceil(natural(option, form)) + 1); // token-dışı: yuvarlama payı
  const room = track - 2 * token.inset;
  // Sığmayınca önce ikonlar gider, sonra yan boşluk biraz daralır. Eşit parçalarda daralma göze batmaz, ikon ondan sonra gider.
  // Yer dar olduğunda hapın fazladan payı da gider; yazı ortadadır, yuvarlak uca değmez. Hiçbiri sığmazsa parçalar rahat payla alt satıra iner.
  const [comfortable, snug] = [token.padding[size] + side, token.paddingSnug];
  const plain: Form = { icons: false, padding: comfortable };
  const forms: Form[] = [
    { icons: true, padding: comfortable },
    ...(fullWidth ? [{ icons: true, padding: snug }] : []),
    plain,
    { icons: false, padding: snug },
    ...(fullWidth ? [{ icons: false, padding: t.space.xs }] : []),
  ];
  // Bölüşülmeyen parça kendi yazısı kadardır. Kap ona göre daralmışsa (satırın içinde) yuvarlama payı aranmaz, ikonlar yerinde kalır.
  const fits = (held: Form) => options.reduce((sum, option) => sum + (fullWidth ? width(option, held) : Math.max(t.size.touch, natural(option, held))), 0) <= room + (fullWidth ? 0 : 1); // token-dışı: yuvarlama payı
  const fitting = known ? forms.find(fits) : forms[0];
  const form = fitting ?? plain;
  const need = (option: Option) => width(option, form);
  const share = known ? equalShare(options.map(need), room) : undefined;
  return {
    ...form,
    /** Parçalar kabın enini bölüşür. Yan boşluğu daralan dizi de böyledir: büyük boy dar yerde küçüğünden kısa görünmez. */
    fills: fullWidth || form.padding < comfortable,
    /** Hiçbir görünüş tek satıra sığmıyor. Yerler henüz yeniden ölçülmeden bilinir. */
    wraps: fitting === undefined,
    /** Tek satıra sığdığı ölçüldü. Yuvarlamadan kalan onda bir piksel satırı ve yazıyı bölmesin. */
    single: known && fitting !== undefined,
    /** İlk kare: yazılar tek satırda ölçülür. Zemin henüz çizilmez, yoksa yanlış yerde belirip atlardı. */
    measuring: !known && (fullWidth || options.some((option) => option.icon !== undefined)),
    probe,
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
      if (!known || !fullWidth) return undefined;
      // Sığmayan parça alt satıra iner. Taban 0 kalırsa Yoga satırın taştığını görmez, her satırı bütün oluk kadar uzatır.
      // Taban `width` ile verilir: telefon ilk düzenden sonra değişen `flexBasis` değerini okumaz, parça ilk ölçüdeki eninde kalır.
      if (share === undefined) return { width: need(option) };
      return need(option) > share ? { flexGrow: 0, width: need(option) } : { width: 0 };
    },
  };
}

const styles = StyleSheet.create({
  track: { flexDirection: 'row', flexWrap: 'wrap', alignSelf: 'flex-start', maxWidth: '100%' },
  full: { alignSelf: 'stretch' },
  measuring: { flexWrap: 'nowrap' },
  natural: { flexShrink: 0 },
  share: { flexShrink: 1, maxWidth: '100%' },
  // Tek satırda büyümezler: içi büyüyen dizi yazısı kadar durmaz, Yoga onu kabın enine gerer. Bölününce satırlarını doldururlar.
  grow: { flexGrow: 1 },
  segment: { flexGrow: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  text: { flexShrink: 1, textAlign: 'center' },
});
