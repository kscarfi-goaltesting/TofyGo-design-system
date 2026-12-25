import { Activity, useEffect, useRef } from 'react';
import { ScrollView, StyleSheet, Text, View, type ScrollViewInstance } from 'react-native';
import Animated from 'react-native-reanimated';
import { useTabs, type TabItem, type TabsProps as CoreTabsProps } from '@ds/core';
import { Icon } from '../Icon/Icon.tsx';
import { Text as BodyText } from '../Text/Text.tsx';
import { useReducedMotion, useTokens } from '../AppProvider/context.ts';
import { RowContext, useRowItem } from '../internal/container.tsx';
import { useEdges } from '../internal/edges.ts';
import { InkContext } from '../internal/ink.ts';
import { animate, fade, transition } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { usePill } from '../internal/pill.ts';
import { PressBox } from '../internal/press.tsx';
import { Slide, useSlide } from '../internal/slide.tsx';

export interface TabsProps extends CoreTabsProps, NativeProps {}

interface TabProps {
  tab: TabItem;
  size: NonNullable<TabsProps['size']>;
  shape: TabsProps['shape'];
  selected: boolean;
  onSelect: () => void;
}

function Tab({ tab: { label, icon, disabled }, size, shape, selected, onSelect }: TabProps) {
  const t = useTokens();
  const token = t.tabs;
  const height = token.height[size];
  const { pill, radius, room } = usePill(shape, height, token.radius);
  const ink = disabled ? token.text.disabled : selected ? (pill ? token.pill.text : token.text.selected) : token.text.default;
  return (
    <PressBox
      role="tab"
      aria-selected={selected}
      inactive={disabled}
      onPress={() => !selected && onSelect()}
      moment={selected ? null : 'select'}
      still={selected}
      pressedFill={selected ? 'transparent' : token.pressed}
      radius={radius}
      // Dokunma payı yalnızca yukarıdadır: aşağısı kayan satırın dışında kalır.
      touch={{ height: height - Math.max(0, t.size.touch - height) }}
      style={[styles.tab, { gap: token.gap, minWidth: t.size.touch, minHeight: height, paddingHorizontal: token.padding[size] + room }]}
    >
      {(presses) => (
        <>
          {icon && (
            <InkContext value={disabled ? ink : selected ? token.icon.selected : token.icon.default}>
              <Icon icon={icon} tone="inherit" playKey={presses} />
            </InkContext>
          )}
          {/* Kapalı sekme yalnızca renkle değil, ince yazıyla da ayrılır. */}
          <Text style={[token.type[size], { color: ink }, disabled && { fontFamily: t.type.body.fontFamily }]}>{label}</Text>
        </>
      )}
    </PressBox>
  );
}

export function Tabs({ label, tabs, value, defaultValue, onChange, size = 'md', shape, testID, style, ref }: TabsProps) {
  const t = useTokens();
  const rowItem = useRowItem();
  const reduced = useReducedMotion();
  const token = t.tabs;
  const { active, select, isSeen, hasMoved } = useTabs({ tabs, value, defaultValue, onChange });
  const slide = useSlide(active);
  const { pill, radius, room } = usePill(shape, token.height[size], token.radius);
  // Uçtaki sekmenin yalnızca kendi payı gizliyken kenardaki çizgi çıkmaz.
  const { before, after, seen, view } = useEdges(false, token.padding[size] + room);
  const scroller = useRef<ScrollViewInstance>(null);
  const reach = Math.max(0, t.size.touch - token.height[size]);
  const line = { width: token.line, backgroundColor: t.border.control };
  const edge = transition(t.motion.fade, 'opacity');

  // Seçilen sekme görünür yere kayar, komşuları da görünsün diye ortaya.
  const { box } = slide;
  const middle = box && seen > 0 ? Math.max(0, box.x - (seen - box.width) / 2) : undefined;
  const placed = useRef(false);
  useEffect(() => {
    if (middle === undefined) return;
    scroller.current?.scrollTo({ x: middle, animated: placed.current && !reduced });
    placed.current = true;
  }, [middle, reduced]);

  return (
    <View ref={ref} testID={testID} style={[rowItem, style]}>
      <View>
        {/* Sekmelerin durduğu çizgi. İşaret bunun üstünde kayar. Hap biçimde çizgi yoktur: seçilenin arkasına dolu hap kayar. */}
        {!pill && <View style={[styles.line, { height: token.line, borderRadius: t.radius.full, backgroundColor: token.lineColor }]} />}
        <ScrollView ref={scroller} style={{ marginTop: -reach }} contentContainerStyle={{ paddingTop: reach }} horizontal showsHorizontalScrollIndicator={false} keyboardShouldPersistTaps="handled" {...view}>
          <View role="tablist" aria-label={label} style={styles.list}>
            {pill ? <Slide slide={slide} fill={token.pill.fill} radius={radius} /> : <Slide slide={slide} fill={token.mark} radius={token.markHeight / 2} inset={{ top: box ? box.height - token.markHeight : 0, side: token.markInset }} />}
            {tabs.map((tab) => (
              <View key={tab.id} onLayout={slide.measure(tab.id)}>
                <Tab tab={tab} size={size} shape={shape} selected={tab.id === active} onSelect={() => select(tab.id)} />
              </View>
            ))}
          </View>
        </ScrollView>
        <Animated.View style={[styles.edge, styles.start, line, { opacity: before ? 1 : 0 }, edge]} aria-hidden />
        <Animated.View style={[styles.edge, styles.end, line, { opacity: after ? 1 : 0 }, edge]} aria-hidden />
      </View>
      <RowContext value={false}>
        {tabs.map(
          (tab) =>
            isSeen(tab.id) && (
              <Activity key={tab.id} mode={tab.id === active ? 'visible' : 'hidden'}>
                <Animated.View role="tabpanel" aria-label={tab.label} style={[{ paddingTop: token.panelGap }, hasMoved && tab.id === active && animate([fade, t.motion.fade])]}>
                  {typeof tab.content === 'string' ? <BodyText>{tab.content}</BodyText> : tab.content}
                </Animated.View>
              </Activity>
            ),
        )}
      </RowContext>
    </View>
  );
}

const styles = StyleSheet.create({
  line: { position: 'absolute', bottom: 0, left: 0, right: 0 },
  list: { flexDirection: 'row' },
  tab: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  edge: { position: 'absolute', top: 0, bottom: 0, pointerEvents: 'none' },
  start: { left: 0 },
  end: { right: 0 },
});
