import { memo, use, useEffect, useEffectEvent, useRef, useState } from 'react';
import { StyleSheet, Text, useWindowDimensions, View, type HostInstance } from 'react-native';
import Animated from 'react-native-reanimated';
import { SafeAreaInsetsContext } from 'react-native-safe-area-context';
import { hasCharacter } from '@ds/brand';
import { answerMoment, feedbackWords, FeedbackBarTexts, timing, useMessages, usePresence, type FeedbackBarProps as CoreFeedbackBarProps } from '@ds/core';
import { CheckCircleIcon, LightbulbIcon, NotYetIcon } from '@ds/icons';
import { Button } from '../Button/Button.tsx';
import { Icon } from '../Icon/Icon.tsx';
import { useEffects, useTokens } from '../AppProvider/context.ts';
import { CharacterStage } from '../CharacterStage/CharacterStage.tsx';
import { announce, moveFocus } from '../internal/announce.ts';
import { ContainerProvider, useAtLeast } from '../internal/container.tsx';
import { useDisplayType } from '../internal/font-line.ts';
import { useInterrupt } from '../internal/interrupt.tsx';
import { BesideLine } from '../internal/line-box.tsx';
import { animate, fade, fadeOut, slideDown, slideUp } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { textScale } from '../internal/text-scale.ts';

export interface FeedbackBarProps extends CoreFeedbackBarProps, NativeProps {}

type Kind = NonNullable<FeedbackBarProps['kind']>;
const icons = {
  correct: { icon: CheckCircleIcon, tone: 'correct' },
  revealed: { icon: CheckCircleIcon, tone: 'correct' },
  'not-yet': { icon: NotYetIcon, tone: 'not-yet' },
  hint: { icon: LightbulbIcon, tone: 'primary' },
} as const satisfies Record<Kind, object>;

export function FeedbackBar({ testID, style, ref, ...content }: FeedbackBarProps) {
  const t = useTokens();
  const { kind, playKey } = content;
  const { isMounted, phase } = usePresence(kind !== null, timing.close);
  // Kapanırken son içeriğiyle kalır, karakterin yeri de.
  const showsCharacter = hasCharacter && content.character !== false && (kind === 'correct' || kind === 'not-yet');
  const [roomy, setRoomy] = useState(showsCharacter);
  if (kind !== null && roomy !== showsCharacter) setRoomy(showsCharacter);
  const { rise } = t.feedbackBar.character;
  if (!isMounted) return null;
  return (
    // Alttan gelen çubuk ekranı uzatmasın diye taşan kısmı kesilir. Karakterin başı çubuğun üst kenarından taşar: kesilen kutu onun kadar yukarı uzanır, dokunuşu geçirir.
    <ContainerProvider ref={ref} style={[styles.clip, roomy && { marginTop: -rise, paddingTop: rise }, style]}>
      <Animated.View testID={testID} aria-hidden={phase === 'closing'} style={[phase === 'closing' && [styles.closing, animate([slideDown, t.motion.close], [fadeOut, t.motion.fade])]]}>
        <Panel key={playKey} {...content} />
      </Animated.View>
    </ContainerProvider>
  );
}

