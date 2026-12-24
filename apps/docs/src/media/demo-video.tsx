import type { AudioAdapterEvent } from '@tofygo/core';
import { silentAudio } from './demo-sound.ts';

const file = (lines: readonly string[]) =>
  `data:text/vtt;charset=utf-8,${encodeURIComponent(`WEBVTT\n\n${lines.map((line, at) => `00:${String(at * 4).padStart(2, '0')}.000 --> 00:${String(at * 4 + 3.5).padStart(4, '0')}00\n${line}`).join('\n\n')}`)}`;

/** İki dilde örnek altyazı. */
export const demoCaptions = [
  { source: file(['This is Istanbul.', 'A ferry goes across the water.\nLook at the birds!', 'Tofy wants a simit.']), lang: 'en', label: 'English' },
  { source: file(['Burası İstanbul.', 'Bir vapur suyun üstünden geçiyor.\nKuşlara bak!', 'Tofy simit istiyor.']), lang: 'tr', label: 'Türkçe' },
] as const;

/**
 * Yalnızca native önizlemesi: videoyu uygulama oynattığı için örnek bir katman verilir. Görüntü tek karedir, yalnızca süre ilerler.
 * Web'deki VideoPlayer bu prop'u tanımaz; ortak hikâye onu bu yüzden genel bir nesne olarak yayar.
 */
export const nativeOnly = (still: string): object => ({
  createVideo: (source: string, emit: (event: AudioAdapterEvent) => void) => ({
    ...silentAudio(12)(source, emit),
    setMuted: () => {},
    view: <img src={still} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />,
  }),
});
