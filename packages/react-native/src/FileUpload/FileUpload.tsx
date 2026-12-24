import { useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { FileUploadTexts, useMessages, useUploadText, type FileUploadProps as CoreFileUploadProps, type UploadItem } from '@tofygo/core';
import { CheckCircleIcon, CloseIcon, FileIcon, FileTableIcon, FileTextIcon, FileUploadIcon, NotYetIcon, RetryIcon, type IconData } from '@tofygo/icons';
import { Icon } from '../Icon/Icon.tsx';
import { IconButton } from '../IconButton/IconButton.tsx';
import { ProgressBar } from '../ProgressBar/ProgressBar.tsx';
import { useTokens } from '../TofyProvider/context.ts';
import { useAdultOnly } from '../internal/adult-only.ts';
import { useAnnounce } from '../internal/announce.ts';
import { useDisabled } from '../internal/disabled.ts';
import { FieldShell, useFieldLabel } from '../internal/field.tsx';
import { InkContext } from '../internal/ink.ts';
import { animate, fade, rise } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { PressBox } from '../internal/press.tsx';
import { useTextScale } from '../internal/text-scale.ts';

export interface FileUploadProps extends CoreFileUploadProps, NativeProps {}

const icons: Record<string, IconData> = { csv: FileTableIcon, xls: FileTableIcon, xlsx: FileTableIcon, pdf: FileTextIcon, doc: FileTextIcon, docx: FileTextIcon, txt: FileTextIcon };
const iconOf = (name: string) => icons[name.split('.').pop()?.toLowerCase() ?? ''] ?? FileIcon;

export function FileUpload({ accept, multiple, maxBytes, files = [], onPick, onRemove, onRetry, openPicker, size = 'md', disabled: off, readOnly, testID, style, ref, ...given }: FileUploadProps) {
  const disabled = useDisabled(off);
  useAdultOnly('FileUpload');
  const messages = useMessages(FileUploadTexts);
  const t = useTokens();
  const token = t.fileUpload;
  const [isPicking, setPicking] = useState(false);
  const spoken = useRef(false);
  const text = useUploadText({ accept, multiple, maxBytes, files, onPick, status: given.status, message: given.message });
  useAnnounce(text.news, spoken);
  const field = { ...given, ...text.result };
  const open = !text.full && !readOnly;
  const choose = multiple ? messages.chooseMany : messages.choose;
  const spokenLabel = useFieldLabel(field);
  const pick = async () => {
    if (!openPicker || isPicking) return;
    setPicking(true);
    try {
      text.pick(await openPicker());
    } finally {
      setPicking(false);
    }
  };
  const ink = disabled ? token.disabledText : t.text.default;
  return (
    <FieldShell {...field} group={open ? undefined : 'group'} style={style}>
      {open && (
        <PressBox
          ref={ref}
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
              borderColor: disabled ? token.disabledBorder : field.status === 'not-yet' ? token.notYetBorder : token.border,
              backgroundColor: token.fill,
            },
          ]}
        >
          <View style={[styles.place, { width: token.place[size], height: token.place[size], borderRadius: token.placeRadius[size], backgroundColor: token.placeFill }]}>
            <InkContext value={ink}>
              <Icon icon={FileUploadIcon} size={size} tone={disabled ? 'inherit' : 'primary'} />
            </InkContext>
          </View>
          <View style={[styles.choose, { minHeight: token.chooseHeight[size], paddingHorizontal: token.choosePadding, borderRadius: token.chooseRadius[size], backgroundColor: disabled ? t.fill.disabled : token.chooseFill }]}>
            <Text style={[token.chooseType[size], { color: disabled ? ink : token.chooseText }]}>{choose}</Text>
          </View>
          {/* Görünmeyen ara: iki yazı web görünümünde bitişik okunmasın. */}
          {text.limits !== '' && <Text style={[t.type.helper, styles.center, { color: disabled ? ink : t.text.soft }]}>{`\u200B${text.limits}`}</Text>}
        </PressBox>
      )}
      {files.length > 0 && (
        <View role="list" aria-label={`${messages.list}: ${given.label}`} style={{ gap: token.rowGap }}>
          {files.map((file) => (
            <Row
              key={file.id}
              file={file}
              text={text.sizeOf(file)}
              disabled={disabled}
              onRetry={onRetry && (() => onRetry(file.id))}
              onRemove={
                onRemove && !readOnly
                  ? () => {
                      text.clear();
                      onRemove(file.id);
                    }
                  : undefined
              }
            />
          ))}
        </View>
      )}
    </FieldShell>
  );
}

/** Butonların yanında ada kalan en az yer, yazı boyunun katı. */
const NAME = 6;

interface RowProps {
  file: UploadItem;
  text: string | undefined;
  disabled: boolean;
  onRetry: (() => void) | undefined;
  onRemove: (() => void) | undefined;
}

function Row({ file: { name, state, progress, message }, text, disabled, onRetry, onRemove }: RowProps) {
  const messages = useMessages(FileUploadTexts);
  const t = useTokens();
  const token = t.fileUpload;
  const note = state === 'not-yet' ? (message ?? messages.stopped(name)) : text;
  const grown = useTextScale(token.name.fontSize);
  return (
    <Animated.View
      role="listitem"
      style={[styles.row, { gap: token.gap, padding: token.rowPadding, borderRadius: token.rowRadius, backgroundColor: token.rowFill }, animate([rise(t.offset.enter), t.motion.open], [fade, t.motion.fade])]}
    >
      {/* Yeniden dene butonu NotYet ile aynı oku taşır; ikisi yan yana durmaz. */}
      <Icon icon={state === 'done' ? CheckCircleIcon : state === 'not-yet' && !onRetry ? NotYetIcon : iconOf(name)} tone={state === 'done' ? 'correct' : state === 'not-yet' ? 'not-yet' : 'primary'} />
      {/* Büyük yazıda ada yer kalmazsa butonlar altına iner. */}
      <View style={[styles.about, { flexBasis: NAME * token.name.fontSize * grown, gap: token.textGap }]}>
        <Text style={[token.name, { color: t.text.default }]}>{name}</Text>
        {state === 'loading' ? (
          <ProgressBar label={messages.loading(name)} hideLabel size="sm" value={progress ?? null} max={1} valueLabel={text} />
        ) : (
          note !== undefined && <Text style={[t.type.helper, { color: state === 'not-yet' ? t.text.default : t.text.soft }]}>{note}</Text>
        )}
      </View>
      {((state === 'not-yet' && onRetry) || onRemove) && (
        <View style={[styles.acts, { gap: token.gap }]}>
          {state === 'not-yet' && onRetry && <IconButton icon={RetryIcon} label={messages.retry(name)} size="sm" disabled={disabled} onPress={onRetry} />}
          {onRemove && <IconButton icon={CloseIcon} label={messages.remove(name)} size="sm" disabled={disabled} onPress={onRemove} />}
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