/** Kapanırken son içeriğiyle kalır: `kind` boşalınca yeniden çizilmez. */
const Panel = memo(
  function Panel({ kind, onAction, character = true, ...content }: Omit<FeedbackBarProps, 'testID' | 'style' | 'ref'>) {
    const messages = useMessages(FeedbackBarTexts);
    const effects = useEffects();
    const t = useTokens();
    const titleType = useDisplayType(t.type.card.narrow);
    const window = useWindowDimensions();
    // Yatay telefon: çubuk tek satıra iner ve incelir, içeriğe yer kalır.
    const short = window.height <= t.breakpoint.sm && window.width >= t.breakpoint.sm;
    const wide = useAtLeast('md') || short;
    const insets = use(SafeAreaInsetsContext);
    const action = useRef<HostInstance>(null);
    const [settled, setSettled] = useState(false);

    const speak = useEffectEvent((now: Kind) => {
      effects.sound(now === 'revealed' ? 'hint' : now);
      effects.haptic(now === 'correct' || now === 'not-yet' ? now : 'tap');
      announce([feedbackWords(messages, { ...content, kind: now }).title, content.message].filter(Boolean).join(' '));
    });
    useEffect(() => {
      if (!kind) return;
      speak(kind);
      // Ekran okuyucunun imleci butona geçer, çocuk aramaz.
      moveFocus(action.current);
    }, [kind]);
    useInterrupt(!settled, () => setSettled(true));

    if (!kind) return null;
    const { title, action: label } = feedbackWords(messages, { ...content, kind });
    const token = t.feedbackBar;
    const moment = answerMoment(kind).steps.find((step) => step.part === 'character');
    const delay = t.delay.answer;
    const padding = short ? token.paddingShort : token.padding;
    const side = t.characterStage.size.md;
    const { room, trim } = token.character;
    return (
      // Renk geldikten 100 ms sonra başlar.
      <Animated.View
        style={[
          {
            paddingTop: padding,
            paddingBottom: Math.max(padding, insets?.bottom ?? 0),
            paddingLeft: Math.max(token.padding, insets?.left ?? 0),
            paddingRight: Math.max(token.padding, insets?.right ?? 0),
            borderTopWidth: t.lineWidth.divider,
            borderTopColor: token.border,
            borderTopLeftRadius: token.radius,
            borderTopRightRadius: token.radius,
            backgroundColor: token.fill,
          },
          !settled && animate([slideUp, t.motion.slide, { delay }], [fade, t.motion.fade, { delay }]),
        ]}
      >
        <View style={[styles.row, { gap: token.gap, maxWidth: t.size.content.default }, !wide && styles.wrap]}>
          {hasCharacter && character && moment && (kind === 'correct' || kind === 'not-yet') && (
            // Karenin saydam payı kırpılır: ayaklar satıra basar, gövde butonla aynı hizada başlar. Kalan boy yukarı taşar.
            <CharacterStage motion={kind} delay={moment.start} alt="" style={{ alignSelf: 'flex-end', marginTop: room - side * (1 - trim.bottom), marginBottom: -side * trim.bottom, marginLeft: -side * trim.start, marginRight: -side * trim.end, flexShrink: 0 }} />
          )}
          {/* Sınır yazıyla birlikte büyür: büyük yazıda cümle harf harf inmez, karakterin altına geçer. */}
          <View style={[styles.text, { minWidth: token.textWidth * textScale(t.type.body.fontSize, window.fontScale) }]}>
            {/* İkon yazının ilk satırıyla ortalanır. */}
            <View style={[styles.title, { gap: t.space.xs, minHeight: t.size.icon.md, paddingTop: Math.max(0, (t.size.icon.md - t.type.card.narrow.lineHeight * textScale(t.type.card.narrow.lineHeight, window.fontScale)) / 2) }]}>
              <BesideLine type={t.type.card.narrow}>
                <Icon {...icons[kind]} size="md" />
              </BesideLine>
              <View style={styles.shrink}>
                <Text style={[titleType, { color: t.text.default }]}>{title}</Text>
              </View>
            </View>
            {content.message && <Text style={[t.type.body, { marginTop: t.space.xs, color: t.text.default }]}>{content.message}</Text>}
          </View>
          <Button ref={action} onPress={onAction} fullWidth={!wide} style={wide ? styles.centered : styles.line}>
            {label}
          </Button>
        </View>
      </Animated.View>
    );
  },
  (_previous, next) => next.kind === null,
);

const styles = StyleSheet.create({
  clip: { overflow: 'hidden', pointerEvents: 'box-none' },
  closing: { pointerEvents: 'none' },
  row: { flexDirection: 'row', alignItems: 'center', alignSelf: 'center', width: '100%' },
  wrap: { flexWrap: 'wrap' },
  text: { flexGrow: 1, flexShrink: 1, flexBasis: 0 },
  title: { flexDirection: 'row', alignItems: 'flex-start' },
  shrink: { flexShrink: 1 },
  line: { flexBasis: '100%' },
  centered: { alignSelf: 'center' },
});
