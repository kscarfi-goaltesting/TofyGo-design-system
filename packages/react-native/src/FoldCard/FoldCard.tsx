import { use, useEffect, useEffectEvent, useRef } from 'react';
import { StyleSheet, Text as NativeText, View, type HostInstance } from 'react-native';
import Animated from 'react-native-reanimated';
import { FoldCardTexts, useFresh, useLastShown, useMessages, usePresence, type FoldCardProps as CoreFoldCardProps, type PresencePhase } from '@ds/core';
import { Button } from '../Button/Button.tsx';
import { useTokens } from '../AppProvider/context.ts';
import { moveFocus } from '../internal/announce.ts';
import { ContainerScope, RowContext, useBasisItem, useContainer } from '../internal/container.tsx';
import { InkContext } from '../internal/ink.ts';
import { animate, fade, fadeOut } from '../internal/motion.ts';
import { Opening } from '../internal/moving.tsx';
import type { NativeProps } from '../internal/native-props.ts';
import { RevealContext } from '../internal/screen.ts';
import { SurfaceContext } from '../internal/surface.ts';
import { useTextScale } from '../internal/text-scale.ts';

export interface FoldCardProps extends CoreFoldCardProps, NativeProps {}

export function FoldCard({ label, summary, children, open, onOpenChange, below, testID, style, ref }: FoldCardProps) {
  const messages = useMessages(FoldCardTexts);
  const t = useTokens();
  const token = t.foldCard;
  const { fold, fade: seen } = t.motion;
  const { reached, onLayout } = useContainer(2 * token.padding.open);
  const place = useBasisItem(t.card.basis + 2 * token.padding.open);
  const basis = token.textBasis * useTextScale(t.type.label.fontSize);
  const [turn, fresh] = useFresh(open);

  // Giden yüz solana kadar gelenin üstünde kalır, gelen onun ardından belirir. Azaltılmış harekette beklenmez.
  const wait = fold.duration > 0 ? seen.duration : 0;
  const content = usePresence(open, wait).phase;
  const row = usePresence(!open, wait).phase;
  const faceOf = (phase: PresencePhase) =>
    phase === 'closed' ? styles.gone : phase === 'closing' ? [styles.over, animate([fadeOut, seen])] : fresh && animate([fade, seen, { delay: wait }]);
  // Alttaki de aynı sırayla değişir: eskisi solana kadar yerinde durur, sonra yenisi belirir.
  const isTurning = content === 'closing' || row === 'closing';
  const under = useLastShown(!isTurning, below);

  const card = useRef<HostInstance>(null);
  const summaryBox = useRef<HostInstance>(null);
  const contentBox = useRef<HostInstance>(null);
  const reveal = use(RevealContext);
  const settled = useEffectEvent(() => {
    // Uzun formun sonunda basılan butondan sonra satır yukarıda kalmasın.
    if (!open) reveal?.(card.current);
    // Okuyucunun imleci saklanan yüzde kaldı.
    moveFocus((open ? contentBox : summaryBox).current);
  });
  const before = useRef(open);
  const time = Math.max(fold.duration, seen.duration);
  useEffect(() => {
    if (before.current === open) return;
    before.current = open;
    const end = setTimeout(() => settled(), time);
    return () => clearTimeout(end);
  }, [open, time]);

  return (
    <View ref={ref} testID={testID} onLayout={onLayout} style={[place, style]}>
      <View ref={card}>
        <Opening of={open ? 'open' : 'folded'} motion="fold" style={{ borderRadius: token.radius, backgroundColor: token.fill }}>
          <ContainerScope reached={reached}>
            <InkContext value={t.text.default}>
              <SurfaceContext value={null}>
                {row !== 'closed' && (
                  <Animated.View
                    role="group"
                    aria-label={label}
                    aria-hidden={open}
                    style={[styles.row, { gap: token.padding.row, padding: token.padding.row, paddingStart: token.padding.open }, faceOf(row), { pointerEvents: open ? 'none' : 'auto' }]}
                  >
                    <View ref={summaryBox} accessible tabIndex={-1} aria-label={[label, ...summary].join(', ')} style={[styles.summary, { width: basis }]}>
                      {/* Her sözün önünde nokta vardır. Satırın başına gelen nokta özetin dışında kalır ve çizilmez. */}
                      <View style={[styles.parts, { marginStart: -token.separator }]}>
                        {summary.map((part, index) => (
                          <View key={index} style={styles.part}>
                            <NativeText style={[t.type.field.md, styles.dot, { width: token.separator, color: t.text.soft }]}>·</NativeText>
                            <NativeText style={[index === 0 ? t.type.label : t.type.field.md, styles.words, { color: index === 0 ? t.text.default : t.text.soft }]}>{part}</NativeText>
                          </View>
                        ))}
                      </View>
                    </View>
                    <RowContext value={true}>
                      <Button variant="secondary" accessibilityLabel={messages.changeLabel(label)} onPress={() => onOpenChange(true)}>
                        {messages.change}
                      </Button>
                    </RowContext>
                  </Animated.View>
                )}
                {/* Saklanan içerik sayfada kalır: yazılanlar yerindedir. */}
                <Animated.View ref={contentBox as never} role="group" aria-label={label} aria-hidden={!open} tabIndex={-1} style={[{ padding: token.padding.open }, faceOf(content), { pointerEvents: open ? 'auto' : 'none' }]}>
                  {children}
                </Animated.View>
              </SurfaceContext>
            </InkContext>
          </ContainerScope>
        </Opening>
      </View>
      {under && (
        <Animated.View
          key={isTurning ? turn - 1 : turn}
          aria-hidden={isTurning}
          style={[{ marginTop: token.gap }, isTurning ? animate([fadeOut, seen]) : fresh && animate([fade, seen]), { pointerEvents: isTurning ? 'none' : 'auto' }]}
        >
          {under}
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center' },
  summary: { flexGrow: 1, flexShrink: 1, maxWidth: '100%', overflow: 'hidden' },
  parts: { flexDirection: 'row', flexWrap: 'wrap' },
  part: { flexDirection: 'row', maxWidth: '100%' },
  dot: { textAlign: 'center' },
  words: { flexShrink: 1 },
  over: { position: 'absolute', top: 0, start: 0, end: 0 },
  gone: { display: 'none' },
});
