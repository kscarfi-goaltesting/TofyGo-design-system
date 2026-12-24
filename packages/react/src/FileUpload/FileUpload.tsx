import { useEffect, useRef, useState, type DragEvent } from 'react';
import { FileUploadTexts, useMessages, useUploadText, type FileUploadProps as CoreFileUploadProps, type UploadItem } from '@tofygo/core';
import { CheckCircleIcon, CloseIcon, FileIcon, FileTableIcon, FileTextIcon, FileUploadIcon, NotYetIcon, RetryIcon, type IconData } from '@tofygo/icons';
import { Icon } from '../Icon/Icon.tsx';
import { IconButton } from '../IconButton/IconButton.tsx';
import { ProgressBar } from '../ProgressBar/ProgressBar.tsx';
import { useEffects } from '../TofyProvider/context.ts';
import { useAdultOnly } from '../internal/adult-only.ts';
import { Announce } from '../internal/announce.tsx';
import { cx } from '../internal/cx.ts';
import { useDisabled } from '../internal/disabled.ts';
import { FieldShell, useField } from '../internal/field.tsx';
import { useMergedRef } from '../internal/refs.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface FileUploadProps extends CoreFileUploadProps, WebProps<HTMLInputElement> {}

/** Tarayıcının dosyası, uygulamanın beklediği biçimde. */
const picked = (files: FileList | null) => Array.from(files ?? [], (file) => ({ name: file.name, bytes: file.size, mimeType: file.type, file }));

const icons: Record<string, IconData> = { csv: FileTableIcon, xls: FileTableIcon, xlsx: FileTableIcon, pdf: FileTextIcon, doc: FileTextIcon, docx: FileTextIcon, txt: FileTextIcon };
const iconOf = (name: string) => icons[name.split('.').pop()?.toLowerCase() ?? ''] ?? FileIcon;

export function FileUpload({ accept, multiple, maxBytes, files = [], onPick, onRemove, onRetry, openPicker: _native, size = 'md', disabled: off, readOnly, testID, className, id, ref, ...given }: FileUploadProps) {
  const disabled = useDisabled(off);
  useAdultOnly('FileUpload');
  const messages = useMessages(FileUploadTexts);
  const effects = useEffects();
  const [isOver, setOver] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const removed = useRef<number | null>(null);
  const text = useUploadText({ accept, multiple, maxBytes, files, onPick, status: given.status, message: given.message });
  const field = { ...given, ...text.result };
  const { ids, aria } = useField({ ...field, id }, { suffix: text.limits !== '' });
  const mergedRef = useMergedRef(input, ref);
  const open = !text.full && !readOnly;

  // Odağın üstünde durduğu öğe gidince klavyedeki kişi sayfanın başına düşmesin.
  useEffect(() => {
    const at = removed.current;
    removed.current = null;
    if (document.activeElement !== document.body || at === null) return;
    const rows = list.current?.children;
    const next = rows && rows[Math.min(at, rows.length - 1)];
    (next?.querySelector<HTMLElement>('button') ?? input.current)?.focus();
  }, [files.length]);

  const drag = (event: DragEvent) => {
    if (!event.dataTransfer.types.includes('Files')) return;
    // Kapalı alana bırakılan dosyayı tarayıcı sayfanın yerine açmasın.
    event.preventDefault();
    if (disabled) event.dataTransfer.dropEffect = 'none';
    else setOver(true);
  };
  return (
    <FieldShell {...field} ids={ids} group={!open} className={cx('tg-file-upload', className)}>
      {open && (
        <span
          className="tg-file-upload__zone tg-press"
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
            className="tg-file-upload__input"
            type="file"
            accept={accept?.join(',')}
            multiple={multiple}
            disabled={disabled}
            data-testid={testID}
            onClick={() => {
              effects.sound('tap');
              effects.haptic('tap');
            }}
            onChange={(event) => {
              const chosen = picked(event.target.files);
              // Aynı dosya kaldırılıp yeniden seçilebilsin.
              event.target.value = '';
              if (!multiple) removed.current = 0;
              text.pick(chosen);
            }}
          />
          <span className="tg-file-upload__place">
            <Icon icon={FileUploadIcon} size={size} tone={disabled ? 'inherit' : 'primary'} />
          </span>
          <span className="tg-file-upload__ways" aria-hidden="true">
            <span className="tg-file-upload__choose">{multiple ? messages.chooseMany : messages.choose}</span>
            <span className="tg-file-upload__drop">{messages.drop}</span>
          </span>
          {text.limits && (
            <span id={ids.suffix} className="tg-file-upload__limits">
              {text.limits}
            </span>
          )}
          <span className="tg-file-upload__over" data-visible={isOver || undefined} aria-hidden="true">
            <Icon icon={FileUploadIcon} size={size} tone="inherit" />
            {messages.dropActive}
          </span>
        </span>
      )}
      {files.length > 0 && (
        <ul ref={list} className="tg-file-upload__list" aria-label={`${messages.list}: ${given.label}`}>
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
  return (
    <li className="tg-file-upload__row" data-state={state}>
      {/* Yeniden dene butonu NotYet ile aynı oku taşır; ikisi yan yana durmaz. */}
      <Icon icon={state === 'done' ? CheckCircleIcon : state === 'not-yet' && !onRetry ? NotYetIcon : iconOf(name)} tone={state === 'done' ? 'correct' : state === 'not-yet' ? 'not-yet' : 'primary'} />
      <span className="tg-file-upload__about">
        <span className="tg-file-upload__name">{name}</span>
        {state === 'loading' ? (
          <ProgressBar label={messages.loading(name)} hideLabel size="sm" value={progress ?? null} max={1} valueLabel={text} />
        ) : (
          <span className="tg-file-upload__note">{state === 'not-yet' ? (message ?? messages.stopped(name)) : text}</span>
        )}
      </span>
      <span className="tg-file-upload__acts">
        {state === 'not-yet' && onRetry && <IconButton icon={RetryIcon} label={messages.retry(name)} size="sm" disabled={disabled} onPress={onRetry} />}
        {onRemove && <IconButton icon={CloseIcon} label={messages.remove(name)} size="sm" disabled={disabled} onPress={onRemove} />}
      </span>
    </li>
  );
}
