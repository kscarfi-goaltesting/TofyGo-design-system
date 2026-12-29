import { memo, use, useEffect, useEffectEvent, useLayoutEffect, useRef, useState } from 'react';
import { StyleSheet, Text, useWindowDimensions, View, type HostInstance } from 'react-native';
import Animated from 'react-native-reanimated';
import { SafeAreaInsetsContext } from 'react-native-safe-area-context';
import { hasCharacter } from '@ds/brand';
import { answerTimeline, feedbackWords, FeedbackBarTexts, PlayerContext, timing, useMessages, usePresence, useMoment, type FeedbackBarProps as CoreFeedbackBarProps } from '@ds/core';
import { CheckCircleIcon, LightbulbIcon, NotYetIcon } from '@ds/icons';
import { characterClips } from '@ds/motion';
import { Button } from '../Button/Button.tsx';
import { Icon } from '../Icon/Icon.tsx';
import { useReducedMotion, useTokens } from '../AppProvider/context.ts';
import { CharacterStage } from '../CharacterStage/CharacterStage.tsx';
import { announce, moveFocus } from '../internal/announce.ts';
import { ContainerScope, useAtLeast, useContainer, useShort } from '../internal/container.tsx';
import { useHeadroom } from '../internal/headroom.ts';
import { useDisplayType } from '../internal/font-line.ts';
import { useInterrupt } from '../internal/interrupt.tsx';
import { Leaving } from '../internal/leaving.tsx';
import { BesideLine } from '../internal/line-box.tsx';
import { animate, fade, fadeOut, slideDown, slideUp } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { BarContext } from '../internal/screen.ts';
import { textScale } from '../internal/text-scale.ts';

export interface FeedbackBarProps extends CoreFeedbackBarProps, NativeProps {}

type Kind = NonNullable<FeedbackBarProps['kind']>;
const icons = {
  correct: { icon: CheckCircleIcon, tone: 'correct' },
  revealed: { icon: CheckCircleIcon, tone: 'correct' },
  'not-yet': { icon: NotYetIcon, tone: 'not-yet' },
  hint: { icon: LightbulbIcon, tone: 'primary' },
} as const satisfies Record<Kind, object>;
const sentences = /\S.*?(?:[.!?…](?= |$)|$)/g;

export function FeedbackBar({ keepSpace = false, testID, style, ref, ...content }: FeedbackBarProps) {
  const t = useTokens();
  const { kind, playKey } = content;
  const { isMounted, phase } = usePresence(kind !== null, timing.close);
  // Kapanırken son içeriğiyle kalır, karakterin yeri de.
  const showsCharacter = hasCharacter && content.character !== false && (kind === 'correct' || kind === 'not-yet');
  const [roomy, setRoomy] = useState(showsCharacter);
  if (kind !== null && roomy !== showsCharacter) setRoomy(showsCharacter);
  const { gap, padding: tallPadding, paddingShort, character: { rise, room } } = t.feedbackBar;
  const insets = use(SafeAreaInsetsContext);
  const container = useContainer();
  const short = useShort();
  const padding = short ? paddingShort : tallPadding;
  // Dar kapta buton alt satırdadır.
  const action = short || container.reached.includes('md') ? 0 : gap + t.size.control.lg;
  // Karakterin başına yer: ekranın altındaki yuvada SafeAreaScreen bırakır, başka yerde çubuğun kendisi. Son şık başın arkasında kalmaz.
  // Çubuk kapalıyken yalnızca `keepSpace` ister: boş duran yer kısa telefonda ekranı kaydırırdı.
  const { leaveHeadroom, leaveRoom } = use(BarContext) ?? {};
  const head = useHeadroom();
  const above = leaveHeadroom ? 0 : head;
  const tall = keepSpace || (isMounted && roomy);
  useLayoutEffect(() => {
    leaveHeadroom?.(tall ? head : 0);
    return () => leaveHeadroom?.(0);
  }, [leaveHeadroom, tall, head]);
  // Kapalıyken de yerini tutar. Ekranın altındaki yuvada bu yeri de ekran bırakır.
  const space = keepSpace ? above + padding + room + action + Math.max(padding, insets?.bottom ?? 0) + t.lineWidth.divider : 0;
  const empty = isMounted ? 0 : space;
  useLayoutEffect(() => {
    leaveRoom?.(empty);
    return () => leaveRoom?.(0);
  }, [leaveRoom, empty]);
  if (!isMounted) return empty && !leaveRoom ? <View style={[styles.space, { minHeight: empty }]} /> : null;
  return (
    // Alttan gelen çubuk ekranı uzatmasın diye taşan kısmı kesilir. Karakterin başı çubuğun üst kenarından taşar: kesilen kutu onun kadar yukarı uzanır, dokunuşu geçirir.
    <View
      ref={ref}
      onLayout={container.onLayout}
      style={[styles.clip, roomy && { marginTop: above - rise, paddingTop: rise }, space > 0 && { minHeight: space + (roomy ? rise - above : 0), justifyContent: 'flex-end' }, style]}
    >
      <ContainerScope reached={container.reached}>
        <Animated.View testID={testID} aria-hidden={phase === 'closing'} style={[phase === 'closing' && [styles.closing, animate([slideDown, t.motion.close], [fadeOut, t.motion.fade])]]}>
          <Leaving when={phase === 'closing'}>
            <Panel key={playKey} across={container.width} {...content} />
          </Leaving>
        </Animated.View>
      </ContainerScope>
    </View>
  );
}

