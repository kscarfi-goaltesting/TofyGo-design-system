import { useLayoutEffect, useRef, useState, type Ref } from 'react';
import { StyleSheet, Text, View, type HostInstance } from 'react-native';
import Animated from 'react-native-reanimated';
import { FileUploadTexts, useMessages, useUploadText, type FileUploadProps as CoreFileUploadProps, type UploadItem } from '@ds/core';
import { CheckCircleIcon, CloseIcon, FileIcon, FileTableIcon, FileTextIcon, FileUploadIcon, RetryIcon, WarningIcon, type IconData } from '@ds/icons';
import { Icon } from '../Icon/Icon.tsx';
import { IconButton } from '../IconButton/IconButton.tsx';
import { ProgressBar } from '../ProgressBar/ProgressBar.tsx';
import { useTokens } from '../AppProvider/context.ts';
import { useAdultOnly } from '../internal/adult-only.ts';
import { moveFocus, useAnnounce } from '../internal/announce.ts';
import { useDisabled } from '../internal/disabled.ts';
import { FieldShell, useFieldLabel } from '../internal/field.tsx';
import { useFormProps } from '../internal/form-props.ts';
import { InkContext } from '../internal/ink.ts';
import { Opening, useLate, useMoves } from '../internal/moving.tsx';
import type { NativeProps } from '../internal/native-props.ts';
import { PressBox } from '../internal/press.tsx';
import { useMergedRef } from '../internal/refs.ts';
import { useTextScale } from '../internal/text-scale.ts';

export interface FileUploadProps extends CoreFileUploadProps, NativeProps {}

const icons: Record<string, IconData> = { csv: FileTableIcon, xls: FileTableIcon, xlsx: FileTableIcon, pdf: FileTextIcon, doc: FileTextIcon, docx: FileTextIcon, txt: FileTextIcon };
const iconOf = (name: string) => icons[name.split('.').pop()?.toLowerCase() ?? ''] ?? FileIcon;

export function FileUpload({ accept, multiple, maxBytes, files = [], onPick, onRemove, onRetry, openPicker, size = 'md', disabled: off, readOnly, testID, style, ref, ...shell }: FileUploadProps) {
  const control = useRef<HostInstance>(null);
  const given = useFormProps({ ...shell, onChange: onPick }, () => moveFocus(control.current));
  const controlRef = useMergedRef(control, ref);
  const disabled = useDisabled(off);
  useAdultOnly('FileUpload');
  const messages = useMessages(FileUploadTexts);
  const t = useTokens();
  const token = t.fileUpload;
  const [isPicking, setPicking] = useState(false);
  const spoken = useRef(false);
  const text = useUploadText({ accept, multiple, maxBytes, files, onPick: given.onChange, status: given.status, message: given.message });
  useAnnounce(text.news, spoken);
  const field = { ...given, ...text.result };
  const open = !text.full && !readOnly;
  const choose = multiple ? messages.chooseMany : messages.choose;
  const spokenLabel = useFieldLabel({ ...field, readOnly });
  const pick = async () => {
    if (!openPicker || isPicking) return;
    setPicking(true);
    try {
      text.pick(await openPicker());
    } finally {
      setPicking(false);
    }
  };
  // Kaldırma butonu satırıyla birlikte gider: okuyucunun imleci sıradaki satıra, satır kalmadıysa dosya yerine geçer.
  const removes = useRef(new Map<string, HostInstance>());
  const next = useRef<string | null>(null);
  useLayoutEffect(() => {
    const id = next.current;
    next.current = null;
    if (id !== null) moveFocus(removes.current.get(id) ?? control.current);
  }, [files.length]);
  const ids = files.map((file) => file.id);
  const late = useLate(ids);
  const ink = disabled ? token.disabledText : t.text.default;
  return (
    <FieldShell {...field} group={open ? undefined : 'group'} style={style}>
      {open && (
        <PressBox
          ref={controlRef}
          testID={testID}
          {...spokenLabel}
          aria-label={[`${spokenLabel['aria-label']}: ${choose}`, text.limits].filter(Boolean).join(', ')}
          onPress={() => void pick()}
          inactive={disabled || !openPicker}
          pressedFill={token.pressed}
          radius={token.radius}
          line={t.lineWidth.control}
          style={[
            styles.zone,
            {
              gap: token.gap,
              padding: token.padding[size],
              borderWidth: t.lineWidth.control,
              borderColor: disabled ? token.disabledBorder : field.status === 'danger' ? token.dangerBorder : token.border,
              backgroundColor: disabled ? token.disabledFill : token.fill,
            },
          ]}
        >
          {/* Kapalı alanda basılacak bir şey yoktur: simgenin yeri de buton da zemine karışır. */}
          <View style={[styles.place, { width: token.place[size], height: token.place[size], borderRadius: token.placeRadius[size], backgroundColor: disabled ? 'transparent' : token.placeFill }]}>
            <InkContext value={ink}>
              <Icon icon={FileUploadIcon} size={size} tone={disabled ? 'inherit' : 'primary'} />
            </InkContext>
          </View>
          <View style={[styles.choose, { minHeight: token.chooseHeight[size], paddingVertical: token.choosePaddingBlock, paddingHorizontal: token.choosePadding, borderRadius: token.chooseRadius[size], backgroundColor: disabled ? 'transparent' : token.chooseFill }]}>
            <Text style={[token.chooseType[size], { color: disabled ? ink : token.chooseText }]}>{choose}</Text>
          </View>
          {/* Görünmeyen ara: iki yazı web görünümünde bitişik okunmasın. */}
          {text.limits !== '' && <Text style={[t.type.helper, styles.center, { color: disabled ? ink : t.text.soft }]}>{`\u200B${text.limits}`}</Text>}
        </PressBox>
      )}
      <Opening of={ids.join('\n')} gap={t.field.gap}>
        {files.length > 0 && (
          <View role="list" aria-label={`${messages.list}: ${given.label}`} style={{ gap: token.rowGap }}>
            {files.map((file, index) => (
              <Row
                key={file.id}
                file={file}
                removeRef={(node) => {
                  if (node) removes.current.set(file.id, node);
                  else removes.current.delete(file.id);
                }}
                late={late(file.id)}
                text={text.sizeOf(file)}
                disabled={disabled}
                onRetry={onRetry && (() => onRetry(file.id))}
                onRemove={
                  onRemove && !readOnly
                    ? () => {
                        next.current = (files[index + 1] ?? files[index - 1])?.id ?? '';
                        text.clear();
                        onRemove(file.id);
                      }
                    : undefined
                }
              />
            ))}
          </View>
        )}
      </Opening>
    </FieldShell>
  );
}

