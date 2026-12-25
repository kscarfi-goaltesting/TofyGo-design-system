import { useEffect, useRef, useState, type DragEvent } from 'react';
import { FileUploadTexts, useMessages, useUploadText, useMoment, type FileUploadProps as CoreFileUploadProps, type UploadItem } from '@ds/core';
import { CheckCircleIcon, CloseIcon, FileIcon, FileTableIcon, FileTextIcon, FileUploadIcon, RetryIcon, WarningIcon, type IconData } from '@ds/icons';
import { Icon } from '../Icon/Icon.tsx';
import { IconButton } from '../IconButton/IconButton.tsx';
import { ProgressBar } from '../ProgressBar/ProgressBar.tsx';
import { useAdultOnly } from '../internal/adult-only.ts';
import { Announce } from '../internal/announce.tsx';
import { cx } from '../internal/cx.ts';
import { useDisabled } from '../internal/disabled.ts';
import { FieldShell, useField } from '../internal/field.tsx';
import { useFormProps } from '../internal/form-props.ts';
import { moving } from '../internal/moving.ts';
import { useMergedRef } from '../internal/refs.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface FileUploadProps extends CoreFileUploadProps, WebProps<HTMLInputElement> {}

/** Tarayıcının dosyası, uygulamanın beklediği biçimde. */
const picked = (files: FileList | null) => Array.from(files ?? [], (file) => ({ name: file.name, bytes: file.size, mimeType: file.type, file }));

const icons: Record<string, IconData> = { csv: FileTableIcon, xls: FileTableIcon, xlsx: FileTableIcon, pdf: FileTextIcon, doc: FileTextIcon, docx: FileTextIcon, txt: FileTextIcon };
const rows = moving('.ds-file-upload__row', { opens: true });
const iconOf = (name: string) => icons[name.split('.').pop()?.toLowerCase() ?? ''] ?? FileIcon;

export function FileUpload({ accept, multiple, maxBytes, files = [], onPick, onRemove, onRetry, openPicker: _native, size = 'md', disabled: off, readOnly, testID, className, id, ref, ...shell }: FileUploadProps) {
  const given = useFormProps({ ...shell, id, onChange: onPick });
  const disabled = useDisabled(off);
  useAdultOnly('FileUpload');
  const messages = useMessages(FileUploadTexts);
  const moment = useMoment();
  const [isOver, setOver] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const removed = useRef<number | null>(null);
  const text = useUploadText({ accept, multiple, maxBytes, files, onPick: given.onChange, status: given.status, message: given.message });
  const field = { ...given, ...text.result };
  const { ids, aria } = useField(field, { suffix: text.limits !== '' });
  const mergedRef = useMergedRef(input, ref);
  const open = !text.full && !readOnly;

  // Odağın üstünde durduğu öğe gidince klavyedeki kişi sayfanın başına düşmesin.
  useEffect(() => {
    const at = removed.current;
    removed.current = null;
    if (document.activeElement !== document.body || at === null) return;
    const rows = list.current?.querySelectorAll('li:not([inert])') ?? [];
    (rows[Math.min(at, rows.length - 1)]?.querySelector<HTMLElement>('button') ?? input.current)?.focus();
  }, [files.length]);

  const drag = (event: DragEvent) => {
    if (!event.dataTransfer.types.includes('Files')) return;
    // Kapalı alana bırakılan dosyayı tarayıcı sayfanın yerine açmasın.
    event.preventDefault();
    if (disabled) event.dataTransfer.dropEffect = 'none';
    else setOver(true);
  };
  return (
    <FieldShell {...field} ref={rows} ids={ids} group={!open} className={cx('ds-file-upload', className)}>
      {open && (
        <span
          className="ds-file-upload__zone ds-press"
          data-size={size}
          data-status={field.status}
          data-disabled={disabled || undefined}
          data-over={isOver || undefined}
          onDragEnter={drag}
          onDragOver={drag}
          onDragLeave={(event) => {
            if (!(event.relatedTarget instanceof Node && event.currentTarget.contains(event.relatedTarget))) setOver(false);
          }}
          onDrop={(event) => {
            event.preventDefault();
            setOver(false);
            if (!disabled) text.pick(picked(event.dataTransfer.files));
          }}
        >
          <input
            {...aria}
            ref={mergedRef}
            id={ids.control}
            className="ds-file-upload__input"
            type="file"
            accept={accept?.join(',')}
            multiple={multiple}
            disabled={disabled}
            data-testid={testID}
            onClick={() => {
              moment('tap');
            }}
            onChange={(event) => {
              const chosen = picked(event.target.files);
              // Aynı dosya kaldırılıp yeniden seçilebilsin.
              event.target.value = '';
              if (!multiple) removed.current = 0;
              text.pick(chosen);
            }}
          />
          <span className="ds-file-upload__place">
            <Icon icon={FileUploadIcon} size={size} tone={disabled ? 'inherit' : 'primary'} />
          </span>
          <span className="ds-file-upload__ways" aria-hidden="true">
            <span className="ds-file-upload__choose">{multiple ? messages.chooseMany : messages.choose}</span>
            {!disabled && <span className="ds-file-upload__drop">{multiple ? messages.dropMany : messages.drop}</span>}
          </span>
          {text.limits && (
            <span id={ids.suffix} className="ds-file-upload__limits">
              {text.limits}
            </span>
          )}
          <span className="ds-file-upload__over" data-visible={isOver || undefined} aria-hidden="true">
            <Icon icon={FileUploadIcon} size={size} tone="inherit" />
            {messages.dropActive}
          </span>
        </span>
      )}
      {files.length > 0 && (
        <ul ref={list} className="ds-file-upload__list" aria-label={`${messages.list}: ${given.label}`}>
          {files.map((file, index) => (
            <Row
              key={file.id}
              file={file}
              text={text.sizeOf(file)}
              disabled={disabled}
              onRetry={onRetry && (() => onRetry(file.id))}
              onRemove={
                onRemove && !readOnly
                  ? () => {
                      removed.current = index;
                      text.clear();
                      onRemove(file.id);
                    }
                  : undefined
              }
            />
          ))}
        </ul>
      )}
      <Announce text={text.news} />
    </FieldShell>
  );
}

interface RowProps {
  file: UploadItem;
  text: string | undefined;
  disabled: boolean;
  onRetry: (() => void) | undefined;
  onRemove: (() => void) | undefined;
}

function Row({ file: { name, state, progress, message }, text, disabled, onRetry, onRemove }: RowProps) {
  const messages = useMessages(FileUploadTexts);
  const failed = state === 'failed';
  return (
    <li className="ds-file-upload__row" data-state={state}>
      <Icon icon={state === 'done' ? CheckCircleIcon : failed ? WarningIcon : iconOf(name)} tone={state === 'done' ? 'correct' : failed ? 'danger' : 'primary'} />
      <span className="ds-file-upload__about">
        <span className="ds-file-upload__name">{name}</span>
        {state === 'loading' ? (
          <ProgressBar label={messages.loading(name)} hideLabel size="sm" value={progress ?? null} max={1} valueLabel={text} />
        ) : (
          <span className="ds-file-upload__note">{failed ? (message ?? messages.stopped) : text}</span>
        )}
      </span>
      <span className="ds-file-upload__acts">
        {failed && onRetry && <IconButton icon={RetryIcon} label={messages.retry(name)} size="sm" disabled={disabled} onPress={onRetry} />}
        {onRemove && <IconButton icon={CloseIcon} label={messages.remove(name)} size="sm" disabled={disabled} onPress={onRemove} />}
      </span>
    </li>
  );
}
