import { Pressable, StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { Path, Svg } from 'react-native-svg';
import { emblemShape, logoGlyphs, logoShape } from '@ds/brand';
import { letterDelays, LogoTexts, useMessages, useOpening, type AppOpeningProps as CoreAppOpeningProps, type OpeningPhase } from '@ds/core';
import { Spinner } from '../Spinner/Spinner.tsx';
import { Surface } from '../Surface/Surface.tsx';
import { useReducedMotion, useTokens } from '../AppProvider/context.ts';
import { EmblemPrint } from '../internal/emblem.tsx';
import { animate, fade } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { fromTokens } from '../internal/styles.ts';

export interface AppOpeningProps extends CoreAppOpeningProps, NativeProps {}

const delays = letterDelays(logoGlyphs.length, emblemShape.own);
const ratio = logoShape.width / logoShape.height;

/** Ağır kalkar, hızlı basar, iz bırakır. */
const lift = fromTokens((t) => ({ from: { opacity: 0, transform: [{ scale: t.scale.pressed }] }, to: { opacity: 1, transform: [{ scale: t.scale.lifted }] } }));
const press = fromTokens((t) => ({ from: { opacity: 1, transform: [{ scale: t.scale.lifted }] }, to: { opacity: 1, transform: [{ scale: t.scale.pressed }] } }));
const spread = fromTokens((t) => ({ from: { opacity: 1, transform: [{ scale: t.scale.pressed }] }, to: { opacity: 0, transform: [{ scale: t.scale.stamp }] } }));
const grow = fromTokens((t) => ({ from: { opacity: 0, transform: [{ scale: t.appOpening.printFrom }] }, to: { opacity: 1, transform: [{ scale: 1 }] } }));
const land = { from: { opacity: 0, transform: [{ translateY: '-40%' }] }, to: { opacity: 1, transform: [{ translateY: '0%' }] } } as const;

/** Marka filminin kısa hâli: amblem kalkar, basar, dev izine dönüşür; harfler tek tek yerine iner. Biçimler markanın dosyasındandır. */
export function AppOpening({ ready, onFinish, testID, style, ref }: AppOpeningProps) {
  const messages = useMessages(LogoTexts);
  const reduced = useReducedMotion();
  const { phase, skip } = useOpening({ ready, reduced, onFinish });
  // İz ekranın temasındadır. Yüzeyin içi koyu temadır, orada okunsa iz zeminden kopar.
  const trace = useTokens().tone.brand.emblem;
  return (
    <Surface ref={ref} testID={testID} tone="brand" padding="none" fill style={style}>
      <Pressable accessible={false} android_disableSound onPressIn={skip} style={styles.stage}>
        <Stage phase={phase} reduced={reduced} name={messages.alt} trace={trace} />
      </Pressable>
    </Surface>
  );
}

/** Harflerin rengi yüzeyindir, bu yüzden yüzeyin içindedir. */
function Stage({ phase, reduced, name, trace }: { phase: OpeningPhase; reduced: boolean; name: string; trace: string }) {
  const t = useTokens();
  const playing = phase === 'playing';
  const token = t.appOpening;
  const { emblem: size, print, word } = token;
  return (
    <Animated.View style={[styles.stage, reduced && animate([fade, t.motion.reduced])]}>
      {emblemShape.own && (
        <>
          {/* Marka filmindeki gibi sola yatar. */}
          <View aria-hidden style={[styles.middle, { transform: [{ rotate: `${-t.tilt.emblem}deg` }] }]}>
            <Animated.View style={playing && animate([grow(t), t.motion.launchPrint])}>
              <EmblemPrint size={print} color={trace} />
            </Animated.View>
          </View>
          <View aria-hidden style={styles.middle}>
            <Animated.View style={[{ opacity: t.opacity.hidden }, playing && animate([lift(t), t.motion.emblemLift], [press(t), t.motion.emblemPress], [spread(t), t.motion.launchPrint])]}>
              <EmblemPrint size={size} color={t.logo.first} />
            </Animated.View>
          </View>
        </>
      )}
      <View role="img" aria-label={name} accessible style={[styles.word, { width: word }]}>
        {logoGlyphs.map(({ part, d }, index) => (
          // Her harf kendi katmanındadır: çizim yeniden hesaplanmaz, yalnızca yeri değişir.
          <Animated.View key={index} style={[StyleSheet.absoluteFill, playing && animate([land, t.motion.launchLetter, { delay: delays[index]! }])]}>
            <Svg width="100%" height="100%" viewBox={logoShape.viewBox}>
              <Path d={d} fill={t.logo[part]} fillRule={logoShape.fillRule} />
            </Svg>
          </Animated.View>
        ))}
      </View>
      {phase === 'waiting' && (
        // Yeri ayrılmaz: bekleme işareti gelince logo kıpırdamaz. Bir saniyeden kısa beklemede görünmez, süreyi kendisi tutar.
        <View style={[styles.wait, { marginTop: token.waitGap }]}>
          <Spinner />
        </View>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  stage: { flexGrow: 1, alignItems: 'center', justifyContent: 'center', overflow: 'hidden', alignSelf: 'stretch' },
  middle: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center' },
  word: { maxWidth: '80%', aspectRatio: ratio },
  wait: { position: 'absolute', top: '50%' },
});
