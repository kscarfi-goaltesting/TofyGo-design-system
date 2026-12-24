import type { PickedFile, UploadItem } from '../components/FileUpload.ts';
import { formatNumber, type Locale } from './locale.ts';
import { useMachine, type MachineSpec } from './machine.ts';
import { clampNumber, ratioOf } from './number-input.ts';

/** Dosyanın alınamama nedeni. */
export type FileIssue = 'type' | 'size' | 'empty' | 'count';

/** Alınabilecek dosyalar. */
export interface FileRules {
  /** Uzantı ya da tür: `['.pdf', 'image/*']`. Boşsa her tür alınır. */
  accept?: readonly string[] | undefined;
  maxBytes?: number | undefined;
  maxFiles?: number | undefined;
}

/** Dosya türü kabul ediliyor mu? */
export function matchesAccept(file: Pick<PickedFile, 'name' | 'mimeType'>, accept: readonly string[] = []): boolean {
  if (accept.length === 0) return true;
  const name = file.name.toLowerCase();
  const type = (file.mimeType ?? '').toLowerCase();
  return accept.some((rule) => {
    const wanted = rule.trim().toLowerCase();
    if (wanted.startsWith('.')) return name.endsWith(wanted);
    return wanted.endsWith('/*') ? type.startsWith(wanted.slice(0, -1)) : type === wanted;
  });
}

/** Seçilen dosyaları ayırır. Alınmayanlar nedeniyle birlikte döner; kullanıcıya hangisi olduğu yazılır. */
export function sortPickedFiles<F extends PickedFile>(files: readonly F[], rules: FileRules = {}, taken = 0): { accepted: F[]; refused: { file: F; issue: FileIssue }[] } {
  const { accept, maxBytes, maxFiles = Number.POSITIVE_INFINITY } = rules;
  const accepted: F[] = [];
  const refused: { file: F; issue: FileIssue }[] = [];
  for (const file of files) {
    let issue: FileIssue | null = null;
    if (!matchesAccept(file, accept)) issue = 'type';
    else if (file.bytes === 0) issue = 'empty';
    else if (maxBytes !== undefined && (file.bytes ?? 0) > maxBytes) issue = 'size';
    else if (taken + accepted.length >= maxFiles) issue = 'count';
    if (issue === null) accepted.push(file);
    else refused.push({ file, issue });
  }
  return { accepted, refused };
}

/** Kabul edilen türlerin kısa adı: "PDF", "CSV", "image". */
export function acceptNames(accept: readonly string[] = []): string[] {
  const names = accept.map((rule) => {
    const wanted = rule.trim();
    if (wanted.startsWith('.')) return wanted.slice(1).toUpperCase();
    const [group = '', kind = ''] = wanted.split('/');
    return kind === '*' ? group : kind.toUpperCase();
  });
  return [...new Set(names)];
}

/** Boyutun yazılışı: "2,4 MB" ya da "2.4 MB". Sayı ile birimin arası kesintisiz boşluktur, ikisi ayrı satırlara düşmez. */
export function formatFileSize(bytes: number, locale: Locale): string {
  const units = ['B', 'KB', 'MB', 'GB'] as const;
  let value = clampNumber(bytes, { min: 0 });
  let unit = 0;
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024;
    unit += 1;
  }
  return `${formatNumber(value, locale, { maximumFractionDigits: value < 10 && unit > 0 ? 1 : 0 })}\u00a0${units[unit]}`;
}

/** Yüklenen dosya ve seçiciden gelen hâli. */
export interface UploadEntry extends UploadItem {
  file: PickedFile;
}

/** Yüklemenin durumu. */
export interface UploadState {
  items: readonly UploadEntry[];
  /** Verilen son kimlik. */
  count: number;
}

/** Yüklemede olabilecekler. `stop`: yükleme yarıda kaldı, `message` ne yapılacağını söyler. */
export type UploadEvent =
  | { type: 'add'; files: readonly PickedFile[] }
  | { type: 'progress'; id: string; progress: number }
  | { type: 'done'; id: string }
  | { type: 'stop'; id: string; message?: string | undefined }
  | { type: 'retry'; id: string }
  | { type: 'remove'; id: string };

/** Yüklenen dosyaların listesi. Yükleyen uygulamadır; burası yalnızca durumu tutar. */
export function fileUpload(): MachineSpec<UploadState, UploadEvent> {
  const change = (state: UploadState, id: string, from: UploadItem['state'], next: (entry: UploadEntry) => UploadEntry): UploadState => {
    const items = state.items.map((entry) => (entry.id === id && entry.state === from ? next(entry) : entry));
    return items.some((entry, index) => entry !== state.items[index]) ? { ...state, items } : state;
  };
  return {
    initial: { items: [], count: 0 },
    reduce(state, event) {
      switch (event.type) {
        case 'add': {
          const added = event.files.map((file, index): UploadEntry => ({
            id: `file-${state.count + index + 1}`,
            name: file.name,
            bytes: file.bytes,
            state: 'loading',
            file,
          }));
          return added.length === 0 ? state : { items: [...state.items, ...added], count: state.count + added.length };
        }
        case 'progress': {
          const progress = ratioOf(event.progress, 1);
          return change(state, event.id, 'loading', (entry) => (progress > (entry.progress ?? -1) ? { ...entry, progress } : entry));
        }
        case 'done':
          return change(state, event.id, 'loading', (entry) => ({ ...entry, state: 'done', progress: 1 }));
        case 'stop':
          return change(state, event.id, 'loading', (entry) => ({ ...entry, state: 'not-yet', message: event.message }));
        case 'retry':
          return change(state, event.id, 'not-yet', (entry) => ({ ...entry, state: 'loading', progress: undefined, message: undefined }));
        case 'remove': {
          const items = state.items.filter((entry) => entry.id !== event.id);
          return items.length === state.items.length ? state : { ...state, items };
        }
      }
    },
  };
}

/** `useFileUpload` ayarları. */
export interface FileUploadOptions {
  /** Her dosya için bir kez, yeniden denenince bir kez daha. Yüklemeyi uygulama burada başlatır. */
  onUpload: (entry: UploadEntry) => void;
  /** Listeden çıkarılınca. Süren yükleme burada durdurulur. */
  onRemove?: ((entry: UploadEntry) => void) | undefined;
}

/** Yüklenen dosyaları yürütür. `items`, `add`, `retry` ve `remove` doğrudan `FileUpload` bileşenine verilir. */
export function useFileUpload(options: FileUploadOptions) {
  const { onUpload, onRemove } = options;
  const [state, send] = useMachine(fileUpload(), (next, previous, event) => {
    if (event.type === 'add') next.items.slice(previous.items.length).forEach(onUpload);
    if (event.type === 'retry') next.items.filter((entry) => entry.id === event.id).forEach(onUpload);
    if (event.type === 'remove') previous.items.filter((entry) => entry.id === event.id).forEach((entry) => onRemove?.(entry));
  });
  return {
    items: state.items,
    isBusy: state.items.some((entry) => entry.state === 'loading'),
    add: (files: readonly PickedFile[]) => send({ type: 'add', files }),
    progress: (id: string, progress: number) => send({ type: 'progress', id, progress }),
    done: (id: string) => send({ type: 'done', id }),
    stop: (id: string, message?: string) => send({ type: 'stop', id, message }),
    retry: (id: string) => send({ type: 'retry', id }),
    remove: (id: string) => send({ type: 'remove', id }),
  };
}
