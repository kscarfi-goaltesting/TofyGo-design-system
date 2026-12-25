import { useState, type ReactNode, type Ref } from 'react';
import { Platform, Pressable, StyleSheet, Text, View, type AccessibilityProps, type HostInstance, type LayoutChangeEvent, type Role } from 'react-native';
import Animated from 'react-native-reanimated';
import type { ChoiceOption, ControlSize, FieldProps, ShapedProps } from '@ds/core';
import { CheckIcon, ChevronDownIcon } from '@ds/icons';
import { Icon } from '../Icon/Icon.tsx';
import { useTokens } from '../AppProvider/context.ts';
import { restOfRow } from './container.tsx';
import { FieldBox, useFieldLabel } from './field.tsx';
import { InkContext } from './ink.ts';
import { Mark } from './Mark.tsx';
import { transition } from './motion.ts';
import { usePill } from './pill.ts';
import { PressBox } from './press.tsx';

/** Alanın boyuna uyan satır boyu. */
const optionSizes = { xs: 'sm', sm: 'sm', md: 'md', lg: 'lg', xl: 'lg' } as const satisfies Record<ControlSize, string>;

/** Native `option` rolünü bilmez, web görünümü listenin içinde onu ister. */
const web = Platform.OS === 'web';
const optionRole: Role = web ? 'option' : 'button';
const listRole = (web ? 'listbox' : 'list') as Role;

export interface OptionListProps {
  id?: string | undefined;
  label: string;
  options: readonly ChoiceOption[];
  value: string | null;
  size: ControlSize;
  onChoose: (value: string) => void;
  /** Seçili satırın listedeki yeri: uzun liste oradan açılır. */
  onChosenLayout?: ((event: LayoutChangeEvent) => void) | undefined;
}

/** Select, Combobox ve TagInput listesindeki satırlar. Görünüşü menü satırıyla aynıdır. */
export function OptionList({ id, label, options, value, size: field, onChoose, onChosenLayout }: OptionListProps) {
  const t = useTokens();
  const token = t.option;
  const size = optionSizes[field];
  const hasIcons = options.some((option) => option.icon);
  return (
    <View id={id} role={listRole} aria-label={label}>
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <View key={option.value} role={web ? 'presentation' : undefined} onLayout={selected ? onChosenLayout : undefined}>
            <PressBox
              role={optionRole}
              aria-selected={selected}
              // Web görünümü adı satırın yazısından okur.
              aria-label={web ? undefined : [option.label, option.description].filter(Boolean).join(', ')}
              accessibilityLanguage={option.lang}
              onPress={() => onChoose(option.value)}
              inactive={option.disabled}
              sound="select"
              still
              pressedFill={token.pressed}
              radius={token.radius}
              style={[styles.row, { minHeight: Math.max(token.height[size], t.size.touch), gap: token.gap[size], paddingHorizontal: token.padding[size], paddingVertical: token.paddingBlock }]}
            >
              {hasIcons && (
                <View style={{ width: t.size.icon.sm }}>
                  {option.icon && (
                    <InkContext value={option.disabled ? token.icon.disabled : token.icon.default}>
                      <Icon icon={option.icon} tone="inherit" />
                    </InkContext>
                  )}
                </View>
              )}
              <View style={styles.text}>
                <Text style={[token.type[size], { color: option.disabled ? token.text.disabled : token.text.default }]}>{option.label}</Text>
                {option.description && <Text style={[token.description, { color: option.disabled ? token.text.disabled : token.text.soft }]}>{option.description}</Text>}
              </View>
              <Mark icon={CheckIcon} visible={selected} tone="primary" />
            </PressBox>
          </View>
        );
      })}
    </View>
  );
}

/** Satır yokken: bekleme ya da boş sonuç cümlesi. Yazısı satırlarla aynı hizadadır. */
export function OptionNotice({ children }: { children: ReactNode }) {
  const t = useTokens();
  return (
    <View style={[styles.notice, { minHeight: t.size.touch, paddingHorizontal: t.option.padding.md, paddingVertical: t.option.paddingBlock }]}>
      <Text style={[t.option.type.sm, { color: t.option.text.soft }]}>{children}</Text>
    </View>
  );
}

export interface OptionFieldProps extends Omit<FieldProps, 'hideLabel' | 'testID'>, ShapedProps {
  /** Seçili olan. Yoksa `placeholder` yazar. */
  option: ChoiceOption | undefined;
  placeholder: string;
  size: ControlSize;
  open: boolean;
  onOpen: () => void;
  /** Açılan bölümün `id`si: web görünümü alanı listeye bununla bağlar. */
  controls: string;
  /** Kutunun genişliği: geniş pencerede liste de o kadardır. */
  onWidth?: ((width: number) => void) | undefined;
  /** Okun yanında duran buton: temizle. */
  action?: ReactNode;
  testID?: string | undefined;
  ref?: Ref<HostInstance> | undefined;
}