/** Butonların yanında ada kalan en az yer, yazı boyunun katı. */
const NAME = 6;

interface RowProps {
  file: UploadItem;
  removeRef: Ref<HostInstance>;
  /** Listeden sonra geldi. */
  late: boolean;
  text: string | undefined;
  disabled: boolean;
  onRetry: (() => void) | undefined;
  onRemove: (() => void) | undefined;
}

function Row({ file: { name, state, progress, message }, removeRef, late, text, disabled, onRetry, onRemove }: RowProps) {
  const messages = useMessages(FileUploadTexts);
  const t = useTokens();
  const token = t.fileUpload;
  const failed = state === 'failed';
  const note = failed ? (message ?? messages.stopped) : text;
  const grown = useTextScale(token.name.fontSize);
  const { arriving, ...stays } = useMoves('below');
  return (
    <Animated.View
      {...stays}
      role="listitem"
      style={[styles.row, { gap: token.gap, padding: token.rowPadding, borderRadius: token.rowRadius, backgroundColor: token.rowFill }, late && arriving]}
    >
      <Icon icon={state === 'done' ? CheckCircleIcon : failed ? WarningIcon : iconOf(name)} tone={state === 'done' ? 'correct' : failed ? 'danger' : 'primary'} />
      {/* Büyük yazıda ada yer kalmazsa butonlar altına iner. */}
      <View style={[styles.about, { flexBasis: NAME * token.name.fontSize * grown, gap: token.textGap }]}>
        <Text style={[token.name, { color: t.text.default }]}>{name}</Text>
        {state === 'loading' ? (
          <ProgressBar label={messages.loading(name)} hideLabel size="sm" value={progress ?? null} max={1} valueLabel={text} />
        ) : (
          note !== undefined && <Text style={[t.type.helper, { color: failed ? t.text.danger : t.text.soft }]}>{note}</Text>
        )}
      </View>
      {((failed && onRetry) || onRemove) && (
        <View style={[styles.acts, { gap: token.gap }]}>
          {failed && onRetry && <IconButton icon={RetryIcon} label={messages.retry(name)} size="sm" disabled={disabled} onPress={onRetry} />}
          {onRemove && <IconButton ref={removeRef} icon={CloseIcon} label={messages.remove(name)} size="sm" disabled={disabled} onPress={onRemove} />}
        </View>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  zone: { alignItems: 'center', borderStyle: 'dashed' },
  place: { alignItems: 'center', justifyContent: 'center' },
  choose: { alignItems: 'center', justifyContent: 'center', maxWidth: '100%' },
  center: { textAlign: 'center' },
  row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center' },
  about: { flexGrow: 1, flexShrink: 1 },
  acts: { flexDirection: 'row', marginStart: 'auto' },
});
