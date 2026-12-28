import type { ReactNode, Ref } from 'react';
import { StyleSheet, Text, View, type HostInstance } from 'react-native';
import Animated from 'react-native-reanimated';
import { commonTexts, useMessages, useMoment, type FieldStatus, type MomentName } from '@ds/core';
import { CheckIcon, MinusIcon, type IconData } from '@ds/icons';
import { overrideColors, type Tokens } from '@ds/tokens/native';
import { Icon } from '../Icon/Icon.tsx';
import { TokensContext, useTokens } from '../AppProvider/context.ts';
import { restOfRow } from './container.tsx';
import { InkContext } from './ink.ts';
import { BesideLine } from './line-box.tsx';
import { Mark } from './Mark.tsx';
import { transitions } from './motion.ts';
import { PressBox } from './press.tsx';
import { StateLayer } from './StateLayer.tsx';
import { fromTokens } from './styles.ts';

export type ChoiceSize = 'sm' | 'md' | 'lg';

export interface ChoiceBoxProps {
  /** Kutu birden çok seçim içindir, yuvarlak tek seçim için. */
  kind?: 'checkbox' | 'radio' | undefined;
  checked: boolean;
  /** Alt seçeneklerin bir kısmı işaretli: onay yerine çizgi. */
  indeterminate?: boolean | undefined;
  size?: ChoiceSize | undefined;
  status?: FieldStatus | undefined;
  disabled?: boolean | undefined;
  readOnly?: boolean | undefined;
}

/** Seçimin çizimi: boş bir damga yeri ve üstüne basılan işaret. Durumu ekran okuyucuya satır söyler. */
export function ChoiceBox({ kind = 'checkbox', checked, indeterminate = false, size = 'md', status = 'default', disabled, readOnly }: ChoiceBoxProps) {
  const t = useTokens();
  const token = t.choice;
  const radio = kind === 'radio';
  const filled = checked || indeterminate;
  const side = token.box[size];
  const line = t.lineWidth.control;
  const radius = radio ? side / 2 : Math.min(token.boxRadius, side * token.boxRoundest);
  // Doğru rengi yalnızca seçilendedir: boş kutu yeşil olsaydı yanlış şık doğru görünürdü.
  const correct = status === 'correct' && filled;
  const ink = disabled ? token.mark.disabled : correct ? token.mark.correct : token.mark.default;
  const mark = [styles.mark, { transform: [{ scale: token.markScale[size] }] }];
  const icon = size === 'lg' ? 'md' : 'sm';
  const border = disabled ? token.border.disabled : status === 'not-yet' ? token.border.notYet : status === 'danger' ? token.border.danger : token.border.default;
  return (
    <View
      aria-hidden
      style={{ width: side, height: side, borderWidth: line, borderColor: border, borderRadius: radius, backgroundColor: disabled ? token.fill.disabled : readOnly ? token.fill.readOnly : token.fill.default }}
    >
      <StateLayer visible={filled} fill={disabled ? token.fill.disabled : correct ? token.fill.correct : token.fill.selected} border={disabled ? border : undefined} line={line} radius={radius} boxLine={line} />
      <InkContext value={ink}>
        {radio ? (
          <View style={styles.mark}>
            <Dot visible={filled} size={token.dot[size]} color={ink} />
          </View>
        ) : (
          <>
            <View style={mark}>
              <Mark icon={CheckIcon} visible={checked && !indeterminate} size={icon} />
            </View>
            <View style={mark}>
              <Mark icon={MinusIcon} visible={indeterminate} size={icon} />
            </View>
          </>
        )}
      </InkContext>
    </View>
  );
}

function Dot({ visible, size, color }: { visible: boolean; size: number; color: string }) {
  const t = useTokens();
  return (
    <Animated.View
      style={[
        { width: size, height: size, borderRadius: size / 2, backgroundColor: color, opacity: visible ? 1 : t.opacity.hidden, transform: [{ scale: visible ? 1 : t.scale.mark }] },
        transitions([t.motion.fade, 'opacity'], [t.motion.check, 'transform']),
      ]}
    />
  );
}

/** Kapalı satırda açıklama ve ikon da adın rengindedir. */
const inactiveTokens = fromTokens((t: Tokens) => overrideColors(t, { 'text.soft': t.text.disabled, 'icon.primary': t.text.disabled }));

