import { useEffect, useEffectEvent, useLayoutEffect, useRef, useState } from 'react';
import { StyleSheet, Text, TextInput, View, type HostInstance, type TextInputInstance } from 'react-native';
import Animated from 'react-native-reanimated';
import { searchItems, TagInputTexts, useMessages, useTagInput, useMoment, type TagInputProps as CoreTagInputProps } from '@ds/core';
import { CloseIcon } from '@ds/icons';
import { Icon } from '../Icon/Icon.tsx';
import { useTokens } from '../AppProvider/context.ts';
import { announce, moveFocus } from '../internal/announce.ts';
import { restOfRow } from '../internal/container.tsx';
import { useDisabled } from '../internal/disabled.ts';
import { bareInput, useFieldInput } from '../internal/field-input.ts';
import { FieldBox, FieldShell, useFieldLabel, useWrongStatus } from '../internal/field.tsx';
import { useFormProps } from '../internal/form-props.ts';
import { InkContext } from '../internal/ink.ts';
import { hop, Opening, useLate, useMoves } from '../internal/moving.tsx';
import type { NativeProps } from '../internal/native-props.ts';
import { OptionList } from '../internal/option-list.tsx';
import { PressBox } from '../internal/press.tsx';

export interface TagInputProps extends CoreTagInputProps, Omit<NativeProps, 'ref'> {
  /** Yazı alanına ulaşır: `ref.current?.focus()`. */
  ref?: React.Ref<TextInputInstance> | undefined;
}

/** Klavye ekranın yarısını kaplar: öneriler onun üstünde görünecek kadar kalır. */
const suggested = 4;

