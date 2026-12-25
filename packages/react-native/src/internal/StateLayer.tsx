import { StyleSheet } from 'react-native';
import Animated from 'react-native-reanimated';
import { useTokens } from '../AppProvider/context.ts';
import { transition } from './motion.ts';

export interface StateLayerProps {
  visible: boolean;
  fill: string;
  border?: string | undefined;
  /** Durum kenarının kalınlığı. */
  line?: number | undefined;
  radius: number;
  /** Kutunun kendi kenarı: katman onun üstüne biner. */
  boxLine?: number | undefined;
  /** Dokunuş hareketi yarıda kestiyse geçiş oynamaz. */
  settled?: boolean | undefined;
  /** Eşleşen çiftin ikinci kartı biraz sonra basar. */
  delay?: number | undefined;
  /** Yeniden basılınca kapanan seçimde basılı ton seçimin de üstünde görünür. */
  under?: boolean | undefined;
}

/** Durum katmanı: seçili, doğru ya da henüz değil. Rengi ve kenarı öğenin üstüne `opacity` ile gelir. */
export function StateLayer({ visible, fill, border = 'transparent', line = 0, radius, boxLine = 0, settled, delay, under }: StateLayerProps) {
  const t = useTokens();
  const edge = -boxLine;
  return (
    <Animated.View
      style={[
        styles.layer,
        under && styles.under,
        { top: edge, bottom: edge, left: edge, right: edge, borderWidth: line, borderColor: border, borderRadius: radius, backgroundColor: fill, opacity: visible ? t.opacity.pressed : t.opacity.hidden },
        !settled && transition(t.motion.state, 'opacity', delay),
      ]}
    />
  );
}

const styles = StyleSheet.create({ layer: { position: 'absolute', pointerEvents: 'none' }, under: { zIndex: -1 } });
