import { useState } from 'react';
import type { FileUploadProps, PickedFile, UploadItem } from '../components/FileUpload.ts';
import { useLocale, useMessages } from '../messages/provider.tsx';
import { FileUploadTexts } from '../messages/texts.ts';
import { acceptNames, formatFileSize, sortPickedFiles } from './file-upload.ts';

type Options = Pick<FileUploadProps, 'accept' | 'multiple' | 'maxBytes' | 'files' | 'onPick' | 'status' | 'message'>;

/** FileUpload'un iki platformda da aynı olan işi: ayırma, sınırların ve olanların cümlesi. */
export function useUploadText({ accept, multiple = false, maxBytes, files = [], onPick, status, message }: Options) {
  const messages = useMessages(FileUploadTexts);
  const { locale } = useLocale();
  const [refused, setRefused] = useState<string>();
  const [news, setNews] = useState('');
  const maxFiles = multiple ? undefined : 1;
  const types = acceptNames(accept);
  const biggest = maxBytes === undefined ? '' : formatFileSize(maxBytes, locale);

  const about = ({ name, state, message: stopped }: UploadItem) => (state === 'loading' ? messages.loading(name) : state === 'done' ? messages.done(name) : (stopped ?? messages.stoppedFile(name)));
  // İlk çizimde duran dosyalar haber değildir.
  const lines = files.map(({ id, state }) => `${id} ${state}`);
  const [seen, setSeen] = useState(lines);
  if (seen.join() !== lines.join()) {
    const said = files.filter((_file, index) => !seen.includes(lines[index]!)).map(about);
    setSeen(lines);
    if (said.length > 0) setNews(said.join(' '));
  }

  return {
    /** Kabul edilen türler ve en büyük boy. */
    limits: [types.length > 0 && messages.types(types), biggest && messages.maxSize(biggest)].filter(Boolean).join(' · '),
    /** Tek dosyalık alanda dosya varken yer kapanır; kaldırılınca geri gelir. */
    full: !multiple && files.length > 0,
    /** Listede son olan: "words.csv is uploaded." */
    news,
    pick: (picked: readonly PickedFile[]) => {
      if (picked.length === 0) return;
      const sorted = sortPickedFiles(picked, { accept, maxBytes, maxFiles });
      const said = sorted.refused.map(({ file: { name }, issue }) => {
        if (issue === 'type') return messages.refusedType(name, types);
        if (issue === 'size') return messages.refusedSize(name, biggest);
        return issue === 'empty' ? messages.refusedEmpty(name) : messages.refusedCount(maxFiles ?? 0);
      });
      // Birkaç dosya aynı nedenle alınmadıysa cümle bir kez yazılır.
      setRefused([...new Set(said)].join(' ') || undefined);
      if (sorted.accepted.length > 0) onPick(sorted.accepted);
    },
    clear: () => setRefused(undefined),
    /** Alınmayan dosya varsa uygulamanın cümlesinin yerine o yazar. */
    result: refused ? ({ status: 'danger', message: refused } as const) : { status, message },
    /** Yanındaki yazı: beklerken "1.2 / 2.4 MB", sonra "2.4 MB". */
    sizeOf: ({ bytes, state, progress }: UploadItem) => {
      if (bytes === undefined) return undefined;
      const whole = formatFileSize(bytes, locale);
      if (state !== 'loading' || progress === undefined) return whole;
      const [sent = '', unit] = formatFileSize(bytes * progress, locale).split('\u00a0');
      // Birim aynıysa bir kez yazılır: "1.1 / 2.4 MB".
      return `${whole.endsWith(`\u00a0${unit}`) ? sent : `${sent}\u00a0${unit}`} / ${whole}`;
    },
  };
}
