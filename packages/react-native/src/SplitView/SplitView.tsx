import { use, useEffect, useEffectEvent, useRef } from 'react';
import { BackHandler, Platform, StyleSheet, View, type HostInstance } from 'react-native';
import Animated from 'react-native-reanimated';
import { SplitViewTexts, useFresh, useMessages, type SplitViewProps as CoreSplitViewProps } from '@ds/core';
import { ArrowLeftIcon } from '@ds/icons';
import { Button } from '../Button/Button.tsx';
import { Divider } from '../Divider/Divider.tsx';
import { useTokens } from '../AppProvider/context.ts';
import { moveFocus } from '../internal/announce.ts';
import { ContainerProvider, RowContext, useContainer, useWideItem } from '../internal/container.tsx';
import { animate, fade, travel } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { PressedPartContext, RevealContext } from '../internal/screen.ts';
import { fromTokens } from '../internal/styles.ts';

export interface SplitViewProps extends CoreSplitViewProps, NativeProps {}

/** Dar kapta sütun değişince ayrıntı sondan, liste baştan gelir: sayfa çevrilmiş gibi. */
const slidesFrom = (way: 1 | -1) =>
  fromTokens((t) => animate([travel({ away: [{ translateX: way * t.offset.enter }], home: [{ translateX: 0 }] }), t.motion.slide], [fade, t.motion.fade]));
const [fromEnd, fromStart] = [slidesFrom(1), slidesFrom(-1)];

export function SplitView({ list, detail, listLabel, detailLabel, showDetail, onBack, listWidth = 'sm', testID, style, ref }: SplitViewProps) {
  const t = useTokens();
  const messages = useMessages(SplitViewTexts);
  const { reached, onLayout } = useContainer();
  const wideItem = useWideItem();
  // Geniş liste, ayrıntıya da yer kalınca yan yana gelir.
  const wide = reached.includes(listWidth === 'md' ? 'lg' : 'md');
  const token = t.splitView;
  const [, fresh] = useFresh(showDetail);
  const turned = !wide && fresh;
  const listBox = useRef<HostInstance>(null);
  const back = useRef<HostInstance>(null);
  const reveal = use(RevealContext);
  const pressedPart = use(PressedPartContext);
  /** Listede basılan satır: ayrıntıdan dönünce liste oradan görünür. */
  const place = useRef<HostInstance>(null);

  // Yalnızca dar kapta: öbür sütun kaybolduysa okuyucunun imleci de yerini kaybetmiştir.
  const before = useRef(showDetail);
  const changed = useEffectEvent(() => {
    if (wide) return;
    // Kaydırılmış listeden açılan ayrıntı, listenin kaldığı yerden değil başından görünür.
    if (showDetail) {
      place.current = pressedPart?.current?.box ?? null;
      reveal?.(back.current, 'start', t.space.md);
    } else reveal?.(place.current, 'middle');
    moveFocus(showDetail ? back.current : listBox.current);
  });
  useEffect(() => {
    if (before.current === showDetail) return;
    before.current = showDetail;
    changed();
  }, [showDetail]);

  // Android'in geri tuşu da listeye döner.
  const goBack = useEffectEvent(onBack);
  const covers = !wide && showDetail;
  useEffect(() => {
    if (!covers || Platform.OS !== 'android') return;
    const listener = BackHandler.addEventListener('hardwareBackPress', () => {
      goBack();
      return true;
    });
    return () => listener.remove();
  }, [covers]);

  return (
    <View ref={ref} testID={testID} onLayout={onLayout} style={[styles.row, wideItem, style]}>
      <RowContext value={false}>
        {/* Gizlenen sütun sayfada kalır: listenin kaydığı yer ve yazılanlar korunur. */}
        <Animated.View ref={listBox as never} role="region" aria-label={listLabel} tabIndex={-1} style={[wide ? { width: token.list[listWidth] } : styles.fill, covers ? styles.gone : turned && fromStart(t)]}>
          <ContainerProvider>{list}</ContainerProvider>
        </Animated.View>
        {wide && (
          <View style={[styles.line, { marginHorizontal: token.gap }]}>
            <Divider orientation="vertical" />
          </View>
        )}
        <Animated.View role="region" aria-label={detailLabel} style={[styles.fill, !wide && !showDetail ? styles.gone : turned && fromEnd(t)]}>
          {!wide && (
            <View style={[styles.line, { marginBottom: token.backGap }]}>
              <Button ref={back} size="sm" variant="secondary" icon={ArrowLeftIcon} accessibilityLabel={messages.back(listLabel)} onPress={onBack}>
                {listLabel}
              </Button>
            </View>
          )}
          <ContainerProvider>{detail}</ContainerProvider>
        </Animated.View>
      </RowContext>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row' },
  fill: { flex: 1, minWidth: 0 },
  line: { flexDirection: 'row' },
  gone: { display: 'none' },
});
