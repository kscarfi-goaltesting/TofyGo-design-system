import { useEffect, useEffectEvent, useRef, type ComponentRef } from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';
import lottie from 'lottie-web/build/player/lottie_light.js';

interface LottieViewProps {
  source: { uri: string };
  loop?: boolean;
  autoPlay?: boolean;
  style?: StyleProp<ViewStyle>;
  onAnimationLoaded?: () => void;
  onAnimationFinish?: (cancelled: boolean) => void;
}

/** `lottie-react-native` yerine geçer, yalnızca tarayıcıdaki önizlemede. Cihazda gerçek paket çalışır. */
export default function LottieView({ source, loop = true, autoPlay = false, style, onAnimationLoaded, onAnimationFinish }: LottieViewProps) {
  const box = useRef<ComponentRef<typeof View>>(null);
  const loaded = useEffectEvent(() => onAnimationLoaded?.());
  const finished = useEffectEvent((cancelled: boolean) => onAnimationFinish?.(cancelled));
  useEffect(() => {
    const player = lottie.loadAnimation({ container: box.current as unknown as Element, renderer: 'svg', path: source.uri, loop, autoplay: autoPlay });
    player.addEventListener('DOMLoaded', () => loaded());
    player.addEventListener('complete', () => finished(false));
    return () => player.destroy();
  }, [source.uri, loop, autoPlay]);
  return <View ref={box} style={style} />;
}
