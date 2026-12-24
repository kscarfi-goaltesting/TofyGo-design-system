import { Image, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { stampSources } from '@tofygo/art/native';
import { animate, fade, useTokens, type Keyframes } from '@tofygo/react-native';

export default function StampPress() {
  const t = useTokens();
  // Yukarıda bekler, hızlı basar. Bekleme token'ın içindedir.
  const press: Keyframes = {
    from: { transform: [{ rotate: `${t.tilt.stamp}deg` }, { scale: t.scale.stamp }] },
    to: { transform: [{ rotate: `${t.tilt.stamp}deg` }, { scale: 1 }] },
  };
  // Bastıktan sonra mürekkep halkası açılır ve söner: iz bırakır.
  const ring: Keyframes = {
    '0%': { opacity: 0, transform: [{ scale: 0.8 }] },
    '20%': { opacity: 1, transform: [{ scale: 0.9 }] },
    '100%': { opacity: 0, transform: [{ scale: t.scale.stamp }] },
  };

  return (
    <View style={{ alignItems: 'center', justifyContent: 'center' }}>
      <Animated.View
        style={[
          // token-dışı: örnek damganın ölçüsü
          { position: 'absolute', width: 128, height: 128, borderRadius: t.radius.full, borderWidth: t.lineWidth.focus, borderColor: t.tone.paper.paw },
          animate([ring, t.motion.stampRing]),
        ]}
      />
      <Animated.View style={animate([press, t.motion.stampPress], [fade, t.motion.fade])}>
        {/* token-dışı: örnek damganın ölçüsü */}
        <Image source={stampSources.istanbul} accessibilityLabel="Istanbul stamp" style={{ width: 128, height: 128 }} />
      </Animated.View>
    </View>
  );
}