/** Kapanırken son içeriğiyle kalır: `kind` boşalınca yeniden çizilmez. */
const Panel = memo(
  function Panel({ kind, onAction, character = true, across, ...content }: Omit<FeedbackBarProps, 'keepSpace' | 'testID' | 'style' | 'ref'> & { across: number | null }) {
    const messages = useMessages(FeedbackBarTexts);
    const moment = useMoment();
    const reduced = useReducedMotion();
    const t = useTokens();
    const titleType = useDisplayType(t.type.card.narrow);
    const window = useWindowDimensions();
    // Yatay telefon: çubuk tek satıra iner ve incelir, içeriğe yer kalır.
    const short = useShort();
    const spacious = useAtLeast('md');
    const vast = useAtLeast('xl');
    const wide = spacious || short;
    const insets = use(SafeAreaInsetsContext);
    const place = use(BarContext);
    const most = place?.width ?? t.size.content.default;
    const action = useRef<HostInstance>(null);
    const [settled, setSettled] = useState(false);

    const sound = useEffectEvent((now: Kind) => {
      moment(now === 'revealed' ? 'hint' : now);
    });
    // Doğrunun iki notası vardır: ilki renkle, güçlü olanı işaretle duyulur. Ötekiler tek vuruştur, işaretle aynı karededir.
    // Azaltılmış harekette işaret beklemez, ses de beklemez.
    const wait = useEffectEvent((now: Kind) => (reduced || now === 'correct' ? 0 : timing.answerColor));
    useEffect(() => {
      if (!kind) return;
      const timer = setTimeout(sound, wait(kind), kind);
      return () => clearTimeout(timer);
    }, [kind]);
    const speak = useEffectEvent((now: Kind) => {
      announce([feedbackWords(messages, { ...content, kind: now }).title, content.message].filter(Boolean).join(' '));
    });
    useEffect(() => {
      if (!kind) return;
      speak(kind);
      // Ekran okuyucunun imleci butona geçer, çocuk aramaz.
      moveFocus(action.current);
    }, [kind]);
    useInterrupt(!settled, () => setSettled(true));

    const token = t.feedbackBar;
    const padding = short ? token.paddingShort : token.padding;
    const { size: figure, share, free, freeShare, peek, peekLeast, peekFrom, peekShare } = token.character;
    const motion = hasCharacter && character && (kind === 'correct' || kind === 'not-yet') ? kind : null;
    const trim = motion && characterClips[motion].trim;
    const row = across ?? window.width;
    const body = trim ? 1 - trim.start - trim.end : 0;
    // En küçük boyun altına inmez, orada yüzü okunmaz.
    const side = Math.max(t.characterStage.size.sm, Math.min(figure[vast ? 'beside' : spacious ? 'wide' : 'narrow'], vast ? share.beside * window.height : (window.height - free) * freeShare));
    // Çubuğun üstünde görünen boyu. Kısa ekranda daha az çıkar, üstündeki şıkkın kelimesini örtmez.
    const whole = trim ? side * (1 - trim.top - trim.bottom) : 0;
    const shown = vast ? whole * peek.beside : Math.min(whole * peek.behind, Math.max(peekLeast, peekLeast + (window.height - peekFrom) * peekShare));
    // Satırın iki yanında yer kalıyorsa karakter oraya çıkar: şıkların önünde durmaz.
    const aside = trim && spacious ? Math.min(side * body + token.gap, Math.max(0, (row - most) / 2 - t.space.md)) : 0;
    // Basılan şık karakterin arkasında kalıyorsa ekran onu çıkarır, kalmıyorsa kımıldamaz.
    const report = useEffectEvent(() => {
      const start = Math.max(place?.side ?? token.padding, insets?.left ?? 0, (row - most) / 2);
      place?.onOpen?.(trim ? { over: shown, right: start - aside + side * body } : { over: 0, right: 0 });
    });
    const onOpen = place?.onOpen;
    useEffect(() => {
      if (!kind) return;
      report();
      return () => onOpen?.(null);
    }, [kind, onOpen]);

    if (!kind) return null;
    const { title, action: label } = feedbackWords(messages, { ...content, kind });
    const turn = answerTimeline(kind).steps.find((step) => step.part === 'character');
    const delay = t.delay.answer;
    return (
      // Renk geldikten 100 ms sonra başlar.
      <Animated.View
        style={[
          {
            paddingTop: padding,
            paddingBottom: Math.max(padding, insets?.bottom ?? 0),
            paddingLeft: Math.max(place?.side ?? token.padding, insets?.left ?? 0),
            paddingRight: Math.max(place?.side ?? token.padding, insets?.right ?? 0),
            borderTopWidth: t.lineWidth.divider,
            borderTopColor: token.border,
            borderTopLeftRadius: token.radius,
            borderTopRightRadius: token.radius,
            backgroundColor: token.fill,
          },
          !settled && animate([slideUp, t.motion.slide, { delay }], [fade, t.motion.fade, { delay }]),
        ]}
      >
        <View style={[styles.row, { gap: token.gap, maxWidth: most }, !wide && styles.wrap]}>
          {motion && trim && turn && (
            // Karakter çubuğun arkasından çıkar: gövdesinin altı çubuğun üst kenarında biter, söz satırın tamamını alır.
            // Cevap anında tek ses vardır, sonucunki: karakter susar.
            <PlayerContext value={null}>
              <View testID="feedback-character" style={[styles.behind, { bottom: '100%', height: side, width: side, start: -aside - side * trim.start, marginBottom: padding + t.lineWidth.divider }]}>
                <Animated.View style={[{ position: 'absolute', top: side * (1 - trim.top) - shown }, !settled && animate([slideUp, t.motion.open, { delay: 2 * delay }])]}>
                  <CharacterStage motion={motion} delay={turn.start} alt="" style={{ width: side }} />
                </Animated.View>
              </View>
            </PlayerContext>
          )}
          {/* Sınır yazıyla birlikte büyür: büyük yazıda geniş kapta cümle butonun yanında kelime kelime inmez. */}
          <View style={[styles.text, !wide && styles.whole, { width: token.textWidth * textScale(t.type.card.narrow.fontSize, window.fontScale) }]}>
            {/* İkon yazının ilk satırıyla ortalanır. */}
            <View style={[styles.title, { gap: t.space.xs, minHeight: t.size.icon.md, paddingTop: Math.max(0, (t.size.icon.md - t.type.card.narrow.lineHeight * textScale(t.type.card.narrow.lineHeight, window.fontScale)) / 2) }]}>
              <BesideLine type={t.type.card.narrow}>
                <Icon {...icons[kind]} size="md" />
              </BesideLine>
              {/* Satır cümlenin sonunda bölünür: "Not yet." üstte, "Listen once more." altta kalır. Okuyucu ikisini birlikte söyler. */}
              <View accessible aria-label={title} style={[styles.sentences, { columnGap: t.inner.xs }]}>
                {title.match(sentences)?.map((sentence) => (
                  <Text key={sentence} textBreakStrategy="balanced" lineBreakStrategyIOS="push-out" style={[titleType, styles.sentence, { color: t.text.default }]}>
                    {sentence}
                  </Text>
                ))}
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
  space: { pointerEvents: 'none' },
  // Taşan kısmı kesilir: gövdenin altı çubuğun arkasında kalır.
  behind: { position: 'absolute', overflow: 'hidden', pointerEvents: 'none' },
  row: { flexDirection: 'row', alignItems: 'center', alignSelf: 'center', width: '100%' },
  wrap: { flexWrap: 'wrap' },
  text: { flexGrow: 1, flexShrink: 1, maxWidth: '100%' },
  // Küçülebilen sütunun enini Yoga satırı bölerken sıfır sayar, cümle alta inmez.
  whole: { flexShrink: 0 },
  title: { flexDirection: 'row', alignItems: 'flex-start' },
  sentences: { flexDirection: 'row', flexWrap: 'wrap', flexShrink: 1 },
  sentence: { flexShrink: 1 },
  line: { flexBasis: '100%' },
  centered: { alignSelf: 'center' },
});
