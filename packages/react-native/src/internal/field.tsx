import { useRef, useState, type ReactNode } from 'react';
import { Platform, Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { commonTexts, useMessages, type ControlSize, type FieldProps } from '@tofygo/core';
import { CheckCircleIcon, NotYetIcon } from '@tofygo/icons';
import { Icon } from '../Icon/Icon.tsx';
import { useTokens } from '../TofyProvider/context.ts';
import { VisuallyHidden } from '../VisuallyHidden/VisuallyHidden.tsx';
import { useAdultOnly } from './adult-only.ts';
import { useAnnounce } from './announce.ts';
import { useRowItem, useWideItem } from './container.tsx';
import { useDisplayType } from './font-line.ts';
import { InkContext } from './ink.ts';
import { touchSlop } from './press.tsx';

type FieldText = Pick<FieldProps, 'label' | 'hideLabel' | 'description' | 'message' | 'status' | 'optional'>;

/** Ekran okuyucunun alan için söyledikleri: ad, sonra açıklama ve sonuç. */
export function useFieldLabel({ label, description, message, optional }: FieldText, extra?: string) {
  const messages = useMessages(commonTexts);
  return {
    'aria-label': optional ? `${label}, ${messages.optional}` : label,
    accessibilityHint: [description, message, extra].filter(Boolean).join(' ') || undefined,
  };
}

export interface FieldShellProps extends FieldText {
  /** Mesajın sağında duran kısa yazı. Örnek: kalan karakter. */
  aside?: ReactNode;
  /** Grup alanında çevreye verilen rol ve ad. Tek girişli alanda verilmez. */
  group?: 'radiogroup' | 'group' | undefined;
  /** Fieldset'in adı: alan etiketinden bir basamak büyüktür. */
  legend?: boolean | undefined;
  /** Genişliği içindekinden gelir: PinInput, RadioGroup. Yazılan ya da seçilen kutu ise kabı doldurur. */
  hug?: boolean | undefined;
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
}

/** Bütün alanların ortak iskeleti: etiket, açıklama, kutu, sonuç cümlesi. */
export function FieldShell({ label, hideLabel, description, message, status = 'default', optional, aside, group, legend, hug, style, children }: FieldShellProps) {
  const messages = useMessages(commonTexts);
  const t = useTokens();
  const shown = useRef(false);
  const rowItem = useRowItem();
  const wideItem = useWideItem();
  const legendType = useDisplayType(t.fieldset.legend);
  useAnnounce(message, shown);
  const helper = [t.type.helper, { color: t.text.soft }];
  // Tek girişin adını giriş söyler. Grubun adını Android çevreden okur, iOS okumaz: orada etiketin kendisi okunur.
  const spoken = group !== undefined && Platform.OS === 'ios';
  return (
    <View style={[{ gap: t.field.gap }, hug ? rowItem : wideItem, style]} role={group} aria-label={group ? label : undefined}>
      {hideLabel ? (
        spoken && <VisuallyHidden>{label}</VisuallyHidden>
      ) : (
        <Text style={[legend ? legendType : t.type.label, { color: t.text.default }]} aria-hidden={!spoken}>
          {label}
          {optional && <Text style={helper}> {messages.optional}</Text>}
        </Text>
      )}
      {description && (
        <Text style={helper} aria-hidden={!group}>
          {description}
        </Text>
      )}
      {children}
      {(message || aside) && (
        <View style={[styles.foot, { gap: t.field.gap }]} aria-hidden={!group}>
          {message && (
            <View style={[styles.message, { gap: t.field.gap }]}>
              {status === 'correct' && <Icon icon={CheckCircleIcon} tone="correct" />}
              {status === 'not-yet' && <Icon icon={NotYetIcon} tone="not-yet" />}
              <Text style={[t.type.helper, styles.shrink, { color: t.text.default }]}>{message}</Text>
            </View>
          )}
          {aside && <View style={[styles.aside, message ? styles.half : null]}>{aside}</View>}
        </View>
      )}
    </View>
  );
}

export interface FieldBoxProps {
  size?: ControlSize | undefined;
  status?: FieldProps['status'];
  disabled?: boolean | undefined;
  readOnly?: boolean | undefined;
  /** Birden çok satır: kutu yazıyla uzar. */
  multiline?: boolean | undefined;
  focused?: boolean | undefined;
  /** Kutunun boş yerine basınca: girişi odakla ya da listeyi aç. */
  onPress?: (() => void) | undefined;
  children: ReactNode;
}

/** Girişin kutusu. Kendisi okunmaz ve odak almaz; içindeki giriş okunur. */
export function FieldBox({ size = 'md', status = 'default', disabled, readOnly, multiline, focused, onPress, children }: FieldBoxProps) {
  const t = useTokens();
  useAdultOnly('xs', size === 'xs');
  const [hovered, setHovered] = useState(false);
  const height = t.field.height[size];
  const slop = touchSlop(t.size.touch, height);
  const border = disabled ? t.field.disabledBorder : status === 'correct' ? t.field.correctBorder : status === 'not-yet' ? t.field.notYetBorder : hovered ? t.field.borderHover : t.field.border;
  return (
    <Pressable
      android_disableSound
      accessible={false}
      focusable={false}
      disabled={disabled}
      onPress={onPress}
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
      hitSlop={{ top: slop, bottom: slop }}
      style={[
        styles.box,
        {
          minHeight: height,
          gap: t.field.gap,
          paddingHorizontal: t.field.padding[size] - t.lineWidth.control,
          borderWidth: t.lineWidth.control,
          borderColor: border,
          borderRadius: t.field.radius[size],
          backgroundColor: disabled ? t.field.disabledFill : readOnly ? t.field.readOnlyFill : t.field.fill,
        },
        multiline && styles.top,
        focused && { outlineWidth: t.lineWidth.focus, outlineOffset: t.offset.focus, outlineColor: t.border.focus, outlineStyle: 'solid' },
      ]}
    >
      <InkContext value={disabled ? t.field.disabledText : t.field.text}>{children}</InkContext>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  foot: { flexDirection: 'row', alignItems: 'flex-start' },
  message: { flexDirection: 'row', alignItems: 'center', flexShrink: 1 },
  shrink: { flexShrink: 1 },
  aside: { marginStart: 'auto' },
  half: { maxWidth: '50%' },
  box: { flexDirection: 'row', alignItems: 'center' },
  top: { alignItems: 'flex-start' },
});
