import { use, useId, useRef, useState } from 'react';
import { StyleSheet, Text, View, type HostInstance, type LayoutChangeEvent } from 'react-native';
import Animated from 'react-native-reanimated';
import {
  activeFilters,
  FilterBarTexts,
  filterWords,
  toggleOption,
  useAskedResult,
  useControllableState,
  useMessages,
  withFilter,
  type FilterBarProps as CoreFilterBarProps,
  type FilterOption,
  type FilterValue,
} from '@ds/core';
import { FilterIcon } from '@ds/icons';
import { Button } from '../Button/Button.tsx';
import { useTokens } from '../AppProvider/context.ts';
import { useAdultOnly } from '../internal/adult-only.ts';
import { moveFocus, useAnnounce } from '../internal/announce.ts';
import { RowContext, useContainer, useWideItem } from '../internal/container.tsx';
import { InkContext } from '../internal/ink.ts';
import { transition } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { Arrow, MoreCount, OptionList } from '../internal/option-list.tsx';
import { ModalLayer, PreviewContext } from '../internal/overlay.tsx';
import { PanelFoot } from '../internal/panel-foot.tsx';
import { isLong, PickLayer } from '../internal/pick-list.tsx';
import { usePill } from '../internal/pill.ts';
import { PressBox } from '../internal/press.tsx';
import { StateLayer } from '../internal/StateLayer.tsx';

export interface FilterBarProps extends CoreFilterBarProps, NativeProps {}

export function FilterBar({ label, filters, value: given, defaultValue = {}, onChange, result, size = 'md', testID, style, ref }: FilterBarProps) {
  useAdultOnly('FilterBar');
  const t = useTokens();
  const token = t.filterBar;
  const messages = useMessages(FilterBarTexts);
  const preview = use(PreviewContext);
  const wideItem = useWideItem();
  const { reached, width, onLayout } = useContainer();
  const first = useRef<HostInstance>(null);
  const [value, setValue] = useControllableState<FilterValue>({ value: given, defaultValue, onChange });
  const [open, setOpen] = useState<string | null>((preview && filters[0]?.id) || null);
  const [cleared, setCleared] = useState(false);
  const [said, ask] = useAskedResult(result);
  useAnnounce(cleared ? messages.cleared : undefined, useRef(false));
  useAnnounce(said || undefined, useRef(false));

  // Dar kapta tek butona iner; geniş kapta da iki satırı aşacaksa iner. Seçim düzeni değiştirmez: ölçü yalnızca kap değişince bozulur.
  const names = [size, ...filters.map((filter) => filter.label)].join();
  const [over, setOver] = useState({ names, width: 0 });
  const folded = !reached.includes('md') || (over.names === names && width !== null && width <= over.width);
  const height = t.field.height[size];
  // Dokunma alanları satırlar arasında da birbirine değmez.
  const rowGap = token.gap + Math.max(0, t.size.touch - height);
  const measure = (event: LayoutChangeEvent) => {
    onLayout(event);
    const { layout } = event.nativeEvent;
    if (!folded && layout.height > 2 * height + rowGap + 1) setOver({ names, width: Math.round(layout.width) });
  };

  const any = activeFilters(value) > 0;
  const change = (next: FilterValue) => {
    ask();
    setCleared(activeFilters(next) === 0);
    setValue(next);
  };
  const pick = (filter: FilterOption, picked: readonly string[]) => change(withFilter(value, filter.id, picked));
  const left = result !== undefined && result !== '' && <Text style={[token.type, styles.shrink, { color: t.text.default }]}>{result}</Text>;

  return (
    <View ref={ref} testID={testID} role="group" aria-label={label} onLayout={measure} style={[styles.bar, preview && styles.top, { columnGap: folded ? token.resultGap : token.gap, rowGap }, wideItem, style]}>
      <RowContext value={true}>
        {folded ? (
          <FilterMenu label={label} filters={filters} value={value} onPick={pick} onClear={() => change({})} result={result} size={size} start={preview} />
        ) : (
          filters.map((filter, index) => (
            <FilterButton
              key={filter.id}
              ref={index === 0 ? first : undefined}
              filter={filter}
              picked={value[filter.id] ?? []}
              onPick={(picked) => pick(filter, picked)}
              size={size}
              open={open === filter.id}
              onOpenChange={(next) => setOpen(next ? filter.id : null)}
              // Fazladan boşluk sonuncu süzgecindir: sonuç alt satıra inince satırın başından başlar.
              after={left && index === filters.length - 1 ? token.resultGap - token.gap : 0}
            />
          ))
        )}
        {(left || !folded) && (
          <View style={[styles.bar, styles.shrink, { columnGap: token.resultGap }]}>
            {left}
            {!folded && (
              // Yeri baştan ayrılır: ilk seçimde altındaki liste kaymaz.
              <Animated.View aria-hidden={!any} pointerEvents={any ? 'auto' : 'none'} style={[{ opacity: any ? 1 : t.opacity.hidden }, transition(t.motion.fade, 'opacity')]}>
                <Button
                  variant="quiet"
                  size={size}
                  onPress={() => {
                    change({});
                    // Buton seçimle birlikte gider, okuyucunun imleci boşta kalmaz.
                    moveFocus(first.current);
                  }}
                >
                  {messages.clear}
                </Button>
              </Animated.View>
            )}
          </View>
        )}
      </RowContext>
    </View>
  );
}