export interface ChoiceProps {
  role: 'checkbox' | 'radio' | 'switch';
  checked: boolean | 'mixed';
  label: string;
  hideLabel?: boolean | undefined;
  description?: string | undefined;
  /** Adın ve açıklamanın dışında kalan, ekran okuyucunun söylediği cümle. */
  hint?: string | undefined;
  /** Listedeki sıra: "1 of 3". Web'de bunu tarayıcı söyler. */
  position?: string | undefined;
  icon?: IconData | undefined;
  size?: ChoiceSize | undefined;
  disabled?: boolean | undefined;
  readOnly?: boolean | undefined;
  onPress: () => void;
  moment?: MomentName | null | undefined;
  /** Kutu, yuvarlak ya da anahtar. Yalnızca çizimdir. */
  control: ReactNode;
  /** Kutu yazıdan önce, anahtar sonra durur. */
  controlAt?: 'start' | 'end' | undefined;
  /** Yan yana dizide satır yazısı kadar yer tutar. */
  inline?: boolean | undefined;
  onFocusChange?: ((focused: boolean) => void) | undefined;
  /** `false`: odak halkasını, satırı ve altındaki cümleyi birlikte saran çevre çizer. */
  ring?: boolean | undefined;
  testID?: string | undefined;
  ref?: Ref<HostInstance> | undefined;
}

/** Seçilen satır: çizim, ad ve açıklama. Satırın tamamı basılır ve ekran okuyucu için tek öğedir. */
export function Choice({ role, checked, label, hideLabel, description, hint, position, icon, size = 'md', disabled, readOnly, onPress, moment = 'select', control, controlAt = 'start', inline, onFocusChange, ring, testID, ref }: ChoiceProps) {
  const ask = useMoment();
  const messages = useMessages(commonTexts);
  const outer = useTokens();
  const t = disabled ? inactiveTokens(outer) : outer;
  const token = t.choice;
  const type = token.type[size];
  // An değişiklikten sonra istenir: efektleri açan anahtarın kendi sesi de duyulur.
  const press = () => {
    onPress();
    ask(moment);
  };
  // Kutu yazının ilk satırıyla ortalanır; yazı uzayınca kutu aşağı kaymaz.
  const side = (
    <BesideLine type={type} gap={token.gap}>
      {control}
      {icon && <Icon icon={icon} tone="primary" />}
    </BesideLine>
  );
  return (
    <TokensContext value={t}>
      <PressBox
        ref={ref}
        testID={testID}
        role={role}
        aria-checked={checked}
        aria-label={label}
        accessibilityHint={[description, hint, readOnly && messages.readOnly].filter(Boolean).join(' ') || undefined}
        accessibilityValue={position ? { text: position } : undefined}
        onPress={readOnly ? undefined : press}
        inactive={disabled}
        onFocusChange={onFocusChange}
        ring={ring}
        still={readOnly}
        moment={null}
        pressedFill={readOnly ? 'transparent' : token.pressed}
        radius={token.radius}
        style={[
          styles.row,
          {
            minHeight: token.height[size],
            maxWidth: token.maxWidth + 2 * token.bleed,
            // Basılı ton yazının hizasından taşar; kutu öbür alanlarla aynı hizada kalır.
            marginHorizontal: inline ? 0 : -token.bleed,
            paddingHorizontal: token.bleed,
            paddingVertical: token.paddingBlock,
          },
          inline && styles.inline,
        ]}
      >
        <View style={[styles.content, { gap: token.gap }]}>
          {controlAt === 'start' && side}
          {!hideLabel && (
            <View style={[controlAt === 'end' ? styles.text : styles.fit, { gap: token.textGap }]}>
              <Text style={[type, { maxWidth: t.measure, color: disabled ? t.text.disabled : t.text.default }]}>{label}</Text>
              {description && <Text style={[t.type.helper, { maxWidth: t.measure, color: t.text.soft }]}>{description}</Text>}
            </View>
          )}
          {controlAt === 'end' && side}
        </View>
      </PressBox>
    </TokensContext>
  );
}

const styles = StyleSheet.create({
  row: { justifyContent: 'center' },
  inline: { flexShrink: 1, maxWidth: '100%' },
  content: { flexDirection: 'row', alignItems: 'flex-start' },
  text: restOfRow,
  fit: { flexShrink: 1 },
  mark: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center' },
});
