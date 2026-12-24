import { memo, use, useEffect, useEffectEvent, useRef, useState } from 'react';
import { StyleSheet, Text, View, type HostInstance } from 'react-native';
import Animated from 'react-native-reanimated';
import { SafeAreaInsetsContext } from 'react-native-safe-area-context';
import { answerMoment, FeedbackBarTexts, timing, useMessages, usePresence, type FeedbackBarProps as CoreFeedbackBarProps } from '@tofygo/core';
import { CheckCircleIcon, LightbulbIcon, NotYetIcon } from '@tofygo/icons';
import { Button } from '../Button/Button.tsx';
import { Icon } from '../Icon/Icon.tsx';
import { useEffects, useTokens } from '../TofyProvider/context.ts';
import { TofyStage } from '../TofyStage/TofyStage.tsx';
import { announce, moveFocus } from '../internal/announce.ts';
import { ContainerProvider, useAtLeast } from '../internal/container.tsx';
import { useDisplayType } from '../internal/font-line.ts';
import { useInterrupt } from '../internal/interrupt.tsx';
import { animate, fade, fadeOut, slideDown, slideUp } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';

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
  if (!isMounted) return null;
  return (
    // Alttan gelen çubuk ekranı uzatmasın diye taşan kısmı kesilir.
    <ContainerProvider ref={ref} style={[styles.clip, style]}>
      <Animated.View testID={testID} aria-hidden={phase === 'closing'} style={[phase === 'closing' && [styles.closing, animate([slideDown, t.motion.close], [fadeOut, t.motion.fade])]]}>
        <Panel key={playKey} {...content} />
      </Animated.View>
    </ContainerProvider>
  );
}

/** Kapanırken son içeriğiyle kalır: `kind` boşalınca yeniden çizilmez. */
const Panel = memo(
  function Panel({ kind, title, message, actionLabel, onAction, tofy = true }: Omit<FeedbackBarProps, 'testID' | 'style' | 'ref'>) {
    const messages = useMessages(FeedbackBarTexts);
    const effects = useEffects();
    const t = useTokens();
    const titleType = useDisplayType(t.type.card.narrow);
    const wide = useAtLeast('md');
    const insets = use(SafeAreaInsetsContext);
    const action = useRef<HostInstance>(null);
    const [settled, setSettled] = useState(false);

    const speak = useEffectEvent((now: Kind) => {
      effects.sound(now === 'revealed' ? 'hint' : now);
      effects.haptic(now === 'correct' || now === 'not-yet' ? now : 'tap');
      announce([title ?? messages[now], message].filter(Boolean).join(' '));
    });
    useEffect(() => {
      if (!kind) return;
      speak(kind);
      // Ekran okuyucunun imleci butona geçer, çocuk aramaz.
      moveFocus(action.current);
    }, [kind]);
    useInterrupt(!settled, () => setSettled(true));

    if (!kind) return null;
    const token = t.feedbackBar;
    const moment = answerMoment(kind).steps.find((step) => step.part === 'tofy');
    const delay = t.delay.answer;
    return (
      // Renk geldikten 100 ms sonra başlar.
      <Animated.View
        style={[
          {
            padding: token.padding,
            paddingBottom: Math.max(token.padding, insets?.bottom ?? 0),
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
          {tofy && moment && (kind === 'correct' || kind === 'not-yet') && <TofyStage motion={kind} size="sm" delay={moment.start} alt="" />}
          <View style={[styles.text, { minWidth: token.textWidth }]}>
            <View style={[styles.title, { gap: t.space.xs }]}>
              <Icon {...icons[kind]} size="md" />
              <Text style={[titleType, styles.shrink, { color: t.text.default }]}>{title ?? messages[kind]}</Text>
            </View>
            {message && <Text style={[t.type.body, { marginTop: t.space.xs, color: t.text.default }]}>{message}</Text>}
          </View>
          <Button ref={action} onPress={onAction} fullWidth={!wide} style={wide ? styles.centered : styles.line}>
            {actionLabel ?? messages[`${kind}-action`]}
          </Button>
        </View>
      </Animated.View>
    );
  },
  (_previous, next) => next.kind === null,
);

const styles = StyleSheet.create({
  clip: { overflow: 'hidden' },
  closing: { pointerEvents: 'none' },
  row: { flexDirection: 'row', alignItems: 'center', alignSelf: 'center', width: '100%' },
  wrap: { flexWrap: 'wrap' },
  text: { flexGrow: 1, flexShrink: 1, flexBasis: 0 },
  title: { flexDirection: 'row', alignItems: 'flex-start' },
  shrink: { flexShrink: 1 },
  line: { flexBasis: '100%' },
  centered: { alignSelf: 'center' },
});
