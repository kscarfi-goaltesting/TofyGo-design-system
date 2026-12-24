import { use, useEffect, useId, useRef, useState } from 'react';
import { Keyboard, ScrollView, StyleSheet, useWindowDimensions, View, type ScrollViewInstance, type TextInputInstance } from 'react-native';
import { ComboboxTexts, SearchFieldTexts, searchItems, useControllableState, useLoadingDelay, useMessages, type ChoiceOption, type ComboboxProps as CoreComboboxProps } from '@tofygo/core';
import { CloseCircleIcon } from '@tofygo/icons';
import { SearchField } from '../SearchField/SearchField.tsx';
import { useEffects, useTokens } from '../TofyProvider/context.ts';
import { useDisabled } from '../internal/disabled.ts';
import { FieldAction } from '../internal/field-action.tsx';
import { FieldShell } from '../internal/field.tsx';
import type { NativeProps } from '../internal/native-props.ts';
import { OptionField, OptionList, OptionNotice } from '../internal/option-list.tsx';
import { ModalLayer, PreviewContext } from '../internal/overlay.tsx';
import { useScreenReader } from '../internal/screen-reader.ts';

export interface ComboboxProps extends CoreComboboxProps, NativeProps {}

export function Combobox({ options, value, defaultValue = null, onChange, onSearch, loading = false, emptyMessage, placeholder, size = 'md', disabled: off, testID, style, ref, ...field }: ComboboxProps) {
  const disabled = useDisabled(off);
  const messages = useMessages(ComboboxTexts);
  const t = useTokens();
  const effects = useEffects();
  const preview = use(PreviewContext);
  const [chosen, setChosen] = useControllableState<string | null>({ value, defaultValue, onChange });
  const panelId = useId();
  const [isOpen, setOpen] = useState(preview);

  // Sunucudan gelen yeni liste seçileni taşımayabilir; adı kaybolmasın diye son seçilen tutulur.
  const listed = options.find((option) => option.value === chosen);
  const [held, setHeld] = useState<ChoiceOption | undefined>(listed);
  if (listed && listed !== held) setHeld(listed);

  const open = () => {
    effects.sound('tap');
    effects.haptic('tap');
    setOpen(true);
  };
  const clear = chosen !== null && !disabled && !field.readOnly && <FieldAction icon={CloseCircleIcon} label={messages.clear} size={size} onPress={() => setChosen(null)} />;
  return (
    <FieldShell {...field} style={style}>
      <OptionField
        {...field}
        ref={ref}
        testID={testID}
        disabled={disabled}
        option={held?.value === chosen ? held : undefined}
        placeholder={placeholder ?? ''}
        size={size}
        open={isOpen}
        onOpen={open}
        controls={panelId}
        action={clear || undefined}
      />
      {!disabled && !field.readOnly && (
        <ModalLayer open={isOpen} onOpenChange={setOpen} form="sheet" title={field.label} width={t.size.content.default}>
          <Options
            id={panelId}
            label={field.label}
            options={options}
            value={chosen}
            onSearch={onSearch}
            loading={loading}
            emptyMessage={emptyMessage ?? messages.empty}
            onChoose={(next) => {
              setChosen(next);
              setOpen(false);
            }}
          />
        </ModalLayer>
      )}
    </FieldShell>
  );
}

type OptionsProps = Pick<ComboboxProps, 'label' | 'options' | 'onSearch' | 'loading' | 'emptyMessage'> & { id: string; value: string | null; onChoose: (value: string) => void };

/** Panelin içi: üstte arama, altında kayan liste. Panel her açılışta baştan kurulur, eski arama kalmaz. */
function Options({ id, label, options, value, onSearch, loading = false, emptyMessage, onChoose }: OptionsProps) {
  const t = useTokens();
  const searchFieldMessages = useMessages(SearchFieldTexts);
  const messages = useMessages(ComboboxTexts);
  const preview = use(PreviewContext);
  const reads = useScreenReader();
  const room = useRoom();
  const input = useRef<TextInputInstance>(null);
  const list = useRef<ScrollViewInstance>(null);
  const [query, setQuery] = useState('');
  const [longest, setLongest] = useState(0);
  const phase = useLoadingDelay(loading);
  const found = onSearch ? options : searchItems(options, query, (option) => option.label);

  useEffect(() => {
    // Panel yazmak için açılır, klavye de onunla gelir. Ekran okuyucuda imleç önce panelin başlığını okur.
    if (preview || reads) return;
    const frame = requestAnimationFrame(() => input.current?.focus());
    return () => cancelAnimationFrame(frame);
  }, [preview, reads]);

  return (
    <View id={id} style={{ gap: t.space.xs }}>
      <SearchField
        ref={input}
        label={label}
        hideLabel
        placeholder={searchFieldMessages.submit}
        value={query}
        onChange={(text) => {
          setQuery(text);
          onSearch?.(text);
          list.current?.scrollTo({ y: 0, animated: false });
        }}
        loading={loading}
        resultCount={query === '' ? undefined : found.length}
        emptyMessage={emptyMessage}
      />
      {/* Boyu arama sürerken değişmez: sonuç azalınca panel parmağın altından kaçmaz. */}
      <ScrollView
        ref={list}
        nestedScrollEnabled
        bounces={false}
        keyboardShouldPersistTaps="handled"
        onContentSizeChange={(_width, height) => setLongest((held) => Math.max(held, height))}
        style={[styles.list, { marginHorizontal: -t.option.padding.md, minHeight: Math.min(longest, room), maxHeight: room }]}
      >
        {found.length > 0 ? (
          <OptionList
            label={label}
            options={found}
            value={value}
            size="md"
            onChoose={onChoose}
            onChosenLayout={({ nativeEvent }) => query === '' && list.current?.scrollTo({ y: Math.max(0, nativeEvent.layout.y - t.size.touch), animated: false })}
          />
        ) : loading ? (
          (phase === 'loading' || phase === 'long') && <OptionNotice>{messages.loading}</OptionNotice>
        ) : (
          query === '' && <OptionNotice>{emptyMessage}</OptionNotice>
        )}
      </ScrollView>
    </View>
  );
}

/** Listeye kalan yükseklik: panelin en büyük boyundan başlığı ve aramayı çıkarır. Klavye açılınca küçülür, arama yerinde kalır. */
function useRoom(): number {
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
  const above = t.size.touch * 2 + padding * 2 + gap * 3;
  return Math.max(t.size.touch * 2, (height - keyboard) * tallest - above - t.size.touch);
}

const styles = StyleSheet.create({ list: { flexGrow: 0 } });