interface FilterButtonProps extends Pick<NativeProps, 'ref'> {
  filter: FilterOption;
  picked: readonly string[];
  onPick: (picked: readonly string[]) => void;
  size: NonNullable<FilterBarProps['size']>;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Sonuna eklenen boşluk. */
  after: number;
}

/** Tek süzgeç: seçimi üstünde yazar, basınca listesi alttan açılır. */
function FilterButton({ filter: { label, options, multiple }, picked, onPick, size, open, onOpenChange, after, ref }: FilterButtonProps) {
  const t = useTokens();
  const token = t.filterBar;
  const messages = useMessages(FilterBarTexts);
  const panelId = useId();
  const words = filterWords(options, picked);
  const line = t.lineWidth.control;
  const height = t.field.height[size];
  const { radius, room } = usePill(undefined, height, t.field.radius[size]);
  return (
    <>
      <PressBox
        ref={ref}
        onPress={() => onOpenChange(true)}
        aria-label={words ? messages.chosen(label, words.more > 0 ? messages.more(words.first, words.more) : words.first) : label}
        aria-expanded={open}
        pressedFill={words ? token.chosen.pressed : token.pressed}
        radius={radius}
        line={line}
        touch={{ height }}
        style={[
          styles.box,
          { gap: t.field.gap, marginEnd: after, minHeight: height, maxWidth: token.maxWidth, paddingHorizontal: t.field.padding[size] + room - line, borderWidth: line, borderColor: t.field.border, borderRadius: radius, backgroundColor: t.field.fill },
        ]}
      >
        <StateLayer under visible={words !== null} fill={token.chosen.fill} border={token.chosen.border} line={line} radius={radius} boxLine={line} />
        {/* Kısalan seçimin tamamı okunan addadır; `clip` denetime bunun bilerek olduğunu söyler. */}
        <Text numberOfLines={1} {...{ dataSet: { clip: '' } }} style={[t.field.type[size], styles.shrink, { color: t.field.text }]}>
          {words ? messages.chosen(label, words.first) : label}
        </Text>
        {words && words.more > 0 ? <MoreCount count={words.more} size={size} disabled={false} /> : null}
        <InkContext value={t.field.text}>
          <Arrow open={open} />
        </InkContext>
      </PressBox>
      <PickLayer id={panelId} title={label} options={options} picked={picked} onPick={onPick} single={!multiple} searchable={isLong(options)} size={size} open={open} onOpenChange={onOpenChange} />
    </>
  );
}

interface FilterMenuProps extends Pick<FilterBarProps, 'label' | 'filters' | 'result'> {
  value: FilterValue;
  onPick: (filter: FilterOption, picked: readonly string[]) => void;
  onClear: () => void;
  size: NonNullable<FilterBarProps['size']>;
  start: boolean;
}

/** Dar kap: tek buton ve bütün süzgeçlerin durduğu panel. */
function FilterMenu({ label, filters, value, onPick, onClear, result, size, start }: FilterMenuProps) {
  const t = useTokens();
  const messages = useMessages(FilterBarTexts);
  const done = useRef<HostInstance>(null);
  const [open, setOpen] = useState(start);
  const count = activeFilters(value);
  const clear = () => {
    onClear();
    // Buton seçimle birlikte gider, okuyucunun imleci boşta kalmaz.
    moveFocus(done.current);
  };
  return (
    <>
      <Button variant="quiet" size={size} icon={FilterIcon} onPress={() => setOpen(true)}>
        {messages.open(count)}
      </Button>
      <ModalLayer
        open={open}
        onOpenChange={setOpen}
        form="sheet"
        title={label}
        width={t.size.content.default}
        actions={
          <PanelFoot onClear={count > 0 && clear} clear={messages.clear} onDone={() => setOpen(false)} done={done}>
            {result && <Text style={[t.option.strong.sm, { color: t.text.default }]}>{result}</Text>}
          </PanelFoot>
        }
      >
        <View style={{ marginHorizontal: -t.option.padding.md }}>
          {filters.map((filter, index) => {
            const picked = value[filter.id] ?? [];
            return (
              <View key={filter.id} style={index > 0 && { marginTop: t.option.groupGap, paddingTop: t.option.groupGap, borderTopWidth: t.lineWidth.divider, borderTopColor: t.option.line }}>
                <Text role="heading" style={[t.option.heading, { color: t.option.text.soft, paddingHorizontal: t.option.padding.md, paddingVertical: t.option.paddingBlock }]}>
                  {filter.label}
                </Text>
                <OptionList
                  grouped
                  label={filter.label}
                  options={filter.options}
                  value={filter.multiple ? picked : (picked[0] ?? null)}
                  size={size}
                  onChoose={(choice) => onPick(filter, filter.multiple ? toggleOption(filter.options, picked, choice) : picked.includes(choice) ? [] : [choice])}
                />
              </View>
            );
          })}
        </View>
      </ModalLayer>
    </>
  );
}

const styles = StyleSheet.create({
  bar: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center' },
  top: { alignItems: 'flex-start' },
  box: { flexDirection: 'row', alignItems: 'center', flexShrink: 1 },
  shrink: { flexShrink: 1 },
});
