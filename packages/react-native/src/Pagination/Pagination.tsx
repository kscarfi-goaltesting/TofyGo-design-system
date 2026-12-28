import { StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { PaginationTexts, useMessages, usePagination, type PaginationProps as CorePaginationProps } from '@ds/core';
import { ChevronLeftIcon, ChevronRightIcon } from '@ds/icons';
import { IconButton } from '../IconButton/IconButton.tsx';
import { useTokens } from '../AppProvider/context.ts';
import { useAnnounceChange } from '../internal/announce.ts';
import { useContainer, useWideItem } from '../internal/container.tsx';
import { useDisabled } from '../internal/disabled.ts';
import { transition } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { usePill } from '../internal/pill.ts';
import { PressBox, pressedState } from '../internal/press.tsx';
import { Slide, useSlide } from '../internal/slide.tsx';

export interface PaginationProps extends CorePaginationProps, NativeProps {}

export function Pagination({ label, page, pageCount: given, onChange, size = 'md', shape, disabled: off, testID, style, ref }: PaginationProps) {
  const disabled = useDisabled(off);
  const messages = useMessages(PaginationTexts);
  const t = useTokens();
  const token = t.pagination;
  const { reached, onLayout } = useContainer();
  const wideItem = useWideItem();
  const pages = usePagination({ page, pageCount: given, onPageChange: onChange });
  const { pageCount } = pages;
  const said = messages.current(pages.page, pageCount);
  const asked = useAnnounceChange(said);
  const side = token.size[size];
  const { radius } = usePill(shape, side, token.radius[size]);
  // Yer sıradan sorulur: sayfalar kayınca aynı sayı başka yere geçer.
  const slide = useSlide(String(pages.items.indexOf(pages.page)));
  if (pageCount <= 1) return null;
  const go = (move: () => void) => () => {
    asked();
    move();
  };
  const box = { minWidth: side, height: side };
  return (
    <View ref={ref} testID={testID} onLayout={onLayout} role="navigation" aria-label={messages.label(label)} style={[styles.row, { gap: token.gap[size] }, wideItem, style]}>
      <IconButton icon={ChevronLeftIcon} label={messages.previous} size={size} shape={shape} disabled={disabled || !pages.canPrevious} onPress={go(pages.previous)} />
      {reached.includes('md') && <Slide slide={slide} fill={disabled ? t.fill.disabled : token.currentFill} radius={radius} />}
      {reached.includes('md') ? (
        pages.items.map((item, index) => {
          if (typeof item === 'string')
            return (
              <View key={item} aria-hidden onLayout={slide.measure(String(index))} style={[styles.box, box]}>
                <Text style={[token.type[size], { color: token.soft }]}>…</Text>
              </View>
            );
          const current = item === pages.page;
          const color = { color: disabled ? token.disabled : token.text };
          // Sayının iki rengi üst üste durur, zemin gelirken ve giderken biri öbürüne solar: açık sayı boş kâğıtta okunmaz.
          const turn = transition(t.motion.state, 'opacity', current ? t.delay.answer : 0);
          return (
            <View key={item} onLayout={slide.measure(String(index))}>
              <PressBox
                aria-label={current ? said : messages.page(item)}
                {...pressedState(current)}
                onPress={() => {
                  if (!current) go(() => pages.go(item))();
                }}
                inactive={disabled}
                pressedFill={current ? token.currentFill : token.pressed}
                radius={radius}
                touch={{ width: side, height: side }}
                style={[styles.box, box]}
              >
                <Animated.Text style={[token.type[size], color, !disabled && { opacity: current ? 0 : 1 }, turn]}>{item}</Animated.Text>
                {!disabled && (
                  <Animated.Text aria-hidden style={[token.type[size], styles.over, { color: token.currentText, opacity: current ? 1 : 0 }, turn]}>
                    {item}
                  </Animated.Text>
                )}
              </PressBox>
            </View>
          );
        })
      ) : (
        <Text aria-label={said} style={[token.type[size], styles.center, { minWidth: token.shortWidth, color: token.text }]}>
          {messages.short(pages.page, pageCount)}
        </Text>
      )}
      <IconButton icon={ChevronRightIcon} label={messages.next} size={size} shape={shape} disabled={disabled || !pages.canNext} onPress={go(pages.next)} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { width: '100%', flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  box: { alignItems: 'center', justifyContent: 'center' },
  center: { textAlign: 'center' },
  over: { position: 'absolute' },
});
