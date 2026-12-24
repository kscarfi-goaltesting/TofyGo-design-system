import { StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { useControllableState, type SwitchProps as CoreSwitchProps } from '@tofygo/core';
import { CheckIcon } from '@tofygo/icons';
import { useTokens } from '../TofyProvider/context.ts';
import { Choice } from '../internal/choice.tsx';
import { useRowItem } from '../internal/container.tsx';
import { useDisabled } from '../internal/disabled.ts';
import { InkContext } from '../internal/ink.ts';
import { Mark } from '../internal/Mark.tsx';
import { transition } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { StateLayer } from '../internal/StateLayer.tsx';

export interface SwitchProps extends CoreSwitchProps, NativeProps {}

export function Switch({ label, description, checked, defaultChecked = false, onChange, size = 'md', disabled: off, testID, style, ref }: SwitchProps) {
  const rowItem = useRowItem();
  const disabled = useDisabled(off);
  const [on, setOn] = useControllableState({ value: checked, defaultValue: defaultChecked, onChange });
  return (
    <View style={[styles.root, rowItem, style]}>
      <Choice
        ref={ref}
        testID={testID}
        role="switch"
        checked={on}
        label={label}
        description={description}
        size={size}
        disabled={disabled}
        onPress={() => setOn(!on)}
        sound={on ? 'switch-off' : 'switch-on'}
        controlAt="end"
        control={<Track on={on} size={size} disabled={disabled} />}
      />
    </View>
  );
}

/** Açık ve kapalı yalnızca renkle değil, topuzun yeriyle ve içindeki onayla da ayrılır. */
function Track({ on, size, disabled }: { on: boolean; size: NonNullable<SwitchProps['size']>; disabled: boolean }) {
  const t = useTokens();
  const token = t.switch;
  const [width, height, knob, line] = [token.width[size], token.height[size], token.knob[size], t.lineWidth.control];
  const inset = (height - knob) / 2 - line;
  const border = disabled ? token.border.disabled : token.border.default;
  const filled = disabled ? token.track.disabled : token.track.on;
  return (
    <View aria-hidden style={{ width, height, borderWidth: line, borderColor: border, borderRadius: height / 2, backgroundColor: disabled ? token.track.disabled : token.track.off }}>
      <StateLayer visible={on} fill={filled} border={disabled ? border : filled} line={line} radius={height / 2} boxLine={line} />
      <Animated.View
        style={[
          styles.knob,
          { top: inset, left: inset, width: knob, height: knob, borderRadius: knob / 2, backgroundColor: disabled ? token.knobFill.disabled : token.knobFill.off, transform: [{ translateX: on ? width - height : 0 }] },
          transition(t.motion.toggle, 'transform'),
        ]}
      >
        <Animated.View style={[StyleSheet.absoluteFill, { borderRadius: knob / 2, backgroundColor: disabled ? token.knobFill.disabled : token.knobFill.on, opacity: on ? 1 : t.opacity.hidden }, transition(t.motion.state, 'opacity')]} />
        <View style={{ transform: [{ scale: token.markScale[size] }] }}>
          <InkContext value={disabled ? token.track.disabled : token.mark}>
            <Mark icon={CheckIcon} visible={on} />
          </InkContext>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { maxWidth: '100%' },
  knob: { position: 'absolute', alignItems: 'center', justifyContent: 'center' },
});
