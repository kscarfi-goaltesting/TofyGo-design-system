import { use, useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View, type AccessibilityActionEvent } from 'react-native';
import { GestureDetector, GestureHandlerRootView, usePanGesture } from 'react-native-gesture-handler';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { warnOnce, useMoment, type SwipeActionsProps as CoreSwipeActionsProps } from '@ds/core';
import { MoreHorizontalIcon } from '@ds/icons';
import type { Motion, Tokens } from '@ds/tokens/native';
import { DropdownMenu } from '../DropdownMenu/DropdownMenu.tsx';
import { Icon } from '../Icon/Icon.tsx';
import { IconButton } from '../IconButton/IconButton.tsx';
import { TokensContext, useTokens } from '../AppProvider/context.ts';
import { useAdultOnly } from '../internal/adult-only.ts';
import { restOfRow } from '../internal/container.tsx';
import { InkContext } from '../internal/ink.ts';
import { ListContext } from '../internal/list.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { PressBox } from '../internal/press.tsx';
import { fromTokens } from '../internal/styles.ts';
import { useTextScale } from '../internal/text-scale.ts';
import { TriggerProvider, type TriggerValue } from '../internal/trigger.tsx';

export interface SwipeActionsProps extends CoreSwipeActionsProps, NativeProps {}

/** Parmak yana bu kadar kayınca satır izlemeye başlar; aşağı bu kadar kayarsa ekranın kendisi kayar. */
const START = 8;
const GIVE_UP = 12;
/** Hızlı itiş yolun yarısını beklemez, saniyede piksel. */
const FLING = 500;
/** İşler tam açıldıktan sonra satır parmağın bu kadarını izler. */
const RESIST = 0.2;

const withMotion = (to: number, { duration, easing }: Motion) => {
  'worklet';
  return withTiming(to, { duration, easing: Easing.bezier(...easing) });
};

/** Satır kabının kenarında kesilir. Odak halkası bu yüzden satırın içinde çizilir. */
const ringInside = fromTokens((t): Tokens => ({ ...t, offset: { ...t.offset, focus: -t.lineWidth.focus } }));

/** Kaydırınca gelen buton klavye durağı değildir. Web görünümü yalnızca `tabIndex` okur. */
const outOfReach = { focusable: false, tabIndex: -1 } as const;

/** Aynı anda tek satır açık durur: yeni satır açılınca öteki kapanır. */
let closeOpenRow: (() => void) | null = null;