/** Listeyi açan kutu. Görünüşü TextField ile aynıdır ama içine yazılmaz; her yerine basılır. */
export function OptionField({ option, placeholder, size, shape, open, onOpen, controls, onWidth, action, testID, ref, ...field }: OptionFieldProps) {
  const t = useTokens();
  const [focused, setFocused] = useState(false);
  const { status, disabled, readOnly } = field;
  const line = t.lineWidth.control;
  const inset = size === 'xl' ? 0 : t.fieldAction.inset[size];
  const { pill, room } = usePill(shape, t.field.height[size], t.field.radius[size]);
  const padding = t.field.padding[size] + room;
  // Hapın ucunda ok, alanların içindeki butonlarla aynı dikey çizgidedir: yarım dairenin merkezi.
  const pull = pill ? (t.field.height[size] - t.size.icon.sm) / 2 - padding : 0;
  const inactive = disabled === true || readOnly === true;
  const text = option?.label ?? (readOnly ? '' : placeholder);
  const color = disabled ? t.field.disabledText : option ? t.field.text : t.field.placeholder;
  // Native değeri addan ayrı okur; web görünümü içindeki yazıyı değer sayar.
  const spoken: AccessibilityProps & { 'aria-controls'?: string | undefined } = web ? { 'aria-controls': open ? controls : undefined } : { accessibilityValue: { text } };
  return (
    <FieldBox size={size} shape={shape} status={status} disabled={disabled} readOnly={readOnly} focused={focused} onPress={inactive ? undefined : onOpen}>
      <Pressable
        android_disableSound
        ref={ref}
        testID={testID}
        role="combobox"
        {...useFieldLabel(field)}
        {...spoken}
        aria-expanded={open}
        aria-disabled={inactive}
        // react-native-web `aria-disabled` değerini ezer ve yalnızca `disabled`a bakar.
        {...(web && { disabled: inactive })}
        focusable
        onPress={inactive ? undefined : onOpen}
        // Native odağı yalnızca klavyeyle verir; web görünümünde tarayıcıya sorulur.
        onFocus={({ target }) => setFocused(!web || (target as unknown as Element).matches(':focus-visible'))}
        onBlur={() => setFocused(false)}
        onLayout={({ nativeEvent }) => onWidth?.(nativeEvent.layout.width)}
        // Kutunun kenarıyla birlikte tamamını kaplar: liste yerini ve genişliğini ondan ölçer.
        style={[styles.control, { gap: t.field.gap, minHeight: t.field.height[size], marginVertical: -line, marginStart: -padding, paddingStart: padding, marginEnd: action ? 0 : -padding, paddingEnd: action ? 0 : padding }]}
      >
        {option?.icon && <Icon icon={option.icon} tone={disabled ? 'inherit' : 'soft'} />}
        <Text style={[t.field.type[size], styles.value, { color, paddingVertical: t.optionList.valuePadding[size] }]}>
          {text}
        </Text>
        {!action && !readOnly && <Arrow open={open} disabled={disabled} pull={pull} />}
      </Pressable>
      {/* Ok web'de kendi butonundadır, burada kutunun parçası. Aradaki boşluk o butonun payı kadardır: oka dokunan parmak temizlemez. */}
      {action && <View style={{ marginEnd: (t.field.height[size] - t.size.icon.sm) / 2 - line - inset }}>{action}</View>}
      {action && !readOnly && <Arrow open={open} disabled={disabled} pull={pull} />}
    </FieldBox>
  );
}

/** Listenin açık olduğunu gösteren ok. */
function Arrow({ open, disabled, pull }: { open: boolean; disabled: boolean | undefined; pull: number }) {
  const t = useTokens();
  return (
    <Animated.View style={[{ marginEnd: pull, transform: [{ rotate: open ? '180deg' : '0deg' }] }, transition(t.motion.open, 'transform')]}>
      <Icon icon={ChevronDownIcon} tone={disabled ? 'inherit' : 'soft'} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  text: restOfRow,
  notice: { justifyContent: 'center' },
  // Halkayı kutu çizer, web görünümünde tarayıcı ikincisini eklemesin.
  control: { ...restOfRow, flexDirection: 'row', alignItems: 'center', outlineWidth: 0, outlineStyle: 'solid' },
  value: restOfRow,
});
