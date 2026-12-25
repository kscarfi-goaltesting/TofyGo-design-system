import { StyleSheet, Text, View } from 'react-native';
import { PaginationTexts, useMessages, usePagination, type PaginationProps as CorePaginationProps } from '@ds/core';
import { ChevronLeftIcon, ChevronRightIcon } from '@ds/icons';
import { IconButton } from '../IconButton/IconButton.tsx';
import { useTokens } from '../AppProvider/context.ts';
import { useAnnounceChange } from '../internal/announce.ts';
import { useContainer } from '../internal/container.tsx';
import { useDisabled } from '../internal/disabled.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { usePill } from '../internal/pill.ts';
import { PressBox, pressedState } from '../internal/press.tsx';
import { StateLayer } from '../internal/StateLayer.tsx';

export interface PaginationProps extends CorePaginationProps, NativeProps {}

export function Pagination({ label, page, pageCount: given, onChange, size = 'md', shape, disabled: off, testID, style, ref }: PaginationProps) {
  const disabled = useDisabled(off);
  const messages = useMessages(PaginationTexts);
  const t = useTokens();
  const token = t.pagination;
  const { reached, onLayout } = useContainer();
  const pages = usePagination({ page, pageCount: given, onPageChange: onChange });
  const { pageCount } = pages;
  const said = messages.current(pages.page, pageCount);
  const asked = useAnnounceChange(said);
  const side = token.size[size];
  const { radius } = usePill(shape, side, token.radius[size]);
  if (pageCount <= 1) return null;
  const go = (move: () => void) => () => {
    asked();
    move();
  };
  const box = { minWidth: side, height: side };
  return (
    <View ref={ref} testID={testID} onLayout={onLayout} role="navigation" aria-label={messages.label(label)} style={[styles.row, { gap: token.gap[size] }, style]}>
      <IconButton icon={ChevronLeftIcon} label={messages.previous} size={size} shape={shape} disabled={disabled || !pages.canPrevious} onPress={go(pages.previous)} />
      {reached.includes('md') ? (
        pages.items.map((item) => {
          if (typeof item === 'string')
            return (
              <View key={item} aria-hidden style={[styles.box, box]}>
                <Text style={[token.type[size], { color: token.soft }]}>…</Text>
              </View>
            );
          const current = item === pages.page;
          return (
            <PressBox
              key={item}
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
              <StateLayer visible={current} fill={disabled ? t.fill.disabled : token.currentFill} radius={radius} />
              <Text style={[token.type[size], { color: disabled ? token.disabled : current ? token.currentText : token.text }]}>{item}</Text>
            </PressBox>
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
});