export function TagInput({ value, defaultValue, onChange, suggestions, max, placeholder, size = 'md', disabled: off, readOnly, testID, style, ref, ...given }: TagInputProps) {
  const disabled = useDisabled(off);
  const messages = useMessages(TagInputTexts);
  const moment = useMoment();
  const t = useTokens();
  const token = t.tagInput;
  const input = useFieldInput({ ref, disabled, readOnly });
  const field = useFormProps({ ...given, onChange }, input.focus);
  const { tags, text, news, isFull, write, add, remove, back } = useTagInput({ tags: value, defaultTags: defaultValue, onChange: (next) => field.onChange?.([...next]), max });
  const fixed = disabled || readOnly;
  const late = useLate(tags);
  const { arriving, exiting, layout } = useMoves('settle');
  const [inOneRow, setInOneRow] = useState(true);

  // Eklenmeyen etiketin nedeni herkese yazar. Yeni yazmaya başlayınca kalkar.
  const wrong = useWrongStatus();
  const refused = news?.type === 'duplicate' && text === '' ? messages.duplicate(news.tags) : isFull && text !== '' ? messages.full(max!) : undefined;
  const shell = { ...field, description: field.description ?? (readOnly ? undefined : messages.hint), message: refused ?? field.message, status: refused ? wrong : field.status };
  const fieldLabel = useFieldLabel({ ...shell, readOnly });

  // Etiket virgülle, Enter ile ya da yapıştırınca da eklenir: ses ve duyuru yola değil sonuca bağlıdır.
  const happened = useEffectEvent(() => {
    if (news?.type !== 'added' && news?.type !== 'removed') return;
    moment(news.type === 'added' ? 'select' : 'tap');
    announce(news.type === 'added' ? messages.added(news.tags) : messages.removed(news.tags));
  });
  useEffect(() => happened(), [news]);

  // Kaldırma butonu etiketiyle birlikte gider: okuyucunun imleci komşu etikete, son etiket de gittiyse yazılan yere geçer.
  const buttons = useRef(new Map<string, HostInstance>());
  const removed = useRef<number | null>(null);
  useLayoutEffect(() => {
    const at = removed.current;
    removed.current = null;
    if (at === null || tags.length === 0) return;
    moveFocus(buttons.current.get(tags[Math.min(at, tags.length - 1)]!) ?? null);
  }, [tags]);
  const drop = (tag: string) => {
    if (tags.length === 1) input.focus();
    removed.current = tags.indexOf(tag);
    remove(tag);
  };

  const height = token.tagHeight[size];
  const line = t.lineWidth.control;
  // Etiketin kutunun kenarına uzaklığı dört yanda aynıdır.
  const inset = (t.field.height[size] - height) / 2 - line;
  // Alt alta gelen kaldırma butonlarının 48 px'lik dokunma alanları arasında da boşluk kalır.
  const between = fixed || tags.length === 0 ? token.gap : t.size.touch - height + t.offset.touch;
  // Kimse yazmıyorken boş giriş son satırda kalan yerle yetinir, kendine yeni satır açmaz: etiketlerin altında boş satır kalmaz.
  const resting = tags.length > 0 && !input.focused && text === '';
  const type = t.chip.type[size === 'md' ? 'sm' : 'md'];
  const { fontFamily, fontSize } = t.field.type[size];
  const found = fixed || text.trim() === '' ? [] : searchItems((suggestions ?? []).filter((tag) => !tags.includes(tag)), text, (tag) => tag).slice(0, suggested);
  return (
    <FieldShell {...shell} style={style}>
      <FieldBox size={size} status={shell.status} disabled={disabled} readOnly={readOnly} multiline focused={input.focused} onPress={input.focus}>
        {/* Salt okunurken yazılacak yer yoktur; `ref` ve `testID` etiketlerin kabına geçer. */}
        <Opening of={tags.join('\n')} style={[styles.room, { marginStart: tags.length > 0 ? inset + line - t.field.padding[size] : 0 }]}>
          <View {...(readOnly && { ref: input.props.ref as never, testID })} onLayout={({ nativeEvent }) => setInOneRow(nativeEvent.layout.height < 2 * height)} style={[styles.row, { columnGap: token.gap, rowGap: between, paddingVertical: inset }]}>
            {tags.map((tag) => (
              <Animated.View
                key={tag}
                // Tek satırda kimse kimsenin üstünden geçmez: etiket kayar.
                layout={inOneRow ? layout : hop(t)}
                exiting={exiting}
                style={[
                  late(tag) && arriving,
                  styles.tag,
                  { minHeight: height, paddingVertical: token.tagPaddingBlock, paddingStart: token.tagPadding, paddingEnd: readOnly ? token.tagPadding : 0, borderRadius: Math.min(t.chip.radius, height / 2), backgroundColor: disabled ? t.chip.fill.disabled : t.chip.fill.plain },
                  // Kapalı kutunun zemini de aynıdır: etiketi kenarı ayırır.
                  disabled && { paddingStart: token.tagPadding - line, paddingEnd: token.tagPadding - line, borderWidth: line, borderColor: t.field.disabledBorder },
                ]}
              >
                <InkContext value={disabled ? t.chip.text.disabled : t.chip.text.plain}>
                  <Text style={[type, styles.label, { color: disabled ? t.chip.text.disabled : t.chip.text.plain }]}>{tag}</Text>
                  {!fixed && (
                    <PressBox
                      ref={(node) => {
                        if (node) buttons.current.set(tag, node);
                        else buttons.current.delete(tag);
                      }}
                      onPress={() => drop(tag)}
                      // Ses, etiket gerçekten kalkınca gelir.
                      moment={null}
                      pressedFill={t.chip.fill.plainPressed}
                      radius={height / 2}
                      // Etiketin dışına taşmaz: dolu satırın sonuna yazmak için dokunan parmak son kelimeyi silmez.
                      touch={{ width: height, height, backward: true }}
                      aria-label={messages.remove(tag)}
                      style={[styles.remove, { width: height, height, marginVertical: -token.tagPaddingBlock }]}
                    >
                      <Icon icon={CloseIcon} tone="inherit" />
                    </PressBox>
                  )}
                </InkContext>
              </Animated.View>
            ))}
            {!readOnly && (
              <TextInput
                {...input.props}
                {...fieldLabel}
                testID={testID}
                value={text}
                onChangeText={write}
                // Enter etiketi bitirir, klavye açık kalır: sıradaki hemen yazılır.
                submitBehavior="submit"
                onSubmitEditing={() => add()}
                onKeyPress={({ nativeEvent }) => {
                  if (nativeEvent.key === 'Backspace' && text === '' && tags.length > 0) back();
                }}
                // Yarım kalan yazı da etiket olur: form gönderilince kaybolmasın.
                onEndEditing={() => found.length === 0 && add()}
                enterKeyHint="done"
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="off"
                placeholder={tags.length === 0 ? placeholder : undefined}
                style={[bareInput, styles.input, resting ? { marginStart: -token.gap } : { minWidth: token.inputWidth }, { minHeight: height, fontFamily, fontSize, color: input.color }]}
              />
            )}
          </View>
        </Opening>
      </FieldBox>
      {found.length > 0 && (
        // Öneriler sayfanın içindedir: ayrı pencere açılsa klavye kapanır, yazma yarıda kalırdı.
        <View style={{ padding: t.overlay.listPadding, borderWidth: line, borderColor: t.overlay.border, borderRadius: t.overlay.radius, backgroundColor: t.overlay.fill }}>
          <OptionList label={field.label} options={found.map((tag) => ({ value: tag, label: tag }))} value={null} size={size} onChoose={add} />
        </View>
      )}
    </FieldShell>
  );
}

const styles = StyleSheet.create({
  room: restOfRow,
  row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center' },
  tag: { flexDirection: 'row', alignItems: 'center', maxWidth: '100%' },
  label: { flexShrink: 1 },
  remove: { alignItems: 'center', justifyContent: 'center' },
  input: { flex: 1 },
});
