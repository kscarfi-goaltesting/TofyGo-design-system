import { use, useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { ClipboardContext, CopyButtonTexts, letterWidth, useCopy, useFresh, useGroupSize, useMessages, warnOnce, type CopyButtonProps as CoreCopyButtonProps } from '@ds/core';
import { CheckIcon, CopyIcon } from '@ds/icons';
import { useTokens } from '../AppProvider/context.ts';
import { buttonColors } from '../Button/colors.ts';
import { Icon } from '../Icon/Icon.tsx';
import { useAdultOnly } from '../internal/adult-only.ts';
import { useAnnounce } from '../internal/announce.ts';
import { useFitItem } from '../internal/container.tsx';
import { useDisabled } from '../internal/disabled.ts';
import { FieldMessage } from '../internal/field.tsx';
import { IconSwap } from '../internal/icon-swap.tsx';
import { InkContext } from '../internal/ink.ts';
import { Mark } from '../internal/Mark.tsx';
import { transition } from '../internal/motion.ts';
import { MovingGroup, Passing } from '../internal/moving.tsx';
import type { NativeProps } from '../internal/native-props.ts';
import { usePill } from '../internal/pill.ts';
import { PressBox } from '../internal/press.tsx';
import { useWholeWords } from '../internal/whole-words.ts';

export interface CopyButtonProps extends CoreCopyButtonProps, NativeProps {}

/** Ölçüsü ve rengi Button ile IconButton'ınkidir. */
export function CopyButton({ value, label, iconOnly, variant = iconOnly ? 'quiet' : 'secondary', size: own, shape, onCopied, disabled: off, testID, style, ref }: CopyButtonProps) {
  useAdultOnly('CopyButton');
  warnOnce(!use(ClipboardContext) && 'CopyButton:clipboard', 'Telefonun panosu ayrı bir pakettedir. `npx expo install expo-clipboard` ile kur, sonra `<AppProvider clipboard={Clipboard.setStringAsync}>` ver.');
  const disabled = useDisabled(off);
  const size = useGroupSize(own);
  const texts = useMessages(CopyButtonTexts);
  const t = useTokens();
  const fitItem = useFitItem();
  const { phase, copy } = useCopy({ value, onCopied });
  const [under, setUnder] = useState(false);
  const copied = phase === 'copied';
  const failed = phase === 'failed';
  const turn = useFresh(failed);
  const shown = useRef(false);
  useAnnounce(copied ? texts.copied : failed ? texts.failed : undefined, shown);
  const press = () => {
    setUnder(false);
    void copy();
  };

  const key = size ?? 'default';
  const quiet = variant === 'quiet';
  const bare = quiet && iconOnly;
  const colors = disabled && !bare ? { ...t.button.disabled, pressed: t.button.disabled.fill } : buttonColors(t, variant);
  const ink = bare ? (disabled ? t.icon.disabled : t.icon.default) : colors.text;
  const line = quiet && !iconOnly && !disabled ? t.lineWidth.control : 0;
  const height = t.button.height[key];
  const { radius, room } = usePill(shape, height, t.button.radius[key]);
  const padding = t.button.padding[key] + room - line;
  const { gap } = t.button;
  const words = useWholeWords(label, t.button.type[key], letterWidth);
  const done = useWholeWords(texts.copied, t.button.type[key], letterWidth);
  const fade = transition(t.motion.fade, 'opacity');
  // Yazısız butonun yanında kod yazar. Yer darsa önce cümle daralır, kod bölünmez.
  const least = { minWidth: t.copyButton.message };
  const beside = iconOnly && fitItem?.flexShrink !== undefined && (failed ? [least, styles.first] : { flexShrink: 0 });
  // Cümle ikonun yanına gelir: kod da ikon da yerinde kalır. Yanına sığmazsa alta iner.
  const across = iconOnly && !under;
  const place = (width: number) => iconOnly && failed && setUnder(width < height + t.field.gap + least.minWidth);
  return (
    <MovingGroup>
      <View onLayout={(event) => place(event.nativeEvent.layout.width)} style={[styles.root, across && styles.across, { gap: t.field.gap }, fitItem, beside, style]}>
        <PressBox
          ref={ref}
          testID={testID}
          onPress={press}
          inactive={disabled}
          pressedFill={colors.pressed}
          radius={radius}
          line={line}
          touch={{ width: height, height }}
          aria-label={label}
          style={[
            styles.box,
            { minWidth: height, minHeight: height, borderWidth: line, borderColor: t.button.quiet.border, backgroundColor: colors.fill },
            !iconOnly && { paddingHorizontal: padding, paddingVertical: t.button.paddingBlock[key] - line },
          ]}
        >
          <InkContext value={ink}>
            {iconOnly ? (
              <IconSwap icon={CopyIcon} next={CheckIcon} swapped={copied} />
            ) : (
              <>
                <Animated.View style={[styles.content, styles.within, { gap, opacity: copied ? t.opacity.hidden : 1 }, fade]}>
                  <Icon icon={CopyIcon} tone="inherit" />
                  <Text style={[words.type, styles.label, { color: ink }]} onTextLayout={words.onTextLayout}>
                    {label}
                  </Text>
                </Animated.View>
                {/* İkinci sözün yeri baştan ayrılır: söz değişince komşular kaymaz. */}
                <View style={[styles.content, styles.within, styles.reserve, { gap }]} aria-hidden>
                  <View style={{ width: t.size.icon.sm }} />
                  <Text style={[done.type, styles.label]} onTextLayout={done.onTextLayout}>
                    {texts.copied}
                  </Text>
                </View>
                <Animated.View style={[styles.content, styles.over, { gap, paddingHorizontal: padding, opacity: copied ? 1 : t.opacity.hidden }, fade]} aria-hidden>
                  <Mark icon={CheckIcon} visible={copied} />
                  <Text style={[done.type, styles.label, { color: ink }]}>{texts.copied}</Text>
                </Animated.View>
              </>
            )}
          </InkContext>
        </PressBox>
        {failed && <FieldMessage message={texts.failed} status="not-yet" turn={turn} box={across ? { ...least, flexShrink: 1 } : undefined} />}
        {failed && !iconOnly && (
          <Passing turn={turn} way="above" box={styles.within} style={[styles.value, { padding: t.copyButton.value.padding, borderRadius: t.copyButton.value.radius, backgroundColor: t.copyButton.value.fill }]}>
            <Text selectable style={[t.copyButton.value.type, { color: t.copyButton.value.text }]}>
              {value}
            </Text>
          </Passing>
        )}
      </View>
    </MovingGroup>
  );
}

const styles = StyleSheet.create({
  root: { alignItems: 'flex-start', maxWidth: '100%' },
  across: { flexDirection: 'row', alignItems: 'center' },
  first: { flexShrink: 9999 },
  box: { alignItems: 'center', justifyContent: 'center', maxWidth: '100%' },
  content: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  // `over` bu sınırı almaz: Yoga `100%`ü iç boşluk çıkmış genişlikten ölçer, kenarlara dayanan katman sola kayar.
  within: { maxWidth: '100%' },
  over: { ...StyleSheet.absoluteFill, pointerEvents: 'none' },
  reserve: { height: 0, overflow: 'hidden' },
  // İkon hep vardır: bölünen yazı ortaya toplanmaz, ikonun yanından başlar.
  label: { flexShrink: 1 },
  value: { alignSelf: 'flex-start' },
});
