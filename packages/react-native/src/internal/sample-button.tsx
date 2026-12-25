import { StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { Button, type ButtonProps } from '../Button/Button.tsx';
import { useTokens } from '../AppProvider/context.ts';
import { useFitItem } from './container.tsx';
import { transitions } from './motion.ts';
import { usePill } from './pill.ts';

export interface SampleButtonProps extends Pick<ButtonProps, 'icon' | 'size' | 'disabled' | 'accessibilityLabel' | 'onPress' | 'testID'> {
  children: string;
  /** Örnek sürüyor: butonun çevresinde izi açılır. */
  playing: boolean;
}

/** Ses ya da titreşim örneği. Butonun kendi sesi yoktur, örneğin başını örterdi. */
export function SampleButton({ playing, ...button }: SampleButtonProps) {
  const t = useTokens();
  const fitItem = useFitItem();
  const { halo, trace } = t.sampleButton;
  const key = button.size ?? 'default';
  const { radius } = usePill(undefined, t.button.height[key], t.button.radius[key]);
  return (
    <View style={[fitItem, styles.box]}>
      <Animated.View
        aria-hidden
        style={[
          styles.halo,
          { top: -halo, bottom: -halo, left: -halo, right: -halo, borderRadius: radius + halo, backgroundColor: trace, opacity: playing ? 1 : t.opacity.hidden, transform: [{ scale: playing ? 1 : t.scale.rest }] },
          transitions([t.motion.fade, 'opacity'], [t.motion.place, 'transform']),
        ]}
      />
      <Button {...button} variant="secondary" moment="listen" />
    </View>
  );
}

const styles = StyleSheet.create({
  box: { maxWidth: '100%' },
  halo: { position: 'absolute', pointerEvents: 'none' },
});
