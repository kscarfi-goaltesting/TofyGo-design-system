import { useRef } from 'react';
import { StyleSheet, TextInput, View, type TextInputInstance } from 'react-native';
import { SearchFieldTexts, useControllableState, useFresh, useLoadingDelay, useMessages, type SearchFieldProps as CoreSearchFieldProps } from '@ds/core';
import { CloseCircleIcon, SearchIcon } from '@ds/icons';
import { Icon } from '../Icon/Icon.tsx';
import { Spinner } from '../Spinner/Spinner.tsx';
import { useTokens } from '../AppProvider/context.ts';
import { useAnnounce } from '../internal/announce.ts';
import { useDisabled } from '../internal/disabled.ts';
import { FieldAction } from '../internal/field-action.tsx';
import { useFieldInput, useRoomyInput } from '../internal/field-input.ts';
import { FieldBox, FieldShell, useFieldLabel } from '../internal/field.tsx';
import { Passing } from '../internal/moving.tsx';
import type { NativeProps } from '../internal/native-props.ts';

export interface SearchFieldProps extends CoreSearchFieldProps, Omit<NativeProps, 'ref'> {
  /** Yazı alanına ulaşır: `ref.current?.focus()`. */
  ref?: React.Ref<TextInputInstance> | undefined;
}

export function SearchField({ label, hideLabel, value, defaultValue = '', onChange, onSubmit, placeholder, loading = false, resultCount, emptyMessage, size = 'md', shape, disabled: off, testID, style, ref }: SearchFieldProps) {
  const disabled = useDisabled(off);
  const messages = useMessages(SearchFieldTexts);
  const t = useTokens();
  const input = useFieldInput({ ref, disabled });
  const roomyInput = useRoomyInput();
  const [text, setText] = useControllableState({ value, defaultValue, onChange });
  const phase = useLoadingDelay(loading);
  const searching = phase === 'loading' || phase === 'long';
  const message = resultCount === 0 && text !== '' && !searching ? (emptyMessage ?? messages.empty) : undefined;
  useAnnounce(searching ? messages.loading : resultCount ? messages.results(resultCount) : undefined, useRef(false));
  const clears = text !== '' && !disabled;
  const turn = useFresh(clears);
  const { fontFamily, fontSize } = t.field.type[size];
  const lead = { width: t.size.icon.sm, height: t.size.icon.sm };
  return (
    <FieldShell label={label} hideLabel={hideLabel} message={message} style={style}>
      <FieldBox size={size} shape={shape} disabled={disabled} focused={input.focused} onPress={input.focus}>
        {/* Büyüteç ile bekleme amblemi aynı yerde durur: biri gidip öbürü gelince yazı kaymaz. */}
        <View style={[styles.lead, lead]}>{searching ? <Spinner size="sm" delayed={false} label="" /> : <Icon icon={SearchIcon} tone={disabled ? 'inherit' : 'soft'} />}</View>
        <TextInput
          {...input.props}
          {...useFieldLabel({ label, message })}
          role="searchbox"
          testID={testID}
          value={text}
          onChangeText={setText}
          onSubmitEditing={() => onSubmit?.(text)}
          inputMode="text"
          enterKeyHint="search"
          placeholder={placeholder}
          // Aranan çoğu zaman bir addır: klavye onu düzeltmez, eski aramaları önermez.
          autoComplete="off"
          autoCorrect={false}
          autoCapitalize="none"
          style={[roomyInput, { fontFamily, fontSize, color: input.color }]}
        />
        {clears && (
          <Passing turn={turn}>
            <FieldAction
              icon={CloseCircleIcon}
              label={messages.clear}
              size={size}
              onPress={() => {
                setText('');
                // Buton yazıyla birlikte gider; klavye açık kalır, hemen yeni bir şey aranır.
                input.focus();
              }}
            />
          </Passing>
        )}
      </FieldBox>
    </FieldShell>
  );
}

const styles = StyleSheet.create({ lead: { alignItems: 'center', justifyContent: 'center' } });
