import { useRef, useState, type ReactNode, type Ref } from 'react';
import { Platform, Pressable, StyleSheet, Text, View, type HostInstance, type StyleProp, type TextProps, type TextStyle, type ViewProps, type ViewStyle } from 'react-native';
import Animated from 'react-native-reanimated';
import { commonTexts, ControlGroupContext, useFresh, useMessages, warnOnce, type ControlGroup, type ControlSize, type FieldProps, type ShapedProps } from '@ds/core';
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
import { MovingGroup, Opening, Passing, useMoves, type PassingProps } from './moving.tsx';
import type { NativeProps } from './native-props.ts';
import { usePill } from './pill.ts';
import { touchSlop } from './press.tsx';
import { StateLayer } from './StateLayer.tsx';
import { focusRing } from './focus-ring.tsx';

type FieldText = Pick<FieldProps, 'label' | 'hideLabel' | 'description' | 'message' | 'status' | 'optional'>;

/** Ekran okuyucunun alan için söyledikleri: ad, sonra açıklama ve sonuç. */
export function useFieldLabel({ label, description, message, optional, readOnly }: FieldText & Pick<FieldProps, 'readOnly'>, extra?: string) {
  const messages = useMessages(commonTexts);
  return {
    'aria-label': optional ? `${label}, ${messages.optional}` : label,
    accessibilityHint: [description, message, extra, readOnly && messages.readOnly].filter(Boolean).join(' ') || undefined,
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

export interface FieldMessageProps extends Pick<PassingProps, 'turn' | 'box' | 'aria-hidden'>, Pick<ViewProps, 'id' | 'testID'>, Pick<NativeProps, 'ref'> {
  message: string;
  status?: FieldProps['status'];
  /** İkon sütununun eni: Checkbox'ta ikon kutunun, cümle adın altına gelir. */
  lead?: number | undefined;
  gap?: number | undefined;
}

/** Sonuç cümlesi: kutunun altından iner, ikonu bir kez oturur, düzelince geldiği yere döner. Alanla birlikte gelen durur. */
export function FieldMessage({ message, status = 'default', turn, lead, gap, ...place }: FieldMessageProps) {
  const t = useTokens();
  const icon = useMoves('settle').arriving;
  return (
    <Passing {...place} turn={turn} way="above" style={[styles.message, { gap: gap ?? t.field.gap }]}>
      {(lead !== undefined || status !== 'default') && (
        <Animated.View style={[styles.lead, { width: lead }, turn[1] && icon]}>
          <StatusIcon status={status} />
        </Animated.View>
      )}
      <Text style={[t.type.helper, styles.shrink, { color: status === 'danger' ? t.text.danger : t.text.default, maxWidth: t.measure }]}>{message}</Text>
    </Passing>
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
  /** Alanın kabı: form hatadan sonra ekranı buraya kaydırır. */
  shell?: Ref<HostInstance> | undefined;
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
}

interface FieldTextProps extends Omit<TextProps, 'style' | 'ref'>, NativeProps<TextStyle> {}

/** Alanın adı ve boş bırakılabiliyorsa yanındaki söz. */
export function FieldLabel({ optional, style, children, ...text }: FieldTextProps & Pick<FieldProps, 'optional'>) {
  const messages = useMessages(commonTexts);
  const t = useTokens();
  return (
    <Text {...text} style={[t.type.label, { color: t.text.default }, style]}>
      {children}
      {optional && <FieldHint> {messages.optional}</FieldHint>}
    </Text>
  );
}

/** Alanın kısa açıklaması. */
export function FieldHint({ style, ...text }: FieldTextProps) {
  const t = useTokens();
  return <Text {...text} style={[t.type.helper, { color: t.text.soft }, style]} />;
}

/** Bütün alanların ortak iskeleti: etiket, açıklama, kutu, sonuç cümlesi. */
export function FieldShell({ label, hideLabel, description, message, status = 'default', optional, aside, group, legend, hug, shell, style, children }: FieldShellProps) {
  const t = useTokens();
  useStatusRules(status, message);
  const turn = useFresh(message);
  const shown = useRef(false);
  const hugItem = useRowItem();
  const wideItem = useWideItem();
  const legendType = useDisplayType(t.fieldset.legend);
  useAnnounce(message, shown);
  // Tek girişin adını giriş söyler. Grubun adını Android çevreden okur, iOS okumaz: orada etiketin kendisi okunur.
  const spoken = group !== undefined && Platform.OS === 'ios';
  const said = { message: message ?? '', status, turn };
  return (
    <MovingGroup>
      <View ref={shell} style={[{ gap: t.field.gap }, hug ? hugItem : wideItem, style]} role={group} aria-label={group ? label : undefined}>
        {hideLabel ? (
          spoken && <VisuallyHidden>{label}</VisuallyHidden>
        ) : (
          <FieldLabel style={legend && legendType} optional={optional} aria-hidden={!spoken}>
            {label}
          </FieldLabel>
        )}
        {description && <FieldHint aria-hidden={!group}>{description}</FieldHint>}
        {children}
        <Opening of={message} gap={t.field.gap}>
          {aside ? (
            <View style={[styles.foot, { gap: t.field.gap }]} aria-hidden={!group}>
              {message && <FieldMessage {...said} box={styles.shrink} />}
              <View style={[styles.aside, message ? styles.half : null]}>{aside}</View>
            </View>
          ) : (
            message && <FieldMessage {...said} aria-hidden={!group} />
          )}
        </Opening>
      </View>
    </MovingGroup>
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

const pills: ControlGroup = { shape: 'pill' };
const roundeds: ControlGroup = { shape: 'rounded' };

/** Girişin kutusu. Kendisi okunmaz ve odak almaz; içindeki giriş okunur. */
export function FieldBox({ size = 'md', shape, status = 'default', disabled, readOnly, multiline, focused, onPress, children }: FieldBoxProps) {
  const t = useTokens();
  useAdultOnly('xs', size === 'xs');
  const [hovered, setHovered] = useState(false);
  const height = t.field.height[size];
  const { pill, radius, room } = usePill(shape, height, t.field.radius[size]);
  const slop = touchSlop(t.size.touch, height);
  // Kenar sonucun rengine katmanla geçer. Düzelen alanda katman son rengiyle silinir.
  const [result, setResult] = useState(status);
  if (status !== 'default' && status !== result) setResult(status);
  const corner = multiline ? t.field.radius[size] : radius;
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
          borderColor: disabled ? t.field.disabledBorder : hovered ? t.field.borderHover : t.field.border,
          borderRadius: corner,
          backgroundColor: disabled ? t.field.disabledFill : readOnly ? t.field.readOnlyFill : t.field.fill,
        },
        multiline && styles.top,
        focused && focusRing(t),
      ]}
    >
      <StateLayer visible={!disabled && status !== 'default'} fill="transparent" border={statusBorder(t, result)} line={t.lineWidth.control} boxLine={t.lineWidth.control} radius={corner} />
      {/* İçindeki buton kutunun biçimini izler: iki köşe eş merkezli kalır. */}
      <ControlGroupContext value={pill && !multiline ? pills : roundeds}>
        <InkContext value={disabled ? t.field.disabledText : t.field.text}>{children}</InkContext>
      </ControlGroupContext>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  foot: { flexDirection: 'row', alignItems: 'flex-start' },
  message: { flexDirection: 'row' },
  lead: { flexDirection: 'row', justifyContent: 'center' },
  shrink: { flexShrink: 1 },
  aside: { marginStart: 'auto' },
  half: { maxWidth: '50%' },
  box: { flexDirection: 'row', alignItems: 'center' },
  top: { alignItems: 'flex-start' },
});
