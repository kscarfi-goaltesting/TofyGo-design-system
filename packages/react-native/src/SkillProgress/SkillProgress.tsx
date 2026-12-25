import { useEffect, useEffectEvent } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SkillProgressTexts, skillNames, timing, useMessages, useSkillProgress, type SkillProgressProps as CoreSkillProgressProps, type Skill } from '@ds/core';
import { ListeningIcon, ReadingIcon, SpeakingIcon, WritingIcon } from '@ds/icons';
import { Icon } from '../Icon/Icon.tsx';
import { useEffects, useReducedMotion, useTokens } from '../AppProvider/context.ts';
import { InkContext } from '../internal/ink.ts';
import { useMoment } from '../internal/moment.ts';
import { animate, curve, fade, type Keyframes } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { EmblemGlyph } from '../internal/emblem.tsx';
import { fromTokens } from '../internal/styles.ts';

export interface SkillProgressProps extends CoreSkillProgressProps, NativeProps {}

const icons = { reading: ReadingIcon, listening: ListeningIcon, speaking: SpeakingIcon, writing: WritingIcon };

/** Kaldır 120, bas 80, otur 140. Kareler `SkillProgress.css` ile aynıdır. */
const press = fromTokens<Keyframes>((t) => ({
  '0%': { transform: [{ scale: 1 }], animationTimingFunction: curve(t.ease.lift) },
  '35.3%': { transform: [{ scale: t.scale.lifted }], animationTimingFunction: curve(t.ease.press) },
  '58.8%': { transform: [{ scale: t.scale.pressed }], animationTimingFunction: curve(t.ease.settle) },
  '100%': { transform: [{ scale: 1 }] },
}));
const fill: Keyframes = { '0%': { opacity: 0 }, '35.3%': { opacity: 0 }, '58.8%': { opacity: 1 }, '100%': { opacity: 1 } };

export function SkillProgress({ skills, current, size = 'md', city, cityId, showLabels, testID, style, ref }: SkillProgressProps) {
  const messages = useMessages(SkillProgressTexts);
  const effects = useEffects();
  const t = useTokens();
  const token = t.skillProgress;
  const reduced = useReducedMotion();
  const { done, filling, duration, isDone, has } = useSkillProgress({ skills, cityId });
  // Gövde son parçadan sonra dolar.
  const { playing } = useMoment(filling.length > 0 ? `${cityId}|${done.join()}` : null, duration + (isDone ? timing.emblemFill : 0));

  const land = useEffectEvent((skill: Skill) => {
    effects.sound(`skill-${skill}`);
    effects.haptic('stamp');
  });
  useEffect(() => {
    if (!playing) return;
    // Nota parça yere değerken çalar: kalkış ve basışın ortası.
    const timers = filling.map(({ skill, delay }) => setTimeout(land, delay + timing.emblemFill / 2, skill));
    return () => timers.forEach(clearTimeout);
  }, [playing, filling]);

  // Biten beceri sıradaki olamaz: uygulama geç kalsa da dolu parça dolu kalır.
  const next = current && !has(current) ? current : undefined;
  const moment = { duration: timing.emblemFill, delay: 0, easing: t.ease.lift };
  const pressing = (delay: number) => (reduced ? null : animate([press(t), moment, { delay }]));
  const coloring = (delay: number) => (reduced ? animate([fade, t.motion.reduced]) : animate([fill, moment, { delay }]));
  const delayOf = (index: number) => (playing ? filling.find(({ skill }) => skill === skillNames[index])?.delay : undefined);
  return (
    <View ref={ref} testID={testID} role="img" accessible aria-label={messages.summary(done, city)} style={[styles.box, { gap: token.gap }, style]}>
      <EmblemGlyph
        size={token.size[size]}
        empty={token.empty}
        full={token.full}
        waiting={next && { index: skillNames.indexOf(next), line: { color: token.next, width: token.line[size], dash: token.dash[size] } }}
        segmentStyle={(index) => {
          const delay = delayOf(index);
          return delay === undefined ? null : pressing(delay);
        }}
        fullStyle={(index) => {
          const delay = delayOf(index);
          return [has(skillNames[index]!) && styles.full, delay !== undefined && coloring(delay)];
        }}
        baseStyle={[styles.pad, playing && isDone && pressing(duration)]}
        baseFullStyle={[isDone && styles.full, playing && isDone && coloring(duration)]}
      />
      {showLabels && (
        <View style={[styles.labels, { gap: token.gap }]}>
          {skillNames.map((skill) => (
            <View key={skill} style={[styles.label, { gap: token.labelGap }]}>
              {/* Bitenin ikonu parçasıyla aynı renktedir. Bekleyenin ikonu adının rengini alır: boş parçanın rengi zeminde seçilmez. */}
              <InkContext value={has(skill) ? token.full : skill === next ? t.text.default : t.text.soft}>
                <Icon icon={icons[skill]} tone="inherit" />
              </InkContext>
              {/* Sıradaki belliyse tek kalın ad odur: göz bitene değil, şimdi yapılacak işe gider. */}
              <Text style={[(next ? skill === next : has(skill)) ? t.type.helperStrong : t.type.helper, { color: has(skill) || skill === next ? t.text.default : t.text.soft }]}>{messages[skill]}</Text>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { alignItems: 'center', maxWidth: '100%' },
  labels: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' },
  label: { alignItems: 'center', maxWidth: '100%' },
  full: { opacity: 1 },
  // Gövde kendi ortasından büyür.
  pad: { transformOrigin: '50% 69%' },
});