export function SwipeActions({ children, actions: all, menuLabel, testID, style, ref }: SwipeActionsProps) {
  const t = useTokens();
  const token = t.swipeActions;
  const moment = useMoment();
  const listed = use(ListContext);
  if (all.length > 2) warnOnce(`swipe-actions:${menuLabel}`, `SwipeActions en fazla iki işi kaydırınca gösterir (${menuLabel}). Öbürleri yalnızca menüdedir.`);
  useAdultOnly('danger', all.some((action) => action.tone === 'danger'));
  // Silme her zaman en dıştadır.
  const actions = [...all].sort((a, b) => Number(a.tone === 'danger') - Number(b.tone === 'danger'));
  const shown = actions.slice(-2);
  /** Kapalıyken işler satırın taşma payının da dışındadır; açılınca son işin kenarı içeriğin kenarındadır. */
  const start = token.bleed + token.gap;
  const [measured, setMeasured] = useState<number | null>(null);
  const room = measured ?? start - token.gap + shown.length * (token.width + token.gap);

  const grown = useTextScale(token.type.fontSize);
  const shift = useSharedValue(0);
  const from = useSharedValue(0);
  const armed = useSharedValue(false);
  const [isOpen, setOpen] = useState(false);
  const flow = t.motion.slide;

  const settle = (open: boolean) => {
    setOpen(open);
    shift.set(withMotion(open ? -room : 0, flow));
  };
  const close = useRef(() => {});
  useEffect(() => {
    close.current = () => settle(false);
  });
  useEffect(() => {
    if (!isOpen) return;
    const mine = () => close.current();
    closeOpenRow?.();
    closeOpenRow = mine;
    return () => {
      if (closeOpenRow === mine) closeOpenRow = null;
    };
  }, [isOpen]);

  const cross = () => moment('step');
  const pan = usePanGesture({
    testID: 'swipe',
    // Kapalı satır yalnızca açılacağı yöne bakar: öbür yön telefonun geri hareketine kalır.
    activeOffsetX: isOpen ? [-START, START] : -START,
    failOffsetY: [-GIVE_UP, GIVE_UP],
    onActivate: (event) => {
      'worklet';
      from.value = shift.value - event.translationX;
      armed.value = shift.value < -room / 2;
    },
    onUpdate: (event) => {
      'worklet';
      const to = Math.min(0, from.value + event.translationX);
      shift.value = to < -room ? -room + (to + room) * RESIST : to;
      const next = shift.value < -room / 2;
      if (next === armed.value) return;
      armed.value = next;
      scheduleOnRN(cross);
    },
    onDeactivate: (event) => {
      'worklet';
      const flung = Math.abs(event.velocityX) > FLING;
      scheduleOnRN(settle, event.canceled ? isOpen : flung ? event.velocityX < 0 : armed.value);
    },
  });
  const track = useAnimatedStyle(() => ({ transform: [{ translateX: shift.value }] }));

  // Basılan satır işleri ekran okuyucuya kendi eylemleri olarak verir.
  const reader = {
    accessibilityHint: undefined,
    accessibilityActions: actions.map(({ id, label }) => ({ name: id, label })),
    onAccessibilityAction: ({ nativeEvent }: AccessibilityActionEvent) => actions.find(({ id }) => id === nativeEvent.actionName)?.onPress(),
  };
  const rowActions: TriggerValue = { props: reader };
  const clipped = ringInside(t);

  return (
    <GestureHandlerRootView style={[styles.root, style]}>
      <GestureDetector gesture={pan}>
        {/* Listenin satırı budur: menü butonu da satırın içindedir. */}
        <View ref={ref} testID={testID} role={listed ? 'listitem' : undefined} style={[styles.clip, { marginHorizontal: -token.bleed, paddingHorizontal: token.bleed, borderRadius: token.radius }]}>
          <Animated.View style={track}>
            <View style={[styles.row, { gap: token.bleed }]}>
              <View style={styles.content} accessibilityActions={reader.accessibilityActions} onAccessibilityAction={reader.onAccessibilityAction}>
                <ListContext value={false}>
                  <TriggerProvider value={rowActions}>
                    <TokensContext value={clipped}>{children}</TokensContext>
                  </TriggerProvider>
                </ListContext>
              </View>
              {/* Üç nokta sayfanın içeriğiyle aynı kenarda biter, kutusu taşma payına girer. */}
              <View style={{ marginRight: -token.bleed }}>
                <DropdownMenu
                  label={menuLabel}
                  trigger={
                    <TokensContext value={clipped}>
                      <IconButton icon={MoreHorizontalIcon} label={menuLabel} size="md" />
                    </TokensContext>
                  }
                  items={actions.map(({ id, label, icon, tone, onPress }) => ({ id, label, icon, tone, onPress }))}
                />
              </View>
            </View>
            {/* Açık satıra dokunmak onu kapatır, içindekine basmaz. */}
            {isOpen && <Pressable android_disableSound aria-hidden focusable={false} style={StyleSheet.absoluteFill} onPress={() => settle(false)} />}
            {/* Kaydırınca gelen işler okuyucudan ve klavyeden gizlidir: aynıları menüde durur. */}
            <View aria-hidden onLayout={(event) => setMeasured(event.nativeEvent.layout.width)} style={[styles.actions, { gap: token.gap, paddingLeft: start }]}>
              {shown.map(({ id, label, icon, tone = 'default', onPress }) => (
                <PressBox
                  key={id}
                  {...outOfReach}
                  aria-label={label}
                  onPress={() => {
                    settle(false);
                    onPress();
                  }}
                  pressedFill={token.pressed[tone]}
                  radius={token.radius}
                  style={[styles.action, { minWidth: token.width, maxWidth: token.width * Math.max(1, grown), gap: token.iconGap, padding: token.padding, backgroundColor: token.fill[tone] }]}
                >
                  {(presses) => (
                    <InkContext value={token.text[tone]}>
                      <Icon icon={icon} tone="inherit" playKey={presses} />
                      <Text style={[token.type, styles.word, { color: token.text[tone] }]}>{label}</Text>
                    </InkContext>
                  )}
                </PressBox>
              ))}
            </View>
          </Animated.View>
        </View>
      </GestureDetector>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  // react-native-web `flex: 0`ı sıfır taban sayar ve satırı sıfır yüksekliğe indirir.
  root: { flex: 0, flexBasis: 'auto' },
  clip: { overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center' },
  content: restOfRow,
  actions: { position: 'absolute', top: 0, bottom: 0, left: '100%', flexDirection: 'row', alignItems: 'stretch' },
  action: { alignItems: 'center', justifyContent: 'center' },
  word: { textAlign: 'center' },
});
