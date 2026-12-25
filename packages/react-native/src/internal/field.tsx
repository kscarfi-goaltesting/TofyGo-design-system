import { useRef, useState, type ReactNode } from 'react';
import { Platform, Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { commonTexts, GroupShapeContext, useMessages, warnOnce, type ControlSize, type FieldProps, type ShapedProps } from '@ds/core';
import { CheckCircleIcon, NotYetIcon, WarningIcon } from '@ds/icons';
import type { Tokens } from '@ds/tokens/native';
import { Icon } from '../Icon/Icon.tsx';
import { useApp, useTokens } from '../AppProvider/context.ts';
import { VisuallyHidden } from '../VisuallyHidden/VisuallyHidden.tsx';
import { useAdultOnly } from './adult-only.ts';
import { useAnnounce } from './announce.ts';
import { useRowItem, useWideItem } from './container.tsx';
import { useDisplayType } from './font-line.ts';
import { InkContext } from './ink.ts';
import { BesideLine } from './line-box.tsx';
import { usePill } from './pill.ts';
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

/** Alanın kendi bulduğu hatanın sonucu: yetişkinde kırmızı, çocukta "henüz değil". */
export const useWrongStatus = () => (useApp().audience === 'adult' ? 'danger' : 'not-yet');

/** Sonucun kuralları: kırmızı yalnızca yetişkinindir ve hiç cümlesiz kalmaz; yetişkinin formunda `not-yet` yazılmaz. */
export function useStatusRules(status: FieldProps['status'], message: string | undefined): void {
  const wrong = useWrongStatus();
  useAdultOnly('danger', status === 'danger');
  warnOnce(status === 'not-yet' && wrong === 'danger' && 'field:not-yet', 'Yetişkinin formunda hata `status="danger"` ile gösterilir. `not-yet` çocuğun cevabı içindir.');
  warnOnce(status === 'danger' && !message && 'field:message', 'Kırmızı kenar tek başına bir şey söylemez: `message` ile ne yapılacağını yaz.');
}

const statusIcons = { correct: CheckCircleIcon, 'not-yet': NotYetIcon, danger: WarningIcon };

/** Sonucun ikonu, cümlenin ilk satırının ortasında. Sonucu olmayan alanın cümlesi ikonsuzdur. */
export function StatusIcon({ status = 'default' }: Pick<FieldProps, 'status'>) {
  const { helper } = useTokens().type;
  if (status === 'default') return null;
  return (
    <BesideLine type={helper}>
      <Icon icon={statusIcons[status]} tone={status} />
    </BesideLine>
  );
}

/** Kutunun kenarı sonucun rengini alır. */
export const statusBorder = (t: Tokens, status: FieldProps['status'], rest = t.field.border) =>
  status === 'correct' ? t.field.correctBorder : status === 'not-yet' ? t.field.notYetBorder : status === 'danger' ? t.field.dangerBorder : rest;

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
  const danger = status === 'danger';
  useStatusRules(status, message);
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
              <StatusIcon status={status} />
              <Text style={[t.type.helper, styles.shrink, { color: danger ? t.text.danger : t.text.default }]}>{message}</Text>
            </View>
          )}
          {aside && <View style={[styles.aside, message ? styles.half : null]}>{aside}</View>}
        </View>
      )}
    </View>
  );
}

export interface FieldBoxProps extends ShapedProps {
  size?: ControlSize | undefined;
  status?: FieldProps['status'];
  disabled?: boolean | undefined;
  readOnly?: boolean | undefined;
  /** Birden çok satır: kutu yazıyla uzar, köşesi hep markanın köşe ölçeğindedir. */
  multiline?: boolean | undefined;
  focused?: boolean | undefined;
  /** Kutunun boş yerine basınca: girişi odakla ya da listeyi aç. */
  onPress?: (() => void) | undefined;
  children: ReactNode;
}

/** Girişin kutusu. Kendisi okunmaz ve odak almaz; içindeki giriş okunur. */
export function FieldBox({ size = 'md', shape, status = 'default', disabled, readOnly, multiline, focused, onPress, children }: FieldBoxProps) {
  const t = useTokens();
  useAdultOnly('xs', size === 'xs');
  const [hovered, setHovered] = useState(false);
  const height = t.field.height[size];
  const { pill, radius, room } = usePill(shape, height, t.field.radius[size]);
  const slop = touchSlop(t.size.touch, height);
  const border = disabled ? t.field.disabledBorder : statusBorder(t, status, hovered ? t.field.borderHover : undefined);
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
          paddingHorizontal: t.field.padding[size] + (multiline ? 0 : room) - t.lineWidth.control,
          borderWidth: t.lineWidth.control,
          borderColor: border,
          borderRadius: multiline ? t.field.radius[size] : radius,
          backgroundColor: disabled ? t.field.disabledFill : readOnly ? t.field.readOnlyFill : t.field.fill,
        },
        multiline && styles.top,
        focused && { outlineWidth: t.lineWidth.focus, outlineOffset: t.offset.focus, outlineColor: t.border.focus, outlineStyle: 'solid' },
      ]}
    >
      {/* İçindeki buton kutunun biçimini izler: iki köşe eş merkezli kalır. */}
      <GroupShapeContext value={pill && !multiline ? 'pill' : 'rounded'}>
        <InkContext value={disabled ? t.field.disabledText : t.field.text}>{children}</InkContext>
      </GroupShapeContext>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  foot: { flexDirection: 'row', alignItems: 'flex-start' },
  message: { flexDirection: 'row', flexShrink: 1 },
  shrink: { flexShrink: 1 },
  aside: { marginStart: 'auto' },
  half: { maxWidth: '50%' },
  box: { flexDirection: 'row', alignItems: 'center' },
  top: { alignItems: 'flex-start' },
});
