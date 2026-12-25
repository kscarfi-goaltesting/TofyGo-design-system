import { useEffect, useRef, useState } from 'react';
import { Keyboard, ScrollView, StyleSheet, Text, useWindowDimensions, View, type HostInstance, type ScrollViewInstance } from 'react-native';
import { ComboboxTexts, firstRows, MultiSelectTexts, realLimit, searchItems, toggleOption, useMessages, type ChoiceOption, type ControlSize } from '@ds/core';
import { SearchField } from '../SearchField/SearchField.tsx';
import { useTokens } from '../AppProvider/context.ts';
import { moveFocus, useAnnounce } from './announce.ts';
import { OptionList, OptionNotice } from './option-list.tsx';
import { ModalLayer } from './overlay.tsx';
import { PanelFoot } from './panel-foot.tsx';

/** Bu kadar seçeneğe kadar liste göz gezdirerek bulunur; fazlasında arama kendiliğinden gelir. */
export const isLong = (options: readonly ChoiceOption[]): boolean => options.length > 12;

export interface PickLayerProps {
  id: string;
  /** Panelin başlığı ve listenin adı. */
  title: string;
  options: readonly ChoiceOption[];
  picked: readonly string[];
  onPick: (next: string[]) => void;
  /** Tek seçim: seçince panel kapanır, seçili satıra yeniden basmak seçimi kaldırır. */
  single?: boolean | undefined;
  /** En çok bu kadarı seçilir. */
  max?: number | undefined;
  /** Üstte arama alanı olsun. */
  searchable: boolean;
  size: ControlSize;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

/** Seçimi hemen uygulanan açılan liste: MultiSelect ve FilterBar. Alttan açılır; sayı, "Temizle" ve "Tamam" altta sabittir. */
export function PickLayer({ id, title, options, picked, onPick, single = false, max, searchable, size, open, onOpenChange }: PickLayerProps) {
  const t = useTokens();
  const messages = useMessages(MultiSelectTexts);
  const done = useRef<HostInstance>(null);
  const [foot, setFoot] = useState(0);
  const limit = realLimit(max);
  const full = !single && limit !== undefined && picked.length >= limit;
  // Kapalı bir seçenek seçiliyse kişi onu listeden de bırakamaz.
  const locked = options.filter((option) => option.disabled && picked.includes(option.value)).map((option) => option.value);
  const close = () => onOpenChange(false);
  const clear = () => {
    onPick(locked);
    if (single) close();
    // Buton seçimle birlikte gider, okuyucunun imleci boşta kalmaz.
    else moveFocus(done.current);
  };
  const clears = picked.length > locked.length;
  const actions = (!single || clears) && (
    <PanelFoot onClear={clears && clear} onDone={!single && close} done={done} onHeight={setFoot}>
      {!single && <Text style={[t.option.strong.sm, { color: t.text.default }]}>{messages.selected(picked.length)}</Text>}
      {!single && limit !== undefined && <Text style={[t.option.description, { color: full ? t.text.default : t.option.text.soft }]}>{messages.full(limit)}</Text>}
    </PanelFoot>
  );
  return (
    <ModalLayer open={open} onOpenChange={onOpenChange} form="sheet" title={title} width={t.size.content.default} actions={actions}>
      <PickPanel
        id={id}
        label={title}
        options={full ? options.map((option) => (picked.includes(option.value) ? option : { ...option, disabled: true })) : options}
        picked={picked}
        single={single}
        full={full ? messages.full(limit) : undefined}
        searchable={searchable}
        size={size}
        foot={foot}
        onChoose={(value) => {
          if (!single) {
            onPick([...toggleOption(options, picked, value)]);
            return;
          }
          onPick(picked.includes(value) ? [] : [value]);
          close();
        }}
      />
    </ModalLayer>
  );
}

interface PickPanelProps extends Pick<PickLayerProps, 'id' | 'options' | 'picked' | 'searchable' | 'size'> {
  label: string;
  single: boolean;
  /** Sınır dolduysa bunu anlatan cümle. */
  full: string | undefined;
  /** Alttaki sabit bölümün boyu. */
  foot: number;
  onChoose: (value: string) => void;
}

/** Panelin içi. Her açılışta baştan kurulur: eski arama kalmaz, sınır cümlesi yalnızca dolduğu an söylenir. */
function PickPanel({ id, label, options, picked, single, full, searchable, size, foot, onChoose }: PickPanelProps) {
  const t = useTokens();
  const messages = useMessages(MultiSelectTexts);
  const { more: keepTyping } = useMessages(ComboboxTexts);
  const list = useRef<ScrollViewInstance>(null);
  const [query, setQuery] = useState('');
  const [search, setSearch] = useState<number>(t.size.touch);
  const [longest, setLongest] = useState(0);
  const room = useRoom(search + foot);
  const found = searchItems(options, query, (option) => option.label);
  const { rows, more } = firstRows(found);
  useAnnounce(full, useRef(false));
  const listed = found.length > 0 && <OptionList id={searchable ? undefined : id} label={label} options={rows} value={single ? (picked[0] ?? null) : picked} size={size} onChoose={onChoose} />;
  const bleed = { marginHorizontal: -t.option.padding.md };
  if (!searchable) return <View style={bleed}>{listed}</View>;
  return (
    <View id={id} style={{ gap: t.space.xs }}>
      <View onLayout={({ nativeEvent }) => setSearch(nativeEvent.layout.height)}>
        <SearchField
          label={messages.search}
          hideLabel
          placeholder={messages.search}
          value={query}
          onChange={(text) => {
            setQuery(text);
            list.current?.scrollTo({ y: 0, animated: false });
          }}
          resultCount={query === '' ? undefined : found.length}
          emptyMessage={messages.empty}
        />
      </View>
      {/* Boyu arama sürerken değişmez: sonuç azalınca panel parmağın altından kaçmaz. */}
      <ScrollView
        ref={list}
        nestedScrollEnabled
        bounces={false}
        keyboardShouldPersistTaps="handled"
        onContentSizeChange={(_width, height) => setLongest((held) => Math.max(held, height))}
        // Kesilen satır alttaki sabit bölümden bir çizgiyle ayrılır.
        style={[styles.list, bleed, { minHeight: Math.min(longest, room), maxHeight: room, borderBottomWidth: t.lineWidth.divider, borderBottomColor: longest > room ? t.border.divider : 'transparent' }]}
      >
        {listed}
        {more && <OptionNotice>{keepTyping}</OptionNotice>}
      </ScrollView>
    </View>
  );
}

/** Kayan satırlara kalan yükseklik: panelin en büyük boyundan başlık ve sabit duran bölümler çıkarılır. Klavye açılınca küçülür. */
function useRoom(others: number): number {
  const t = useTokens();
  const { height } = useWindowDimensions();
  const [keyboard, setKeyboard] = useState(0);
  useEffect(() => {
    const shown = Keyboard.addListener('keyboardDidShow', ({ endCoordinates }) => setKeyboard(endCoordinates.height));
    const hidden = Keyboard.addListener('keyboardDidHide', () => setKeyboard(0));
    return () => {
      shown.remove();
      hidden.remove();
    };
  }, []);
  const { padding, gap, tallest } = t.overlay;
  const head = t.size.touch * 2 + padding * 2 + gap * 3;
  return Math.max(t.size.touch * 2, (height - keyboard) * tallest - head - others);
}

const styles = StyleSheet.create({
  list: { flexGrow: 0 },
});
